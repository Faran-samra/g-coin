# G Coin — Presale Landing Page

G Coin is a cryptocurrency presale website for the **G Coin** token — the first AI gaming coin built on the PlayBlock blockchain, powered by Playnance and audited by CertiK. This repository contains the complete static landing page used to promote and drive purchases during the 157-stage pre-launch campaign.

---

## About G Coin

**G Coin** is the core utility token powering a new wave of Web3 gaming, prediction markets, and social entertainment platforms. It is:

- Built on **PlayBlock** — the first zero-gas Layer-3 gaming chain, powered by Arbitrum Orbit on Gelato RaaS
- Backed by **Playnance** — a GameFi ecosystem that transitions traditional iGaming into trustless Web3
- Audited by **CertiK** — the largest smart contract auditor in the crypto market

**Contract Address:** `0xC3B539972C522d883aaA904aAAdcfE69A2d9F26B` (PlayBlock network)

### Token Utility

- Drive user engagement in prediction markets, casino games, and gamified challenges
- Provide utility across multiple white-label apps and ecosystems
- Appreciate in value through 157 staged liquidity expansion
- Support global adoption with fiat + crypto payment integrations (PayPal, Stripe, crypto)

### 157-Stage Pre-Launch

The presale runs across **157 stages**, with the token price increasing at each stage. Early buyers receive a much higher multiplier (up to **x900**) compared to later stages. This structured approach builds real liquidity, strengthens tokenomics, and prepares each layer of the ecosystem before the full public launch.

---

## Ecosystem

The G Coin ecosystem spans multiple white-label platforms, all sharing a single token:

| Feature | Description |
|---|---|
| Web3 Prediction Platforms | Powered by social dynamics, data, and incentives |
| Casino & Skill-Based Games | Original + licensed titles with tokenized rewards |
| Borderless Operation | Backed by legal opinions, designed to avoid regulatory traps |
| Mainstream Onboarding | PayPal, Stripe, and crypto support |
| Referral & Viral Loops | Users rewarded for spreading adoption |

---

## Pages

| File | Title | Purpose |
|---|---|---|
| [app/index.html](app/index.html) | Turn Your G Coin into x900 | Main presale landing page |
| [app/privacy.html](app/privacy.html) | Privacy Policy | Data collection and usage disclosures |
| [app/terms.html](app/terms.html) | Terms and Conditions | Usage license, disclaimers, investment risk |

---

## Tech Stack

| Category | Technology |
|---|---|
| Build tool | Gulp 5 |
| CSS preprocessor | SASS / SCSS |
| CSS framework | Bootstrap 5 (grid + reboot) |
| CSS processing | PostCSS, Autoprefixer, cssnano |
| JavaScript bundler | Webpack 5 + Babel |
| Dev server | BrowserSync with SSI (Server-Side Includes) |
| Image optimization | imagemin (mozjpeg, pngquant, svgo) |
| Deployment | Rsync via gulp-rsync |

### Frontend Libraries

