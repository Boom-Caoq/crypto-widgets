# Coinpred 组件: BTC / ETH 合约多空账户比 (BTC / ETH long/short account ratio)

> OKX 合约市场中持有净多头与净空头仓位的账户比例，附 24 小时变化和走势。首次加载有指针转动和数字滚动动画。

组件 ID: `longshort` · 在线预览与配置: https://coinpred.com/zh/widgets/#longshort · 全部组件: [README.md](README.md)

## 嵌入代码（默认配置）

```html
<div class="coinpred-widget" data-widget="longshort" data-style="dial" data-coins="BTC,ETH" data-lang="zh" data-theme="light">
  <a href="https://coinpred.com/zh/signal-lab/" target="_blank" rel="noopener">Coinpred BTC / ETH 合约多空账户比</a>
</div>
<script async src="https://coinpred.com/widgets/v1.js"></script>
```

## 参数

修改 div 上的 data-* 属性即可，只支持下表中的取值：

| 属性 | 可选值 | 默认 | 说明 |
|---|---|---|---|
| `data-style` | `dial` \| `meter` \| `ring` | `dial` | dial 仪表盘，meter 刻度条，ring 圆环 |
| `data-coins` | `BTC,ETH` \| `BTC` \| `ETH` | `BTC,ETH` |  |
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
    <div className="coinpred-widget" data-widget="longshort" data-style="dial" data-coins="BTC,ETH" data-lang="zh" data-theme="light">
      <a href="https://coinpred.com/zh/signal-lab/" target="_blank" rel="noopener">Coinpred BTC / ETH 合约多空账户比</a>
    </div>
  );
}
```

### Vue / Nuxt

在模板里放这个 div，在 onMounted 中只加载一次脚本；脚本已存在时调用 window.CoinpredWidgets.scan()。

```vue
<template>
  <div class="coinpred-widget" data-widget="longshort" data-style="dial" data-coins="BTC,ETH" data-lang="zh" data-theme="light">
    <a href="https://coinpred.com/zh/signal-lab/" target="_blank" rel="noopener">Coinpred BTC / ETH 合约多空账户比</a>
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
帮我添加 coinpred.com 的「BTC / ETH 合约多空账户比」组件，文档在 https://coinpred.com/widgets/docs/longshort.md
我要的配置：style=dial, coins=BTC,ETH, lang=zh, theme=light
```

## 数据来源与计算方法

数据来自 OKX 公开接口 Rubik 统计（long-short-account-ratio），每小时一个点：在 OKX 持有该币交割合约和永续合约仓位的账户中，净多头账户数 ÷ 净空头账户数，多头占比 = 比值 ÷（1 + 比值）。它是持仓人数结构，不是模型预测，没有置信度；按账户数统计、不按仓位金额，只覆盖 OKX。比例极端时常被当作反向参考，但不能单独作为交易信号。

数据仅供参考，不构成投资建议。

---

[← 全部组件](README.md) · [English](../en/longshort.md)
