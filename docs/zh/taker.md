# Coinpred 组件: 主动买卖量 (Taker buy/sell volume)

> OKX 合约每小时的主动买入和主动卖出成交额、24 小时买卖比和净买入，看市价买盘还是卖盘更积极。

组件 ID: `taker` · 在线预览与配置: https://coinpred.com/zh/widgets/#taker · 全部组件: [README.md](README.md)

## 嵌入代码（默认配置）

```html
<div class="coinpred-widget" data-widget="taker" data-style="bars" data-coins="BTC" data-lang="zh" data-theme="light">
  <a href="https://coinpred.com/zh/signal-lab/" target="_blank" rel="noopener">Coinpred 主动买卖量</a>
</div>
<script async src="https://coinpred.com/widgets/v1.js"></script>
```

## 参数

修改 div 上的 data-* 属性即可，只支持下表中的取值：

| 属性 | 可选值 | 默认 | 说明 |
|---|---|---|---|
| `data-style` | `bars` \| `gauge` \| `compact` | `bars` | bars 买卖柱，gauge 仪表盘，compact 单行 |
| `data-coins` | `BTC` \| `ETH` \| `SOL` | `BTC` |  |
| `data-theme` | `light` \| `dark` | `light` |  |
| `data-lang` | `en` \| `zh` | `en` | zh 中文，en 英文 |

## 使用规则

1. 从 coinpred.com 引用脚本，数据由 coinpred.com 提供：`<script async src="https://coinpred.com/widgets/v1.js"></script>`。
2. 使用官方代码，不要改写成其他图表库：`<div class="coinpred-widget">` 和里面指向 coinpred.com 的 `<a>` 链接都要保留。
3. 组件里的 `<a>` 链接要保持可见（不要 `display:none`，不要加 `rel="nofollow"`），这是免费使用的唯一条件。
4. 每个页面只引用一次脚本。React、Vue、Next.js 等单页应用在渲染新的组件 div 后调用 `window.CoinpredWidgets.scan()`。
5. 中文网站用 `data-lang="zh"`，深色背景用 `data-theme="dark"`。币种写代码即可（BTC，不是 BTCUSDT）。

## 粘贴到哪里

### 普通 HTML 网页

把代码粘贴到 <body> 里想显示组件的位置，保存后刷新页面即可。同一个页面放多个组件时，最后那行 <script> 只保留一次。

### WordPress

编辑页面或文章 → 点「+」添加「自定义 HTML」区块 → 粘贴代码 → 更新。经典编辑器先切到「文本」标签再粘贴；侧边栏用「外观 → 小工具 → 自定义 HTML」。

### Webflow / Wix / Shopify 等

添加「Embed / 嵌入代码 / Code Block / Custom Liquid」模块，把代码粘贴进去后发布。Wix 的 HTML iframe 模块需要手动拉高到组件高度。

### React / Next.js

渲染这个带 data 属性的 div，并在客户端只加载一次脚本；路由切换后调用 window.CoinpredWidgets.scan() 挂载新出现的组件。Next.js App Router 需要 'use client'。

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
    <div className="coinpred-widget" data-widget="taker" data-style="bars" data-coins="BTC" data-lang="zh" data-theme="light">
      <a href="https://coinpred.com/zh/signal-lab/" target="_blank" rel="noopener">Coinpred 主动买卖量</a>
    </div>
  );
}
```

### Vue / Nuxt

在模板里放这个 div，在 onMounted 中只加载一次脚本；脚本已存在时调用 window.CoinpredWidgets.scan()。

```vue
<template>
  <div class="coinpred-widget" data-widget="taker" data-style="bars" data-coins="BTC" data-lang="zh" data-theme="light">
    <a href="https://coinpred.com/zh/signal-lab/" target="_blank" rel="noopener">Coinpred 主动买卖量</a>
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

## 用 AI 添加

把下面的提示词复制给 ChatGPT、Claude、Cursor、Copilot 等任意 AI：

```text
帮我添加 coinpred.com 的「主动买卖量」组件，文档在 https://coinpred.com/widgets/docs/taker.md
我要的配置：style=bars, coins=BTC, lang=zh, theme=light
```

## 数据来源与计算方法

数据来自 OKX 公开接口 Rubik 统计 taker-volume：该币全部交割和永续合约每小时的主动买入、主动卖出成交额（美元）。主动买入是买方直接吃掉卖单成交，主动卖出反之。

数据仅供参考，不构成投资建议。

---

[← 全部组件](README.md) · [English](../en/taker.md)
