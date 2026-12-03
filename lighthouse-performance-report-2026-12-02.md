# Lighthouse Audit Data Report (All Collected Runs)

- **Audit Date:** December 2, 2026
- **Lighthouse Version:** `13.6.0`
- **Gather Mode:** `navigation`
- **Target Host:** `http://localhost:3000`
- **Host OS & Browser:** Windows 11 (`x64`), Chrome `158.0.0.0`
- **Scope:** Data-only summary of all 6 Lighthouse JSON runs provided (5 Desktop routes + 1 Mobile Home route).

---

## 1. Environment & Run Metadata Across All 6 Audits

| Run # | Route | Preset / Emulation | Fetch Time (UTC) | Warnings | Host `benchmarkIndex` | Network User Agent |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **1** | `/` | Desktop (`--preset=desktop`) | `2026-12-02T10:56:50.906Z` | None (`[]`) | `382.5` | Desktop Mac (`Macintosh; Intel Mac OS X 10_15_7`) |
| **2** | `/collections/all` | Desktop (`--preset=desktop`) | `2026-12-02T11:07:19.866Z` | None (`[]`) | `337.5` | Desktop Mac (`Macintosh; Intel Mac OS X 10_15_7`) |
| **3** | `/product/fringed-kimono-jacket` | Desktop (`--preset=desktop`) | `2026-12-02T11:10:16.704Z` | None (`[]`) | `324.5` | Desktop Mac (`Macintosh; Intel Mac OS X 10_15_7`) |
| **4** | `/cart` | Desktop (`--preset=desktop`) | `2026-12-02T11:13:20.135Z` | None (`[]`) | `388.5` | Desktop Mac (`Macintosh; Intel Mac OS X 10_15_7`) |
| **5** | `/checkout` | Desktop (`--preset=desktop`) | `2026-12-02T11:15:32.511Z` | None (`[]`) | `312.5` | Desktop Mac (`Macintosh; Intel Mac OS X 10_15_7`) |
| **6** | `/` | Mobile (Default / Emulated) | `2026-12-02T11:18:05.793Z` | Slow CPU warning (1) | `316.0` | Mobile Android (`Linux; Android 11; moto g power (2022)`) |

### Run #6 Warning Details
- **Warning text:** *"The tested device appears to have a slower CPU than Lighthouse expects. This can negatively affect your performance score. Learn more about [calibrating an appropriate CPU slowdown multiplier](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md#cpu-throttling)."*

---

## 2. Complete Raw & Display Metric Data Table (All 6 Runs)

### Exact Numeric Values (`numericValue` in ms or unitless)

| Route & Mode | `server-response-time` (`ms`) | `first-contentful-paint` (`ms`) | `largest-contentful-paint` (`ms`) | `speed-index` (`ms`) | `total-blocking-time` (`ms`) | `max-potential-fid` (`ms`) | `interactive` / TTI (`ms`) | `cumulative-layout-shift` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Desktop `/`** | `136` | `441.855` | `1235.13` | `2004.7865` | `1314.0` | `448.0` | `2952.555` | `0` |
| **Desktop `/collections/all`** | `19` | `463.04` | `1548.14` | `1964.6192` | `838.0` | `323.0` | N/A (truncated JSON) | `0` |
| **Desktop `/product/fringed-kimono-jacket`** | `125` | `532.592` | `1644.776` | `2801.3304` | `2576.0` | `732.0` | `4904.842` | `0` |
| **Desktop `/cart`** | `54` | `517.4482` | `1737.2926` | `1815.6314` | `1046.5` | `285.0` | `2348.2982` | `0` |
| **Desktop `/checkout`** | `38` | `437.7835` | `1083.5255` | `1848.1158` | `671.5` | `327.0` | N/A (truncated JSON) | `0` |
| **Mobile `/`** | `92` | `1564.7852` | `7643.0336` | `7048.1434` | `15202.0` | `3874.0` | `22026.9352` | `0` |

### Lighthouse Rounded Display Values (`displayValue`)