| Library | Version | Purpose |
|---|---|---|
| [@glidejs/glide](https://glidejs.com/) | ^3.7.1 | Hero section carousel / slider |
| [glightbox](https://biati-digital.github.io/glightbox/) | ^3.3.1 | Lightbox for video tutorials |
| [simplycountdown.js](https://vinceumo.github.io/simplyCountdown.js/) | ^3.0.1 | Countdown timer to next stage |
| [ethers.js](https://docs.ethers.org/) | 5.7.2 (CDN) | Live on-chain stats via PlayBlock RPC |

---

## Live Token Stats Bar

The fixed top bar on the homepage fetches and displays live data every **30 seconds** from two sources in parallel:

- **PlayBlock Block Explorer API** — token holder count
  - Endpoint: `https://explorer.playblock.io/api/v2/tokens/0xC3B539972C522d883aaA904aAAdcfE69A2d9F26B`
- **PlayBlock RPC (ethers.js)** — sold tokens, market cap, price growth
  - RPC: `https://rpc.playblock.io`
  - Contract methods: `totalSold()`, `totalSupply()`, `currentPrice()`, `PRICE_SCALE()`, `decimals()`

Stats displayed:

| Stat | Source |
|---|---|
| Holders | Block Explorer API (`holders_count`) |
| Growth | Calculated: `((currentPrice - initialPrice) / initialPrice) * 100` |
| Sold | `totalSold()` from contract, formatted (K/M/B/T) |
| MCap | `totalSupply() * currentPrice()`, formatted (K/M/B/T) |

---

## Project Structure

```
g-coin/
├── app/
│   ├── css/
│   │   └── app.min.css          # Compiled & minified stylesheet
│   ├── fonts/
│   │   └── roboto-*.woff2       # Roboto font variants (regular, bold, italic)
│   ├── images/
│   │   ├── src/                 # Source images (pre-optimization)
│   │   ├── dist/                # Optimized images served in production
│   │   │   ├── partners/        # Partner logos (Playnance, PlayBlock, CertiK, etc.)
│   │   │   └── slides/          # Hero slider images
│   │   └── favicon/             # Favicon set (ico, svg, png, apple-touch)
│   ├── js/
│   │   ├── app.js               # Source JavaScript entry point
│   │   └── app.min.js           # Bundled & minified output
│   ├── parts/
│   │   ├── header.html          # Shared HTML header (SSI include)
│   │   └── footer.html          # Shared HTML footer (SSI include)
│   ├── index.html               # Main landing page
│   ├── privacy.html             # Privacy policy page
│   └── terms.html               # Terms and conditions page
├── gulpfile.js                  # Gulp task definitions
├── package.json
└── readme.md
```

### SSI (Server-Side Includes)

HTML pages use SSI directives for shared partials, processed by `browsersync-ssi` in dev and `ssi` during build:

```html
<!--#set var="title" value="Page Title" -->
<!--#include virtual="/parts/header.html" -->
```

The `<title>` tag in `header.html` reads the `title` variable via `<!--#echo var="title" -->`.

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install

```bash
npm install
```

### Development

Starts BrowserSync dev server at `localhost:3000` with live reload, SSI support, and file watching:

```bash
npm run dev
```

### Production Build

Cleans `dist/`, optimizes images, bundles JS, compiles CSS, copies assets, and compiles SSI includes into flat HTML:

```bash
npm run build
```

Output is placed in the `dist/` folder.

---

## Gulp Tasks

| Task | Description |
|---|---|
| `default` | scripts → styles → images → browsersync + startwatch |
| `scripts` | Bundle `app/js/app.js` via Webpack + Babel → `app/js/app.min.js` |
| `styles` | Compile SASS → PostCSS (autoprefixer + cssnano) → `app/css/app.min.css` |
| `images` | Optimize images from `app/images/src/` → `app/images/dist/` |
| `assets` | Run scripts + styles + images |
| `build` | Full production build to `dist/` |
| `deploy` | Deploy `dist/` to remote server via Rsync |

### Configurable Options (`gulpfile.js`)

```js
let preprocessor = 'sass'   // Options: 'sass', 'less', 'styl'
let fileswatch   = 'html,htm,txt,json,md,woff2'  // Extensions that trigger hard reload
```

---

## Media & Partners

### Featured In

- [CoinTelegraph](https://cointelegraph.com/press-releases/playnance-launches-playw3-a-revolutionary-onchain-web3-social-platform)
- [Investing.com](https://m.investing.com/news/cryptocurrency-news/playnance-launches-g-coin--a-nextgen-crypto-asset-with-real-daily-utility-and-onchain-scarcity-4137154)
- [The Block](https://www.theblock.co/press-releases/363857/playw3-launches-250m-on-chain-partner-fund-to-support-global-web3-gaming-ecosystem)
- [Bitcoin.com](https://news.bitcoin.com/he/playnance-mashika-et-playw3-platformat-misakim-khevratiyim-web3-mleah-bsharshet-habnuya-al-playblock)
- [Benzinga](https://www.benzinga.com/pressreleases/25/08/46858257/g-coin-is-taking-over-the-gaming-world-powering-the-shift-from-web2-to-web3-with-growing-daily-util)

### Partners

| Partner | Role | Link |
|---|---|---|
| Playnance | Ecosystem builder & token issuer | [playnance.com](https://www.playnance.com) |
| PlayBlock | Zero-gas L3 blockchain | [explorer.playblock.io](https://explorer.playblock.io) |
| CertiK | Smart contract auditor | [skynet.certik.com](https://skynet.certik.com/projects/Playnance) |

---

## Social

- Twitter / X: [@official_gcoin](https://x.com/official_gcoin?s=21)
- Telegram: [t.me/TheSharker](https://t.me/TheSharker)

---

## Legal

- [Privacy Policy](app/privacy.html) — Last updated August 2025
- [Terms and Conditions](app/terms.html) — Last updated August 2025

> **Investment Disclaimer:** Cryptocurrency investments carry significant risk and may result in loss of capital. The information on this website is for educational purposes only and should not be considered financial advice. Always conduct your own research before making investment decisions.

---

© 2025 G Coin. All Rights Reserved.
