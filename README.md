# The World Today — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Andy74453533/makefun-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Andy74453533/makefun-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for the [make.fun bounty "Sum up 4 December's world news in one image"](https://make.fun/bounty/news-image-20261204) — a $100 prize pool shared by the top 50 entries.

## The image

One editorial front-page poster that sums up Friday 4 December 2026 in five
real, reported stories, with the date named in the image:

- **Sarov blast** — 5 killed in a blast and fire at Russia's main nuclear
  weapons research centre in Sarov; officials say there is no radiation
  leak and no threat to the public.
- **Kyiv mourns** — 5 killed as Russian strikes on the capital hit a third
  straight day; Kyiv declares a day of mourning, and Germany summons
  Russia's ambassador after its embassy is damaged.
- **Gaza floods** — winter storms flood displacement camps; over a million
  displaced people are left without adequate shelter as temperatures drop.
- **Kim ends China visit** — North Korea's Kim Jong Un wraps up his state
  visit to China after talks with President Xi Jinping in Beijing.
- **Papua unrest** — the death toll rises to 62 in unrest in Indonesia's
  Papua region after the independence anniversary.
- Footer: Russia summons the UK and French envoys over a fake
  Macron–Burnham transcript; the Philippine vice president testifies at her
  impeachment trial; Edmundo González returns from exile; Trump backs
  Nvidia chief Jensen Huang.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to the output
directory, after checking it is a whole PNG or JPEG within the limits
(≤ 1 MiB, ≤ 1024×1024):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.png` — 1024×1024 JPEG (named entry.png, as the rules
allow), 326,949 bytes (≤ 1,048,576 bytes).

## License

MIT — see [LICENSE](LICENSE).