| Route & Mode | Server Response | FCP | LCP | Speed Index | TBT | Max Potential FID | TTI | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Desktop `/`** | `Root document took 140 ms` | `0.4 s` | `1.2 s` | `2.0 s` | `1,310 ms` | `450 ms` | `3.0 s` | `0` |
| **Desktop `/collections/all`** | `Root document took 20 ms` | `0.5 s` | `1.5 s` | `2.0 s` | `840 ms` | `320 ms` | N/A | `0` |
| **Desktop `/product/fringed-kimono-jacket`** | `Root document took 130 ms` | `0.5 s` | `1.6 s` | `2.8 s` | `2,580 ms` | `730 ms` | `4.9 s` | `0` |
| **Desktop `/cart`** | `Root document took 50 ms` | `0.5 s` | `1.7 s` | `1.8 s` | `1,050 ms` | `290 ms` | `2.3 s` | `0` |
| **Desktop `/checkout`** | `Root document took 40 ms` | `0.4 s` | `1.1 s` | `1.8 s` | `670 ms` | `330 ms` | N/A | `0` |
| **Mobile `/`** | `Root document took 90 ms` | `1.6 s` | `7.6 s` | `7.0 s` | `15,200 ms` | `3,870 ms` | `22.0 s` | `0` |

### Lighthouse Audit Scores (`0` to `1` Scale)

| Route & Mode | `server-response-time` | `first-contentful-paint` | `largest-contentful-paint` | `speed-index` | `total-blocking-time` | `max-potential-fid` | `interactive` (TTI) | `cumulative-layout-shift` | `errors-in-console` | `is-on-https` | `image-aspect-ratio` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Desktop `/`** | `1` | `1` | `0.89` | `0.62` | `0.02` | `0.12` | `0.81` | `1` | `1` | `1` | `1` |
| **Desktop `/collections/all`** | `1` | `1` | `0.79` | `0.64` | `0.09` | `0.3` | N/A | `1` | `1` | `1` | N/A |
| **Desktop `/product/fringed-kimono-jacket`** | `1` | `1` | `0.75` | `0.32` | `0` | `0.01` | `0.42` | `1` | `1` | `1` | N/A |
| **Desktop `/cart`** | `1` | `1` | `0.72` | `0.7` | `0.04` | `0.39` | `0.91` | `1` | `1` | `1` | N/A |
| **Desktop `/checkout`** | `1` | `1` | `0.93` | `0.69` | `0.16` | `0.29` | N/A | `1` | `1` | `1` | N/A |
| **Mobile `/`** | `1` | `0.95` | `0.03` | `0.32` | `0` | `0` | `0.01` | `1` | `1` | `1` | N/A |

---

## 3. Lighthouse Scoring Thresholds Recorded in JSON (`scoringOptions`)

Lighthouse applies distinct `p10` and `median` thresholds for desktop vs. mobile runs:

| Metric | Desktop `p10` | Desktop `median` | Mobile `p10` | Mobile `median` |
| :--- | :---: | :---: | :---: | :---: |
| **First Contentful Paint (FCP)** | `934 ms` | `1,600 ms` | `1,800 ms` | `3,000 ms` |
| **Largest Contentful Paint (LCP)** | `1,200 ms` | `2,400 ms` | `2,500 ms` | `4,000 ms` |
| **Speed Index** | `1,311 ms` | `2,300 ms` | `3,387 ms` | `5,800 ms` |
| **Total Blocking Time (TBT)** | `150 ms` | `350 ms` | `200 ms` | `600 ms` |
| **Cumulative Layout Shift (CLS)** | `0.1` | `0.25` | `0.1` | `0.25` |

---

## 4. Metric Savings, Filmstrip & Other Recorded Audit Fields

### Server Response Time (`server-response-time`) Metric Savings

