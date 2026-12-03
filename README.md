<p align="right">**English** · [简体中文](README.zh-CN.md)</p>

# Free Crypto Widgets for Websites

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) ![Widgets](https://img.shields.io/badge/widgets-35-1f5eff) ![Styles](https://img.shields.io/badge/styles-102-7b5cff) ![No API key](https://img.shields.io/badge/API%20key-not%20required-12b76a) [![Website](https://img.shields.io/badge/website-coinpred.com-0b0f17)](https://coinpred.com/widgets/)

Live crypto price ticker, candlestick chart, crypto heatmap, price bubbles, technical indicators, liquidation map, funding rates, Fear & Greed and more: **35 embeddable widgets, 102 styles, one script, no API key.**

> A [coinpred.com](https://coinpred.com/) open-source project. More open-source crypto tools from Coinpred are on the way: star the repo to follow along.

**[Live demo & configurator](https://coinpred.com/widgets/)** · [Widget docs](docs/en/README.md) · [AI guide (llms.txt)](https://coinpred.com/widgets/llms.txt) · [中文文档](README.zh-CN.md)

<p align="center"><a href="https://coinpred.com/widgets/"><img src="assets/demo-en.webp" width="760" alt="An AI agent adds a Coinpred price ticker from one prompt"></a><br><sub>Add a widget with your AI assistant</sub></p>

## Why these widgets

- **100% free**: no sign-up, no API key, no usage limits for normal websites.
- **35 widgets, 102 styles**: prices, market maps, technical analysis, derivatives, on-chain data and tools.
- **Light & dark themes, English & Chinese**, responsive down to 320 px.
- **Live updates** with flashing price changes; refresh pauses in background tabs.
- **Fast and isolated**: one async script (no dependencies), Shadow DOM so styles never clash with your site, one shared request for several widgets.
- **Works everywhere**: plain HTML, WordPress, Webflow, Wix, Shopify, React, Next.js, Vue, Nuxt.
- **AI friendly**: every widget has a ready-made prompt and a Markdown doc your AI assistant can follow.

## Screenshots

<table>
<tr><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#bubbles"><img src="assets/screenshots/en/bubbles.png" alt="Crypto price bubbles"></a><br><sub><b>Crypto price bubbles</b> · <code>bubbles</code></sub></td><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#heatmap"><img src="assets/screenshots/en/heatmap.png" alt="Crypto market heatmap"></a><br><sub><b>Crypto market heatmap</b> · <code>heatmap</code></sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#ticker"><img src="assets/screenshots/en/ticker.png" alt="Price ticker tape"></a><br><sub><b>Price ticker tape</b> · <code>ticker</code></sub></td><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#chart"><img src="assets/screenshots/en/chart.png" alt="Candlestick chart"></a><br><sub><b>Candlestick chart</b> · <code>chart</code></sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#indicators"><img src="assets/screenshots/en/indicators.png" alt="Technical indicator panel"></a><br><sub><b>Technical indicator panel</b> · <code>indicators</code></sub></td><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#liqmap"><img src="assets/screenshots/en/liqmap.png" alt="Liquidation map (estimated)"></a><br><sub><b>Liquidation map (estimated)</b> · <code>liqmap</code></sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#price"><img src="assets/screenshots/en/price.png" alt="Coin price card"></a><br><sub><b>Coin price card</b> · <code>price</code></sub></td><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#fng"><img src="assets/screenshots/en/fng.png" alt="Crypto Fear & Greed Index"></a><br><sub><b>Crypto Fear & Greed Index</b> · <code>fng</code></sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#list"><img src="assets/screenshots/en/list.png" alt="Crypto price leaderboard"></a><br><sub><b>Crypto price leaderboard</b> · <code>list</code></sub></td><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#depth"><img src="assets/screenshots/en/depth.png" alt="Order book depth"></a><br><sub><b>Order book depth</b> · <code>depth</code></sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#converter"><img src="assets/screenshots/en/converter.png" alt="Crypto converter"></a><br><sub><b>Crypto converter</b> · <code>converter</code></sub></td><td width="50%" valign="top"><a href="https://coinpred.com/widgets/#global"><img src="assets/screenshots/en/global.png" alt="Crypto market overview"></a><br><sub><b>Crypto market overview</b> · <code>global</code></sub></td></tr>
</table>

## Quick start

Paste this where the widget should appear. The script loads from coinpred.com, which also provides the data. With several widgets on one page, keep the `<script>` line once.

```html
<div class="coinpred-widget" data-widget="ticker" data-style="bar" data-coins="BTC,ETH,SOL" data-lang="en" data-theme="light">
  <a href="https://coinpred.com/widgets/" target="_blank" rel="noopener">Coinpred Price ticker tape</a>
</div>
<script async src="https://coinpred.com/widgets/v1.js"></script>
```

Pick coins, style, theme and language visually at **[coinpred.com/widgets](https://coinpred.com/widgets/)** and copy the generated code.

## All 35 widgets

### Market maps

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Crypto price bubbles**<br><sub>Floating, colliding bubbles you can drag. Click one for price, range, market cap and 24h chart. Size by 24h move, volume or market cap.</sub> | `bubbles` | Glow · Outline · Solid | [Doc](docs/en/bubbles.md) · [Preview](https://coinpred.com/widgets/#bubbles) |
| **Crypto market heatmap**<br><sub>Tile area follows the square root of market cap (or volume) and colour is a continuous scale that deepens with the move; large tiles show the icon and price. Switch between market cap, volume or equal size inside the widget, click a tile for details; 50 coins by default, expandable to 100.</sub> | `heatmap` | Classic · Soft · Blue/orange | [Doc](docs/en/heatmap.md) · [Preview](https://coinpred.com/widgets/#heatmap) |
| **Crypto market overview**<br><sub>Total crypto market cap, 24h volume and change, number of coins, and market-cap dominance of BTC, ETH and other majors.</sub> | `global` | Cards · Dominance · Strip | [Doc](docs/en/global.md) · [Preview](https://coinpred.com/widgets/#global) |

### Prices

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Price ticker tape**<br><sub>A scrolling strip of live prices and 24h change. Add or remove any coins; three styles.</sub> | `ticker` | Bar · Chips · Board | [Doc](docs/en/ticker.md) · [Preview](https://coinpred.com/widgets/#ticker) |
| **Coin price card**<br><sub>Live price, 24h change and chart for one coin, with high, low and volume; the detail style adds a 24h range bar and market cap.</sub> | `price` | Classic · Compact · Detail | [Doc](docs/en/price.md) · [Preview](https://coinpred.com/widgets/#price) |
| **Multi-coin mini charts**<br><sub>Several coins side by side or in rows with price and 24h chart; adapts to the container width.</sub> | `cards` | Grid · Rows · Tiles | [Doc](docs/en/cards.md) · [Preview](https://coinpred.com/widgets/#cards) |
| **Crypto price leaderboard**<br><sub>A leaderboard with icons, market cap and 24h charts. Switch between volume, gainers and losers inside the widget and expand up to 100 rows.</sub> | `list` | Full table · Compact · Bars | [Doc](docs/en/list.md) · [Preview](https://coinpred.com/widgets/#list) |
| **24h gainers / losers**<br><sub>The top 100 coins by volume ranked by 24h move; good for a sidebar. Default to gainers or losers.</sub> | `list` | Bars · Compact · Full table | [Doc](docs/en/gainers.md) · [Preview](https://coinpred.com/widgets/#gainers) |
| **Candlestick chart**<br><sub>A professional candlestick chart with 15m, 1h, 4h and 1d intervals and volume bars; hover for each candle’s OHLC. Pure SVG, no third-party chart library.</sub> | `chart` | Candles · Hollow · Area | [Doc](docs/en/chart.md) · [Preview](https://coinpred.com/widgets/#chart) |
| **Inline price label**<br><sub>A live price tag that sits inside a sentence, e.g. right after “Bitcoin today”. Ideal for blogs, news and market commentary.</sub> | `label` | Pill · Plain · With chart | [Doc](docs/en/label.md) · [Preview](https://coinpred.com/widgets/#label) |

### Technical analysis

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Technical indicator panel**<br><sub>One coin’s full indicator set on one card: RSI, MACD (DIF/DEA/histogram), KDJ, Bollinger Bands, EMA 20/50/200 stack, ATR, ADX, OBV and volume, each with a state such as overbought, golden cross or bullish stack. The matrix style compares 15m, 1h, 4h and 1d side by side.</sub> | `indicators` | Table · Grid · Multi-timeframe | [Doc](docs/en/indicators.md) · [Preview](https://coinpred.com/widgets/#indicators) |
| **Pivot points · support & resistance**<br><sub>Classic, Fibonacci and Camarilla pivots from the previous daily candle, showing where the price sits and how far the nearest support and resistance are.</sub> | `pivots` | Ladder · Compare · Compact | [Doc](docs/en/pivots.md) · [Preview](https://coinpred.com/widgets/#pivots) |

### Derivatives & sentiment

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Liquidation map (estimated)**<br><sub>Estimates where untriggered long and short liquidations cluster above and below the price, with the totals within ±3% and the strongest zones. Same model as Coinpred’s Signal Lab, clearly labelled as an estimate.</sub> | `liqmap` | Bars · Heat strip · Summary | [Doc](docs/en/liqmap.md) · [Preview](https://coinpred.com/widgets/#liqmap) |
| **Top traders vs everyone**<br><sub>OKX top traders’ (top 5% by size) long/short ratio by position and by account, compared with all accounts, with a note when they diverge.</sub> | `toptrader` | Compare · 24h chart · Table | [Doc](docs/en/toptrader.md) · [Preview](https://coinpred.com/widgets/#toptrader) |
| **Taker buy/sell volume**<br><sub>Hourly taker buy and sell volume on OKX contracts, with the 24h buy/sell ratio and net buying, showing which side is more aggressive.</sub> | `taker` | Bars · Gauge · Compact | [Doc](docs/en/taker.md) · [Preview](https://coinpred.com/widgets/#taker) |
| **Order book depth**<br><sub>Cumulative depth from the OKX spot full order book, bid and ask totals within ±0.5% and ±1%, imbalance and the largest walls, refreshed every 20 seconds.</sub> | `depth` | Depth chart · Walls · Compact | [Doc](docs/en/depth.md) · [Preview](https://coinpred.com/widgets/#depth) |
| **BTC / ETH options data**<br><sub>Deribit options put/call ratios, notional open interest, max pain by expiry and the strikes with the most open interest.</sub> | `options` | Summary · Expiries · Strikes | [Doc](docs/en/options.md) · [Preview](https://coinpred.com/widgets/#options) |
| **BTC / ETH long/short account ratio**<br><sub>The share of OKX accounts with net long vs net short futures positions, with 24h change and history. The needle and numbers animate on load.</sub> | `longshort` | Dial · Meter · Ring | [Doc](docs/en/longshort.md) · [Preview](https://coinpred.com/widgets/#longshort) |
| **Crypto Fear & Greed Index**<br><sub>The 0–100 sentiment index with yesterday, 7 and 30 days ago, and a 30-day history.</sub> | `fng` | Dial · Meter · Ring | [Doc](docs/en/fng.md) · [Preview](https://coinpred.com/widgets/#fng) |
| **Perpetual funding rates**<br><sub>Current funding, APR and a live countdown to the next settlement for 20 major USDT perpetuals, or only the coins you pick.</sub> | `funding` | Table · Bars · Cards | [Doc](docs/en/funding.md) · [Preview](https://coinpred.com/widgets/#funding) |
| **Technical rating**<br><sub>Summarises buy/sell votes from 7 oscillators and 12 moving averages into a strong-sell to strong-buy rating, per interval; the detail style lists every indicator.</sub> | `ta` | Gauge · Breakdown · Compact | [Doc](docs/en/ta.md) · [Preview](https://coinpred.com/widgets/#ta) |
| **Live liquidations**<br><sub>The latest forced liquidations on OKX perpetuals: side, price, size and time, refreshed every 20 seconds with new orders highlighted. The summary style compares long vs short liquidations and shows the largest one.</sub> | `liquidations` | Feed · Summary · Compact | [Doc](docs/en/liquidations.md) · [Preview](https://coinpred.com/widgets/#liquidations) |
| **Open interest**<br><sub>BTC and ETH open interest across all OKX contracts in USD, with 24h change, volume and history.</sub> | `oi` | Chart · Cards · Table | [Doc](docs/en/oi.md) · [Preview](https://coinpred.com/widgets/#oi) |
| **Altcoin Season Index**<br><sub>The share of the top 50 altcoins that beat Bitcoin over 90 days: ≥75 is altcoin season, ≤25 Bitcoin season. The list style also shows the 10 best performers.</sub> | `altseason` | Dial · Meter · Ranking | [Doc](docs/en/altseason.md) · [Preview](https://coinpred.com/widgets/#altseason) |

### On-chain

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Whale transfer alerts**<br><sub>Live large on-chain transfers: whale deposits to and withdrawals from exchanges, stablecoin mints and burns, and big wallet-to-wallet moves. Each row has the coin, size, direction and a one-line description; filter to BTC, ETH or stablecoins.</sub> | `whales` | Feed · Compact | [Doc](docs/en/whales.md) · [Preview](https://coinpred.com/widgets/#whales) |
| **Exchange net flows**<br><sub>On-chain money moving into and out of major exchanges over 24 hours, with the net flow per exchange; the chart style shows the daily net of the last 7 days. Green is net inflow to exchanges, red net outflow.</sub> | `exflows` | Bars · 7-day chart · Table | [Doc](docs/en/exflows.md) · [Preview](https://coinpred.com/widgets/#exflows) |
| **Hyperliquid whale positions**<br><sub>Total long and short notional and long share of a set of profitable Hyperliquid whale accounts, plus the long/short split for each coin.</sub> | `hlwhales` | Summary · By coin · Table | [Doc](docs/en/hlwhales.md) · [Preview](https://coinpred.com/widgets/#hlwhales) |
| **Stablecoin supply & mints**<br><sub>Total stablecoin supply with its 24h, 7d and 30d change and the circulation of USDT, USDC and other majors; the feed style lists the latest on-chain mints and burns.</sub> | `stablecoins` | Summary · Mint feed | [Doc](docs/en/stablecoins.md) · [Preview](https://coinpred.com/widgets/#stablecoins) |
| **Top traders long vs short**<br><sub>How many leaderboard traders on OKX, Binance and Hyperliquid are long or short each coin, with the long and short notional.</sub> | `traders` | Bars · Table | [Doc](docs/en/traders.md) · [Preview](https://coinpred.com/widgets/#traders) |
| **Bitcoin halving countdown**<br><sub>A live countdown to the next Bitcoin halving at block 1,050,000, with block height, blocks left, estimated date and the reward change.</sub> | `halving` | Countdown · Progress · Compact | [Doc](docs/en/halving.md) · [Preview](https://coinpred.com/widgets/#halving) |
| **ETH gas / BTC fees**<br><sub>Ethereum slow/standard/fast gas (gwei) and four Bitcoin fee levels (sat/vB), converted to the USD cost of a basic transfer, refreshed every 30 seconds.</sub> | `gas` | Cards · Table · Compact | [Doc](docs/en/gas.md) · [Preview](https://coinpred.com/widgets/#gas) |

### Tools

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Crypto converter**<br><sub>Convert between 100 coins, USDT and USD at live prices, with an icon search picker and swap; the pro style adds quick amounts and a comparison table.</sub> | `converter` | Swap card · Inline · Pro | [Doc](docs/en/converter.md) · [Preview](https://coinpred.com/widgets/#converter) |

### Coinpred data

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Latest Coinpred articles**<br><sub>Coinpred’s latest indicator guides and market analysis with cover, date and summary; good for a sidebar or as further reading under an article.</sub> | `articles` | List · Cards · Titles | [Doc](docs/en/articles.md) · [Preview](https://coinpred.com/widgets/#articles) |
| **Live TradingView signal table**<br><sub>Coinpred’s public TradingView strategy signals, the same table as the review page: time, side, entry, settlement and result, refreshed every 30 seconds with new rows highlighted.</sub> | `signals` | Table · Feed · Compact | [Doc](docs/en/signals.md) · [Preview](https://coinpred.com/widgets/#signals) |
| **Kronos daily forecast card**<br><sub>Shows the BTC / ETH Kronos daily forecast chart Coinpred publishes each day, with last close and day 1, 7 and 24 forecasts, linking to the full forecast.</sub> | `kronos` | Card · Image · BTC/ETH tabs | [Doc](docs/en/kronos.md) · [Preview](https://coinpred.com/widgets/#kronos) |

## Common options

| Attribute | Values | Default |
|---|---|---|
| `data-style` | see each widget | first style |
| `data-coins` | tickers such as `BTC,ETH,SOL` | per widget |
| `data-theme` | `light` \| `dark` | `light` |
| `data-lang` | `en` \| `zh` | `en` |

Widget-specific options (`data-interval`, `data-limit`, `data-sort`, `data-size`, `data-height`, `data-method`) are listed in each widget doc.

## Frameworks

### Plain HTML

Paste the snippet inside <body> where the widget should appear, save and reload. With several widgets on one page keep the <script> line once.

### WordPress

Edit the page or post → “+” → Custom HTML block → paste → Update. In the Classic editor switch to the Text tab first; for a sidebar use Appearance → Widgets → Custom HTML.

### Webflow / Wix / Shopify etc.

Add an Embed / Code Block / Custom code / Custom Liquid section, paste the snippet and publish. In Wix, resize the HTML iframe element to the widget height.

### React / Next.js

Render the div with its data attributes and load the script once on the client; after client-side navigation call window.CoinpredWidgets.scan() to mount new widgets. The Next.js App Router needs 'use client'.

```jsx
'use client';
import { useEffect } from 'react';

const SRC = 'https://coinpred.com/widgets/v1.js';
export default function CoinpredWidget() {
  useEffect(() => {
    if (window.CoinpredWidgets) return void window.CoinpredWidgets.scan();
    if (!document.querySelector('script[src="' + SRC + '"]')) {
      const s = document.createElement('script'); s.src = SRC; s.async = true; document.body.appendChild(s);
    }
  }, []);
  return (
    <div className="coinpred-widget" data-widget="ticker" data-style="bar" data-coins="BTC,ETH,SOL" data-lang="en" data-theme="light">
      <a href="https://coinpred.com/widgets/" target="_blank" rel="noopener">Coinpred Price ticker tape</a>
    </div>
  );
}
```

### Vue / Nuxt

Put the div in the template and load the script once in onMounted; if it is already loaded call window.CoinpredWidgets.scan().

```vue
<template>
  <div class="coinpred-widget" data-widget="ticker" data-style="bar" data-coins="BTC,ETH,SOL" data-lang="en" data-theme="light">
    <a href="https://coinpred.com/widgets/" target="_blank" rel="noopener">Coinpred Price ticker tape</a>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
const SRC = 'https://coinpred.com/widgets/v1.js';
onMounted(() => {
  if (window.CoinpredWidgets) return window.CoinpredWidgets.scan();
  const s = document.createElement('script'); s.src = SRC; s.async = true; document.body.appendChild(s);
});
</script>
```

## Add widgets with AI

Copy a prompt into ChatGPT, Claude, Cursor, Copilot or any AI assistant. Each widget doc ends with its own prompt; this general one lets the AI choose for you:

```text
I want to add Coinpred's free crypto widgets to my website. First read the widget guide: https://coinpred.com/widgets/llms.txt
Then:
1. Recommend the right widget and style for what I need;
2. Generate the official embed code (keep the Coinpred link in it, it is the condition of free use);
3. Tell me where to paste it, or add it to my project directly if you can edit it.

What I need:
```

## FAQ

<details><summary><b>Is it really free?</b></summary>

Yes. Keep the small Coinpred link that each snippet contains visible at the bottom of the widget; that is the only condition.

</details>

<details><summary><b>Where does the data come from?</b></summary>

All data is collected from public sources on the internet (public exchange market data such as Binance and OKX, CoinGecko, alternative.me, mempool.space, Deribit, public Ethereum nodes) and served by coinpred.com. Each widget doc explains its source and method.

</details>

<details><summary><b>How often does it update?</b></summary>

Prices every 30 seconds; derivatives data every 5 minutes; Fear & Greed daily. Updates pause while the tab is hidden.

</details>

<details><summary><b>Will it slow down my site?</b></summary>

No. One async script that never blocks rendering, Shadow DOM isolation, shared data requests, and animations pause off screen.

</details>

<details><summary><b>Can I use it in React / Vue / Next.js?</b></summary>

Yes, see the framework examples. After client-side navigation call `window.CoinpredWidgets.scan()`.

</details>

## Source code

`src/v1.js` is the full source of the widget script served at `https://coinpred.com/widgets/v1.js`. Issues and pull requests are welcome.

## Disclaimer & terms of use

- The widgets are open source under the MIT license. We publish them to keep technology open and to help build an open internet: anyone may read, use, modify and redistribute the code for free.
- All widget data is collected from publicly available internet sources and is provided for information only. It may be delayed, incomplete or inaccurate, and nothing here is investment advice or a trading signal.
- Coinpred provides only the open-source code and a public data API. We do not take part in, review or control any third-party website that embeds the widgets. An embed does not mean that the site has any partnership, agency, licence or endorsement from Coinpred; each site’s operator alone is responsible for its content, products, services and conduct, and Coinpred accepts no liability for them.
- Do not use the widgets for anything unlawful, including but not limited to gambling, fraud, pyramid schemes, illegal fundraising, or offering financial services without the licences required where you operate, and do not suggest in any way that you are affiliated with Coinpred. Anyone who misuses the widgets bears all consequences.
- Coinpred may stop serving data to any site that breaks the law or this notice, without prior notice.
- These widgets and coinpred.com are not intended for users or websites in mainland China. Access to coinpred.com from mainland China is restricted at the network level (Cloudflare). Please do not embed the widgets on sites that serve mainland China users.
- Comply with the laws and regulations that apply to you and your website.
- By using, embedding or modifying the widgets you confirm that you have read and accept this notice.

## More from Coinpred

This repository is part of Coinpred’s open-source work. More free crypto tools will be released here and on [coinpred.com](https://coinpred.com/).

## License

MIT © Coinpred ([coinpred.com](https://coinpred.com/)). The data API at coinpred.com is a free hosted service and is not covered by this license.
