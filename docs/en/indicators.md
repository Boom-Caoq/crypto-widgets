# Coinpred widget: Technical indicator panel (技术指标面板)

> One coin’s full indicator set on one card: RSI, MACD (DIF/DEA/histogram), KDJ, Bollinger Bands, EMA 20/50/200 stack, ATR, ADX, OBV and volume, each with a state such as overbought, golden cross or bullish stack. The matrix style compares 15m, 1h, 4h and 1d side by side.

Widget id: `indicators` · Live preview and configurator: https://coinpred.com/widgets/#indicators · All widgets: [README.md](README.md)

## Embed code (default settings)

```html
<div class="coinpred-widget" data-widget="indicators" data-style="table" data-coins="BTC" data-interval="1h" data-lang="en" data-theme="light">
  <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred Technical indicator panel</a>
</div>
<script async src="https://coinpred.com/widgets/v1.js"></script>
```

## Options

Change the data-* attributes on the div. Only these values are supported:

| Attribute | Values | Default | Notes |
|---|---|---|---|
| `data-style` | `table` \| `grid` \| `matrix` | `table` | table (Table), grid (Grid), matrix (Multi-timeframe) |
| `data-coins` | free text | `BTC` | One symbol, e.g. BTC or SOL. |
| `data-interval` | `15m` \| `1h` \| `4h` \| `1d` | `1h` |  |
| `data-theme` | `light` \| `dark` | `light` |  |
| `data-lang` | `en` \| `zh` | `en` | en (English) or zh (Simplified Chinese) |

## Rules

1. Load the script from coinpred.com, which also provides the data: `<script async src="https://coinpred.com/widgets/v1.js"></script>`.
2. Use the official snippet unchanged: the `<div class="coinpred-widget">` with its `<a>` link to coinpred.com. Do not rebuild the widget with another library.
3. Keep the `<a>` link inside the div visible (no `display:none`, no `rel="nofollow"`); it is the only condition of free use.
4. Load the script once per page. In single-page apps (React, Vue, Next.js…) call `window.CoinpredWidgets.scan()` after rendering new widget divs.
5. Use `data-lang="zh"` for Simplified Chinese sites and `data-theme="dark"` on dark backgrounds. Coin symbols are plain tickers (BTC, not BTCUSDT).

## Where to paste it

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
    <div className="coinpred-widget" data-widget="indicators" data-style="table" data-coins="BTC" data-interval="1h" data-lang="en" data-theme="light">
      <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred Technical indicator panel</a>
    </div>
  );
}
```

### Vue / Nuxt

Put the div in the template and load the script once in onMounted; if it is already loaded call window.CoinpredWidgets.scan().

```vue
<template>
  <div class="coinpred-widget" data-widget="indicators" data-style="table" data-coins="BTC" data-interval="1h" data-lang="en" data-theme="light">
    <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred Technical indicator panel</a>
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

## Add it with AI

Copy this prompt into ChatGPT, Claude, Cursor, Copilot or any AI assistant:

```text
Add the “Technical indicator panel” widget from coinpred.com to my site. Docs: https://coinpred.com/widgets/docs/indicators.md
My settings: style=table, coins=BTC, interval=1h, lang=en, theme=light
```

## Data source and method

Computed from the latest 300 Binance spot candles (OKX fallback) of the chosen interval. RSI ≥70 overbought, ≤30 oversold; MACD uses DIF vs DEA and crosses in the last 3 bars, histogram = 2 × (DIF − DEA); KDJ J >100 overbought, <0 oversold; Bollinger position vs the bands; EMA 20/50/200 ordering; ATR vs its 50-bar average; ADX <20 means no clear trend; OBV change over 20 bars; volume vs the previous 20-bar average. “Overall” counts bullish vs bearish indicators. A description of states, not advice.

Data is for information only and is not investment advice.

---

[← All widgets](README.md) · [简体中文](../zh/indicators.md)