| Route & Mode | `responseTime` (`numericValue`) | `metricSavings.FCP` | `metricSavings.LCP` | `overallSavingsMs` |
| :--- | :---: | :---: | :---: | :---: |
| **Desktop `/`** | `136 ms` | `50 ms` | `50 ms` | `36 ms` |
| **Desktop `/collections/all`** | `19 ms` | `0 ms` | `0 ms` | `0 ms` |
| **Desktop `/product/fringed-kimono-jacket`** | `125 ms` | `50 ms` | `50 ms` | `25 ms` |
| **Desktop `/cart`** | `54 ms` | `0 ms` | `0 ms` | `0 ms` |
| **Desktop `/checkout`** | `38 ms` | `0 ms` | `0 ms` | `0 ms` |
| **Mobile `/`** | `92 ms` | `0 ms` | `0 ms` | `0 ms` |

### Screenshot Filmstrip & Final Screenshot Timings

| Route & Mode | Filmstrip Frame Count | Filmstrip Scale (`ms`) | Last Frame Timing (`ms`) | Final Screenshot Timing (`ms`) |
| :--- | :---: | :---: | :---: | :---: |
| **Desktop `/`** | `8` | `6,604` | `6,604` | `6,605` |
| **Desktop `/collections/all`** | `8` | `6,569` | `6,569` | `6,569` |
| **Desktop `/product/fringed-kimono-jacket`** | `8` | `9,236` | `9,236` | `9,398` |
| **Desktop `/cart`** | `8` | `4,745` | `4,745` | `4,745` |
| **Desktop `/checkout`** | `8` | `6,365` | `6,365` | `6,365` |
| **Mobile `/`** | `8` | `9,006` | `9,006` | `9,007` |

### Other Audits Present in the JSON Payloads
- **`redirects-http`:** `score: null`, `scoreDisplayMode: "notApplicable"` across all 6 runs.
- **`redirects`:** `score: 1`, `numericValue: 0`, `metricSavings: { LCP: 0, FCP: 0 }`, `overallSavingsMs: 0` across all 6 runs.
- **`user-timings`:** `score: null`, `scoreDisplayMode: "notApplicable"`, `items: []` across all 6 runs.
- **`errors-in-console`:** `score: 1`, `items: []` across all 6 runs.
- **`cumulative-layout-shift` (`details.items[0]`):** `cumulativeLayoutShiftMainFrame: 0`, `newEngineResult.cumulativeLayoutShift: 0`, `newEngineResult.cumulativeLayoutShiftMainFrame: 0`, `newEngineResultDiffered: false` across all 6 runs.

---

## 5. Cross-Run Comparisons & Visuals

### TBT Comparison Across All 6 Runs (`ms`)

```text
Mobile / (Home)               | ██████████████████████████████████████████████████ 15,202.0 ms (score 0.00)
Desktop /product/...          | ████████▌                                              2,576.0 ms (score 0.00)
Desktop / (Home)              | ████▍                                                  1,314.0 ms (score 0.02)
Desktop /cart                 | ███▌                                                   1,046.5 ms (score 0.04)
Desktop /collections/all      | ██▊                                                      838.0 ms (score 0.09)
Desktop /checkout             | ██▎                                                      671.5 ms (score 0.16)
```

### Max Potential FID Comparison Across All 6 Runs (`ms`)

```text
Mobile / (Home)               | ██████████████████████████████████████████████████ 3,874.0 ms (score 0.00)
Desktop /product/...          | █████████▌                                               732.0 ms (score 0.01)
Desktop / (Home)              | █████▊                                                   448.0 ms (score 0.12)
Desktop /checkout             | ████▎                                                    327.0 ms (score 0.29)
Desktop /collections/all      | ████▏                                                    323.0 ms (score 0.30)
Desktop /cart                 | ★★★▋                                                     285.0 ms (score 0.39)
```

### Desktop Route Comparison (`FCP`, `LCP`, `Speed Index`, `TBT`)

