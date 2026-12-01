# Coinpred widget: Crypto market heatmap (加密货币市场热力图)

> Tile area follows the square root of market cap (or volume) and colour is a continuous scale that deepens with the move; large tiles show the icon and price. Switch between market cap, volume or equal size inside the widget, click a tile for details; 50 coins by default, expandable to 100.

Widget id: `heatmap` · Live preview and configurator: https://coinpred.com/widgets/#heatmap · All widgets: [README.md](README.md)

## Embed code (default settings)

```html
<div class="coinpred-widget" data-widget="heatmap" data-style="classic" data-size="mcap" data-limit="50" data-height="480" data-lang="en" data-theme="light">
  <a href="https://coinpred.com/widgets/" target="_blank" rel="noopener">Coinpred Crypto market heatmap</a>
</div>
<script async src="https://coinpred.com/widgets/v1.js"></script>
```

## Options

Change the data-* attributes on the div. Only these values are supported:

| Attribute | Values | Default | Notes |
|---|---|---|---|
| `data-style` | `classic` \| `soft` \| `mono` | `classic` | classic (Classic), soft (Soft), mono (Blue/orange) |
| `data-size` | `mcap` \| `vol` \| `eq` | `mcap` | mcap (market cap), vol (volume) or eq (equal) |
| `data-limit` | `50` \| `80` \| `100` | `50` |  |
| `data-height` | `360` \| `480` \| `600` | `480` | Any pixel value from 240 to 900 also works |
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
    <div className="coinpred-widget" data-widget="heatmap" data-style="classic" data-size="mcap" data-limit="50" data-height="480" data-lang="en" data-theme="light">
      <a href="https://coinpred.com/widgets/" target="_blank" rel="noopener">Coinpred Crypto market heatmap</a>
    </div>
  );
}
```

### Vue / Nuxt

Put the div in the template and load the script once in onMounted; if it is already loaded call window.CoinpredWidgets.scan().

```vue
<template>
  <div class="coinpred-widget" data-widget="heatmap" data-style="classic" data-size="mcap" data-limit="50" data-height="480" data-lang="en" data-theme="light">
    <a href="https://coinpred.com/widgets/" target="_blank" rel="noopener">Coinpred Crypto market heatmap</a>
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
Add the “Crypto market heatmap” widget from coinpred.com to my site. Docs: https://coinpred.com/widgets/docs/heatmap.md
My settings: style=classic, size=mcap, limit=50, height=480, lang=en, theme=light
```

## Data source and method

Spot price and 24h change from Binance (OKX fallback); market cap = CoinGecko circulating supply × live price. Area follows the square root of market cap (or volume): BTC is about six times ETH, so a linear scale would give it half the map, while the square root keeps the order and leaves room for the rest; “Equal” gives every coin the same area. Colour is a continuous scale, deeper red for bigger falls and deeper green for bigger gains, saturating at ±5%; only an exactly flat coin is neutral.

Data is for information only and is not investment advice.

---

[← All widgets](README.md) · [简体中文](../zh/heatmap.md)
