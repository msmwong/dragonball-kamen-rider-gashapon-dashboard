# Capsule Drop Calendar — Dragon Ball & Kamen Rider Gashapon Dashboard

A small static dashboard tracking the latest and forthcoming Bandai Gashapon
releases for **Dragon Ball** and **Kamen Rider**, with promotional graphics,
release timing, price per spin, lineups and source links.

## What's tracked

As of 12 December 2026:

| Release | Franchise | Timing (Japan) | Price |
| --- | --- | --- | --- |
| Tsumande Tsunagete Mascot | Dragon Ball | Third week of December 2026 | ¥400 |
| Machibouke / Still Waiting for You 5 | Kamen Rider | Fourth week of December 2026 | ¥400 |
| Kamen Nyaider Part 5 | Kamen Rider | Fourth week of December 2026 | ¥400 |
| Mejirushi Accessories 5 | Dragon Ball | January 2027 | ¥300 |
| DUAL FACE KAMEN RIDER vol.2 | Kamen Rider | Late February 2027 | ¥1,000 |

Japanese gashapon release weeks can vary by store and area.

## Features

- Next-drop hero with the official promotional graphic
- Release timeline grouped by month, each card showing promo artwork,
  price badge, lineup chips, sales channel and a source link
- Filters for Dragon Ball / Kamen Rider / your watchlist, plus search
- Watch / Want / Owned marks, saved in your browser's local storage

## Run it

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from disk won't load the JSON data in most
browsers, so use a local server or GitHub Pages.

To publish with GitHub Pages: repo **Settings → Pages → Deploy from a
branch**, choose `main` and `/ (root)`.

## Updating the data

All release data lives in [`data/releases.json`](data/releases.json). Add a
new object to the `releases` array with:

- `id`, `franchise` (`Dragon Ball` or `Kamen Rider`), `name`, `nameJa`
- `releaseLabel` (human-readable timing) and `releaseSort` (`YYYY-MM-DD`,
  used for ordering and month grouping)
- `priceYen`, `types`, `lineup`, `lineupNote`, `channel`
- `image` (promotional graphic URL), `imageAlt`
- `sourceName`, `sourceUrl`

Then bump `lastUpdated`.

Useful sources to check weekly: the official
[Gashapon Dragon Ball page](https://gashapon.jp/dragonball/), Bandai
Gashapon / Gashapon Online Kamen Rider pages, the
[Dragon Ball Official site](https://dragon-ball-official.com/) and hobby
press such as Toy People. Japanese search terms:
`ガシャポン ドラゴンボール` and `ガシャポン 仮面ライダー`.

## Disclaimer

Unofficial fan project for personal tracking. Dragon Ball, Kamen Rider,
Gashapon and all promotional graphics belong to their respective owners
(Bandai, Toei, Ishimori Productions, Bird Studio/Shueisha and others).
Graphics are hot-linked from the cited sources for identification only and
are not covered by this repo's code licence.

## Licence

Code: [MIT](LICENSE).
