# resume

Personal site of SooHyeon Hwang: a long-form story with a resume summary at the end,
in Korean and English.

- Korean: https://hwangsoohyeon.github.io/resume/
- English: https://hwangsoohyeon.github.io/resume/en/

Built with [Astro](https://astro.build) as a static site. The earlier Flutter Web version
is kept under the `flutter-final` tag.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/resume/
npm run build    # output in dist/
npm run preview
```

Requires Node 24.

## Where things live

| Path | What |
| --- | --- |
| `src/content/ko.ts` | All Korean copy and the order of text, photos and clips |
| `src/content/en.ts` | The English translation, block for block |
| `src/layouts/Page.astro` | Page structure shared by both languages |
| `src/scripts/` | What the page does once loaded: theme, top bar, clips, the language switch |
| `src/pages/index.astro`, `src/pages/en/index.astro` | The Korean and the English page |
| `src/components/` | Story blocks, clips, the contribution graph |
| `src/styles/global.css` | Design tokens and all styles |
| `src/assets/` | Photos and app screens (resized at build time) |
| `public/video/`, `public/anim/` | Short silent clips with their poster stills, and animated images |
| `public/*.pdf` | The resume as a PDF, in Korean and English |
| `src/data/contributions.json` | GitHub contribution calendar the graph is drawn from |

## Scripts

- `npm run fonts` keeps only the glyphs the site uses from MaruBuri and Pretendard
  (about 800 KB per weight down to about 70 KB). It runs before `dev` and `build`.
- `GITHUB_TOKEN=$(gh auth token) npm run contributions` refreshes the contribution data.
  The deploy workflow also runs it before each build. Its days may sit one square apart from
  the committed ones (a different time zone for the day boundary).

## Deploy

Pushing to `main` builds the site and publishes `dist/` to the `gh-pages` branch
(see `.github/workflows/deploy.yml`). The same workflow runs once a day, so the
contribution graph grows by a day without a new commit. When the daily run cannot
refresh the data it fails and the site stays as it was. GitHub turns scheduled workflows
off in a public repository that has had no activity for 60 days; turn it on again from
the Actions tab.

## Credits

- Fonts: MaruBuri (NAVER, SIL Open Font License) and Pretendard (SIL Open Font License).
- The manga page in the Kotonoha images and recordings: ブラックジャックによろしく 佐藤秀峰.
