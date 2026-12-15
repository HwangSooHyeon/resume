// Refreshes src/data/contributions.json from the GitHub GraphQL API.
// Usage: GITHUB_TOKEN=... npm run contributions   (locally: GITHUB_TOKEN=$(gh auth token))
// The committed JSON is what the site builds from, so a build never depends on the network.
// The deploy workflow runs this before each build (daily, too) so the graph reaches today;
// if it fails there, the build goes on with the committed file.
import { readFile, writeFile } from 'node:fs/promises';

const login = 'HwangSooHyeon';
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error('GITHUB_TOKEN is not set');
  process.exit(1);
}

// The graph on the site starts on this day (the `graph` block in src/content/ko.ts and en.ts).
const SINCE = '2026-07-01';

const query = `query($login:String!,$from:DateTime,$to:DateTime){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{
  totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

// One calendar: the last year when no dates are given, otherwise the days from `from` to `to`.
async function calendar(from, to) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'resume-site-build' },
    body: JSON.stringify({ query, variables: { login, from, to } }),
  });
  if (!res.ok) {
    console.error(`GitHub API responded ${res.status}`);
    process.exit(1);
  }
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) {
    console.error('Unexpected response', JSON.stringify(json).slice(0, 300));
    process.exit(1);
  }
  return {
    total: cal.totalContributions,
    days: cal.weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVEL[d.contributionLevel] ?? 0 }))),
  };
}

const recent = await calendar();
let days = recent.days;
// GitHub answers for a year at most. Once SINCE is further back than that, the days before the
// last year are asked for separately, a year at a time, so the graph never loses its beginning.
const DAY = 86_400_000;
const first = Date.parse(`${days[0].date}T00:00:00Z`);
const earlier = [];
for (let from = Date.parse(`${SINCE}T00:00:00Z`); from < first; from += 365 * DAY) {
  const to = Math.min(from + 365 * DAY, first) - 1000;
  const part = await calendar(new Date(from).toISOString(), new Date(to).toISOString());
  earlier.push(...part.days.filter((d) => d.date >= SINCE && d.date < days[0].date));
}
if (earlier.length) days = [...new Map([...earlier, ...days].map((d) => [d.date, d])).values()].sort((x, y) => (x.date < y.date ? -1 : 1));

// weeks run from Sunday to Saturday, as on GitHub
const weeks = [];
for (const d of days) {
  if (!weeks.length || new Date(`${d.date}T00:00:00Z`).getUTCDay() === 0) weeks.push([]);
  weeks.at(-1).push(d);
}
const out = { fetchedAt: new Date().toISOString().slice(0, 10), total: recent.total, weeks };
// A token that cannot see the same calendar (no private contribution counts, say) would quietly
// shrink the graph. Compare the days both files have, and keep the old file if the new one lost
// more than a tenth of them.
const file = new URL('../src/data/contributions.json', import.meta.url);
try {
  const old = JSON.parse(await readFile(file, 'utf8'));
  const before = new Map(old.weeks.flat().map((d) => [d.date, d.count]));
  let was = 0;
  let now = 0;
  for (const d of out.weeks.flat()) {
    if (!before.has(d.date)) continue;
    was += before.get(d.date);
    now += d.count;
  }
  if (now < was * 0.9) {
    console.error(`Fetched data has ${now} contributions on days where the current file has ${was}; keeping the current file`);
    process.exit(1);
  }
} catch {
  // no readable file yet: nothing to compare with
}
await writeFile(file, JSON.stringify(out));
console.log(`${out.total} contributions, ${out.weeks.length} weeks, as of ${out.fetchedAt}`);
