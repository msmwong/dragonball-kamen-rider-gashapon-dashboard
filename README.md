# Capsule Drop Calendar — Dragon Ball & Kamen Rider Gashapon, Cards & Stickers Dashboard

A small static dashboard tracking the latest and forthcoming Bandai Gashapon
releases for **Dragon Ball** and **Kamen Rider**, plus **Dragon Ball** card
and sticker products, with promotional graphics, release timing, prices,
lineups and source links.

## What's tracked

As of 12 December 2026:

| Release | Category | Franchise | Timing | Price |
| --- | --- | --- | --- | --- |
| Fusion World Reach the God [FB12] | Cards | Dragon Ball | 12 Dec 2026 (Japan/Asia), 18 Dec (English) | ¥240/pack |
| Fusion World Starter Decks [FS13]/[FS14] | Cards | Dragon Ball | 12 Dec 2026 (Japan/Asia), 22 Jan 2027 (English) | ¥1,650 each |
| Tsumande Tsunagete Mascot | Gashapon | Dragon Ball | Third week of December 2026 | ¥400 |
| Itajaga Dragon Ball vol.11 | Cards | Dragon Ball | 21 Dec 2026 | ¥176 |
| Machibouke / Still Waiting for You 5 | Gashapon | Kamen Rider | Fourth week of December 2026 | ¥400 |
| Kamen Nyaider Part 5 | Gashapon | Kamen Rider | Fourth week of December 2026 | ¥400 |
| Mejirushi Accessories 5 | Gashapon | Dragon Ball | January 2027 | ¥300 |
| Fusion World Story Booster 02 [ST02] | Cards | Dragon Ball | 16 Jan 2027 (Japan/Asia), 15 Jan (English) | ¥330/pack |
| Dragon Ball Super: Beerus Animate Stickers | Stickers | Dragon Ball | Around 30 Jan 2027 | ¥550 each |
| Super Warrior Seal Wafer Super Vol.18 | Stickers | Dragon Ball | February 2027 | Box of 20 |
| DUAL FACE KAMEN RIDER vol.2 | Gashapon | Kamen Rider | Late February 2027 | ¥1,000 |
| Super Divers Card Gummy | Cards | Dragon Ball | March 2027 | ¥2,860/box |

Japanese gashapon release weeks can vary by store and area; card and
sticker dates can change.

## Features

- Next-drop hero with the official promotional graphic
- Release timeline grouped by month, each card showing promo artwork,
  price badge, lineup chips, sales channel and a source link
- Filters for Dragon Ball / Kamen Rider / Gashapon / Cards / Stickers /
  your watchlist, plus search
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

- `id`, `category` (`Gashapon`, `Cards` or `Stickers`), `franchise`
  (`Dragon Ball` or `Kamen Rider`), `name`, `nameJa`
- `releaseLabel` (human-readable timing) and `releaseSort` (`YYYY-MM-DD`,
  used for ordering and month grouping)
- `priceLabel`, `types`, `lineup`, `lineupNote`, `channel`
- `image` (promotional graphic URL), `imageAlt`
- `sourceName`, `sourceUrl`

Then bump `lastUpdated`.

Useful sources to check weekly: the official
[Gashapon Dragon Ball page](https://gashapon.jp/dragonball/), Bandai
Gashapon / Gashapon Online Kamen Rider pages, the
[Dragon Ball Official site](https://dragon-ball-official.com/), the
[Fusion World official site](https://www.dbs-cardgame.com/fw/en/) and hobby
press such as Toy People. Japanese search terms:
`ガシャポン ドラゴンボール`, `ガシャポン 仮面ライダー`,
`ドラゴンボール カード 発売`, `イタジャガ ドラゴンボール` and
`超戦士シールウエハース超`.

## Disclaimer

Unofficial fan project for personal tracking. Dragon Ball, Kamen Rider,
Gashapon and all promotional graphics belong to their respective owners
(Bandai, Toei, Ishimori Productions, Bird Studio/Shueisha and others).
Graphics are hot-linked from the cited sources for identification only and
are not covered by this repo's code licence.

## Licence

Code: [MIT](LICENSE).
