<template>
  <div class="coinpred-widget" data-widget="chart" data-style="candle" data-coins="BTC" data-interval="1h" data-height="360" data-lang="en" data-theme="light">
    <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred Candlestick chart</a>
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
