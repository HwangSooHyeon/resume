// Refreshes src/data/contributions.json from the GitHub GraphQL API.
// Usage: GITHUB_TOKEN=... npm run contributions   (locally: GITHUB_TOKEN=$(gh auth token))
// The committed JSON is what the site builds from, so a build never depends on the network.
import { writeFile } from 'node:fs/promises';

const login = 'HwangSooHyeon';
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error('GITHUB_TOKEN is not set');
  process.exit(1);
}

const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
  totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'resume-site-build' },
  body: JSON.stringify({ query, variables: { login } }),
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
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const out = {
  fetchedAt: new Date().toISOString().slice(0, 10),
  total: cal.totalContributions,
  weeks: cal.weeks.map((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVEL[d.contributionLevel] ?? 0 }))),
};
await writeFile(new URL('../src/data/contributions.json', import.meta.url), JSON.stringify(out));
console.log(`${out.total} contributions, ${out.weeks.length} weeks, as of ${out.fetchedAt}`);
