// Refreshes src/data/contributions.json from the GitHub GraphQL API.
// Usage: GITHUB_TOKEN=... npm run contributions   (locally: GITHUB_TOKEN=$(gh auth token))
// The committed JSON is what a local build uses, so a local build never depends on the network.
// The deploy workflow runs this before each build (daily, too) so the graph grows by a day; what
// it does when this fails is in .github/workflows/deploy.yml.
// The days are GitHub's: with a personal token they follow the time zone set in that account, and
// the token of a workflow run most likely gets them in UTC, as a visitor who is not logged in sees
// the profile. A contribution made near midnight can therefore sit one square apart in the two.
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
// GitHub shades each answer on its own scale (the busiest days of that answer are the darkest).
// The days asked for separately are shaded again on the scale of the last year: a day gets the
// highest level whose smallest count in the last year it reaches.
const least = [1, 2, 3, 4].map((level) => Math.min(...recent.days.filter((d) => d.level === level).map((d) => d.count)));
for (const d of earlier) d.level = d.count === 0 ? 0 : Math.max(1, 1 + least.findLastIndex((n) => d.count >= n));
if (earlier.length) days = [...new Map([...earlier, ...days].map((d) => [d.date, d])).values()].sort((x, y) => (x.date < y.date ? -1 : 1));

// weeks run from Sunday to Saturday, as on GitHub
const weeks = [];
for (const d of days) {
  if (!weeks.length || new Date(`${d.date}T00:00:00Z`).getUTCDay() === 0) weeks.push([]);
  weeks.at(-1).push(d);
}
const out = { fetchedAt: new Date().toISOString().slice(0, 10), total: recent.total, weeks };
// An answer that is short, or from a token that cannot see the same calendar (no private
// contribution counts, say), would quietly shrink the graph. The current file is kept unless the
// new data has every day the site draws from it (SINCE onwards), and at least nine tenths of the
// contributions on those days.
const file = new URL('../src/data/contributions.json', import.meta.url);
let old = null;
try {
  old = JSON.parse(await readFile(file, 'utf8'));
} catch {
  // no readable file yet: nothing to compare with
}
if (old) {
  const fresh = new Map(out.weeks.flat().map((d) => [d.date, d.count]));
  const drawn = old.weeks.flat().filter((d) => d.date >= SINCE);
  // The current file's last day may be one the new data does not have yet: a file fetched in
  // Korea in the morning ends a day ahead of a calendar that counts its days in UTC.
  if (drawn.length && !fresh.has(drawn.at(-1).date)) drawn.pop();
  const lost = drawn.filter((d) => !fresh.has(d.date));
  if (lost.length) {
    console.error(`Fetched data lacks ${lost.length} of the days the current file has (${lost[0].date} is one); keeping the current file`);
    process.exit(1);
  }
  const was = drawn.reduce((sum, d) => sum + d.count, 0);
  const now = drawn.reduce((sum, d) => sum + fresh.get(d.date), 0);
  if (now < was * 0.9) {
    console.error(`Fetched data has ${now} contributions on days where the current file has ${was}; keeping the current file`);
    process.exit(1);
  }
}
await writeFile(file, JSON.stringify(out));
console.log(`${out.total} contributions, ${out.weeks.length} weeks, as of ${out.fetchedAt}`);
