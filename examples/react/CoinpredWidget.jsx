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
    <div className="coinpred-widget" data-widget="chart" data-style="candle" data-coins="BTC" data-interval="1h" data-height="360" data-lang="en" data-theme="light">
      <a href="https://coinpred.com/signal-lab/" target="_blank" rel="noopener">Coinpred Candlestick chart</a>
    </div>
  );
}