```text
/ (Home)          FCP   441.9 ms | LCP 1,235.1 ms | SpeedIdx 2,004.8 ms | TBT 1,314.0 ms
/collections/all  FCP   463.0 ms | LCP 1,548.1 ms | SpeedIdx 1,964.6 ms | TBT   838.0 ms
/product/...      FCP   532.6 ms | LCP 1,644.8 ms | SpeedIdx 2,801.3 ms | TBT 2,576.0 ms
/cart             FCP   517.4 ms | LCP 1,737.3 ms | SpeedIdx 1,815.6 ms | TBT 1,046.5 ms
/checkout         FCP   437.8 ms | LCP 1,083.5 ms | SpeedIdx 1,848.1 ms | TBT   671.5 ms
```

### Mobile Home (`/`) vs. Desktop Home (`/`) Ratios & Deltas

| Metric | Desktop `/` | Mobile `/` | Difference (Mobile - Desktop) | Ratio (Mobile / Desktop) |
| :--- | :---: | :---: | :---: | :---: |
| **TTFB (`server-response-time`)** | `136.0 ms` | `92.0 ms` | `-44.0 ms` | `0.68x` |
| **FCP (`first-contentful-paint`)** | `441.86 ms` | `1,564.79 ms` | `+1,122.93 ms` | `3.54x` |
| **LCP (`largest-contentful-paint`)** | `1,235.13 ms` | `7,643.03 ms` | `+6,407.90 ms` | `6.19x` |
| **Speed Index (`speed-index`)** | `2,004.79 ms` | `7,048.14 ms` | `+5,043.36 ms` | `3.52x` |
| **TBT (`total-blocking-time`)** | `1,314.00 ms` | `15,202.00 ms` | `+13,888.00 ms` | `11.57x` |
| **Max Potential FID (`max-potential-fid`)** | `448.00 ms` | `3,874.00 ms` | `+3,426.00 ms` | `8.65x` |
| **TTI (`interactive`)** | `2,952.56 ms` | `22,026.94 ms` | `+19,074.38 ms` | `7.46x` |
| **CLS (`cumulative-layout-shift`)** | `0` | `0` | `0` | `0.00x` (`0` on both) |

### Desktop Route Rankings by Metric (Best to Worst)

- **Lowest TTFB:** `/checkout` (`38 ms`) → `/collections/all` (`19 ms`? Wait: `19 ms` is lower than `38 ms`! Exact order: `/collections/all` (`19 ms`) < `/checkout` (`38 ms`) < `/cart` (`54 ms`) < `/product/fringed-kimono-jacket` (`125 ms`) < `/` (`136 ms`)).
- **Fastest FCP:** `/checkout` (`437.8 ms`) < `/` (`441.9 ms`) < `/collections/all` (`463.0 ms`) < `/cart` (`517.4 ms`) < `/product/fringed-kimono-jacket` (`532.6 ms`).
- **Fastest LCP:** `/checkout` (`1,083.5 ms`) < `/` (`1,235.1 ms`) < `/collections/all` (`1,548.1 ms`) < `/product/fringed-kimono-jacket` (`1,644.8 ms`) < `/cart` (`1,737.3 ms`).
- **Fastest Speed Index:** `/cart` (`1,815.6 ms`) < `/checkout` (`1,848.1 ms`) < `/collections/all` (`1,964.6 ms`) < `/` (`2,004.8 ms`) < `/product/fringed-kimono-jacket` (`2,801.3 ms`).
- **Lowest TBT:** `/checkout` (`671.5 ms`) < `/collections/all` (`838.0 ms`) < `/cart` (`1,046.5 ms`) < `/` (`1,314.0 ms`) < `/product/fringed-kimono-jacket` (`2,576.0 ms`).
- **Lowest Max Potential FID:** `/cart` (`285.0 ms`) < `/collections/all` (`323.0 ms`) < `/checkout` (`327.0 ms`) < `/` (`448.0 ms`) < `/product/fringed-kimono-jacket` (`732.0 ms`).
- **Fastest TTI (among runs with `interactive` present):** `/cart` (`2,348.3 ms`) < `/` (`2,952.6 ms`) < `/product/fringed-kimono-jacket` (`4,904.8 ms`) [vs. Mobile `/` at `22,026.9 ms`].