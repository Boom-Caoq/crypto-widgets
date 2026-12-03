# Coinpred crypto widgets — documentation

Every widget with its options, embed code, framework setup, AI prompt and data method. Live configurator: https://coinpred.com/widgets/

[← README](../../README.md) · [简体中文](../zh/README.md)

### Market maps

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Crypto price bubbles**<br><sub>Floating, colliding bubbles you can drag. Click one for price, range, market cap and 24h chart. Size by 24h move, volume or market cap.</sub> | `bubbles` | Glow · Outline · Solid | [Doc](bubbles.md) · [Preview](https://coinpred.com/widgets/#bubbles) |
| **Crypto market heatmap**<br><sub>Tile area follows the square root of market cap (or volume) and colour is a continuous scale that deepens with the move; large tiles show the icon and price. Switch between market cap, volume or equal size inside the widget, click a tile for details; 50 coins by default, expandable to 100.</sub> | `heatmap` | Classic · Soft · Blue/orange | [Doc](heatmap.md) · [Preview](https://coinpred.com/widgets/#heatmap) |
| **Crypto market overview**<br><sub>Total crypto market cap, 24h volume and change, number of coins, and market-cap dominance of BTC, ETH and other majors.</sub> | `global` | Cards · Dominance · Strip | [Doc](global.md) · [Preview](https://coinpred.com/widgets/#global) |

### Prices

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Price ticker tape**<br><sub>A scrolling strip of live prices and 24h change. Add or remove any coins; three styles.</sub> | `ticker` | Bar · Chips · Board | [Doc](ticker.md) · [Preview](https://coinpred.com/widgets/#ticker) |
| **Coin price card**<br><sub>Live price, 24h change and chart for one coin, with high, low and volume; the detail style adds a 24h range bar and market cap.</sub> | `price` | Classic · Compact · Detail | [Doc](price.md) · [Preview](https://coinpred.com/widgets/#price) |
| **Multi-coin mini charts**<br><sub>Several coins side by side or in rows with price and 24h chart; adapts to the container width.</sub> | `cards` | Grid · Rows · Tiles | [Doc](cards.md) · [Preview](https://coinpred.com/widgets/#cards) |
| **Crypto price leaderboard**<br><sub>A leaderboard with icons, market cap and 24h charts. Switch between volume, gainers and losers inside the widget and expand up to 100 rows.</sub> | `list` | Full table · Compact · Bars | [Doc](list.md) · [Preview](https://coinpred.com/widgets/#list) |
| **24h gainers / losers**<br><sub>The top 100 coins by volume ranked by 24h move; good for a sidebar. Default to gainers or losers.</sub> | `list` | Bars · Compact · Full table | [Doc](gainers.md) · [Preview](https://coinpred.com/widgets/#gainers) |
| **Candlestick chart**<br><sub>A professional candlestick chart with 15m, 1h, 4h and 1d intervals and volume bars; hover for each candle’s OHLC. Pure SVG, no third-party chart library.</sub> | `chart` | Candles · Hollow · Area | [Doc](chart.md) · [Preview](https://coinpred.com/widgets/#chart) |
| **Inline price label**<br><sub>A live price tag that sits inside a sentence, e.g. right after “Bitcoin today”. Ideal for blogs, news and market commentary.</sub> | `label` | Pill · Plain · With chart | [Doc](label.md) · [Preview](https://coinpred.com/widgets/#label) |

### Technical analysis

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Technical indicator panel**<br><sub>One coin’s full indicator set on one card: RSI, MACD (DIF/DEA/histogram), KDJ, Bollinger Bands, EMA 20/50/200 stack, ATR, ADX, OBV and volume, each with a state such as overbought, golden cross or bullish stack. The matrix style compares 15m, 1h, 4h and 1d side by side.</sub> | `indicators` | Table · Grid · Multi-timeframe | [Doc](indicators.md) · [Preview](https://coinpred.com/widgets/#indicators) |
| **Pivot points · support & resistance**<br><sub>Classic, Fibonacci and Camarilla pivots from the previous daily candle, showing where the price sits and how far the nearest support and resistance are.</sub> | `pivots` | Ladder · Compare · Compact | [Doc](pivots.md) · [Preview](https://coinpred.com/widgets/#pivots) |

### Derivatives & sentiment

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Liquidation map (estimated)**<br><sub>Estimates where untriggered long and short liquidations cluster above and below the price, with the totals within ±3% and the strongest zones. Same model as Coinpred’s Signal Lab, clearly labelled as an estimate.</sub> | `liqmap` | Bars · Heat strip · Summary | [Doc](liqmap.md) · [Preview](https://coinpred.com/widgets/#liqmap) |
| **Top traders vs everyone**<br><sub>OKX top traders’ (top 5% by size) long/short ratio by position and by account, compared with all accounts, with a note when they diverge.</sub> | `toptrader` | Compare · 24h chart · Table | [Doc](toptrader.md) · [Preview](https://coinpred.com/widgets/#toptrader) |
| **Taker buy/sell volume**<br><sub>Hourly taker buy and sell volume on OKX contracts, with the 24h buy/sell ratio and net buying, showing which side is more aggressive.</sub> | `taker` | Bars · Gauge · Compact | [Doc](taker.md) · [Preview](https://coinpred.com/widgets/#taker) |
| **Order book depth**<br><sub>Cumulative depth from the OKX spot full order book, bid and ask totals within ±0.5% and ±1%, imbalance and the largest walls, refreshed every 20 seconds.</sub> | `depth` | Depth chart · Walls · Compact | [Doc](depth.md) · [Preview](https://coinpred.com/widgets/#depth) |
| **BTC / ETH options data**<br><sub>Deribit options put/call ratios, notional open interest, max pain by expiry and the strikes with the most open interest.</sub> | `options` | Summary · Expiries · Strikes | [Doc](options.md) · [Preview](https://coinpred.com/widgets/#options) |
| **BTC / ETH long/short account ratio**<br><sub>The share of OKX accounts with net long vs net short futures positions, with 24h change and history. The needle and numbers animate on load.</sub> | `longshort` | Dial · Meter · Ring | [Doc](longshort.md) · [Preview](https://coinpred.com/widgets/#longshort) |
| **Crypto Fear & Greed Index**<br><sub>The 0–100 sentiment index with yesterday, 7 and 30 days ago, and a 30-day history.</sub> | `fng` | Dial · Meter · Ring | [Doc](fng.md) · [Preview](https://coinpred.com/widgets/#fng) |
| **Perpetual funding rates**<br><sub>Current funding, APR and a live countdown to the next settlement for 20 major USDT perpetuals, or only the coins you pick.</sub> | `funding` | Table · Bars · Cards | [Doc](funding.md) · [Preview](https://coinpred.com/widgets/#funding) |
| **Technical rating**<br><sub>Summarises buy/sell votes from 7 oscillators and 12 moving averages into a strong-sell to strong-buy rating, per interval; the detail style lists every indicator.</sub> | `ta` | Gauge · Breakdown · Compact | [Doc](ta.md) · [Preview](https://coinpred.com/widgets/#ta) |
| **Live liquidations**<br><sub>The latest forced liquidations on OKX perpetuals: side, price, size and time, refreshed every 20 seconds with new orders highlighted. The summary style compares long vs short liquidations and shows the largest one.</sub> | `liquidations` | Feed · Summary · Compact | [Doc](liquidations.md) · [Preview](https://coinpred.com/widgets/#liquidations) |
| **Open interest**<br><sub>BTC and ETH open interest across all OKX contracts in USD, with 24h change, volume and history.</sub> | `oi` | Chart · Cards · Table | [Doc](oi.md) · [Preview](https://coinpred.com/widgets/#oi) |
| **Altcoin Season Index**<br><sub>The share of the top 50 altcoins that beat Bitcoin over 90 days: ≥75 is altcoin season, ≤25 Bitcoin season. The list style also shows the 10 best performers.</sub> | `altseason` | Dial · Meter · Ranking | [Doc](altseason.md) · [Preview](https://coinpred.com/widgets/#altseason) |

### On-chain

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Whale transfer alerts**<br><sub>Live large on-chain transfers: whale deposits to and withdrawals from exchanges, stablecoin mints and burns, and big wallet-to-wallet moves. Each row has the coin, size, direction and a one-line description; filter to BTC, ETH or stablecoins.</sub> | `whales` | Feed · Compact | [Doc](whales.md) · [Preview](https://coinpred.com/widgets/#whales) |
| **Exchange net flows**<br><sub>On-chain money moving into and out of major exchanges over 24 hours, with the net flow per exchange; the chart style shows the daily net of the last 7 days. Green is net inflow to exchanges, red net outflow.</sub> | `exflows` | Bars · 7-day chart · Table | [Doc](exflows.md) · [Preview](https://coinpred.com/widgets/#exflows) |
| **Hyperliquid whale positions**<br><sub>Total long and short notional and long share of a set of profitable Hyperliquid whale accounts, plus the long/short split for each coin.</sub> | `hlwhales` | Summary · By coin · Table | [Doc](hlwhales.md) · [Preview](https://coinpred.com/widgets/#hlwhales) |
| **Stablecoin supply & mints**<br><sub>Total stablecoin supply with its 24h, 7d and 30d change and the circulation of USDT, USDC and other majors; the feed style lists the latest on-chain mints and burns.</sub> | `stablecoins` | Summary · Mint feed | [Doc](stablecoins.md) · [Preview](https://coinpred.com/widgets/#stablecoins) |
| **Top traders long vs short**<br><sub>How many leaderboard traders on OKX, Binance and Hyperliquid are long or short each coin, with the long and short notional.</sub> | `traders` | Bars · Table | [Doc](traders.md) · [Preview](https://coinpred.com/widgets/#traders) |
| **Bitcoin halving countdown**<br><sub>A live countdown to the next Bitcoin halving at block 1,050,000, with block height, blocks left, estimated date and the reward change.</sub> | `halving` | Countdown · Progress · Compact | [Doc](halving.md) · [Preview](https://coinpred.com/widgets/#halving) |
| **ETH gas / BTC fees**<br><sub>Ethereum slow/standard/fast gas (gwei) and four Bitcoin fee levels (sat/vB), converted to the USD cost of a basic transfer, refreshed every 30 seconds.</sub> | `gas` | Cards · Table · Compact | [Doc](gas.md) · [Preview](https://coinpred.com/widgets/#gas) |

### Tools

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Crypto converter**<br><sub>Convert between 100 coins, USDT and USD at live prices, with an icon search picker and swap; the pro style adds quick amounts and a comparison table.</sub> | `converter` | Swap card · Inline · Pro | [Doc](converter.md) · [Preview](https://coinpred.com/widgets/#converter) |

### Coinpred data

| Widget | `data-widget` | Styles | Docs |
|---|---|---|---|
| **Latest Coinpred articles**<br><sub>Coinpred’s latest indicator guides and market analysis with cover, date and summary; good for a sidebar or as further reading under an article.</sub> | `articles` | List · Cards · Titles | [Doc](articles.md) · [Preview](https://coinpred.com/widgets/#articles) |
| **Live TradingView signal table**<br><sub>Coinpred’s public TradingView strategy signals, the same table as the review page: time, side, entry, settlement and result, refreshed every 30 seconds with new rows highlighted.</sub> | `signals` | Table · Feed · Compact | [Doc](signals.md) · [Preview](https://coinpred.com/widgets/#signals) |
| **Kronos daily forecast card**<br><sub>Shows the BTC / ETH Kronos daily forecast chart Coinpred publishes each day, with last close and day 1, 7 and 24 forecasts, linking to the full forecast.</sub> | `kronos` | Card · Image · BTC/ETH tabs | [Doc](kronos.md) · [Preview](https://coinpred.com/widgets/#kronos) |

## Disclaimer & terms of use

- The widgets are open source under the MIT license. We publish them to keep technology open and to help build an open internet: anyone may read, use, modify and redistribute the code for free.
- All widget data is collected from publicly available internet sources and is provided for information only. It may be delayed, incomplete or inaccurate, and nothing here is investment advice or a trading signal.
- Coinpred provides only the open-source code and a public data API. We do not take part in, review or control any third-party website that embeds the widgets. An embed does not mean that the site has any partnership, agency, licence or endorsement from Coinpred; each site’s operator alone is responsible for its content, products, services and conduct, and Coinpred accepts no liability for them.
- Do not use the widgets for anything unlawful, including but not limited to gambling, fraud, pyramid schemes, illegal fundraising, or offering financial services without the licences required where you operate, and do not suggest in any way that you are affiliated with Coinpred. Anyone who misuses the widgets bears all consequences.
- Coinpred may stop serving data to any site that breaks the law or this notice, without prior notice.
- These widgets and coinpred.com are not intended for users or websites in mainland China. Access to coinpred.com from mainland China is restricted at the network level (Cloudflare). Please do not embed the widgets on sites that serve mainland China users.
- Comply with the laws and regulations that apply to you and your website.
- By using, embedding or modifying the widgets you confirm that you have read and accept this notice.
