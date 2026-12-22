<div align="center">

<img src="src/star.svg" width="72" alt="">

# Natal Chart

**A birth chart that calculates the sky at the moment you were born and explains it in plain language**

[**Open the app**](https://ryleak.github.io/yildiz-haritasi-app/?lang=en) · [Türkçe](README.md) · English

[![Publish](https://github.com/Ryleak/yildiz-haritasi-app/actions/workflows/pages.yml/badge.svg)](https://github.com/Ryleak/yildiz-haritasi-app/actions/workflows/pages.yml)
[![License: AGPL v3+](https://img.shields.io/badge/license-AGPL%20v3%2B-bc272d)](LICENSE)

<img src="docs/home.png" width="820" alt="Birth details form on the left, sample birth wheel on the right">

</div>

Enter your birth date, time and place. The app calculates your chart in the browser and writes a report that makes sense even if you know nothing about astrology. There is no account, and your birth details are never sent to a server.

> [!NOTE]
> Positions of celestial bodies are calculated astronomically. The readings follow astrological tradition and are not scientific predictions. Do not use them for health, money or legal decisions.

## What is inside?

| Section | What it tells you |
|---|---|
| **Your character** | Your Sun, Moon and rising sign: who you are and how people see you. |
| **Love, work, money and study** | What suits you and what you find hard in the four big subjects of life. |
| **Planets, houses and aspects** | Ten planets, twelve areas of life, and the harmony and conflict within you. |
| **Periods of your life** | The turning points of your life, where you are now and the ages when doors open. |
| **Your life year by year** | The main subject, feelings, opportunities and hard work of each of 31 years. |
| **Your cities** | The cities that suit you best for love, career, study and home. |

Every reading is a paragraph that makes sense on first reading, even if you know nothing about astrology. Degrees and calculations are under “Calculation details” at the end of the report. The interface and every reading are available in Turkish and English.

**Sample chart:** Mustafa Kemal Atatürk, 4 January 1881, 11:33, Thessaloniki. No exact birth record exists, so the date and time are assumed.

## Privacy

- Birth details are never written to a database, the address bar or browser storage.
- The copied summary leaves out your name, birthplace and birth date. A printed report includes them.
- The site is hosted on GitHub Pages. As with any website, the host sees page requests.

## How it is calculated

- **Positions:** tropical, geocentric longitudes from Swiss Ephemeris.
- **Houses:** Placidus and whole sign. Porphyry is used at latitudes where Placidus is undefined.
- **Time:** historical time zone rules of the birthplace. Dates before standard time use the local mean time of the zone. Ten minutes earlier and later are also calculated, so you can see how much the birth time matters.
- **Limits:** 1881 onwards, latitudes from 69° south to 79° north. Old time records can be uncertain. Transits are scanned daily, so reversals shorter than a day can be missed.

## Development

Requires Node.js 24 or later. The example uses Python as a local server, and any static server works.

```sh
npm ci --ignore-scripts
npm test
npm run build
python -m http.server 4217 --bind 127.0.0.1 --directory dist
```

Then open <http://127.0.0.1:4217/?lang=en>. Opening the file directly does not work, because Web Workers and WebAssembly need HTTP.

| Path | Contents |
|---|---|
| `src/engine.js`, `src/worker.js` | Astronomical calculation |
| `src/analysis.js`, `src/guide.js` | Building the report and the wheels |
| `src/*-readings.js`, `src/aspects-*.js`, `src/houses-*.js`, `src/placements.js`, `src/points.js`, `src/sun-moon.js`, `src/life.js`, `src/years.js`, `src/*-text.js` | Reading texts |
| `tests/` | Tests for calculation, text length and repetition |
| `data.py` | Script that updates the city index |

Changes arrive as pull requests and must pass the tests. Whatever is merged into the main branch is published automatically.

## Data and license

The application code is licensed under the [GNU AGPL, version 3 or later](LICENSE). Third-party components keep their own licenses:

- [Swiss Ephemeris](https://www.astro.com/swisseph/swephprg.htm) and [swisseph-wasm](https://github.com/prolaxu/swisseph-wasm): astronomical calculation
- [GeoNames](https://www.geonames.org/): cities and time zones, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Records were selected, simplified and extended with Turkish names.
- [Natural Earth](https://www.naturalearthdata.com/): coastlines, public domain
- [Moment Timezone](https://momentjs.com/timezone/) and [IANA](https://www.iana.org/time-zones): time zone rules
- [Inter](https://rsms.me/inter/): typeface
