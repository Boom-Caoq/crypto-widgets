# Coinpred widget: BTC / ETH options data (BTC / ETH 期权数据)

> Deribit options put/call ratios, notional open interest, max pain by expiry and the strikes with the most open interest.

Widget id: `options` · Live preview and configurator: https://coinpred.com/widgets/#options · All widgets: [README.md](README.md)

## Embed code (default settings)

```html
<div class="coinpred-widget" data-widget="options" data-style="summary" data-coins="BTC" data-lang="en" data-theme="light">
  <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred BTC / ETH options data</a>
</div>
<script async src="https://coinpred.com/widgets/v1.js"></script>
```

## Options

Change the data-* attributes on the div. Only these values are supported:

| Attribute | Values | Default | Notes |
|---|---|---|---|
| `data-style` | `summary` \| `expiries` \| `strikes` | `summary` | summary (Summary), expiries (Expiries), strikes (Strikes) |
| `data-coins` | `BTC` \| `ETH` | `BTC` |  |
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
    <div className="coinpred-widget" data-widget="options" data-style="summary" data-coins="BTC" data-lang="en" data-theme="light">
      <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred BTC / ETH options data</a>
    </div>
  );
}
```

### Vue / Nuxt

Put the div in the template and load the script once in onMounted; if it is already loaded call window.CoinpredWidgets.scan().

```vue
<template>
  <div class="coinpred-widget" data-widget="options" data-style="summary" data-coins="BTC" data-lang="en" data-theme="light">
    <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred BTC / ETH options data</a>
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
Add the “BTC / ETH options data” widget from coinpred.com to my site. Docs: https://coinpred.com/widgets/docs/options.md
My settings: style=summary, coins=BTC, lang=en, theme=light
```

## Data source and method

From the Deribit public API, refreshed every 10 minutes. Put/Call compares put and call open interest (or 24h volume); above 1 means more puts. Max pain is the settlement price at which option buyers collect the least for an expiry; often watched into expiry, not a forecast. Notional = open interest (in coins) × index price.

Data is for information only and is not investment advice.

---

[← All widgets](README.md) · [简体中文](../zh/options.md)
