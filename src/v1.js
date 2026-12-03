/*! Coinpred crypto widgets v1 · https://coinpred.com/widgets/
 * <div class="coinpred-widget" data-widget="ticker" data-style="bar" data-coins="BTC,ETH,SOL" data-lang="zh" data-theme="light">
 *   <a href="https://coinpred.com/zh/widgets/">Coinpred 行情组件</a>
 * </div>
 * <script async src="https://coinpred.com/widgets/v1.js"></script>
 * widgets: ticker price cards list bubbles heatmap longshort fng funding converter signals kronos
 *   on-chain: whales exflows hlwhales stablecoins traders
 * options: data-style, data-coins, data-limit, data-sort, data-size, data-height, data-theme (light|dark), data-lang (zh|en)
 */
(function () {
  'use strict';
  if (window.CoinpredWidgets && window.CoinpredWidgets.v === 1) { window.CoinpredWidgets.scan(); return; }
  var me = document.currentScript || [].slice.call(document.scripts).filter(function (s) { return /\/widgets\/v1\.js/.test(s.src); })[0];
  var ORIGIN = me && me.src ? new URL(me.src, location.href).origin : 'https://coinpred.com';
  var SITE = 'https://coinpred.com';
  var uid = 0;

  /* ------------------------------------------------------------------ data */
  var store = {}, TTL = { market: 30e3, sparks: 300e3, longshort: 300e3, fng: 900e3, funding: 300e3, feed: 30e3, kronos: 600e3 };
  function get(path, kind) {
    var s = store[path], now = Date.now();
    if (s && now - s.t < (TTL[kind] || 30e3)) return s.p;
    var p = fetch(ORIGIN + '/api/widgets/' + path).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    store[path] = { t: now, p: p };
    p.catch(function () { delete store[path]; });
    return p;
  }
  var market = function () { return get('market?limit=100', 'market'); };
  var sparks = function (coins) { return coins.length ? get('sparks?coins=' + coins.slice(0, 30).join(','), 'sparks').then(function (d) { return d.sparks || {}; }) : Promise.resolve({}); };
  function icon(s, size) { return '<img class="ic" src="' + ORIGIN + '/api/widgets/icon/' + encodeURIComponent(s) + '" width="' + size + '" height="' + size + '" alt="" loading="lazy" decoding="async">'; }

  /* ------------------------------------------------------------ formatting */
  function dp(p) { p = Math.abs(+p); return p >= 1000 ? 2 : p >= 1 ? 4 : p >= 0.01 ? 5 : p >= 0.0001 ? 7 : 9; }
  function price(p, d) { p = +p; if (!isFinite(p)) return '—'; d = d == null ? dp(p) : d; return p.toLocaleString('en-US', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d }); }
  function pct(v, d) { if (v == null || !isFinite(v)) return '—'; return (v > 0 ? '+' : '') + (+v).toFixed(d == null ? 2 : d) + '%'; }
  function big(v) { v = +v; if (!isFinite(v) || !v) return '—'; return v >= 1e12 ? (v / 1e12).toFixed(2) + 'T' : v >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : v >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(1) + 'K' : v.toFixed(0); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dir(v) { return v > 0 ? 'up' : v < 0 ? 'dn' : 'fl'; }
  function arrow(v) { return v > 0 ? '▲' : v < 0 ? '▼' : '•'; }
  function bjt(t) { return new Date(+t + 8 * 3600e3).toISOString().slice(5, 16).replace('T', ' '); }
  function clock() { return new Date().toTimeString().slice(0, 8); }
  function coinsOf(el, def) { var c = (el.dataset.coins || def).toUpperCase().split(/[\s,]+/).filter(function (x) { return /^[A-Z0-9]{2,12}$/.test(x); }); return c.length ? c.slice(0, 30) : def.split(','); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function tween(from, to, ms, step) { var t0 = performance.now(); (function f(now) { var k = Math.min(1, (now - t0) / ms); step(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(f); })(t0); }

  var I18N = {
    zh: { err: '数据暂时不可用，稍后自动重试', upd: '更新于', vol: '成交额', mcap: '市值', h: '24h 最高', l: '24h 最低', rank: '#', coin: '币种', price: '价格', chg: '24h 涨跌', trend: '24h 走势', more: '查看更多', less: '收起', tabV: '成交额', tabG: '涨幅榜', tabL: '跌幅榜', range: '24h 区间',
      list: '加密货币价格排行榜', mov: '24 小时涨跌幅榜', bub: '加密货币价格气泡', heat: '加密货币市场热力图', ls: '合约多空账户比', fng: '恐慌与贪婪指数', fund: '永续合约资金费率', conv: '加密货币换算', sig: 'TradingView 实时信号', kr: 'Kronos 日线预测', cards: '实时行情',
      bySz: { chg: '涨跌幅', vol: '成交额', mcap: '市值' }, hmSz: { mcap: '市值', vol: '成交额', eq: '等大' }, analyze: '用 Coinpred 分析', close: '关闭', info: '数据说明',
      long: '多头', short: '空头', ratio: '多空比', yday: '昨日', wk: '7 天前', mo: '30 天前', vs24: '较 24h 前', hist24: '近 24 小时多头占比', hist30: '近 30 天走势',
      rate: '当期费率', apr: '年化', next: '距下次结算', every: '{h}h 结算', from: '支付', to: '得到', swap: '对调', live: '实时价格 · 每 30 秒更新', quick: '常用换算', search: '搜索币种或名称',
      time: '时间', sym: '标的', side: '方向', entry: '信号价', settle: '结算价', move: '涨跌', res: '结果', bull: '看涨', bear: '看跌', win: '胜', loss: '负', open: '运行中', bjt: '北京时间', review: '查看全部复盘',
      last: '最新收盘', d1: '1 天后', d7: '7 天后', dN: '{n} 天后', model: 'Kronos 模型情景，非价格目标，不构成投资建议', viewFull: '查看完整预测',
      zls: ['空头占优', '偏空', '均衡', '偏多', '多头拥挤'], fl: { 'Extreme Fear': '极度恐慌', 'Fear': '恐慌', 'Neutral': '中性', 'Greed': '贪婪', 'Extreme Greed': '极度贪婪' } },
    en: { err: 'Data unavailable, retrying shortly', upd: 'Updated', vol: 'Volume', mcap: 'Mkt cap', h: '24h high', l: '24h low', rank: '#', coin: 'Coin', price: 'Price', chg: '24h %', trend: '24h chart', more: 'Show more', less: 'Show less', tabV: 'Volume', tabG: 'Gainers', tabL: 'Losers', range: '24h range',
      list: 'Crypto prices', mov: '24h top movers', bub: 'Crypto bubbles', heat: 'Crypto market heatmap', ls: 'Long/short account ratio', fng: 'Fear & Greed Index', fund: 'Perpetual funding rates', conv: 'Crypto converter', sig: 'Live TradingView signals', kr: 'Kronos daily forecast', cards: 'Live prices',
      bySz: { chg: '24h %', vol: 'Volume', mcap: 'Mkt cap' }, hmSz: { mcap: 'Mkt cap', vol: 'Volume', eq: 'Equal' }, analyze: 'Analyse on Coinpred', close: 'Close', info: 'About this data',
      long: 'Long', short: 'Short', ratio: 'L/S ratio', yday: 'Yesterday', wk: '7d ago', mo: '30d ago', vs24: 'vs 24h ago', hist24: 'Long share, last 24h', hist30: 'Last 30 days',
      rate: 'Rate', apr: 'APR', next: 'Next funding', every: 'every {h}h', from: 'You pay', to: 'You get', swap: 'Swap', live: 'Live price · updates every 30 s', quick: 'Quick conversions', search: 'Search coin or name',
      time: 'Time', sym: 'Symbol', side: 'Side', entry: 'Entry', settle: 'Settle', move: 'Move', res: 'Result', bull: 'Bullish', bear: 'Bearish', win: 'Win', loss: 'Loss', open: 'Open', bjt: 'UTC+8', review: 'Full track record',
      last: 'Last close', d1: 'Day 1', d7: 'Day 7', dN: 'Day {n}', model: 'Kronos model scenario, not a price target or advice', viewFull: 'Full forecast',
      zls: ['Short-heavy', 'Leaning short', 'Balanced', 'Leaning long', 'Long-crowded'], fl: {} },
  };
  Object.assign(I18N.zh, {
    chart: 'K 线图', o: '开', hi: '高', lo: '低', c: '收', v: '额', ta: '技术面评级', osc: '震荡指标', ma: '移动均线', sum: '综合', buy: '买入', sell: '卖出', neutral: '中性', details: '指标明细', ind: '指标', val: '数值', act: '信号',
    rt: { strong_buy: '强烈买入', buy: '买入', neutral: '中性', sell: '卖出', strong_sell: '强烈卖出' },
    glob: '加密货币市场概览', tmc: '总市值', tvol: '24h 成交额', dom: '市值占比', domT: '主要币种市值占比', others: '其他', active: '币种数',
    alt: '山寨季指数', altS: { alt: '山寨季', btc: '比特币季', neutral: '中性' }, beat: '跑赢 BTC', btc90: 'BTC 90 天', topPerf: '90 天表现前 10', vsBtc: '90 天涨跌',
    halv: '比特币减半倒计时', days: '天', hrs: '时', mins: '分', secs: '秒', eta: '预计时间', height: '当前区块', left: '剩余区块', avgBlk: '平均出块', reward: '区块奖励', since: '距上次减半', progress: '减半周期进度', approx: '按最近平均出块时间估算',
    gas: '链上手续费', slow: '慢', std: '标准', fast2: '快', btcFee: 'BTC 手续费', ethGas: 'ETH Gas', transfer: '转账约', tx140: '按 140 vB 普通转账估算', tx21k: '按 21,000 Gas 转账估算', fastest: '最快', halfH: '半小时', oneH: '一小时', eco: '经济',
    liq: '实时爆仓', longLiq: '多单爆仓', shortLiq: '空单爆仓', biggest: '最大一笔', window: '最近 {n} 笔 · 覆盖 {m}', ago: '前', size: '金额',
    oi: '合约持仓量', oiV: '持仓量', chg24: '24h 变化', vol24: '24h 成交额', oiVol: '持仓 / 成交',
    art: 'Coinpred 最新分析', allArt: '查看全部文章',
  });
  Object.assign(I18N.en, {
    chart: 'Price chart', o: 'O', hi: 'H', lo: 'L', c: 'C', v: 'Vol', ta: 'Technical rating', osc: 'Oscillators', ma: 'Moving averages', sum: 'Summary', buy: 'Buy', sell: 'Sell', neutral: 'Neutral', details: 'Indicator details', ind: 'Indicator', val: 'Value', act: 'Action',
    rt: { strong_buy: 'Strong buy', buy: 'Buy', neutral: 'Neutral', sell: 'Sell', strong_sell: 'Strong sell' },
    glob: 'Crypto market overview', tmc: 'Total market cap', tvol: '24h volume', dom: 'Dominance', domT: 'Market cap dominance', others: 'Others', active: 'Coins',
    alt: 'Altcoin Season Index', altS: { alt: 'Altcoin season', btc: 'Bitcoin season', neutral: 'Neutral' }, beat: 'Beat BTC', btc90: 'BTC 90d', topPerf: 'Top 10 over 90 days', vsBtc: '90d change',
    halv: 'Bitcoin halving countdown', days: 'days', hrs: 'hrs', mins: 'min', secs: 'sec', eta: 'Estimated', height: 'Block height', left: 'Blocks left', avgBlk: 'Avg block', reward: 'Block reward', since: 'Since last halving', progress: 'Halving cycle', approx: 'Estimated from the recent average block time',
    gas: 'Network fees', slow: 'Slow', std: 'Standard', fast2: 'Fast', btcFee: 'BTC fees', ethGas: 'ETH gas', transfer: 'Transfer ≈', tx140: 'For a 140 vB transfer', tx21k: 'For a 21,000-gas transfer', fastest: 'Fastest', halfH: '30 min', oneH: '1 hour', eco: 'Economy',
    liq: 'Live liquidations', longLiq: 'Long liquidated', shortLiq: 'Short liquidated', biggest: 'Largest', window: 'Last {n} orders · {m}', ago: 'ago', size: 'Size',
    oi: 'Open interest', oiV: 'Open interest', chg24: '24h change', vol24: '24h volume', oiVol: 'OI / volume',
    art: 'Latest from Coinpred', allArt: 'All articles',
  });
  Object.assign(I18N.zh, {
    indT: '技术指标面板', indN: { rsi: 'RSI (14)', macd: 'MACD (12,26,9)', kdj: 'KDJ (9,3,3)', boll: '布林带 (20,2)', ema: 'EMA 20/50/200', atr: 'ATR (14)', adx: 'ADX (14)', obv: 'OBV', vol: '成交量' },
    stt: { overbought: '超买', oversold: '超卖', bullish: '偏多', bearish: '偏空', neutral: '中性', golden: '金叉', death: '死叉', bullish_up: '多头增强', bullish_fade: '多头减弱', bearish_down: '空头增强', bearish_fade: '空头减弱', above_upper: '突破上轨', below_lower: '跌破下轨', upper_half: '中轨上方', lower_half: '中轨下方', bull_stack: '多头排列', bear_stack: '空头排列', mixed_above: '交织 · 在 EMA200 上方', mixed_below: '交织 · 在 EMA200 下方', expanding: '波动放大', contracting: '波动收缩', normal: '正常', weak: '无明显趋势', trend_up: '上升趋势', trend_down: '下降趋势', inflow: '资金流入', outflow: '资金流出', surge: '放量', quiet: '缩量' },
    vd: { bullish: '整体偏多', bearish: '整体偏空', neutral: '多空交织' }, bullN: '偏多', bearN: '偏空', hist: '柱', upper: '上轨', mid2: '中轨', lower: '下轨', vsAvg: '较 20 期均量',
    piv: '枢轴点 · 支撑阻力', pm: { classic: '经典', fib: '斐波那契', camarilla: 'Camarilla' }, now: '当前价', basedOn: '基于 {d}（UTC）日线', near: '最近', res: '阻力', sup: '支撑',
    liqm: '清算地图（估算）', longZ: '多头清算区', shortZ: '空头清算区', in3: '±3% 内', est: '模型估算，不是真实挂单', strongest: '最强区', dist: '距离',
    tt: '大户 vs 散户持仓', topPos: '大户 · 持仓量', topAcc: '大户 · 账户数', allAcc: '全体账户', share: '多头占比', ttNote: { morebear: '大户按持仓量比全体账户明显更偏空', morebull: '大户按持仓量比全体账户明显更偏多', same: '大户与全体账户方向接近' },
    tkT: '主动买卖量', buyV: '主动买入', sellV: '主动卖出', netV: '24h 净买入', bsr: '买卖比', buySh: '买入占比',
    dep: '订单簿深度', bids: '买盘', asks: '卖盘', spread: '价差', imb: '买卖失衡', walls: '最大挂单', reach: '覆盖范围 ±{r}%', bidW: '买墙', askW: '卖墙',
    opt: '期权数据', pcOI: '持仓 P/C', pcVol: '成交 P/C', totOI: '未平仓名义价值', maxPain: '最大痛点', expiry: '到期日', strike: '行权价', calls: '看涨', puts: '看跌', idx: '指数价', nearExp: '最近到期',
  });
  Object.assign(I18N.en, {
    indT: 'Technical indicators', indN: { rsi: 'RSI (14)', macd: 'MACD (12,26,9)', kdj: 'KDJ (9,3,3)', boll: 'Bollinger (20,2)', ema: 'EMA 20/50/200', atr: 'ATR (14)', adx: 'ADX (14)', obv: 'OBV', vol: 'Volume' },
    stt: { overbought: 'Overbought', oversold: 'Oversold', bullish: 'Bullish', bearish: 'Bearish', neutral: 'Neutral', golden: 'Golden cross', death: 'Death cross', bullish_up: 'Bulls strengthening', bullish_fade: 'Bulls fading', bearish_down: 'Bears strengthening', bearish_fade: 'Bears fading', above_upper: 'Above upper band', below_lower: 'Below lower band', upper_half: 'Above middle', lower_half: 'Below middle', bull_stack: 'Bullish stack', bear_stack: 'Bearish stack', mixed_above: 'Mixed · above EMA200', mixed_below: 'Mixed · below EMA200', expanding: 'Expanding', contracting: 'Contracting', normal: 'Normal', weak: 'No trend', trend_up: 'Uptrend', trend_down: 'Downtrend', inflow: 'Inflow', outflow: 'Outflow', surge: 'Volume surge', quiet: 'Quiet' },
    vd: { bullish: 'Bullish overall', bearish: 'Bearish overall', neutral: 'Mixed' }, bullN: 'bullish', bearN: 'bearish', hist: 'Hist', upper: 'Upper', mid2: 'Mid', lower: 'Lower', vsAvg: 'vs 20-bar avg',
    piv: 'Pivot points', pm: { classic: 'Classic', fib: 'Fibonacci', camarilla: 'Camarilla' }, now: 'Price', basedOn: 'From the {d} (UTC) daily candle', near: 'Nearest', res: 'Resistance', sup: 'Support',
    liqm: 'Liquidation map (estimated)', longZ: 'Long liquidations', shortZ: 'Short liquidations', in3: 'within ±3%', est: 'Model estimate, not real orders', strongest: 'Strongest', dist: 'Distance',
    tt: 'Top traders vs everyone', topPos: 'Top traders · positions', topAcc: 'Top traders · accounts', allAcc: 'All accounts', share: 'Long share', ttNote: { morebear: 'Top traders’ positions are clearly more bearish than all accounts', morebull: 'Top traders’ positions are clearly more bullish than all accounts', same: 'Top traders and all accounts lean the same way' },
    tkT: 'Taker buy/sell volume', buyV: 'Taker buy', sellV: 'Taker sell', netV: '24h net buy', bsr: 'Buy/sell ratio', buySh: 'Buy share',
    dep: 'Order book depth', bids: 'Bids', asks: 'Asks', spread: 'Spread', imb: 'Imbalance', walls: 'Largest orders', reach: 'Covers ±{r}%', bidW: 'Bid wall', askW: 'Ask wall',
    opt: 'Options data', pcOI: 'Put/Call OI', pcVol: 'Put/Call volume', totOI: 'Open interest (notional)', maxPain: 'Max pain', expiry: 'Expiry', strike: 'Strike', calls: 'Calls', puts: 'Puts', idx: 'Index', nearExp: 'Nearest expiry',
  });
  var INFO = {
    indicators: { zh: '<b>数据来源</b>：Binance 现货 K 线（备用 OKX），用所选周期最近 300 根 K 线计算。<br><b>状态判断</b>：RSI ≥70 超买、≤30 超卖；MACD 看 DIF 与 DEA 的位置和最近 3 根内的交叉，柱 = 2 ×（DIF − DEA）；KDJ 的 J >100 超买、<0 超卖；布林带看价格相对上下轨；EMA 看 20/50/200 是否依次排列；ATR 与近 50 根均值相比判断波动放大或收缩；ADX <20 视为无明显趋势；OBV 看近 20 根的变化；成交量与前 20 根均量相比。<br>“整体”按各指标偏多、偏空的个数汇总。只是指标状态的描述，不构成投资建议。', en: '<b>Source</b>: Binance spot candles (OKX fallback), the latest 300 candles of the chosen interval.<br><b>States</b>: RSI ≥70 overbought, ≤30 oversold; MACD uses DIF vs DEA and crosses in the last 3 bars, histogram = 2 × (DIF − DEA); KDJ J >100 overbought, <0 oversold; Bollinger position vs the bands; EMA 20/50/200 ordering; ATR vs its 50-bar average; ADX <20 means no clear trend; OBV change over 20 bars; volume vs the previous 20-bar average.<br>“Overall” counts bullish vs bearish indicators. A description of indicator states, not advice.' },
    pivots: { zh: '<b>方法</b>：用上一根完整的 UTC 日线（最高 H、最低 L、收盘 C）计算。<br><b>经典</b>：P =（H+L+C）÷3，R1 = 2P−L，S1 = 2P−H，R2/S2 = P ±（H−L），R3 = H + 2（P−L），S3 = L − 2（H−P）。<br><b>斐波那契</b>：P ± 0.382 / 0.618 / 1.0 ×（H−L）。<br><b>Camarilla</b>：C ±（H−L）× 1.1 ÷ 12 / 6 / 4 / 2。<br>枢轴点是常用的参考价位，不保证价格会在这些位置反转。', en: '<b>Method</b>: from the previous completed UTC daily candle (high H, low L, close C).<br><b>Classic</b>: P = (H+L+C)/3, R1 = 2P−L, S1 = 2P−H, R2/S2 = P ± (H−L), R3 = H + 2(P−L), S3 = L − 2(H−P).<br><b>Fibonacci</b>: P ± 0.382 / 0.618 / 1.0 × (H−L).<br><b>Camarilla</b>: C ± (H−L) × 1.1 / 12, 6, 4, 2.<br>Pivots are common reference levels, not guaranteed turning points.' },
    liqmap: { zh: '<b>这是估算</b>：交易所不公开每个人的强平价，所有“清算地图”都是模型估算，本组件也一样。<br><b>方法</b>：与 Coinpred 多模型预测台相同。用最近 500 根 1 小时 K 线的成交额和主动买入比例，估计每个价位新开的多空仓位，再按常见杠杆分布（5×、10×、20×、50×、100×）推算强平价；之后价格已经到过的强平价视为已触发并剔除。<br><b>怎么看</b>：当前价下方是多头清算区，上方是空头清算区，柱越长表示估算的强平仓位越集中。价格靠近密集区时，连环清算可能放大波动。', en: '<b>An estimate</b>: exchanges do not publish individual liquidation prices, so every “liquidation map” is a model, this one included.<br><b>Method</b>: the same model as Coinpred’s Signal Lab. From 500 hourly candles, volume and taker-buy share estimate long and short positions opened at each price; common leverage tiers (5×–100×) give liquidation prices, and levels the price has since touched are removed as triggered.<br><b>Reading it</b>: below the price are long liquidations, above are short ones; longer bars mean denser estimated liquidations. Approaching a dense zone can amplify moves.' },
    toptrader: { zh: '<b>数据来源</b>：OKX 公开接口 Rubik 统计，每小时一个点。<br><b>大户</b>：OKX 定义的持仓规模前 5% 的交易员。“持仓量多空比”按仓位大小计算，“账户多空比”按人数计算；“全体账户”是所有持仓账户的人数比。<br><b>怎么看</b>：大户按持仓量的方向通常比按人数更能反映资金实力。大户和散户方向背离时值得留意，但这只是 OKX 一家的数据，不能单独作为交易信号。', en: '<b>Source</b>: OKX public Rubik statistics, hourly.<br><b>Top traders</b>: OKX’s top 5% of traders by position size. The position ratio weighs by position size; the account ratio counts heads; “All accounts” counts every account with a position.<br><b>Reading it</b>: top traders’ position ratio usually says more about money than head counts. Divergence from everyone else is worth noting, but this is OKX only and not a signal on its own.' },
    taker: { zh: '<b>数据来源</b>：OKX 公开接口 Rubik 统计 taker-volume，该币全部交割和永续合约的主动买入、主动卖出成交额（美元），每小时一个点。<br><b>含义</b>：主动买入 = 买方吃掉卖单成交，主动卖出反之。买入持续大于卖出，说明市价买盘更积极。', en: '<b>Source</b>: OKX public Rubik taker-volume, the coin’s taker buy and taker sell volume (USD) across all OKX futures and perpetuals, hourly.<br><b>Meaning</b>: a taker buy is a market buy that lifts an ask; a taker sell the opposite. Persistently higher taker buying shows more aggressive market buyers.' },
    depth: { zh: '<b>数据来源</b>：OKX 现货完整盘口（books-full，每边最多 5,000 档），每 20 秒刷新。BTC 这类深度大的币，5,000 档大约覆盖中间价 ±1.8%，所以统计 ±0.5% 和 ±1% 两个区间，曲线画到 ±1.5%。<br><b>买卖失衡</b> =（买盘 − 卖盘）÷（买盘 + 卖盘），正值表示下方买盘更厚。挂单可能随时撤销，只代表这一刻的盘口。', en: '<b>Source</b>: the OKX spot full order book (books-full, up to 5,000 levels per side), refreshed every 20 seconds. For deep books like BTC that covers about ±1.8% of mid, so totals use ±0.5% and ±1% and the curve runs to ±1.5%.<br><b>Imbalance</b> = (bids − asks) ÷ (bids + asks); positive means thicker bids. Orders can be pulled at any time; this is a snapshot.' },
    options: { zh: '<b>数据来源</b>：Deribit 公开接口（全球最大的加密期权交易所），每 10 分钟更新。<br><b>Put/Call</b>：看跌与看涨的未平仓量（或 24h 成交量）之比，大于 1 表示看跌期权更多。<br><b>最大痛点</b>：在某个到期日，如果按某个价格结算，期权买方的总收益最小，这个价格就是最大痛点。常被当作到期前的价格参考，但并不保证价格会去那里。<br>名义价值 = 未平仓张数（以币计）× 指数价。', en: '<b>Source</b>: the Deribit public API (the largest crypto options exchange), refreshed every 10 minutes.<br><b>Put/Call</b>: put vs call open interest (or 24h volume); above 1 means more puts.<br><b>Max pain</b>: the settlement price at which option buyers would collect the least for an expiry; often watched into expiry but not a forecast.<br>Notional = open interest (in coins) × index price.' },
    chart: { zh: '<b>数据来源</b>：Binance 现货 K 线（备用 OKX），USDT 计价。蜡烛图：实体为开盘到收盘，影线为最高和最低；底部柱为该周期成交额。鼠标移到图上查看每根 K 线的数值。', en: '<b>Source</b>: Binance spot candles (OKX fallback), quoted in USDT. Bodies span open to close, wicks show high and low; bottom bars are quote volume. Hover for each candle’s values.' },
    ta: { zh: '<b>方法</b>：用所选周期最近 300 根 K 线计算 7 个震荡指标（RSI、随机指标、CCI、MACD、动量、威廉指标、ADX）和 12 条均线（EMA 与 SMA 的 10/20/30/50/100/200）。每个指标给出买入、卖出或中性；买入计 +1、卖出计 −1，取平均得到 −1 到 +1 的分数：≥0.5 强烈买入，≥0.1 买入，−0.1 到 0.1 中性，≤−0.1 卖出，≤−0.5 强烈卖出。综合 = 两组分数的平均。<br><b>注意</b>：这是对当前指标状态的机械汇总，不是预测，也不构成投资建议。', en: '<b>Method</b>: from the latest 300 candles of the chosen interval, 7 oscillators (RSI, Stochastic, CCI, MACD, Momentum, Williams %R, ADX) and 12 moving averages (EMA and SMA 10/20/30/50/100/200) each vote buy, sell or neutral. Buy = +1, sell = −1, averaged to a −1…+1 score: ≥0.5 strong buy, ≥0.1 buy, −0.1…0.1 neutral, ≤−0.1 sell, ≤−0.5 strong sell. Summary = average of both groups.<br><b>Note</b>: a mechanical summary of indicator states, not a forecast or advice.' },
    global: { zh: '<b>数据来源</b>：CoinGecko 全市场统计，每 10 分钟更新。总市值和成交额覆盖 CoinGecko 收录的全部币种；市值占比 = 单个币种市值 ÷ 总市值，包含稳定币。', en: '<b>Source</b>: CoinGecko global statistics, refreshed every 10 minutes. Total market cap and volume cover every coin CoinGecko tracks; dominance = a coin’s market cap ÷ the total, stablecoins included.' },
    altseason: { zh: '<b>方法</b>：取 CoinGecko 市值排名靠前、在 Binance 有 USDT 现货交易对的 50 个币（不含比特币、稳定币和包装币），比较各自过去 90 天涨跌与比特币的 90 天涨跌。指数 = 跑赢比特币的币种占比 × 100。≥75 为山寨季，≤25 为比特币季。<br><b>说明</b>：思路与 CoinMarketCap 的山寨季指数一致，但样本是前 50 而不是前 100，数值可能不同。每 6 小时重算一次。', en: '<b>Method</b>: the top 50 coins by CoinGecko market cap that trade against USDT on Binance (excluding BTC, stablecoins and wrapped assets) are compared with Bitcoin over 90 days. Index = share of them beating BTC × 100. ≥75 is altcoin season, ≤25 Bitcoin season.<br><b>Note</b>: same idea as CoinMarketCap’s index but with 50 coins instead of 100, so values can differ. Recomputed every 6 hours.' },
    halving: { zh: '<b>数据来源</b>：当前区块高度和最近平均出块时间来自 mempool.space（备用 blockstream.info）。下一次减半在第 1,050,000 个区块，区块奖励从 3.125 BTC 降到 1.5625 BTC。<br><b>预计时间</b> = 剩余区块 × 最近平均出块时间，会随出块速度变化，只是估算。', en: '<b>Source</b>: block height and recent average block time from mempool.space (blockstream.info fallback). The next halving is at block 1,050,000, cutting the reward from 3.125 to 1.5625 BTC.<br><b>The estimate</b> = blocks left × recent average block time, so it moves with block speed.' },
    gas: { zh: '<b>ETH</b>：通过以太坊公共节点的 eth_feeHistory 读取最近 20 个区块，下一块基础费 + 第 10/50/90 百分位的小费，分别为慢、标准、快（单位 gwei）。<br><b>BTC</b>：mempool.space 推荐费率（sat/vB）。<br><b>美元成本</b>：ETH 按 21,000 Gas 的普通转账、BTC 按 140 vB 的普通转账估算，实际费用取决于交易类型。', en: '<b>ETH</b>: eth_feeHistory from a public Ethereum node over the last 20 blocks; next base fee plus the 10th/50th/90th percentile tip for slow, standard and fast (gwei).<br><b>BTC</b>: mempool.space recommended rates (sat/vB).<br><b>USD cost</b>: a 21,000-gas ETH transfer and a 140 vB BTC transfer; real costs depend on the transaction.' },
    liquidations: { zh: '<b>数据来源</b>：OKX 公开接口 public/liquidation-orders，各合约最近成交的强平订单。多单爆仓 = 多头仓位被强制平仓，空单爆仓 = 空头仓位被强制平仓。金额 = 张数 × 合约面值 × 破产价。<br><b>范围</b>：只覆盖 OKX，并且只是接口返回的最近一批订单，不是全网 24 小时总额。', en: '<b>Source</b>: OKX public/liquidation-orders, the latest filled liquidation orders per contract. “Long liquidated” means a long position was force-closed. Size = contracts × contract value × bankruptcy price.<br><b>Scope</b>: OKX only, and only the latest batch the API returns, not a market-wide 24h total.' },
    oi: { zh: '<b>数据来源</b>：OKX Rubik 统计 open-interest-volume，该币在 OKX 全部交割和永续合约的未平仓量（美元），每小时一个点。持仓量上升表示有新资金进场，下降表示仓位在减少，本身不代表方向。', en: '<b>Source</b>: OKX Rubik open-interest-volume, the coin’s open interest across all OKX futures and perpetuals in USD, hourly. Rising OI means new positions, falling OI means positions closing; it says nothing about direction by itself.' },
  };
  Object.assign(INFO, {
    longshort: {
      zh: '<b>数据来源</b>：OKX 公开接口 Rubik 统计（long-short-account-ratio），每小时一个数据点。<br><b>含义</b>：在 OKX 持有该币交割合约和永续合约仓位的账户里，净多头账户数 ÷ 净空头账户数。多头占比 = 比值 ÷（1 + 比值）。<br><b>它不是预测</b>：这是持仓人数结构，没有模型，也没有“置信度”。按账户数统计，不按仓位金额，一个大户和一个小户权重相同，而且只覆盖 OKX 一家交易所。<br><b>怎么看</b>：比例越极端，说明市场越拥挤。多数账户同向时，行情更容易出现反向挤压，所以常被当作反向参考，但不能单独作为交易信号。仪表盘分区（40 / 47 / 53 / 60）只是阅读辅助，不是官方标准。',
      en: '<b>Source</b>: OKX public Rubik statistics (long-short-account-ratio), one point per hour.<br><b>What it is</b>: among OKX accounts holding futures and perpetual positions in the coin, net-long accounts divided by net-short accounts. Long share = ratio ÷ (1 + ratio).<br><b>Not a forecast</b>: it describes positioning by head count, so there is no model and no confidence score. Accounts count equally regardless of size, and only OKX is covered.<br><b>Reading it</b>: extreme readings mean a crowded market, often treated as a contrarian hint and never as a signal on its own. The dial zones (40 / 47 / 53 / 60) are a reading aid, not an official standard.' },
    fng: {
      zh: '<b>数据来源</b>：alternative.me 加密货币恐慌与贪婪指数，每天更新一次。<br><b>计算方法</b>：5 项因素加权：波动率 25%、市场动能与成交量 25%、社交媒体 15%、比特币市值占比 10%、谷歌搜索趋势 10%（问卷调查 15% 目前暂停）。<br><b>怎么看</b>：0 代表极度恐慌，100 代表极度贪婪，分级标签由数据源给出。它衡量市场情绪，不是价格预测。',
      en: '<b>Source</b>: the alternative.me Crypto Fear & Greed Index, updated daily.<br><b>Method</b>: a weighted blend of volatility 25%, market momentum and volume 25%, social media 15%, Bitcoin dominance 10% and Google Trends 10% (surveys, 15%, are paused).<br><b>Reading it</b>: 0 is extreme fear and 100 extreme greed; the label comes from the source. It measures sentiment, not a price forecast.' },
    funding: {
      zh: '<b>数据来源</b>：OKX 公共接口 public/funding-rate，USDT 本位永续合约，每 5 分钟刷新。<br><b>含义</b>：资金费率让永续合约价格贴近现货。正值表示多头付给空头，负值表示空头付给多头，在每个结算时点按持仓价值收取。<br><b>年化</b> = 当期费率 × 每天结算次数 × 365，结算间隔取自接口返回的两次结算时间。费率每期都会变，年化只用来横向比较。',
      en: '<b>Source</b>: OKX public/funding-rate for USDT-margined perpetuals, refreshed every 5 minutes.<br><b>What it is</b>: funding keeps perpetual prices close to spot. Positive means longs pay shorts; negative means shorts pay longs, charged on position value at each settlement.<br><b>APR</b> = current rate × settlements per day × 365, using the interval between the two settlement times the API returns. Rates change every period; APR is for comparison only.' },
    heatmap: { zh: '<b>数据来源</b>：现货价格与 24 小时涨跌来自 Binance（备用 OKX），市值 = CoinGecko 流通量 × 实时价格。<br><b>面积</b>：按市值（或成交额）的平方根分配。BTC 市值约是 ETH 的 6 倍，按原值分配会占掉整张图的一半，取平方根后大小顺序不变，其他币种也看得清。选「等大」时每个币种面积相同。<br><b>颜色</b>：连续色阶，越红跌得越多、越绿涨得越多，±5% 及以上为最深色；只有涨跌为 0 时是中性色。点击方块查看详情。', en: '<b>Source</b>: spot price and 24h change from Binance (OKX fallback); market cap = CoinGecko circulating supply × live price.<br><b>Area</b>: the square root of market cap (or volume). BTC is about six times ETH, so a linear scale would give it half the map; the square root keeps the order while leaving room for the rest. “Equal” gives every coin the same area.<br><b>Colour</b>: a continuous scale, deeper red for bigger falls and deeper green for bigger gains, saturating at ±5%; only an exactly flat coin is neutral. Click a tile for details.' },
    bubbles: { zh: '<b>数据来源</b>：现货价格与 24 小时涨跌来自 Binance（备用 OKX），成交额前 100 的币种；市值 = CoinGecko 流通量 × 实时价格。气泡大小代表所选指标，颜色代表 24 小时涨跌。点击气泡查看详情，可以拖动气泡。', en: '<b>Source</b>: spot price and 24h change from Binance (OKX fallback) for the top 100 coins by volume; market cap = CoinGecko circulating supply × live price. Size follows the chosen metric and colour the 24h move. Click a bubble for details; bubbles can be dragged.' },
    signals: { zh: '<b>数据来源</b>：Coinpred 公开的 TradingView 策略信号，与复盘页是同一张表。每条信号记录触发价，到期后记录结算价并判定胜负，运行中表示尚未到期。时间为北京时间（UTC+8）。历史结果不代表未来表现。', en: '<b>Source</b>: Coinpred’s public TradingView strategy signals, the same table as the review page. Each signal records its entry, then the settlement price and result at expiry; “Open” means not yet settled. Times are UTC+8. Past results do not guarantee future performance.' },
  });

  /* ----------------------------------------------------------------- styles */
  var CSS = [
    ':host{all:initial;display:block;font:13px/1.45 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased;color:var(--tx);',
    '--bg:#fff;--bg2:#f8fafc;--bg3:#f1f5f9;--ln:#e5e9f0;--ln2:#eef1f6;--tx:#0f172a;--tx2:#334155;--mu:#64748b;--mu2:#94a3b8;--up:#0b9e6a;--dn:#e5354b;--upb:rgba(11,158,106,.1);--dnb:rgba(229,53,75,.1);--br:#2563eb;--brb:rgba(37,99,235,.08);--sh:0 1px 2px rgba(15,23,42,.04),0 2px 8px rgba(15,23,42,.05)}',
    ':host([data-theme=dark]){--bg:#0b0f17;--bg2:#0f141e;--bg3:#161c28;--ln:#1f2735;--ln2:#18202c;--tx:#e7ecf3;--tx2:#c4ccd8;--mu:#8a96a8;--mu2:#5c687a;--up:#16c784;--dn:#ea3943;--upb:rgba(22,199,132,.12);--dnb:rgba(234,57,67,.13);--br:#5b8def;--brb:rgba(91,141,239,.13);--sh:0 1px 2px rgba(0,0,0,.3)}',
    '*{box-sizing:border-box}button{font:inherit;color:inherit}a{color:inherit}',
    '.w{position:relative;background:var(--bg);border:1px solid var(--ln);border-radius:12px;overflow:hidden;box-shadow:var(--sh)}',
    '.n{font-variant-numeric:tabular-nums;font-feature-settings:"tnum"}.up{color:var(--up)}.dn{color:var(--dn)}.mu{color:var(--mu)}',
    '.ic{display:inline-block;flex:none;border-radius:50%;background:var(--bg3);vertical-align:middle;object-fit:cover}',
    '.hd{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 14px;border-bottom:1px solid var(--ln)}.hd-t{display:flex;align-items:center;gap:8px;font-weight:600;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.live{flex:none;width:6px;height:6px;border-radius:50%;background:var(--up);animation:lv 2s infinite}@keyframes lv{0%{box-shadow:0 0 0 0 rgba(22,199,132,.45)}70%{box-shadow:0 0 0 6px rgba(22,199,132,0)}100%{box-shadow:0 0 0 0 rgba(22,199,132,0)}}',
    '.hd-r{margin-left:auto;display:flex;align-items:center;gap:8px}.hd-s{font-size:11px;color:var(--mu);white-space:nowrap}',
    '.ib{display:grid;place-items:center;width:24px;height:24px;border:1px solid var(--ln);border-radius:6px;background:var(--bg);cursor:pointer;color:var(--mu);padding:0}.ib:hover,.ib[aria-pressed=true]{color:var(--br);border-color:var(--br)}.ib svg{width:13px;height:13px}',
    '.seg{display:inline-flex;padding:2px;border-radius:7px;background:var(--bg3);gap:2px}.seg button{border:0;background:transparent;padding:3px 9px;border-radius:5px;font-size:12px;font-weight:600;color:var(--mu);cursor:pointer;white-space:nowrap}.seg button[aria-pressed=true]{background:var(--bg);color:var(--tx);box-shadow:0 1px 2px rgba(0,0,0,.1)}',
    '.ft{display:flex;align-items:center;gap:8px;min-height:30px;padding:0 14px;border-top:1px solid var(--ln);font-size:11px;color:var(--mu);background:var(--bg2)}.ft-r{margin-left:auto;display:flex;gap:12px;align-items:center}',
    '.ft ::slotted(a),.ft a{color:var(--mu)!important;text-decoration:none!important;font-size:11px!important;font-weight:500!important}.ft ::slotted(a:hover),.ft a:hover{color:var(--br)!important}',
    '.msg{padding:28px 16px;text-align:center;color:var(--mu);font-size:12.5px}.sk{height:12px;border-radius:4px;background:linear-gradient(90deg,var(--bg3),var(--ln2),var(--bg3));background-size:200% 100%;animation:sk 1.2s infinite}@keyframes sk{to{background-position:-200% 0}}',
    '.pill{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:5px;font-size:12px;font-weight:600;white-space:nowrap}.pill.up{background:var(--upb)}.pill.dn{background:var(--dnb)}.pill.fl{background:var(--bg3);color:var(--mu)}',
    '.fu{animation:fu 1.1s ease-out}.fd{animation:fd 1.1s ease-out}@keyframes fu{0%{background:var(--upb);color:var(--up)}}@keyframes fd{0%{background:var(--dnb);color:var(--dn)}}',
    '.info{position:absolute;left:0;right:0;top:44px;bottom:30px;z-index:5;padding:16px 18px;background:var(--bg);overflow:auto;font-size:12.5px;line-height:1.75;color:var(--tx2)}.info b{color:var(--tx)}.info[hidden]{display:none}',
    '.lbl{font-size:11px;color:var(--mu);letter-spacing:.01em}',
    /* ticker */
    '.tk{display:flex;overflow:hidden;white-space:nowrap;-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent)}.tk-r{display:flex;flex:none;animation:tk var(--dur,60s) linear infinite}.tk:hover .tk-r{animation-play-state:paused}@keyframes tk{to{transform:translateX(-100%)}}',
    '.tb .tk-i{display:inline-flex;align-items:center;gap:7px;height:42px;padding:0 16px;border-right:1px solid var(--ln2)}.tb .s{font-weight:650}.tb .p{color:var(--tx2)}.tb .c{font-size:12px;font-weight:600}',
    '.tc .tk-r{gap:8px;padding:9px 4px}.tc .tk-i{display:inline-flex;align-items:center;gap:7px;padding:5px 10px 5px 6px;border:1px solid var(--ln);border-radius:999px;background:var(--bg2)}.tc .s{font-weight:650}',
    '.tbd .tk-i{display:inline-grid;grid-template-columns:auto auto;column-gap:10px;align-items:center;padding:10px 22px;border-right:1px solid var(--ln2)}.tbd .ic{grid-row:span 2}.tbd .s{font-weight:650;font-size:13px}.tbd .s small{font-weight:500;color:var(--mu);margin-left:6px}.tbd .p{font-size:15px;font-weight:650}.tbd .c{margin-left:8px;font-size:12px;font-weight:600}',
    '.tk-ft{display:flex;justify-content:flex-end;padding:3px 12px;border-top:1px solid var(--ln2);background:var(--bg2)}',
    /* price card */
    '.pc{padding:16px 16px 14px}.pc-h{display:flex;align-items:center;gap:10px}.pc-nm{display:flex;flex-direction:column;line-height:1.25;min-width:0}.pc-nm b{font-size:15px;font-weight:650}.pc-nm span{font-size:12px;color:var(--mu)}.rk{margin-left:auto;padding:2px 7px;border-radius:5px;background:var(--bg3);font-size:11px;font-weight:600;color:var(--mu);white-space:nowrap}',
    '.pc-p{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px;margin:12px 0 2px}.pc-p .v{font-size:28px;font-weight:650;letter-spacing:-.02em}.ch svg{display:block;width:100%}',
    '.st{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--ln2);margin-top:12px;padding-top:10px}.st div{display:flex;flex-direction:column;gap:2px;min-width:0}.st div+div{padding-left:12px;border-left:1px solid var(--ln2)}.st b{font-size:13px;font-weight:600}',
    '.rg{margin-top:12px}.rg-b{position:relative;height:6px;border-radius:3px;background:linear-gradient(90deg,var(--dn),var(--mu2),var(--up));opacity:.85;margin:7px 0 5px}.rg-b i{position:absolute;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:var(--bg);border:3px solid var(--tx)}.rg-l{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mu)}',
    '.pcx{display:flex;align-items:center;gap:12px;padding:12px 14px}.pcx .pc-nm{min-width:84px}.pcx .ch{flex:1;min-width:60px}.pcx .r{text-align:right}.pcx .r b{display:block;font-size:15px;font-weight:650}',
    '.hero{padding:18px 18px 14px;background:radial-gradient(120% 80% at 100% 0%,var(--hb),transparent 60%)}.hero .pc-p .v{font-size:34px}',
    /* cards */
    '.cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}.cg .cc{padding:14px;border-right:1px solid var(--ln2);border-bottom:1px solid var(--ln2)}.cc-h{display:flex;align-items:center;gap:8px}.cc-h b{font-weight:650}.cc-h .pill{margin-left:auto}.cc .v{display:block;margin:8px 0 6px;font-size:19px;font-weight:650;letter-spacing:-.01em}',
    '.cr .row{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid var(--ln2)}.cr .row:last-child{border-bottom:0}.cr .pc-nm{min-width:110px}.cr .ch{flex:1;max-width:180px;margin-left:auto}.cr .r{min-width:110px;text-align:right}.cr .r b{display:block;font-weight:650}',
    '.ct{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:1px;background:var(--ln)}.ct .tl{padding:14px;color:#fff;display:flex;flex-direction:column;gap:6px;min-height:104px}.ct .tl .ic{background:rgba(255,255,255,.2)}.ct .tl .v{font-size:18px;font-weight:650}.ct .tl .c{font-weight:600;opacity:.95}',
    /* table */
    'table{width:100%;border-collapse:collapse}th{position:sticky;top:0;z-index:1;padding:8px 12px;font-size:11px;font-weight:600;color:var(--mu);text-align:right;background:var(--bg2);border-bottom:1px solid var(--ln);white-space:nowrap}td{padding:10px 12px;text-align:right;border-bottom:1px solid var(--ln2);white-space:nowrap}tbody tr:last-child td{border-bottom:0}tbody tr:hover td{background:var(--bg2)}th.l,td.l{text-align:left}',
    '.cn{display:flex;align-items:center;gap:9px}.cn b{font-weight:650}.cn small{color:var(--mu);font-size:11.5px;max-width:110px;overflow:hidden;text-overflow:ellipsis}.tdr{color:var(--mu);width:34px}.sp svg{display:block;width:96px;height:30px;margin-left:auto}',
    '.sc{overflow:auto}.mb{display:block;width:100%;padding:10px;border:0;border-top:1px solid var(--ln);background:var(--bg);font-size:12.5px;font-weight:600;color:var(--br);cursor:pointer}.mb:hover{background:var(--brb)}',
    '.bar{position:relative;height:6px;width:120px;margin-left:auto;border-radius:3px;background:var(--bg3)}.bar::after{content:"";position:absolute;left:50%;top:-2px;bottom:-2px;width:1px;background:var(--mu2)}.bar i{position:absolute;top:0;bottom:0;border-radius:3px}',
    /* bubbles + heatmap */
    '.bbw{position:relative;overflow:hidden;touch-action:none}.bbw canvas{display:block;width:100%;cursor:grab}.bbw canvas.hov{cursor:pointer}.bbw canvas.drag{cursor:grabbing}',
    '.hm{position:relative;overflow:hidden;background:#262931}.hm-i{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;overflow:hidden;text-align:center;line-height:1.15;color:#fff;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(0,0,0,.35);transition:filter .12s}.hm-i:hover{filter:brightness(1.2);z-index:2;box-shadow:inset 0 0 0 2px #fff}.hm-i b{font-weight:700}.hm-i .ic{background:rgba(255,255,255,.18)}.hm.soft{background:var(--bg3)}.hm.soft .hm-i{box-shadow:inset 0 0 0 1px var(--bg)}',
    '.lg{display:flex;align-items:center;font-size:10px;font-weight:600}.lg span{display:inline-block;min-width:26px;padding:0 3px;height:14px;line-height:14px;text-align:center;color:#fff}',
    '.pop{position:absolute;z-index:6;left:50%;top:50%;width:min(300px,calc(100% - 24px));transform:translate(-50%,-50%);padding:16px;border:1px solid var(--ln);border-radius:12px;background:var(--bg);box-shadow:0 18px 50px rgba(0,0,0,.28);color:var(--tx)}.pop[hidden]{display:none}.pop .x{position:absolute;right:10px;top:10px}.pop .pc-p .v{font-size:24px}.pop .go{display:block;margin-top:12px;padding:9px;border-radius:8px;background:var(--br);color:#fff;text-align:center;text-decoration:none;font-weight:600;font-size:12.5px}',
    /* gauges */
    '.gw{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.gw>.gi{padding:14px 16px 16px}.gw>.gi+.gi{border-left:1px solid var(--ln2)}',
    '.gi-h{display:flex;align-items:center;gap:8px;font-weight:650}.gi-h small{margin-left:auto;font-weight:500;color:var(--mu);font-size:11px}',
    '.dial svg{display:block;width:100%;max-width:280px;margin:6px auto 0}.dial .tick{stroke:var(--mu2)}.dial .tl{fill:var(--mu);font-size:9.5px;font-family:inherit}.needle{fill:var(--tx)}.cap{fill:var(--bg);stroke:var(--tx);stroke-width:2.5}',
    '.gv{text-align:center;margin-top:-4px}.gv b{display:block;font-size:30px;font-weight:650;letter-spacing:-.02em;line-height:1.1}.gv span{font-size:12.5px;font-weight:650}',
    '.kv{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;border-top:1px solid var(--ln2);padding-top:10px}.kv div{display:flex;flex-direction:column;gap:2px;align-items:center;text-align:center}.kv b{font-weight:650}',
    '.hist{margin-top:10px}.hist svg{display:block;width:100%;height:40px;margin-top:4px}',
    '.mt{padding-top:12px}.mt-v{display:flex;align-items:baseline;gap:10px}.mt-v b{font-size:32px;font-weight:650;letter-spacing:-.02em}.mt-w{position:relative;margin:20px 0 6px}.mt-b{display:flex;height:10px;border-radius:5px;overflow:hidden;gap:2px}.mt-b span{flex:1}.mt-m{position:absolute;top:-10px;width:0;height:0;margin-left:-6px;border:6px solid transparent;border-top:8px solid var(--tx)}.mt-l{display:flex;justify-content:space-between;font-size:10.5px;color:var(--mu)}',
    '.rgw{display:flex;align-items:center;gap:16px;padding-top:10px}.rgw .ring{position:relative;flex:none;width:124px;height:124px}.rgw svg{width:124px;height:124px}.rgw .rc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.rgw .rc b{font-size:26px;font-weight:650}.rgw .rc span{font-size:11.5px;font-weight:650}.rgw dl{flex:1;margin:0;display:grid;gap:8px}.rgw dl div{display:flex;justify-content:space-between;gap:8px;border-bottom:1px dashed var(--ln2);padding-bottom:6px}.rgw dt{color:var(--mu)}.rgw dd{margin:0;font-weight:650}',
    /* funding */
    '.cd{font-size:11.5px;color:var(--mu)}.fcg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1px;background:var(--ln2)}.fcg .fc{padding:12px 14px;background:var(--bg);display:flex;flex-direction:column;gap:4px}.fc .v{font-size:18px;font-weight:650}',
    /* converter */
    '.cv{padding:16px}.fld{padding:12px 14px;border:1px solid var(--ln);border-radius:12px;background:var(--bg2);transition:border-color .15s,box-shadow .15s}.fld:focus-within{border-color:var(--br);box-shadow:0 0 0 3px var(--brb)}.fld-t{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mu)}.fld-r{display:flex;align-items:center;gap:10px;margin-top:6px}.fld input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--tx);font-size:24px;font-weight:600;font-variant-numeric:tabular-nums;padding:0}.fld .out{flex:1;min-width:0;font-size:24px;font-weight:600;font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis}',
    '.sw{position:relative;height:8px}.sw button{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36px;height:36px;border-radius:11px;border:4px solid var(--bg);background:var(--bg3);cursor:pointer;display:grid;place-items:center;color:var(--tx);z-index:1}.sw button:hover{color:var(--br)}.sw svg{width:16px;height:16px}',
    '.pk{position:relative}.pk-b{display:inline-flex;align-items:center;gap:7px;padding:5px 10px 5px 5px;border:1px solid var(--ln);border-radius:999px;background:var(--bg);font-weight:650;cursor:pointer;white-space:nowrap}.pk-b:hover{border-color:var(--mu2)}.pk-b svg{width:10px;height:10px;color:var(--mu)}',
    '.pk-m{position:absolute;right:0;top:calc(100% + 6px);z-index:8;width:270px;max-height:320px;display:flex;flex-direction:column;border:1px solid var(--ln);border-radius:10px;background:var(--bg);box-shadow:0 14px 40px rgba(0,0,0,.2);overflow:hidden}.pk-m[hidden]{display:none}.pk-m input{margin:8px;padding:8px 10px;border:1px solid var(--ln);border-radius:8px;background:var(--bg2);color:var(--tx);font:inherit;outline:0}.pk-l{overflow:auto}.pk-o{display:flex;align-items:center;gap:9px;width:100%;padding:8px 12px;border:0;background:none;cursor:pointer;text-align:left}.pk-o:hover,.pk-o[aria-selected=true]{background:var(--bg3)}.pk-o small{color:var(--mu);margin-left:auto}',
    '.rt{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px;font-size:12px;color:var(--mu)}.rt b{color:var(--tx);font-weight:600}',
    '.inl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:14px}.inl input{width:130px;height:40px;padding:0 12px;border:1px solid var(--ln);border-radius:9px;background:var(--bg2);color:var(--tx);font-size:16px;font-weight:600;font-variant-numeric:tabular-nums;outline:0}.inl input:focus{border-color:var(--br);box-shadow:0 0 0 3px var(--brb)}.inl .eq{color:var(--mu);font-weight:600;padding:0 2px}.inl .out{min-width:90px;font-size:19px;font-weight:650;font-variant-numeric:tabular-nums}',
    '.qk{display:flex;gap:6px;margin-top:10px}.qk button{flex:1;padding:6px 0;border:1px solid var(--ln);border-radius:7px;background:var(--bg);font-size:12px;font-weight:600;cursor:pointer}.qk button:hover{border-color:var(--br);color:var(--br)}.qt table td{padding:7px 4px}',
    /* signals */
    '.bd{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:5px;font-size:11.5px;font-weight:650;white-space:nowrap}.bd.bull,.bd.win{background:var(--upb);color:var(--up)}.bd.bear,.bd.loss{background:var(--dnb);color:var(--dn)}.bd.open{background:var(--brb);color:var(--br)}.bd.open::before{content:"";width:5px;height:5px;border-radius:50%;background:currentColor;animation:lv 2s infinite}',
    '.fd-i{position:relative;display:flex;align-items:center;gap:12px;padding:11px 14px 11px 17px;border-bottom:1px solid var(--ln2)}.fd-i::before{content:"";position:absolute;left:0;top:9px;bottom:9px;width:3px;border-radius:0 3px 3px 0;background:var(--c)}.fd-i .m{flex:1;min-width:0}.fd-i .m div{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.fd-i .m p{margin:3px 0 0;font-size:12px;color:var(--mu)}.new,.new td{animation:nw 2.6s ease-out}@keyframes nw{0%{background:var(--brb)}}',
    /* kronos */
    '.kc-img{display:block;width:100%;height:auto;background:#fff;border-bottom:1px solid var(--ln2)}.kc-n{display:grid;grid-template-columns:repeat(4,1fr)}.kc-n div{padding:10px 12px;display:flex;flex-direction:column;gap:2px}.kc-n div+div{border-left:1px solid var(--ln2)}.kc-n b{font-weight:650}.kc-a{display:block;padding:10px;text-align:center;border-top:1px solid var(--ln);font-weight:600;font-size:12.5px;color:var(--br);text-decoration:none}.kc-a:hover{background:var(--brb)}.kc-cap{position:relative;display:block;margin:0}.kc-cap figcaption{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;padding:12px 14px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff;font-weight:600}',
    '@media (max-width:520px){.st{grid-template-columns:1fr 1fr}.st div:nth-child(3){display:none}.kc-n{grid-template-columns:1fr 1fr}.kc-n div:nth-child(3){border-left:0}.hide-s{display:none}.gw>.gi+.gi{border-left:0;border-top:1px solid var(--ln2)}}',
  ].join('');

  CSS += [
    /* chart */
    '.kh{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px;padding:12px 14px 4px}.kh .v{font-size:22px;font-weight:650;letter-spacing:-.01em}.kh .ohlc{font-size:11.5px;color:var(--mu)}.kh .ohlc b{color:var(--tx2);font-weight:600;margin-right:6px}',
    '.kc{position:relative;padding:0 0 4px}.kc svg{display:block;width:100%}.kc .ax{fill:var(--mu);font-size:10px;font-family:inherit}.kc .gl{stroke:var(--ln2)}.kc .xh{stroke:var(--mu2);stroke-dasharray:3 3}.kc .tag{fill:var(--tx)}.kc .tagt{fill:var(--bg);font-size:10px;font-weight:700}',
    /* label */
    '.wl{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;box-shadow:none;overflow:visible;border-radius:0;vertical-align:middle}',
    '.lb{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;line-height:1;white-space:nowrap;text-decoration:none;color:var(--tx)}.lb b{font-weight:650}.lb-pill{padding:5px 9px 5px 5px;border:1px solid var(--ln);border-radius:999px;background:var(--bg)}.lb-badge{padding:4px 8px 4px 4px;border-radius:8px;background:var(--bg2);border:1px solid var(--ln)}.lb-badge svg{width:46px;height:18px}',
    '.lb-cr{font-size:10.5px;color:var(--mu);white-space:nowrap}.lb-cr ::slotted(a),.lb-cr a{color:var(--mu)!important;text-decoration:none!important;font-size:10.5px!important}',
    /* ta */
    '.tg{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--ln2)}.tg>div{padding:10px 8px;text-align:center}.tg>div+div{border-left:1px solid var(--ln2)}.tg b{display:block;font-size:13px;font-weight:650;margin:2px 0}.cnt{display:flex;gap:10px;font-size:11px}.tg .cnt{justify-content:center;gap:8px}',
    '.tbar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:var(--bg3);margin:6px 0 4px}.tbar i{display:block}.trow{padding:12px 16px;border-bottom:1px solid var(--ln2)}.trow:last-child{border-bottom:0}.trow .top{display:flex;justify-content:space-between;align-items:center}.trow .top b{font-weight:650}',
    '.rk2{display:inline-block;padding:2px 8px;border-radius:5px;font-size:12px;font-weight:700}.rk2.strong_buy,.rk2.buy{background:var(--upb);color:var(--up)}.rk2.strong_sell,.rk2.sell{background:var(--dnb);color:var(--dn)}.rk2.neutral{background:var(--bg3);color:var(--mu)}',
    /* global */
    '.gs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.gs>div{padding:12px 14px;border-right:1px solid var(--ln2);border-bottom:1px solid var(--ln2)}.gs b{display:block;font-size:18px;font-weight:650;margin-top:3px}',
    '.gs4{grid-template-columns:repeat(4,1fr)}@media (max-width:560px){.gs4{grid-template-columns:1fr 1fr}}',
    '.domb{display:flex;height:12px;border-radius:6px;overflow:hidden;margin:8px 0}.domb i{display:block}.doml{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px}.doml span{display:inline-flex;align-items:center;gap:5px}.doml i{width:8px;height:8px;border-radius:2px;display:inline-block}',
    '.strip{display:flex;flex-wrap:wrap;gap:6px 22px;align-items:center;padding:10px 14px;font-size:12.5px}.strip span{color:var(--mu)}.strip b{color:var(--tx);font-weight:650;margin-left:5px}',
    /* halving */
    '.hv{padding:16px}.cdt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.cdt div{padding:12px 6px;border:1px solid var(--ln);border-radius:10px;background:var(--bg2);text-align:center}.cdt b{display:block;font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1.1}.cdt span{font-size:11px;color:var(--mu)}',
    '.pg{position:relative;height:10px;border-radius:5px;background:var(--bg3);overflow:hidden;margin:10px 0 6px}.pg i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:linear-gradient(90deg,#f7931a,#ffb547)}',
    /* gas */
    '.gsec{padding:12px 14px;border-bottom:1px solid var(--ln2)}.gsec:last-child{border-bottom:0}.gsec h4{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:13px;font-weight:650}.gsec h4 small{margin-left:auto;font-weight:500;color:var(--mu);font-size:11px}.gt{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px}.gt div{padding:10px;border:1px solid var(--ln);border-radius:10px;text-align:center}.gt .lbl{display:block}.gt b{display:block;font-size:18px;font-weight:650;margin:3px 0 1px}.gt small{font-size:11px;color:var(--mu)}',
    /* liquidations */
    '.lq{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--ln2)}.lq .m{flex:1;min-width:0}.lq .m div{display:flex;align-items:center;gap:7px}.lq .amt{text-align:right;min-width:92px}.lq .amt b{display:block;font-weight:650}.lq .vb{height:3px;border-radius:2px;margin-top:4px;margin-left:auto}',
    '.lsum{padding:14px 16px}.lsum .split{display:flex;height:12px;border-radius:6px;overflow:hidden;margin:10px 0 6px}.lsum .split i{display:block}',
    /* articles */
    '.ar{display:flex;gap:12px;padding:12px 14px;border-bottom:1px solid var(--ln2);text-decoration:none;color:inherit}.ar:hover{background:var(--bg2)}.ar img{flex:none;width:104px;height:66px;border-radius:8px;object-fit:cover;background:var(--bg3)}.ar h5{margin:0 0 4px;font-size:13.5px;line-height:1.45;font-weight:650;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ar p{margin:0;font-size:11.5px;color:var(--mu)}',
    '.arg{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1px;background:var(--ln2)}.arg a{display:flex;flex-direction:column;background:var(--bg);text-decoration:none;color:inherit}.arg a:hover h5{color:var(--br)}.arg img{width:100%;aspect-ratio:16/9;object-fit:cover;background:var(--bg3)}.arg div{padding:10px 12px 12px}.arg h5{margin:0 0 6px;font-size:13px;line-height:1.45;font-weight:650;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.arg p{margin:0;font-size:11px;color:var(--mu)}',
    '.arc a{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid var(--ln2);text-decoration:none;color:inherit;font-size:13px}.arc a:hover{color:var(--br)}.arc span{flex:none;font-size:11.5px;color:var(--mu)}',
  ].join('');

  CSS += [
    '.chip{display:inline-block;padding:2px 7px;border-radius:5px;font-size:11.5px;font-weight:650;white-space:nowrap}.chip.b1{background:var(--upb);color:var(--up)}.chip.b-1{background:var(--dnb);color:var(--dn)}.chip.b0{background:var(--bg3);color:var(--mu)}',
    '.ig{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:1px;background:var(--ln2)}.ig>div{padding:12px 14px;background:var(--bg);display:flex;flex-direction:column;gap:5px}.ig .v{font-size:15px;font-weight:650}.ig .sub{font-size:11.5px;color:var(--mu)}',
    '.mx td,.mx th{text-align:center}.mx td.l,.mx th.l{text-align:left}.mx .chip{min-width:58px}',
    '.ld{padding:6px 0}.ld-r{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:10px;padding:7px 16px}.ld-r b{font-weight:650}.ld-r .k{font:700 11.5px inherit;padding:2px 0;border-radius:4px;text-align:center}.ld-r .k.r{background:var(--dnb);color:var(--dn)}.ld-r .k.s{background:var(--upb);color:var(--up)}.ld-r .k.p{background:var(--brb);color:var(--br)}.ld-now{position:relative;display:flex;align-items:center;gap:8px;padding:4px 16px;color:var(--br);font-size:11.5px;font-weight:650}.ld-now::before,.ld-now::after{content:"";flex:1;height:1px;background:var(--br)}',
    '.lm{padding:8px 0}.lm-r{display:grid;grid-template-columns:86px 1fr 64px;align-items:center;gap:8px;padding:1.5px 14px;font-size:11px}.lm-r i{display:block;height:9px;border-radius:2px}.lm-r .pz{color:var(--mu);text-align:right}.lm-r .u{text-align:right;color:var(--mu)}.lm-cur{display:grid;grid-template-columns:auto 1fr;gap:10px;padding:5px 14px;font-size:11.5px;font-weight:700;color:var(--br);white-space:nowrap}.lm-cur span:last-child{border-top:2px dashed var(--br);align-self:center}',
    '.hc{display:flex;flex-direction:column;gap:1px;padding:10px 14px}.hc-r{display:grid;grid-template-columns:76px 1fr;gap:8px;align-items:center;font-size:10.5px;color:var(--mu)}.hc-r i{height:7px;border-radius:2px}',
    '.ttr{padding:12px 16px;border-bottom:1px solid var(--ln2)}.ttr .top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.ttr .top b{font-weight:650}.ls2{display:flex;height:10px;border-radius:5px;overflow:hidden;margin:8px 0 4px}.ls2 i{display:block}',
    '.tkb{display:flex;align-items:center;gap:2px;height:130px;padding:10px 14px 4px}.tkb div{flex:1;display:flex;flex-direction:column;justify-content:center;height:100%}.tkb i{display:block;border-radius:2px 2px 0 0}.tkb i.s{border-radius:0 0 2px 2px}',
    '.dpc{padding:6px 0 0}.dpc svg{display:block;width:100%}.dpc .ax{fill:var(--mu);font-size:10px}',
    '.ostr{padding:10px 14px}.ostr-r{display:grid;grid-template-columns:70px 1fr 1fr;gap:6px;align-items:center;padding:3px 0;font-size:11.5px}.ostr-r .c{display:flex;justify-content:flex-end}.ostr-r i{display:block;height:10px;border-radius:2px}',
  ].join('');

  /* --------------------------------------------------------------- charts */
  function area(vals, w, h, opt) {
    opt = opt || {}; if (!vals || vals.length < 2) return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="height:' + h + 'px"></svg>';
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), r = hi - lo || 1, up = vals[vals.length - 1] >= vals[0], col = opt.color || (up ? 'var(--up)' : 'var(--dn)'), id = 'g' + (++uid), pad = 3;
    var P = vals.map(function (v, i) { return [i * w / (vals.length - 1), pad + (1 - (v - lo) / r) * (h - pad * 2)]; });
    var d = 'M' + P.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), last = P[P.length - 1];
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" style="height:' + h + 'px"><defs><linearGradient id="' + id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity="' + (opt.fill == null ? 0.18 : opt.fill) + '"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + d + ' L' + w + ' ' + h + ' L0 ' + h + 'Z" fill="url(#' + id + ')"/>' +
      (opt.base ? '<line x1="0" x2="' + w + '" y1="' + P[0][1].toFixed(1) + '" y2="' + P[0][1].toFixed(1) + '" stroke="var(--mu2)" stroke-dasharray="3 4" stroke-width="1" vector-effect="non-scaling-stroke"/>' : '') +
      '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (opt.sw || 1.6) + '" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>' +
      (opt.dot ? '<circle cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="3.2" fill="' + col + '"/>' : '') + '</svg>';
  }
  // Continuous diverging scale: any move gets a colour (minimum 28% intensity), full colour at ±5%; exactly 0 stays neutral.
  function mix(a, b, k) { return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * k); }).join(',') + ')'; }
  function scale(neutral, dn, up) { return function (c) { c = +c || 0; if (!c) return mix(neutral, neutral, 0); var k = 0.28 + 0.72 * Math.min(1, Math.abs(c) / 5); return mix(neutral, c > 0 ? up : dn, k); }; }
  var heatCol = scale([58, 63, 75], [246, 53, 56], [48, 204, 90]);
  var HEAT_SCALES = { classic: heatCol, soft: scale([232, 236, 242], [240, 68, 84], [22, 178, 112]), mono: scale([62, 70, 86], [240, 138, 36], [59, 130, 246]) };
  var LEGEND = [-5, -3, -1, 0, 1, 3, 5];
  function squarify(items, x, y, w, h) {
    var out = [], rest = items.slice();
    function worst(row, side, sc) { var s = 0, mx = 0, mn = Infinity; row.forEach(function (r) { var a = r.v * sc; s += a; mx = Math.max(mx, a); mn = Math.min(mn, a); }); return Math.max(side * side * mx / (s * s), s * s / (side * side * mn)); }
    while (rest.length) {
      var sc = (w * h) / rest.reduce(function (s, i) { return s + i.v; }, 0), side = Math.min(w, h), row = [rest[0]], i = 1;
      while (i < rest.length && worst(row.concat(rest[i]), side, sc) <= worst(row, side, sc)) row.push(rest[i++]);
      var sum = row.reduce(function (s, r) { return s + r.v * sc; }, 0), th = sum / side, off = 0;
      row.forEach(function (r) { var len = r.v * sc / th; out.push(w >= h ? { x: x, y: y + off, w: th, h: len, it: r } : { x: x + off, y: y, w: len, h: th, it: r }); off += len; });
      if (w >= h) { x += th; w -= th; } else { y += th; h -= th; }
      rest = rest.slice(row.length);
    }
    return out;
  }
  var SVG_I = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6.5"/><path d="M8 7.2v4M8 4.8v.1" stroke-linecap="round"/></svg>';
  var SVG_X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  var SVG_SW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 2v11M2 10l3 3 3-3M11 14V3M8 6l3-3 3 3"/></svg>';
  var SVG_DN = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3.5l3 3 3-3"/></svg>';

  /* ---------------------------------------------------- shell + live patch */
  // Widgets render HTML strings. patch() keeps existing nodes when the set of [data-k] keys is unchanged and
  // only syncs those nodes (attributes + content, flashing [data-f] numbers green/red) and the [data-act] controls,
  // so marquees keep scrolling, canvases keep running and open panels stay open.
  function syncNode(o, n) { [].forEach.call(n.attributes, function (a) { if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); }); if (o.innerHTML !== n.innerHTML) o.innerHTML = n.innerHTML; }
  function patch(host, html) {
    var tpl = document.createElement('template'); tpl.innerHTML = html;
    var keys = function (root) { return [].map.call(root.querySelectorAll('[data-k]'), function (e) { return e.getAttribute('data-k'); }).join('|'); };
    var sig = keys(tpl.content);
    if (!host.firstChild || host.getAttribute('data-sig') !== sig) { host.innerHTML = html; host.setAttribute('data-sig', sig); return true; }
    var olds = host.querySelectorAll('[data-k]'), news = tpl.content.querySelectorAll('[data-k]');
    for (var i = 0; i < news.length; i++) {
      var o = olds[i], n = news[i]; if (!o) continue;
      var before = o.textContent, flash = o.hasAttribute('data-f');
      syncNode(o, n);
      if (flash && before !== o.textContent) { var a = parseFloat(before.replace(/[^0-9.\-]/g, '')), b = parseFloat(o.textContent.replace(/[^0-9.\-]/g, '')); if (isFinite(a) && isFinite(b) && a !== b) { o.classList.remove('fu', 'fd'); void o.offsetWidth; o.classList.add(b > a ? 'fu' : 'fd'); } }
    }
    var oa = host.querySelectorAll('[data-act]'), na = tpl.content.querySelectorAll('[data-act]');
    if (oa.length === na.length) for (var j = 0; j < na.length; j++) syncNode(oa[j], na[j]);
    return false;
  }

  function Widget(el) {
    this.el = el; this.type = el.dataset.widget; this.lang = el.dataset.lang === 'en' ? 'en' : 'zh'; this.t = I18N[this.lang];
    this.style = el.dataset.style || ''; this.state = {};
    var root = this.root = el.attachShadow ? el.attachShadow({ mode: 'open' }) : el;
    var hasLink = !!el.querySelector('a[href*="coinpred.com"]');
    var HOME = { signals: '/review/', kronos: '/kronos-daily/', longshort: '/signal-lab/', fng: '/signal-lab/', funding: '/signal-lab/', ta: '/signal-lab/', chart: '/signal-lab/', liquidations: '/signal-lab/', oi: '/signal-lab/', articles: '/news/', indicators: '/signal-lab/', pivots: '/signal-lab/', liqmap: '/signal-lab/', toptrader: '/signal-lab/', taker: '/signal-lab/', depth: '/signal-lab/', options: '/signal-lab/', whales: '/onchain/whale-alerts/', exflows: '/onchain/exchange-flows/', hlwhales: '/onchain/hyperliquid-whales/', stablecoins: '/onchain/stablecoins/', traders: '/onchain/top-traders/' };
    this.credit = hasLink ? '<slot></slot>' : '<a href="' + SITE + (this.lang === 'zh' ? '/zh' : '') + (HOME[this.type] || '/widgets/') + '" target="_blank" rel="noopener">' + (this.lang === 'zh' ? 'Coinpred 行情组件' : 'Coinpred widgets') + '</a>';
    if (this.type === 'label') el.style.display = el.style.display || 'inline-block';
    root.innerHTML = '<style>' + CSS + (this.type === 'label' ? ':host{display:inline-block;vertical-align:middle}' : '') + '</style><div class="w' + (this.type === 'label' ? ' wl' : '') + '"><div class="bc"><div class="msg"><div class="sk" style="width:60%;margin:0 auto 10px"></div><div class="sk" style="width:40%;margin:0 auto"></div></div></div></div>';
    this.box = root.querySelector('.w'); this.body = root.querySelector('.bc');
  }
  Widget.prototype.frame = function (o) {
    var t = this.t;
    if (o.inline) return o.body + '<span class="lb-cr">' + this.credit + '</span>';
    if (o.bare) return o.body + '<div class="tk-ft">' + this.credit + '</div>';
    return '<div class="hd"><div class="hd-t"><span class="live"></span>' + esc(o.title) + '</div><div class="hd-r">' + (o.ctrl || '') + (o.sub ? '<span class="hd-s hide-s">' + esc(o.sub) + '</span>' : '') + (o.info ? '<button class="ib" data-act="info" aria-label="' + t.info + '" title="' + t.info + '">' + SVG_I + '</button>' : '') + '</div></div>' +
      o.body + (o.info ? '<div class="info" hidden>' + o.info + '</div>' : '') +
      '<div class="ft"><span class="n" data-k="clock">' + t.upd + ' ' + clock() + '</span><div class="ft-r">' + (o.foot || '') + this.credit + '</div></div>';
  };
  Widget.prototype.draw = function () {
    var self = this, fn = W[this.type];
    return Promise.resolve().then(function () { return fn.call(self); }).then(function (o) {
      if (o.keep && self.body.querySelector('.hd')) { var ck = self.body.querySelector('[data-k=clock]'); if (ck) ck.textContent = self.t.upd + ' ' + clock(); if (o.after) o.after.call(self, false); return; }
      var first = patch(self.body, self.frame(o));
      if (o.after) o.after.call(self, first);
    }).catch(function (e) { if (!self.body.querySelector('.hd,.tk')) self.body.innerHTML = '<div class="msg">' + self.t.err + '</div>'; if (window.console) console.warn('[coinpred widget]', self.type, e); });
  };
  Widget.prototype.on = function (sel, ev, fn) { var self = this; this.root.addEventListener(ev, function (e) { var t = e.target.closest && e.target.closest(sel); if (t && self.root.contains(t)) fn.call(self, t, e); }); };

  /* ------------------------------------------------------------- widgets */
  var W = {};
  function pickMarket(m, coins) { return coins.map(function (c) { return m.coins.filter(function (x) { return x.s === c; })[0]; }).filter(Boolean); }
  function coinHead(c, size) { return icon(c.s, size) + '<div class="pc-nm"><b>' + esc(c.n) + '</b><span>' + esc(c.s) + ' / USDT</span></div>'; }
  function rangeBar(c, t) { var k = c.h > c.l ? Math.max(0, Math.min(1, (c.p - c.l) / (c.h - c.l))) : 0.5; return '<div class="rg"><div class="lbl">' + t.range + '</div><div class="rg-b" data-k="rgb"><i style="left:' + (k * 100).toFixed(1) + '%"></i></div><div class="rg-l n"><span>' + price(c.l) + '</span><span>' + price(c.h) + '</span></div></div>'; }

  // 1. Price ticker — styles: bar | chip | board
  W.ticker = function () {
    var el = this.el, st = this.style || 'bar', n = Math.max(5, Math.min(40, +el.dataset.limit || 20));
    return market().then(function (m) {
      var list = el.dataset.coins ? pickMarket(m, coinsOf(el, 'BTC')) : m.coins.slice(0, n);
      var item = function (c, i) {
        var d = dir(c.c);
        if (st === 'chip') return '<span class="tk-i">' + icon(c.s, 20) + '<span class="s">' + esc(c.s) + '</span><span class="n" data-k="p' + i + '" data-f>' + price(c.p) + '</span><span class="pill n ' + d + '" data-k="c' + i + '">' + arrow(c.c) + ' ' + Math.abs(c.c).toFixed(2) + '%</span></span>';
        if (st === 'board') return '<span class="tk-i">' + icon(c.s, 30) + '<span class="s">' + esc(c.s) + '<small>' + esc(c.n) + '</small></span><span><span class="p n" data-k="p' + i + '" data-f>$' + price(c.p) + '</span><span class="c n ' + d + '" data-k="c' + i + '">' + pct(c.c) + '</span></span></span>';
        return '<span class="tk-i">' + icon(c.s, 18) + '<span class="s">' + esc(c.s) + '</span><span class="p n" data-k="p' + i + '" data-f>$' + price(c.p) + '</span><span class="c n ' + d + '" data-k="c' + i + '">' + arrow(c.c) + ' ' + Math.abs(c.c).toFixed(2) + '%</span></span>';
      };
      var items = list.map(item).join(''), dup = list.map(function (c, i) { return item(c, i + 1000); }).join('');
      var cls = st === 'chip' ? 'tc' : st === 'board' ? 'tbd' : 'tb';
      return { bare: true, body: '<div class="tk ' + cls + '" style="--dur:' + Math.max(25, list.length * (st === 'board' ? 5 : 3.6)) + 's"><div class="tk-r">' + items + '</div><div class="tk-r" aria-hidden="true">' + dup + '</div></div>' };
    });
  };

  // 2. Single coin card — styles: classic | compact | hero
  W.price = function () {
    var t = this.t, st = this.style || 'classic', coin = coinsOf(this.el, 'BTC')[0];
    return Promise.all([market(), sparks([coin])]).then(function (r) {
      var c = pickMarket(r[0], [coin])[0]; if (!c) throw new Error('coin ' + coin);
      var s = r[1][coin], d = dir(c.c), chgAbs = c.p - c.p / (1 + c.c / 100);
      var pv = '<div class="pc-p"><span class="v n" data-k="p" data-f>$' + price(c.p) + '</span><span class="pill n ' + d + '" data-k="c">' + pct(c.c) + '</span><span class="n mu" data-k="a" style="font-size:12px">' + (chgAbs >= 0 ? '+' : '−') + price(Math.abs(chgAbs)) + ' · 24h</span></div>';
      var stats = '<div class="st"><div><span class="lbl">' + t.h + '</span><b class="n" data-k="h">' + price(c.h) + '</b></div><div><span class="lbl">' + t.l + '</span><b class="n" data-k="l">' + price(c.l) + '</b></div><div><span class="lbl">' + t.vol + '</span><b class="n" data-k="v">$' + big(c.v) + '</b></div></div>';
      if (st === 'compact') return { title: c.n, sub: '24h', body: '<div class="pcx">' + icon(c.s, 34) + '<div class="pc-nm"><b>' + esc(c.s) + '</b><span>' + esc(c.n) + '</span></div><div class="ch" data-k="ch">' + area(s, 160, 40, { fill: 0.12 }) + '</div><div class="r"><b class="n" data-k="p" data-f>$' + price(c.p) + '</b><span class="pill n ' + d + '" data-k="c">' + pct(c.c) + '</span></div></div>' };
      if (st === 'hero') return { title: c.n + ' · ' + c.s, sub: (c.r ? '#' + c.r + ' · ' : '') + t.mcap + ' $' + big(c.m), body: '<div class="hero" data-k="hero" style="--hb:' + (c.c >= 0 ? 'var(--upb)' : 'var(--dnb)') + '"><div class="pc-h">' + coinHead(c, 40) + '</div>' + pv.replace(/ data-k="[pca]"( data-f)?/g, '') + '<div class="ch" style="margin-top:8px">' + area(s, 400, 92, { dot: true, base: true }) + '</div>' + rangeBar(c, t).replace(' data-k="rgb"', '') + stats.replace(/ data-k="[hlv]"/g, '') + '</div>' };
      return { title: c.n, sub: c.r ? '#' + c.r + ' · ' + t.mcap + ' $' + big(c.m) : '', body: '<div class="pc"><div class="pc-h">' + coinHead(c, 36) + '</div>' + pv + '<div class="ch" data-k="ch" style="margin-top:8px">' + area(s, 400, 72, { dot: true }) + '</div>' + stats + '</div>' };
    });
  };

  // 3. Multi-coin cards — styles: grid | rows | tiles
  W.cards = function () {
    var t = this.t, st = this.style || 'grid', coins = coinsOf(this.el, 'BTC,ETH,SOL,XRP').slice(0, 12);
    return Promise.all([market(), st === 'tiles' ? {} : sparks(coins)]).then(function (r) {
      var list = pickMarket(r[0], coins), S = r[1], body;
      if (st === 'rows') body = '<div class="cr">' + list.map(function (c, i) { return '<div class="row">' + icon(c.s, 30) + '<div class="pc-nm"><b>' + esc(c.s) + '</b><span>' + esc(c.n) + '</span></div><div class="ch hide-s" data-k="s' + i + '">' + area(S[c.s], 160, 32, { fill: 0.1 }) + '</div><div class="r"><b class="n" data-k="p' + i + '" data-f>$' + price(c.p) + '</b><span class="n ' + dir(c.c) + '" data-k="c' + i + '" style="font-size:12px;font-weight:600">' + pct(c.c) + '</span></div></div>'; }).join('') + '</div>';
      else if (st === 'tiles') body = '<div class="ct">' + list.map(function (c, i) { return '<div class="tl" data-k="t' + i + '" style="background:' + heatCol(c.c) + '"><div class="cn">' + icon(c.s, 24) + '<b>' + esc(c.s) + '</b></div><span class="v n">$' + price(c.p) + '</span><span class="c n">' + pct(c.c) + '</span></div>'; }).join('') + '</div>';
      else body = '<div class="cg">' + list.map(function (c, i) { return '<div class="cc"><div class="cc-h">' + icon(c.s, 24) + '<b>' + esc(c.s) + '</b><span class="pill n ' + dir(c.c) + '" data-k="c' + i + '">' + pct(c.c) + '</span></div><span class="v n" data-k="p' + i + '" data-f>$' + price(c.p) + '</span><div class="ch" data-k="s' + i + '">' + area(S[c.s], 200, 44, { fill: 0.14 }) + '</div></div>'; }).join('') + '</div>';
      return { title: t.cards, sub: '24h · USDT', body: body };
    });
  };

  // 4. Leaderboard with tabs + show more — styles: table | compact | bars
  W.list = function () {
    var t = this.t, st = this.style || 'table', S = this.state;
    if (S.sort == null) S.sort = this.el.dataset.sort || 'volume';
    if (S.n == null) S.n = Math.max(5, Math.min(100, +this.el.dataset.limit || 10));
    return market().then(function (m) {
      var a = m.coins.slice(); if (S.sort === 'gainers') a.sort(function (x, y) { return y.c - x.c; }); else if (S.sort === 'losers') a.sort(function (x, y) { return x.c - y.c; });
      a = a.slice(0, S.n);
      var mx = Math.max.apply(null, a.map(function (c) { return Math.abs(c.c); })) || 1;
      return (st === 'table' ? sparks(a.slice(0, 30).map(function (c) { return c.s; })) : Promise.resolve({})).then(function (Sp) {
        var head, rows;
        if (st === 'compact') { head = '<th class="l">' + t.rank + '</th><th class="l">' + t.coin + '</th><th>' + t.price + '</th><th>' + t.chg + '</th>'; rows = a.map(function (c, i) { return '<tr><td class="l tdr n">' + (i + 1) + '</td><td class="l"><div class="cn">' + icon(c.s, 20) + '<b>' + esc(c.s) + '</b></div></td><td class="n" data-k="p' + c.s + '" data-f>$' + price(c.p) + '</td><td><span class="pill n ' + dir(c.c) + '" data-k="c' + c.s + '">' + pct(c.c) + '</span></td></tr>'; }).join(''); }
        else if (st === 'bars') { head = '<th class="l">' + t.rank + '</th><th class="l">' + t.coin + '</th><th>' + t.price + '</th><th class="hide-s"></th><th>' + t.chg + '</th>'; rows = a.map(function (c, i) { var w = Math.abs(c.c) / mx * 50; return '<tr><td class="l tdr n">' + (i + 1) + '</td><td class="l"><div class="cn">' + icon(c.s, 22) + '<b>' + esc(c.s) + '</b><small class="hide-s">' + esc(c.n) + '</small></div></td><td class="n" data-k="p' + c.s + '" data-f>$' + price(c.p) + '</td><td class="hide-s"><div class="bar" data-k="b' + c.s + '"><i style="' + (c.c >= 0 ? 'left:50%' : 'right:50%') + ';width:' + w.toFixed(1) + '%;background:var(--' + (c.c >= 0 ? 'up' : 'dn') + ')"></i></div></td><td class="n ' + dir(c.c) + '" data-k="c' + c.s + '" style="font-weight:600">' + pct(c.c) + '</td></tr>'; }).join(''); }
        else { head = '<th class="l">' + t.rank + '</th><th class="l">' + t.coin + '</th><th>' + t.price + '</th><th>' + t.chg + '</th><th class="hide-s">' + t.vol + '</th><th class="hide-s">' + t.mcap + '</th><th class="hide-s">' + t.trend + '</th>'; rows = a.map(function (c, i) { return '<tr><td class="l tdr n">' + (i + 1) + '</td><td class="l"><div class="cn">' + icon(c.s, 24) + '<b>' + esc(c.s) + '</b><small class="hide-s">' + esc(c.n) + '</small></div></td><td class="n" data-k="p' + c.s + '" data-f>$' + price(c.p) + '</td><td><span class="pill n ' + dir(c.c) + '" data-k="c' + c.s + '">' + pct(c.c) + '</span></td><td class="n hide-s" data-k="v' + c.s + '">$' + big(c.v) + '</td><td class="n hide-s" data-k="m' + c.s + '">' + (c.m ? '$' + big(c.m) : '—') + '</td><td class="sp hide-s" data-k="s' + c.s + '">' + (Sp[c.s] ? area(Sp[c.s], 96, 30, { fill: 0.12 }) : '') + '</td></tr>'; }).join(''); }
        var tabs = '<div class="seg" role="tablist">' + [['volume', t.tabV], ['gainers', t.tabG], ['losers', t.tabL]].map(function (x) { return '<button data-act="sort" data-v="' + x[0] + '" aria-pressed="' + (S.sort === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
        var more = S.n < 100 ? '<button class="mb" data-act="more">' + t.more + ' ↓</button>' : '<button class="mb" data-act="less">' + t.less + ' ↑</button>';
        return { title: S.sort === 'volume' ? t.list : t.mov, ctrl: tabs, body: '<div class="sc"><table><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>' + more };
      });
    });
  };

  // Detail popover shared by bubbles / heatmap
  function popHTML(c, t, s, zh) {
    return '<button class="ib x" data-act="pop-x" aria-label="' + t.close + '">' + SVG_X + '</button><div class="pc-h">' + icon(c.s, 36) + '<div class="pc-nm"><b>' + esc(c.n) + '</b><span>' + esc(c.s) + (c.r ? ' · #' + c.r : '') + '</span></div></div>' +
      '<div class="pc-p"><span class="v n">$' + price(c.p) + '</span><span class="pill n ' + dir(c.c) + '">' + pct(c.c) + '</span></div><div class="ch" style="margin:6px 0">' + (s ? area(s, 270, 56, { dot: true }) : '<div class="sk" style="height:56px"></div>') + '</div>' + rangeBar(c, t) +
      '<div class="st"><div><span class="lbl">' + t.vol + '</span><b class="n">$' + big(c.v) + '</b></div><div><span class="lbl">' + t.mcap + '</span><b class="n">' + (c.m ? '$' + big(c.m) : '—') + '</b></div><div><span class="lbl">24h</span><b class="n ' + dir(c.c) + '">' + pct(c.c) + '</b></div></div>' +
      '<a class="go" href="' + SITE + (zh ? '/zh' : '') + '/signal-lab/?symbol=' + encodeURIComponent(c.s + 'USDT') + '" target="_blank" rel="noopener">' + t.analyze + ' ' + esc(c.s) + ' →</a>';
  }
  function openPop(w, c) {
    var pop = w.root.querySelector('.pop'); if (!pop) { pop = document.createElement('div'); pop.className = 'pop'; w.box.appendChild(pop); }
    pop.hidden = false; pop.innerHTML = popHTML(c, w.t, null, w.lang === 'zh');
    sparks([c.s]).then(function (s) { if (!pop.hidden && s[c.s]) pop.innerHTML = popHTML(c, w.t, s[c.s], w.lang === 'zh'); });
  }

  // 5. Bubbles — physics canvas with drag, hover and click-for-details. styles: glow | flat | solid; data-size: chg | vol | mcap
  W.bubbles = function () {
    var self = this, t = this.t, S = this.state;
    if (!S.size) S.size = this.el.dataset.size || 'chg';
    var n = Math.max(20, Math.min(100, +this.el.dataset.limit || 50)), H = Math.max(260, +this.el.dataset.height || 480);
    return market().then(function (m) {
      S.coins = m.coins.slice(0, n);
      var ctrl = '<div class="seg">' + ['chg', 'vol', 'mcap'].map(function (k) { return '<button data-act="size" data-v="' + k + '" aria-pressed="' + (S.size === k) + '">' + t.bySz[k] + '</button>'; }).join('') + '</div>';
      return { title: t.bub, sub: '24h', ctrl: ctrl, info: INFO.bubbles[self.lang], body: '<div class="bbw" data-k="bbw" style="height:' + H + 'px"><canvas></canvas></div>', after: function () { bubbleSim(self); } };
    });
  };
  function bubbleSim(w) {
    var S = w.state, wrap = w.root.querySelector('.bbw'), cv = wrap.querySelector('canvas');
    var dark = w.el.getAttribute('data-theme') === 'dark', st = w.style || 'glow', dpr = Math.min(2, window.devicePixelRatio || 1);
    var sim = S.sim;
    if (!sim || sim.cv !== cv) {
      sim = S.sim = { b: sim ? sim.b : [], imgs: sim ? sim.imgs : {}, cv: cv, drag: null, hover: null, run: true };
      var size = function () { sim.W = wrap.clientWidth || 600; sim.H = wrap.clientHeight; cv.width = sim.W * dpr; cv.height = sim.H * dpr; cv.style.height = sim.H + 'px'; };
      size();
      if (window.ResizeObserver) new ResizeObserver(function () { if (Math.abs((wrap.clientWidth || 0) - sim.W) > 4) { size(); targets(); } }).observe(wrap);
      if (window.IntersectionObserver) new IntersectionObserver(function (e) { sim.run = e[0].isIntersecting; if (sim.run) loop(); }).observe(wrap);
      var at = function (e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; for (var i = sim.b.length - 1; i >= 0; i--) { var b = sim.b[i]; if ((b.x - x) * (b.x - x) + (b.y - y) * (b.y - y) <= b.r * b.r) return { b: b, x: x, y: y }; } return { x: x, y: y }; };
      cv.addEventListener('pointerdown', function (e) { var h = at(e); if (!h.b) return; sim.drag = { b: h.b, ox: h.x - h.b.x, oy: h.y - h.b.y, sx: h.x, sy: h.y, px: h.x, py: h.y, moved: false }; cv.setPointerCapture(e.pointerId); cv.classList.add('drag'); });
      cv.addEventListener('pointermove', function (e) { var h = at(e); if (sim.drag) { var d = sim.drag; d.moved = d.moved || Math.abs(h.x - d.sx) + Math.abs(h.y - d.sy) > 5; d.b.vx = (h.x - d.px) * 0.6; d.b.vy = (h.y - d.py) * 0.6; d.px = h.x; d.py = h.y; d.b.x = h.x - d.ox; d.b.y = h.y - d.oy; return; } sim.hover = h.b || null; cv.classList.toggle('hov', !!h.b); });
      cv.addEventListener('pointerup', function () { var d = sim.drag; sim.drag = null; cv.classList.remove('drag'); if (d && !d.moved) openPop(w, d.b.c); });
      cv.addEventListener('pointerleave', function () { sim.hover = null; });
    }
    function metric(c) { return S.size === 'vol' ? Math.sqrt(c.v) : S.size === 'mcap' ? Math.sqrt(c.m || c.v / 20) : Math.pow(Math.abs(c.c) + 0.35, 0.95); }
    function targets() {
      var vals = S.coins.map(metric), sum = vals.reduce(function (a, b) { return a + b * b; }, 0) || 1, area = sim.W * sim.H * 0.5, cap = Math.min(sim.W, sim.H) * 0.2;
      var keep = [];
      S.coins.forEach(function (c, i) {
        var b = sim.b.filter(function (x) { return x.c.s === c.s; })[0];
        if (!b) b = { x: sim.W * (0.15 + Math.random() * 0.7), y: sim.H * (0.15 + Math.random() * 0.7), vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8, r: 1 };
        b.c = c; b.tr = Math.max(12, Math.min(cap, Math.sqrt(area * vals[i] * vals[i] / sum / Math.PI))); keep.push(b);
        if (!sim.imgs[c.s]) { var im = new Image(); im.crossOrigin = 'anonymous'; im.src = ORIGIN + '/api/widgets/icon/' + c.s; sim.imgs[c.s] = im; }
      });
      sim.b = keep;
    }
    targets();
    function draw() {
      var g = cv.getContext('2d'), onDark = st === 'glow' || dark; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (onDark) { var bg = g.createRadialGradient(sim.W / 2, sim.H / 2, 0, sim.W / 2, sim.H / 2, Math.max(sim.W, sim.H) * 0.7); bg.addColorStop(0, dark ? '#111827' : '#131a26'); bg.addColorStop(1, dark ? '#0b0f17' : '#0b1018'); g.fillStyle = bg; g.fillRect(0, 0, sim.W, sim.H); } else g.clearRect(0, 0, sim.W, sim.H);
      sim.b.forEach(function (b) {
        var up = b.c.c >= 0, k = Math.min(1, Math.abs(b.c.c) / 8), rgb = up ? '22,199,132' : '234,57,67', hov = sim.hover === b;
        g.beginPath(); g.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        if (st === 'solid') { g.fillStyle = 'rgba(' + rgb + ',' + (0.6 + k * 0.4) + ')'; g.fill(); if (hov) { g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); } }
        else if (st === 'flat') { g.fillStyle = 'rgba(' + rgb + ',' + (onDark ? 0.2 : 0.12 + k * 0.1) + ')'; g.fill(); g.lineWidth = hov ? 3 : 1.6; g.strokeStyle = 'rgba(' + rgb + ',.95)'; g.stroke(); }
        else { var gr = g.createRadialGradient(b.x, b.y, b.r * 0.15, b.x, b.y, b.r); gr.addColorStop(0, 'rgba(' + rgb + ',0.04)'); gr.addColorStop(0.7, 'rgba(' + rgb + ',' + (0.16 + k * 0.22) + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',' + (0.5 + k * 0.45) + ')'); g.fillStyle = gr; g.fill(); g.lineWidth = hov ? 3 : 1.4; g.strokeStyle = 'rgba(' + rgb + ',' + (hov ? 1 : 0.8) + ')'; g.stroke(); }
        var fs = Math.max(9, Math.min(26, b.r * 0.34)), im = sim.imgs[b.c.s], txt = st === 'solid' || onDark ? '#fff' : '#0f172a';
        var showIcon = b.r > 26 && im && im.complete && im.naturalWidth;
        if (showIcon) { var is = Math.min(b.r * 0.52, 36), iy = b.y - b.r * 0.42; g.save(); g.beginPath(); g.arc(b.x, iy, is / 2, 0, Math.PI * 2); g.clip(); g.drawImage(im, b.x - is / 2, iy - is / 2, is, is); g.restore(); }
        g.fillStyle = txt; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 ' + fs.toFixed(1) + 'px Inter,-apple-system,"Segoe UI",sans-serif';
        var sy = showIcon ? b.y + b.r * 0.1 : b.y - (b.r > 17 ? fs * 0.38 : 0);
        g.fillText(b.c.s, b.x, sy);
        if (b.r > 17) { g.font = '600 ' + (fs * 0.76).toFixed(1) + 'px Inter,-apple-system,"Segoe UI",sans-serif'; g.globalAlpha = 0.9; g.fillText(S.size === 'vol' ? '$' + big(b.c.v) : S.size === 'mcap' ? '$' + big(b.c.m) : pct(b.c.c, 1), b.x, sy + fs * 0.98); g.globalAlpha = 1; }
      });
    }
    function step() {
      var B = sim.b, n = B.length, dragB = sim.drag && sim.drag.b;
      B.forEach(function (b) {
        b.r += (b.tr - b.r) * 0.07; if (b === dragB) return;
        b.vx += (Math.random() - 0.5) * 0.04 + (sim.W / 2 - b.x) * 0.00003; b.vy += (Math.random() - 0.5) * 0.04 + (sim.H / 2 - b.y) * 0.00003; b.vx *= 0.99; b.vy *= 0.99; b.x += b.vx; b.y += b.vy;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.7; } if (b.x > sim.W - b.r) { b.x = sim.W - b.r; b.vx = -Math.abs(b.vx) * 0.7; }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.7; } if (b.y > sim.H - b.r) { b.y = sim.H - b.r; b.vy = -Math.abs(b.vy) * 0.7; }
      });
      for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) {
        var a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 0.01, ov = a.r + b.r + 1.5 - d;
        if (ov <= 0) continue;
        var nx = dx / d, ny = dy / d, ka = a === dragB ? 0 : 1, kb = b === dragB ? 0 : 1, sm = ka + kb; if (!sm) continue;
        a.x -= nx * ov * ka / sm; a.y -= ny * ov * ka / sm; b.x += nx * ov * kb / sm; b.y += ny * ov * kb / sm;
        var rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { var imp = -rv * 0.5; a.vx -= nx * imp * ka; a.vy -= ny * imp * ka; b.vx += nx * imp * kb; b.vy += ny * imp * kb; }
      }
    }
    function loop() { if (sim.raf) return; (function f() { sim.raf = null; if (!sim.run || !w.root.contains(cv)) return; step(); draw(); sim.raf = requestAnimationFrame(f); })(); }
    loop();
  }

  // 6. Heatmap — squarified by market cap, Finviz-style colour scale, click for details, show more. styles: classic | soft | mono
  W.heatmap = function () {
    var self = this, t = this.t, S = this.state, st = this.style || 'classic';
    if (S.n == null) S.n = Math.max(20, Math.min(100, +this.el.dataset.limit || 50));
    if (!S.size) S.size = ({ mcap: 1, vol: 1, eq: 1 })[this.el.dataset.size] ? this.el.dataset.size : 'mcap';
    var H = Math.max(260, +this.el.dataset.height || 480);
    return market().then(function (m) {
      var Wd = S.w = Math.max(300, self.box.clientWidth || 700);
      // Area uses the square root of market cap / volume so BTC does not swallow half the map; 'eq' gives every coin the same area.
      var weight = function (c) { return S.size === 'eq' ? 1 : S.size === 'vol' ? Math.sqrt(c.v) : Math.sqrt(c.m || c.v / 15); };
      var items = m.coins.slice(0, S.n).map(function (c) { return { v: weight(c), c: c }; }).sort(function (a, b) { return b.v - a.v; });
      var colOf = HEAT_SCALES[st] || heatCol;
      var tiles = squarify(items, 0, 0, Wd, H).map(function (r, i) {
        var c = r.it.c, a = r.w * r.h, fs = Math.max(9, Math.min(30, Math.sqrt(a) / 5.4)), txt = st === 'soft' ? 'color:var(--tx);' : '';
        var inner = a > 2600 ? (a > 9000 ? icon(c.s, Math.round(Math.min(34, fs * 1.4))) : '') + '<b style="font-size:' + fs.toFixed(1) + 'px">' + esc(c.s) + '</b><span class="n" style="font-size:' + (fs * 0.66).toFixed(1) + 'px;font-weight:600">' + pct(c.c) + '</span>' + (a > 16000 ? '<span class="n" style="font-size:' + (fs * 0.52).toFixed(1) + 'px;opacity:.85">$' + price(c.p) + '</span>' : '') : a > 900 ? '<b style="font-size:' + Math.max(9, fs * 0.9).toFixed(1) + 'px">' + esc(c.s) + '</b>' : '';
        return '<div class="hm-i" data-k="h' + c.s + '" data-i="' + i + '" title="' + esc(c.n) + ' · $' + price(c.p) + ' · ' + pct(c.c) + '" style="' + txt + 'left:' + r.x.toFixed(1) + 'px;top:' + r.y.toFixed(1) + 'px;width:' + r.w.toFixed(1) + 'px;height:' + r.h.toFixed(1) + 'px;background:' + colOf(c.c) + '">' + inner + '</div>';
      }).join('');
      S.order = items.map(function (x) { return x.c; });
      var legend = '<div class="lg n">' + LEGEND.map(function (v) { return '<span style="background:' + colOf(v) + (st === 'soft' ? ';color:var(--tx)' : '') + '">' + (v > 0 ? '+' : '') + v + '%</span>'; }).join('') + '</div>';
      var more = S.n < 100 ? '<button class="mb" data-act="more">' + t.more + ' · ' + S.n + ' → ' + Math.min(100, S.n + 50) + '</button>' : '<button class="mb" data-act="less">' + t.less + '</button>';
      var ctrl = '<div class="seg">' + ['mcap', 'vol', 'eq'].map(function (k) { return '<button data-act="size" data-v="' + k + '" aria-pressed="' + (S.size === k) + '">' + t.hmSz[k] + '</button>'; }).join('') + '</div>';
      return { title: t.heat, sub: '24h', ctrl: ctrl, info: INFO.heatmap[self.lang], foot: legend, body: '<div class="hm ' + st + '" style="height:' + H + 'px">' + tiles + '</div>' + more,
        after: function () { if (!S.ro && window.ResizeObserver) { S.ro = new ResizeObserver(function () { if (Math.abs(self.box.clientWidth - S.w) > 8) self.draw(); }); S.ro.observe(self.box); } } };
    });
  };

  // Gauges (long/short, fear & greed) — styles: dial | meter | ring; needle sweep + count-up on first load.
  var ZC = ['#ea3943', '#f08a24', '#9aa5b5', '#7cc95b', '#16c784'];
  function dialSVG(zones) {
    var cx = 130, cy = 122, R = 100, s = '', pt = function (v, r) { var a = Math.PI * (1 - v / 100); return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
    zones.forEach(function (z) { var a = pt(z[0] + 0.5, R), b = pt(z[1] - 0.5, R); s += '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + '" fill="none" stroke="' + z[2] + '" stroke-width="10"/>'; });
    for (var v = 0; v <= 100; v += 5) { var mj = v % 25 === 0, p1 = pt(v, R - 10), p2 = pt(v, R - (mj ? 20 : 15)); s += '<line class="tick" x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke-width="' + (mj ? 1.6 : 0.9) + '"/>'; if (mj) { var pl = pt(v, R - 31); s += '<text class="tl" x="' + pl[0].toFixed(1) + '" y="' + (pl[1] + 3).toFixed(1) + '" text-anchor="middle">' + v + '</text>'; } }
    return '<svg viewBox="0 0 260 132">' + s + '<g class="ndl" transform="rotate(-90 ' + cx + ' ' + cy + ')"><path class="needle" d="M' + (cx - 3.4) + ' ' + cy + ' L' + cx + ' ' + (cy - R + 16) + ' L' + (cx + 3.4) + ' ' + cy + ' Z"/></g><circle class="cap" cx="' + cx + '" cy="' + cy + '" r="7"/></svg>';
  }
  function gaugeBlock(style, o) {
    var stats = o.stats.map(function (s) { return [s[0], s[1]]; });
    var hist = o.hist ? '<div class="hist"><div class="lbl">' + o.histLabel + '</div>' + area(o.hist, 300, 40, { color: 'var(--br)', fill: 0.12 }) + '</div>' : '';
    var val = '<b class="n gnum" data-to="' + o.value + '" data-dec="' + (o.dec || 0) + '">' + Number(o.value).toFixed(o.dec || 0) + '</b>';
    if (style === 'meter') return '<div class="gi"><div class="gi-h">' + o.head + '</div><div class="mt"><div class="mt-v">' + val + '<span style="font-weight:650;color:' + o.col + '">' + esc(o.label) + '</span></div><div class="mt-w"><div class="mt-b">' + o.zones.map(function (z) { return '<span style="flex:' + (z[1] - z[0]) + ';background:' + z[2] + '"></span>'; }).join('') + '</div><i class="mt-m gmk" style="left:' + o.value + '%"></i></div><div class="mt-l n"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div><div class="kv">' + stats.map(function (s) { return '<div><span class="lbl">' + s[0] + '</span><b class="n">' + s[1] + '</b></div>'; }).join('') + '</div>' + hist + '</div>';
    if (style === 'ring') return '<div class="gi"><div class="gi-h">' + o.head + '</div><div class="rgw"><div class="ring"><svg viewBox="0 0 124 124"><circle cx="62" cy="62" r="52" fill="none" stroke="var(--bg3)" stroke-width="10"/><circle class="grg" cx="62" cy="62" r="52" fill="none" stroke="' + o.col + '" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="' + o.value + ' 100" transform="rotate(-90 62 62)"/></svg><div class="rc">' + val + '<span style="color:' + o.col + '">' + esc(o.label) + '</span></div></div><dl>' + stats.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd class="n">' + s[1] + '</dd></div>'; }).join('') + '</dl></div>' + hist + '</div>';
    return '<div class="gi"><div class="gi-h">' + o.head + '</div><div class="dial">' + dialSVG(o.zones).replace('rotate(-90 ', 'rotate(' + (-90 + o.value * 1.8).toFixed(2) + ' ') + '</div><div class="gv">' + val + '<span style="color:' + o.col + '">' + esc(o.label) + '</span></div><div class="kv">' + stats.map(function (s) { return '<div><span class="lbl">' + s[0] + '</span><b class="n">' + s[1] + '</b></div>'; }).join('') + '</div>' + hist + '</div>';
  }
  function animateGauges(w, first) {
    w.root.querySelectorAll('.gi').forEach(function (g, i) {
      var num = g.querySelector('.gnum'), to = +num.getAttribute('data-to'), dec = +num.getAttribute('data-dec'), key = 'g' + i;
      var from = first ? 0 : (w.state[key] == null ? to : w.state[key]); w.state[key] = to;
      var ndl = g.querySelector('.ndl'), mk = g.querySelector('.gmk'), rg = g.querySelector('.grg');
      var set = function (v) { num.textContent = v.toFixed(dec); if (ndl) ndl.setAttribute('transform', 'rotate(' + (-90 + v * 1.8).toFixed(2) + ' 130 122)'); if (mk) mk.style.left = v + '%'; if (rg) rg.setAttribute('stroke-dasharray', v.toFixed(2) + ' 100'); };
      if (from === to) set(to); else tween(from, to, first ? 1600 : 800, set);
    });
  }
  function gaugeHead(t, txt, small) { return txt + (small ? '<small>' + small + '</small>' : ''); }

  // 7. Long/short account ratio (OKX)
  W.longshort = function () {
    var self = this, t = this.t, st = this.style || 'dial', coins = coinsOf(this.el, 'BTC,ETH').filter(function (c) { return c === 'BTC' || c === 'ETH'; });
    if (!coins.length) coins = ['BTC', 'ETH'];
    var zones = [[0, 40, ZC[0]], [40, 47, ZC[1]], [47, 53, ZC[2]], [53, 60, ZC[3]], [60, 100, ZC[4]]];
    return get('longshort', 'longshort').then(function (d) {
      var blocks = coins.filter(function (c) { return d[c]; }).map(function (c) {
        var x = d[c], z = x.long < 40 ? 0 : x.long < 47 ? 1 : x.long < 53 ? 2 : x.long < 60 ? 3 : 4, delta = x.long - x.prevLong;
        return gaugeBlock(st, { head: icon(c, 20) + gaugeHead(t, c + ' · ' + t.long + ' %', t.ratio + ' ' + x.ratio.toFixed(2)), value: x.long, dec: 1, label: t.zls[z], col: ZC[z], zones: zones,
          stats: [[t.long, x.long.toFixed(1) + '%'], [t.short, x.short.toFixed(1) + '%'], [t.vs24, '<span class="' + dir(delta) + '">' + (delta > 0 ? '+' : '') + delta.toFixed(2) + '</span>']], hist: x.history, histLabel: t.hist24 });
      }).join('');
      return { title: t.ls, sub: 'OKX · 1H', info: INFO.longshort[self.lang], body: '<div class="gw" data-k="gw' + st + coins.join('') + '">' + blocks + '</div>', after: function (first) { animateGauges(self, first); } };
    });
  };

  // 8. Fear & Greed (alternative.me)
  W.fng = function () {
    var self = this, t = this.t, st = this.style || 'dial';
    var zones = [[0, 25, ZC[0]], [25, 46, ZC[1]], [46, 54, ZC[2]], [54, 75, ZC[3]], [75, 100, ZC[4]]];
    return get('fng', 'fng').then(function (d) {
      var v = d.now.value, z = v < 25 ? 0 : v < 46 ? 1 : v < 54 ? 2 : v < 75 ? 3 : 4, lab = function (x) { return x ? (t.fl[x.label] || x.label) : '—'; };
      var block = gaugeBlock(st, { head: gaugeHead(t, (self.lang === 'zh' ? '今日 · ' : 'Today · ') + new Date(d.now.time).toISOString().slice(0, 10), 'alternative.me'), value: v, label: lab(d.now), col: ZC[z], zones: zones,
        stats: [[t.yday, d.yesterday ? d.yesterday.value : '—'], [t.wk, d.week ? d.week.value : '—'], [t.mo, d.month ? d.month.value : '—']], hist: d.history, histLabel: t.hist30 });
      return { title: t.fng, sub: self.lang === 'zh' ? '每日更新' : 'Daily', info: INFO.fng[self.lang], body: '<div class="gw" data-k="gw' + st + '">' + block + '</div>', after: function (first) { animateGauges(self, first); } };
    });
  };

  // 9. Funding rates (OKX) — styles: table | bars | cards, with live countdown
  W.funding = function () {
    var self = this, t = this.t, st = this.style || 'table', want = this.el.dataset.coins ? coinsOf(this.el, 'BTC') : null;
    return get('funding', 'funding').then(function (d) {
      var rows = want ? want.map(function (c) { return d.rates.filter(function (r) { return r.s === c; })[0]; }).filter(Boolean) : d.rates;
      var mx = Math.max.apply(null, rows.map(function (r) { return Math.abs(r.rate); })) || 0.01;
      var cd = function (r) { return '<span class="cd n" data-k="n' + r.s + '" data-next="' + r.next + '">' + left(r.next) + '</span>'; }, fr = function (r) { return (r.rate > 0 ? '+' : '') + r.rate.toFixed(4) + '%'; };
      var body;
      if (st === 'cards') body = '<div class="fcg">' + rows.map(function (r) { return '<div class="fc"><div class="cn">' + icon(r.s, 22) + '<b>' + r.s + '</b><small class="mu" style="margin-left:auto">' + t.every.replace('{h}', r.hours) + '</small></div><span class="v n ' + dir(r.rate) + '" data-k="r' + r.s + '" data-f>' + fr(r) + '</span><span class="lbl">' + t.apr + ' <b class="n ' + dir(r.apr) + '" data-k="a' + r.s + '">' + pct(r.apr) + '</b></span>' + cd(r) + '</div>'; }).join('') + '</div>';
      else if (st === 'bars') body = '<div class="sc"><table><thead><tr><th class="l">' + t.coin + '</th><th class="hide-s"></th><th>' + t.rate + '</th><th>' + t.apr + '</th></tr></thead><tbody>' + rows.map(function (r) { var w = Math.abs(r.rate) / mx * 50; return '<tr><td class="l"><div class="cn">' + icon(r.s, 22) + '<b>' + r.s + '</b></div></td><td class="hide-s"><div class="bar" data-k="b' + r.s + '" style="width:170px"><i style="' + (r.rate >= 0 ? 'left:50%' : 'right:50%') + ';width:' + w.toFixed(1) + '%;background:var(--' + (r.rate >= 0 ? 'up' : 'dn') + ')"></i></div></td><td class="n ' + dir(r.rate) + '" data-k="r' + r.s + '" data-f style="font-weight:600">' + fr(r) + '</td><td class="n mu" data-k="a' + r.s + '">' + pct(r.apr) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = '<div class="sc"><table><thead><tr><th class="l">' + t.coin + '</th><th>' + t.rate + '</th><th>' + t.apr + '</th><th class="hide-s">' + t.next + '</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td class="l"><div class="cn">' + icon(r.s, 24) + '<b>' + r.s + '</b><small class="hide-s">USDT-SWAP · ' + t.every.replace('{h}', r.hours) + '</small></div></td><td class="n ' + dir(r.rate) + '" data-k="r' + r.s + '" data-f style="font-weight:600">' + fr(r) + '</td><td class="n ' + dir(r.apr) + '" data-k="a' + r.s + '">' + pct(r.apr) + '</td><td class="hide-s">' + cd(r) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      return { title: t.fund, sub: 'OKX', info: INFO.funding[self.lang], body: body, after: function () { tickCountdown(self); } };
    });
  };
  function left(next) { var s = Math.max(0, Math.floor((+next - Date.now()) / 1000)); return String(Math.floor(s / 3600)).padStart(2, '0') + ':' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function tickCountdown(w) { if (w.state.cd) return; w.state.cd = setInterval(function () { w.root.querySelectorAll('[data-next]').forEach(function (e) { e.textContent = left(e.getAttribute('data-next')); }); }, 1000); }

  // 10. Converter — styles: swap | inline | pro
  W.converter = function () {
    var self = this, t = this.t, st = this.style || 'swap', S = this.state;
    return market().then(function (m) {
      S.list = m.coins.concat([{ s: 'USDT', n: 'Tether', p: 1, c: 0 }, { s: 'USD', n: 'US Dollar', p: 1, c: 0 }]);
      if (!S.from) { var cs = coinsOf(self.el, 'BTC,USDT'); S.from = cs[0]; S.to = cs[1] || 'USDT'; S.amt = '1'; }
      var after = function () { calc(self); };
      if (S.built) return { keep: true, after: after };
      var pk = function (side) { return '<div class="pk" data-side="' + side + '"><button class="pk-b" data-pk>' + icon(S[side], 24) + '<span>' + S[side] + '</span>' + SVG_DN + '</button><div class="pk-m" hidden><input type="search" placeholder="' + t.search + '" aria-label="' + t.search + '"><div class="pk-l"></div></div></div>'; };
      var body;
      if (st === 'inline') body = '<div class="inl"><input class="amt" inputmode="decimal" value="' + esc(S.amt) + '" aria-label="amount">' + pk('from') + '<span class="eq">=</span><span class="out n">—</span>' + pk('to') + '</div><div class="rt" style="padding:0 14px 14px;margin:0"><span class="rate n"></span><span>' + t.live + '</span></div>';
      else body = '<div class="cv"><div class="fld"><div class="fld-t"><span>' + t.from + '</span><span class="n p-from"></span></div><div class="fld-r"><input class="amt" inputmode="decimal" value="' + esc(S.amt) + '" aria-label="amount">' + pk('from') + '</div></div><div class="sw"><button data-swap aria-label="' + t.swap + '">' + SVG_SW + '</button></div><div class="fld"><div class="fld-t"><span>' + t.to + '</span><span class="n p-to"></span></div><div class="fld-r"><span class="out n">—</span>' + pk('to') + '</div></div>' +
        (st === 'pro' ? '<div class="qk">' + ['0.1', '0.5', '1', '5', '10'].map(function (q) { return '<button data-qk="' + q + '">' + q + '</button>'; }).join('') + '</div><div style="margin-top:14px"><div class="lbl" style="margin-bottom:2px">' + t.quick + '</div><div class="qt"></div></div>' : '') +
        '<div class="rt"><span class="rate n"></span><span>' + t.live + '</span></div></div>';
      S.built = true;
      return { title: t.conv, sub: 'USDT · USD', body: body, after: after };
    });
  };
  function findC(S, s) { return S.list.filter(function (x) { return x.s === s; })[0] || { s: s, n: s, p: NaN }; }
  function calc(w) {
    var S = w.state, R = w.root, a = parseFloat(String(S.amt).replace(/,/g, '')) || 0, f = findC(S, S.from), to = findC(S, S.to), v = a * f.p / to.p, out = R.querySelector('.out');
    if (!out) return;
    out.textContent = isFinite(v) ? price(v, v >= 1000 ? 2 : dp(v)) : '—';
    var r = f.p / to.p; R.querySelector('.rate').innerHTML = '1 ' + f.s + ' ≈ <b>' + price(r, r >= 1000 ? 2 : dp(r)) + '</b> ' + to.s;
    var pf = R.querySelector('.p-from'), pt = R.querySelector('.p-to'); if (pf) pf.textContent = f.n + ' · $' + price(f.p); if (pt) pt.textContent = to.n + ' · $' + price(to.p);
    R.querySelectorAll('.pk').forEach(function (p) { var s = S[p.getAttribute('data-side')], b = p.querySelector('.pk-b'); if (b.getAttribute('data-s') !== s) { b.setAttribute('data-s', s); b.innerHTML = icon(s, 24) + '<span>' + s + '</span>' + SVG_DN; } });
    var qt = R.querySelector('.qt'); if (qt) qt.innerHTML = '<table><tbody>' + ['USDT', 'BTC', 'ETH', 'SOL', 'BNB'].filter(function (s) { return s !== f.s; }).slice(0, 4).map(function (s) { var c = findC(S, s), x = a * f.p / c.p; return '<tr><td class="l"><div class="cn">' + icon(s, 20) + '<b>' + s + '</b><small>' + esc(c.n) + '</small></div></td><td class="n" style="font-weight:600">' + price(x, x >= 1000 ? 2 : dp(x)) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function pickerList(w, pk, q) {
    var S = w.state, side = pk.getAttribute('data-side'); q = (q || '').toUpperCase();
    pk.querySelector('.pk-l').innerHTML = S.list.filter(function (c) { return !q || c.s.indexOf(q) >= 0 || c.n.toUpperCase().indexOf(q) >= 0; }).slice(0, 60).map(function (c) { return '<button class="pk-o" data-pick="' + c.s + '" aria-selected="' + (S[side] === c.s) + '">' + icon(c.s, 22) + '<span><b>' + c.s + '</b> <span class="mu" style="font-size:12px">' + esc(c.n) + '</span></span><small class="n">$' + price(c.p) + '</small></button>'; }).join('');
  }

  // 11. Live TradingView signal feed — styles: table | feed | compact
  W.signals = function () {
    var self = this, t = this.t, st = this.style || 'table', S = this.state, coins = coinsOf(this.el, 'BTC,ETH').filter(function (c) { return c === 'BTC' || c === 'ETH'; });
    if (S.n == null) S.n = Math.max(5, Math.min(50, +this.el.dataset.limit || 10));
    return get('signal-feed?limit=' + S.n + (coins.length === 1 ? '&coins=' + coins[0] : ''), 'feed').then(function (d) {
      var seen = S.seen, items = d.items; S.seen = {}; items.forEach(function (x) { S.seen[x.s + x.t] = 1; });
      var nw = function (x) { return seen && !seen[x.s + x.t] ? ' new' : ''; };
      var side = function (x) { return '<span class="bd ' + x.dir + '">' + (x.dir === 'bull' ? '▲ ' + t.bull : '▼ ' + t.bear) + '</span>'; };
      var res = function (x) { return '<span class="bd ' + x.res + '">' + t[x.res] + '</span>'; };
      var k = function (x) { return ' data-k="r' + x.s + x.t + '"'; }, body;
      if (st === 'feed') body = '<div>' + items.map(function (x) { return '<div class="fd-i' + nw(x) + '"' + k(x) + ' style="--c:var(--' + (x.dir === 'bull' ? 'up' : 'dn') + ')">' + icon(x.coin, 30) + '<div class="m"><div><b>' + esc(x.s) + '</b>' + side(x) + '<span class="mu n" style="font-size:11.5px">' + bjt(Date.parse(x.t)) + '</span></div><p class="n">' + t.entry + ' ' + price(x.entry) + (x.settle ? ' → ' + t.settle + ' ' + price(x.settle) + ' <span class="' + dir(x.chg) + '">' + pct(x.chg, 2) + '</span>' : '') + '</p></div>' + res(x) + '</div>'; }).join('') + '</div>';
      else if (st === 'compact') body = '<div class="sc"><table><tbody>' + items.map(function (x) { return '<tr class="' + nw(x) + '"' + k(x) + '><td class="l n mu">' + bjt(Date.parse(x.t)) + '</td><td class="l"><div class="cn">' + icon(x.coin, 18) + '<b>' + x.coin + '</b></div></td><td class="l ' + (x.dir === 'bull' ? 'up' : 'dn') + '" style="font-weight:650">' + (x.dir === 'bull' ? '▲ ' + t.bull : '▼ ' + t.bear) + '</td><td class="n hide-s">' + price(x.entry) + '</td><td>' + res(x) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = '<div class="sc"><table><thead><tr><th class="l">' + t.time + ' · ' + t.bjt + '</th><th class="l">' + t.sym + '</th><th class="l">' + t.side + '</th><th>' + t.entry + '</th><th class="hide-s">' + t.settle + '</th><th class="hide-s">' + t.move + '</th><th>' + t.res + '</th></tr></thead><tbody>' + items.map(function (x) { return '<tr class="' + nw(x) + '"' + k(x) + '><td class="l n mu">' + bjt(Date.parse(x.t)) + '</td><td class="l"><div class="cn">' + icon(x.coin, 22) + '<b>' + esc(x.s) + '</b></div></td><td class="l">' + side(x) + '</td><td class="n">' + price(x.entry) + '</td><td class="n hide-s">' + (x.settle ? price(x.settle) : '—') + '</td><td class="n hide-s ' + dir(x.chg) + '">' + (x.chg == null ? '—' : pct(x.chg, 2)) + '</td><td>' + res(x) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      var more = S.n < 50 ? '<button class="mb" data-act="more">' + t.more + ' ↓</button>' : '';
      return { title: t.sig, sub: 'Coinpred', info: INFO.signals[self.lang], body: body + more, foot: '<a href="' + SITE + (self.lang === 'zh' ? '/zh' : '') + '/review/" target="_blank" rel="noopener">' + t.review + ' →</a>' };
    });
  };

  // 12. Kronos daily forecast — the published daily chart + headline numbers. styles: card | image | tabs
  W.kronos = function () {
    var self = this, t = this.t, st = this.style || 'card', S = this.state, coins = coinsOf(this.el, 'BTC').filter(function (c) { return c === 'BTC' || c === 'ETH'; });
    if (!S.coin) S.coin = coins[0] || 'BTC';
    return get('kronos', 'kronos').then(function (d) {
      var x = d[S.coin]; if (!x) throw new Error('kronos');
      var href = x.page[self.lang], img = x.image ? '<img class="kc-img" src="' + esc(x.image) + '" width="1183" height="886" alt="' + esc(S.coin + ' Kronos ' + x.day) + '" loading="lazy">' : '';
      var num = function (k, v, c) { return '<div><span class="lbl">' + k + '</span><b class="n">$' + price(v) + '</b>' + (c == null ? '<span class="n mu" style="font-size:12px">' + x.day + '</span>' : '<span class="n ' + dir(c) + '" style="font-size:12px;font-weight:600">' + pct(c) + '</span>') + '</div>'; };
      var nums = '<div class="kc-n">' + num(t.last, x.last) + num(t.d1, x.d1, x.d1Chg) + num(t.d7, x.d7, x.d7Chg) + num(t.dN.replace('{n}', x.horizon), x.dEnd, x.dEndChg) + '</div>';
      var ctrl = st === 'tabs' || coins.length > 1 ? '<div class="seg">' + ['BTC', 'ETH'].map(function (c) { return '<button data-act="kc" data-v="' + c + '" aria-pressed="' + (S.coin === c) + '">' + c + '</button>'; }).join('') + '</div>' : '';
      var body = st === 'image' ? '<a href="' + href + '" target="_blank" rel="noopener"><figure class="kc-cap">' + img + '<figcaption><span>' + S.coin + ' · ' + x.day + '</span><span class="n">' + t.d7 + ' ' + pct(x.d7Chg) + '</span></figcaption></figure></a>'
        : '<a href="' + href + '" target="_blank" rel="noopener">' + img + '</a>' + nums + '<p class="mu" style="margin:0;padding:8px 12px;font-size:11px;border-top:1px solid var(--ln2)">' + t.model + '</p><a class="kc-a" href="' + href + '" target="_blank" rel="noopener">' + t.viewFull + ' →</a>';
      return { title: S.coin + ' · ' + t.kr, sub: x.day, ctrl: ctrl, body: '<div data-k="kc' + S.coin + st + x.day + '">' + body + '</div>' };
    });
  };

  /* ------------------------------------------------------- v1.1 widgets */
  Object.assign(TTL, { kl: 30e3, ta: 60e3, global: 600e3, alt: 1800e3, halving: 60e3, gas: 30e3, liq: 20e3, oi: 300e3, art: 600e3 });
  function ago(t, zh) { var s = Math.max(0, Math.round((Date.now() - t) / 1000)); return s < 60 ? s + (zh ? ' 秒前' : 's ago') : s < 3600 ? Math.round(s / 60) + (zh ? ' 分钟前' : 'm ago') : Math.round(s / 3600) + (zh ? ' 小时前' : 'h ago'); }
  function span(ms, zh) { var m = Math.max(1, Math.round(ms / 60000)); return m < 120 ? m + (zh ? ' 分钟' : ' min') : (m / 60).toFixed(1) + (zh ? ' 小时' : ' h'); }
  function ivSeg(cur, list) { return '<div class="seg">' + (list || ['15m', '1h', '4h', '1d']).map(function (v) { return '<button data-act="iv" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + v + '</button>'; }).join('') + '</div>'; }
  function gwei(v) { return v == null ? '—' : v < 1 ? (+v).toFixed(3) : (+v).toFixed(1); }

  // 13. Candlestick chart — styles: candle | hollow | area. Pure SVG, hover crosshair, interval switch.
  function chartSVG(rows, Wd, H, st) {
    var R = 58, B = 20, T = 8, ph = H - B - T, vh = ph * 0.18, cw = Wd - R, n = rows.length, step = cw / n, bw = Math.max(1, step * 0.62);
    var lo = Infinity, hi = -Infinity, vmax = 0; rows.forEach(function (r) { lo = Math.min(lo, r[3]); hi = Math.max(hi, r[2]); vmax = Math.max(vmax, r[5]); });
    var pad = (hi - lo) * 0.06 || 1; lo -= pad; hi += pad;
    var y = function (p) { return T + (1 - (p - lo) / (hi - lo)) * (ph - vh - 6); }, x = function (i) { return i * step + step / 2; }, s = '', id = 'k' + (++uid);
    for (var g = 0; g <= 4; g++) { var pv = lo + (hi - lo) * g / 4, yy = y(pv); s += '<line class="gl" x1="0" x2="' + cw + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '"/><text class="ax" x="' + (cw + 6) + '" y="' + (yy + 3).toFixed(1) + '">' + price(pv, dp(pv) > 2 ? dp(pv) : 2) + '</text>'; }
    rows.forEach(function (r, i) { var up = r[4] >= r[1], h = vmax ? r[5] / vmax * vh : 0; s += '<rect x="' + (x(i) - bw / 2).toFixed(1) + '" y="' + (T + ph - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="var(--' + (up ? 'up' : 'dn') + ')" opacity=".28"/>'; });
    if (st === 'area') { var pts = rows.map(function (r, i) { return x(i).toFixed(1) + ' ' + y(r[4]).toFixed(1); }), up = rows[n - 1][4] >= rows[0][1], col = up ? 'var(--up)' : 'var(--dn)';
      s += '<defs><linearGradient id="' + id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".22"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs><path d="M' + pts.join(' L') + ' L' + x(n - 1).toFixed(1) + ' ' + (T + ph - vh) + ' L' + x(0).toFixed(1) + ' ' + (T + ph - vh) + 'Z" fill="url(#' + id + ')"/><path d="M' + pts.join(' L') + '" fill="none" stroke="' + col + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
    else rows.forEach(function (r, i) { var up = r[4] >= r[1], col = 'var(--' + (up ? 'up' : 'dn') + ')', yo = y(r[1]), yc = y(r[4]), top = Math.min(yo, yc), h = Math.max(1, Math.abs(yo - yc)); s += '<line x1="' + x(i).toFixed(1) + '" x2="' + x(i).toFixed(1) + '" y1="' + y(r[2]).toFixed(1) + '" y2="' + y(r[3]).toFixed(1) + '" stroke="' + col + '" stroke-width="1"/><rect x="' + (x(i) - bw / 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (st === 'hollow' && up ? 'var(--bg)' : col) + '" stroke="' + col + '" stroke-width="' + (st === 'hollow' ? 1.1 : 0) + '"/>'; });
    var last = rows[n - 1][4], ly = y(last), dl = rows[n - 1][4] >= rows[n - 1][1] ? 'up' : 'dn';
    s += '<line x1="0" x2="' + cw + '" y1="' + ly.toFixed(1) + '" y2="' + ly.toFixed(1) + '" stroke="var(--' + dl + ')" stroke-dasharray="2 3"/><rect x="' + cw + '" y="' + (ly - 8).toFixed(1) + '" width="' + R + '" height="16" rx="3" fill="var(--' + dl + ')"/><text x="' + (cw + 5) + '" y="' + (ly + 3.5).toFixed(1) + '" fill="#fff" font-size="10" font-weight="700">' + price(last, dp(last) > 2 ? dp(last) : 2) + '</text>';
    var ivMs = n > 1 ? rows[1][0] - rows[0][0] : 3600e3, multiDay = rows[n - 1][0] - rows[0][0] > 36 * 3600e3;
    var fmt = function (t) { var d = new Date(t), md = (d.getMonth() + 1) + '/' + d.getDate(), hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); return ivMs >= 4 * 3600e3 ? md : multiDay ? md + ' ' + hm : hm; };
    for (var k = 0; k < 5; k++) { var ii = Math.round((n - 1) * (k + 0.5) / 5); s += '<text class="ax" x="' + x(ii).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="middle">' + fmt(rows[ii][0]) + '</text>'; }
    s += '<line class="xh" data-xh x1="-10" x2="-10" y1="' + T + '" y2="' + (T + ph) + '"/><rect data-hit x="0" y="0" width="' + cw + '" height="' + (T + ph) + '" fill="transparent"/>';
    return '<svg viewBox="0 0 ' + Wd + ' ' + H + '" width="' + Wd + '" height="' + H + '" data-step="' + step + '">' + s + '</svg>';
  }
  function ohlcText(r, t) { return '<b>' + t.o + '</b>' + price(r[1]) + ' <b>' + t.hi + '</b>' + price(r[2]) + ' <b>' + t.lo + '</b>' + price(r[3]) + ' <b>' + t.c + '</b>' + price(r[4]) + ' <b>' + t.v + '</b>$' + big(r[5]); }
  W.chart = function () {
    var self = this, t = this.t, S = this.state, st = this.style || 'candle', coin = coinsOf(this.el, 'BTC')[0];
    if (!S.iv) S.iv = ({ '15m': 1, '1h': 1, '4h': 1, '1d': 1 })[this.el.dataset.interval] ? this.el.dataset.interval : '1h';
    var H = Math.max(220, +this.el.dataset.height || 360);
    return Promise.all([get('klines?coin=' + coin + '&interval=' + S.iv + '&limit=120', 'kl'), market().catch(function () { return { coins: [] }; })]).then(function (r) {
      var rows = r[0].rows; if (!rows || rows.length < 10) throw new Error('no candles');
      var c = pickMarket(r[1], [coin])[0] || { s: coin, n: coin, p: rows[rows.length - 1][4], c: null };
      S.rows = rows; S.w = Math.max(280, self.box.clientWidth - 2 || 600);
      var head = '<div class="kh">' + icon(coin, 26) + '<b style="font-size:15px">' + esc(coin) + '<span class="mu" style="font-weight:500">/USDT</span></b><span class="v n" data-k="kp" data-f>$' + price(c.p) + '</span>' + (c.c != null ? '<span class="pill n ' + dir(c.c) + '" data-k="kc">' + pct(c.c) + ' 24h</span>' : '') + '<span class="ohlc n" data-ohlc>' + ohlcText(rows[rows.length - 1], t) + '</span></div>';
      return { title: esc(c.n) + ' · ' + t.chart, ctrl: ivSeg(S.iv), info: INFO.chart[self.lang], body: head + '<div class="kc" data-k="kc' + S.iv + st + '">' + chartSVG(rows, S.w, H, st) + '</div>',
        after: function () {
          var box = self.root.querySelector('.kc'), svg = box && box.querySelector('svg'); if (!svg || svg.__hv) return; svg.__hv = 1;
          var xh = svg.querySelector('[data-xh]'), oh = self.root.querySelector('[data-ohlc]'), step = +svg.getAttribute('data-step');
          svg.addEventListener('pointermove', function (e) { var b = svg.getBoundingClientRect(), x = (e.clientX - b.left) * (S.w / b.width), i = Math.max(0, Math.min(S.rows.length - 1, Math.floor(x / step))); xh.setAttribute('x1', i * step + step / 2); xh.setAttribute('x2', i * step + step / 2); oh.innerHTML = '<span class="mu">' + new Date(S.rows[i][0]).toLocaleString(self.lang === 'zh' ? 'zh-CN' : 'en-US', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '</span> ' + ohlcText(S.rows[i], t); });
          svg.addEventListener('pointerleave', function () { xh.setAttribute('x1', -10); xh.setAttribute('x2', -10); oh.innerHTML = ohlcText(S.rows[S.rows.length - 1], t); });
          if (!S.ro && window.ResizeObserver) { S.ro = new ResizeObserver(function () { if (Math.abs(self.box.clientWidth - 2 - S.w) > 8) self.draw(); }); S.ro.observe(self.box); }
        } };
    });
  };

  // 14. Inline price label for article text — styles: pill | plain | badge
  W.label = function () {
    var self = this, st = this.style || 'pill', coin = coinsOf(this.el, 'BTC')[0];
    return Promise.all([market(), st === 'badge' ? sparks([coin]) : {}]).then(function (r) {
      var c = pickMarket(r[0], [coin])[0]; if (!c) throw new Error('coin');
      var href = SITE + (self.lang === 'zh' ? '/zh' : '') + '/signal-lab/?symbol=' + c.s + 'USDT';
      var inner = icon(c.s, st === 'plain' ? 16 : 20) + '<b>' + esc(c.s) + '</b><span class="n" data-k="p" data-f>$' + price(c.p) + '</span><span class="n ' + dir(c.c) + '" data-k="c" style="font-weight:600">' + arrow(c.c) + ' ' + Math.abs(c.c).toFixed(2) + '%</span>' + (st === 'badge' ? area(r[1][c.s], 46, 18, { fill: 0.15, sw: 1.3 }) : '');
      return { inline: true, body: '<a class="lb lb-' + st + '" href="' + href + '" target="_blank" rel="noopener" title="' + esc(c.n) + '">' + inner + '</a>' };
    });
  };

  // 15. Technical rating — styles: gauge | bars | compact
  var TAZ = [[0, 25, '#ea3943'], [25, 45, '#f08a24'], [45, 55, '#9aa5b5'], [55, 75, '#7cc95b'], [75, 100, '#16c784']];
  function taCol(r) { return { strong_sell: '#ea3943', sell: '#f08a24', neutral: '#9aa5b5', buy: '#4caf50', strong_buy: '#16c784' }[r]; }
  W.ta = function () {
    var self = this, t = this.t, st = this.style || 'gauge', S = this.state, coin = coinsOf(this.el, 'BTC')[0];
    if (!S.iv) S.iv = ({ '15m': 1, '1h': 1, '4h': 1, '1d': 1 })[this.el.dataset.interval] ? this.el.dataset.interval : '1h';
    return get('ta?coin=' + coin + '&interval=' + S.iv, 'ta').then(function (d) {
      var grp = [[t.osc, d.oscillators], [t.sum, d.summary], [t.ma, d.movingAverages]];
      var cnt = function (g) { return '<div class="cnt n"><span class="dn">' + t.sell + ' ' + g.sell + '</span><span class="mu">' + t.neutral + ' ' + g.neutral + '</span><span class="up">' + t.buy + ' ' + g.buy + '</span></div>'; };
      var head = icon(coin, 20) + esc(coin) + ' · ' + S.iv + '<small>$' + price(d.close) + '</small>', body;
      if (st === 'bars' || st === 'compact') {
        var bar = function (g) { var tot = g.buy + g.sell + g.neutral || 1; return '<div class="tbar"><i style="width:' + (g.sell / tot * 100) + '%;background:var(--dn)"></i><i style="width:' + (g.neutral / tot * 100) + '%;background:var(--mu2)"></i><i style="width:' + (g.buy / tot * 100) + '%;background:var(--up)"></i></div>'; };
        var rows = (st === 'compact' ? [grp[1]] : grp).map(function (x) { return '<div class="trow"><div class="top"><b>' + x[0] + '</b><span class="rk2 ' + x[1].rating + '">' + t.rt[x[1].rating] + '</span></div>' + bar(x[1]) + cnt(x[1]).replace('cnt', 'cnt" style="justify-content:space-between') + '</div>'; }).join('');
        var det = st === 'bars' ? '<details style="border-top:1px solid var(--ln2)"><summary style="padding:10px 16px;cursor:pointer;font-weight:600;font-size:12.5px">' + t.details + '</summary><div class="sc"><table><thead><tr><th class="l">' + t.ind + '</th><th>' + t.val + '</th><th>' + t.act + '</th></tr></thead><tbody>' + d.oscillators.items.concat(d.movingAverages.items).map(function (i) { return '<tr><td class="l">' + esc(i.name) + '</td><td class="n">' + price(i.value, Math.abs(i.value) >= 100 ? 2 : 4) + '</td><td class="' + (i.vote > 0 ? 'up' : i.vote < 0 ? 'dn' : 'mu') + '" style="font-weight:600">' + (i.vote > 0 ? t.buy : i.vote < 0 ? t.sell : t.neutral) + '</td></tr>'; }).join('') + '</tbody></table></div></details>' : '';
        body = '<div class="gi-h" style="padding:12px 16px 0">' + head + '</div><div data-k="ta' + st + S.iv + coin + '">' + rows + det + '</div>';
      } else {
        var v = (d.summary.score + 1) * 50;
        body = '<div class="gw" data-k="taw' + S.iv + coin + '"><div class="gi"><div class="gi-h">' + head + '</div><div class="dial">' + dialSVG(TAZ) + '</div><div class="gv"><b class="n gnum" data-to="' + v.toFixed(2) + '" data-dec="0" style="display:none">0</b><b style="font-size:24px;color:' + taCol(d.summary.rating) + '">' + t.rt[d.summary.rating] + '</b></div><div class="tg">' + grp.map(function (x) { return '<div><span class="lbl">' + x[0] + '</span><b style="color:' + taCol(x[1].rating) + '">' + t.rt[x[1].rating] + '</b>' + cnt(x[1]) + '</div>'; }).join('') + '</div></div></div>';
      }
      return { title: t.ta, ctrl: ivSeg(S.iv), info: INFO.ta[self.lang], body: body, after: function (first) { if (st === 'gauge') animateGauges(self, first); } };
    });
  };

  // 16. Global market overview — styles: cards | dominance | strip
  var DOMC = { BTC: '#f7931a', ETH: '#627eea', USDT: '#26a17b', BNB: '#f3ba2f', USDC: '#2775ca', XRP: '#7b8698', SOL: '#9945ff' };
  W.global = function () {
    var self = this, t = this.t, st = this.style || 'cards';
    return get('global', 'global').then(function (d) {
      var dom = d.dom, rest = Math.max(0, 100 - dom.reduce(function (s, x) { return s + x.pct; }, 0)), segs = dom.concat([{ s: t.others, pct: rest, o: 1 }]);
      var bar = '<div class="domb">' + segs.map(function (x) { return '<i style="width:' + x.pct + '%;background:' + (x.o ? 'var(--mu2)' : DOMC[x.s] || '#94a3b8') + '" title="' + esc(x.s) + ' ' + x.pct.toFixed(1) + '%"></i>'; }).join('') + '</div>';
      var legend = '<div class="doml">' + segs.map(function (x) { return '<span><i style="background:' + (x.o ? 'var(--mu2)' : DOMC[x.s] || '#94a3b8') + '"></i>' + esc(x.s) + ' <b class="n">' + x.pct.toFixed(1) + '%</b></span>'; }).join('') + '</div>';
      var btc = dom.filter(function (x) { return x.s === 'BTC'; })[0] || { pct: 0 }, eth = dom.filter(function (x) { return x.s === 'ETH'; })[0] || { pct: 0 }, body;
      if (st === 'strip') body = '<div class="strip n"><span>' + t.tmc + '<b>$' + big(d.mcap) + '</b> <em class="' + dir(d.chg) + '" style="font-style:normal;font-weight:600">' + pct(d.chg) + '</em></span><span>' + t.tvol + '<b>$' + big(d.vol) + '</b></span><span>BTC ' + t.dom + '<b>' + btc.pct.toFixed(1) + '%</b></span><span>ETH ' + t.dom + '<b>' + eth.pct.toFixed(1) + '%</b></span><span>' + t.active + '<b>' + (d.coins || 0).toLocaleString('en-US') + '</b></span></div>';
      else if (st === 'dominance') body = '<div style="padding:14px 16px"><div class="lbl">' + t.domT + '</div>' + bar.replace('height:12px', '') + '<div class="sc"><table><tbody>' + segs.map(function (x) { return '<tr><td class="l"><div class="cn">' + (x.o ? '<span class="ic" style="width:22px;height:22px"></span>' : icon(x.s, 22)) + '<b>' + esc(x.s) + '</b></div></td><td style="width:50%"><div class="tbar" style="margin:0"><i style="width:' + x.pct + '%;background:' + (x.o ? 'var(--mu2)' : DOMC[x.s] || '#94a3b8') + '"></i></div></td><td class="n" style="font-weight:650">' + x.pct.toFixed(2) + '%</td></tr>'; }).join('') + '</tbody></table></div></div>';
      else body = '<div class="gs gs4"><div><span class="lbl">' + t.tmc + '</span><b class="n">$' + big(d.mcap) + '</b><span class="pill n ' + dir(d.chg) + '">' + pct(d.chg) + '</span></div><div><span class="lbl">' + t.tvol + '</span><b class="n">$' + big(d.vol) + '</b><span class="mu" style="font-size:11.5px">' + t.active + ' ' + (d.coins || 0).toLocaleString('en-US') + '</span></div><div><span class="lbl">BTC ' + t.dom + '</span><b class="n" style="color:#f7931a">' + btc.pct.toFixed(2) + '%</b></div><div><span class="lbl">ETH ' + t.dom + '</span><b class="n" style="color:#627eea">' + eth.pct.toFixed(2) + '%</b></div></div><div style="padding:12px 14px"><div class="lbl">' + t.domT + '</div>' + bar + legend + '</div>';
      return { title: t.glob, sub: 'CoinGecko', info: INFO.global[self.lang], body: '<div data-k="gl' + st + d.mcap + '">' + body + '</div>' };
    });
  };

  // 17. Altcoin season index — styles: dial | meter | list
  W.altseason = function () {
    var self = this, t = this.t, st = this.style || 'dial', zones = [[0, 25, '#f7931a'], [25, 75, '#9aa5b5'], [75, 100, '#5b8def']];
    return get('altseason', 'alt').then(function (d) {
      var col = d.season === 'alt' ? '#5b8def' : d.season === 'btc' ? '#f7931a' : '#9aa5b5', lab = t.altS[d.season];
      var stats = [[t.beat, d.beat + ' / ' + d.total], [t.btc90, '<span class="' + dir(d.btc) + '">' + pct(d.btc, 1) + '</span>'], [self.lang === 'zh' ? '统计周期' : 'Window', d.days + (self.lang === 'zh' ? ' 天' : ' days')]];
      var body;
      if (st === 'list') body = '<div class="trow"><div class="top"><b style="font-size:26px" class="n">' + d.index + '<span class="mu" style="font-size:13px;font-weight:500"> / 100</span></b><span class="rk2" style="background:' + col + '22;color:' + col + '">' + lab + '</span></div><div class="pg" style="background:linear-gradient(90deg,#f7931a33,#9aa5b533,#5b8def33)"><i style="width:' + d.index + '%;background:' + col + '"></i></div><div class="mu" style="font-size:12px">' + t.beat + ' ' + d.beat + ' / ' + d.total + ' · ' + t.btc90 + ' ' + pct(d.btc, 1) + '</div></div><div class="lbl" style="padding:10px 14px 0">' + t.topPerf + '</div><div class="sc"><table><tbody>' + d.top.map(function (x, i) { return '<tr><td class="l tdr n">' + (i + 1) + '</td><td class="l"><div class="cn">' + icon(x.s, 22) + '<b>' + esc(x.s) + '</b><small>' + esc(x.n) + '</small></div></td><td class="n ' + dir(x.r) + '" style="font-weight:650">' + pct(x.r, 1) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = '<div class="gw" data-k="alt' + st + d.index + '">' + gaugeBlock(st === 'meter' ? 'meter' : 'dial', { head: (self.lang === 'zh' ? '前 50 个山寨币 vs BTC' : 'Top 50 altcoins vs BTC') + '<small>' + d.days + 'D</small>', value: d.index, label: lab, col: col, zones: zones, stats: stats }) + '</div>';
      return { title: t.alt, sub: self.lang === 'zh' ? '每 6 小时' : 'Every 6h', info: INFO.altseason[self.lang], body: body, after: function (first) { if (st !== 'list') animateGauges(self, first); } };
    });
  };

  // 18. Bitcoin halving countdown — styles: countdown | progress | compact (ticks every second)
  function tickEta(w) { if (w.state.et) return; var f = function () { w.root.querySelectorAll('[data-eta]').forEach(function (e) { var ms = Math.max(0, +e.getAttribute('data-eta') - Date.now()), s = Math.floor(ms / 1000), p = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 }, k = e.getAttribute('data-part'); e.textContent = k ? (k === 'd' ? p.d : String(p[k]).padStart(2, '0')) : p.d + (w.lang === 'zh' ? ' 天 ' : 'd ') + String(p.h).padStart(2, '0') + ':' + String(p.m).padStart(2, '0') + ':' + String(p.s).padStart(2, '0'); }); }; f(); w.state.et = setInterval(f, 1000); }
  W.halving = function () {
    var self = this, t = this.t, st = this.style || 'countdown', zh = this.lang === 'zh';
    return get('halving', 'halving').then(function (d) {
      var etaDate = new Date(d.eta).toLocaleDateString(zh ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      var stats = '<div class="st"><div><span class="lbl">' + t.height + '</span><b class="n" data-k="h">' + d.height.toLocaleString('en-US') + '</b></div><div><span class="lbl">' + t.left + '</span><b class="n" data-k="l">' + d.left.toLocaleString('en-US') + '</b></div><div><span class="lbl">' + t.reward + '</span><b class="n">' + d.reward + ' → ' + d.nextReward + ' BTC</b></div></div>';
      var body;
      if (st === 'compact') body = '<div class="pcx">' + icon('BTC', 30) + '<div class="pc-nm"><b>' + (zh ? '距离比特币减半' : 'Next BTC halving') + '</b><span>' + t.eta + ' ' + etaDate + '</span></div><div class="r" style="margin-left:auto"><b class="n" data-eta="' + d.eta + '" style="font-size:18px">—</b><span class="mu n" style="font-size:11.5px">#' + d.target.toLocaleString('en-US') + '</span></div></div>';
      else if (st === 'progress') body = '<div class="hv"><div class="pc-h">' + icon('BTC', 30) + '<div class="pc-nm"><b class="n" data-eta="' + d.eta + '">—</b><span>' + t.eta + ' ' + etaDate + '</span></div><span class="rk n">' + d.progress.toFixed(1) + '%</span></div><div class="lbl" style="margin-top:14px">' + t.progress + ' · #' + d.prev.toLocaleString('en-US') + ' → #' + d.target.toLocaleString('en-US') + '</div><div class="pg"><i data-k="pg" style="width:' + d.progress + '%"></i></div><div class="rg-l n"><span>' + d.prevDate + '</span><span>' + etaDate + '</span></div>' + stats + '<p class="mu" style="margin:10px 0 0;font-size:11px">' + t.approx + ' · ' + t.avgBlk + ' ' + (d.avgBlockSec / 60).toFixed(1) + (zh ? ' 分钟' : ' min') + '</p></div>';
      else body = '<div class="hv"><div class="cdt">' + [['d', t.days], ['h', t.hrs], ['m', t.mins], ['s', t.secs]].map(function (p) { return '<div><b class="n" data-eta="' + d.eta + '" data-part="' + p[0] + '">—</b><span>' + p[1] + '</span></div>'; }).join('') + '</div><p class="mu" style="margin:12px 0 0;text-align:center;font-size:12.5px">' + t.eta + ' <b style="color:var(--tx)">' + etaDate + '</b> · ' + (zh ? '区块' : 'block') + ' #' + d.target.toLocaleString('en-US') + '</p>' + stats + '</div>';
      return { title: t.halv, sub: 'mempool.space', info: INFO.halving[self.lang], body: '<div data-k="hv' + st + Math.round(d.eta / 60000) + '">' + body + '</div>', after: function () { tickEta(self); } };
    });
  };

  // 19. Network fees — styles: cards | table | compact
  W.gas = function () {
    var self = this, t = this.t, st = this.style || 'cards', want = coinsOf(this.el, 'ETH,BTC').filter(function (c) { return c === 'ETH' || c === 'BTC'; });
    if (!want.length) want = ['ETH', 'BTC'];
    return get('gas', 'gas').then(function (d) {
      var usd = function (v) { return v == null ? '' : (v < 0.01 ? '<$0.01' : '$' + v.toFixed(v < 1 ? 3 : 2)); };
      var eth = d.eth && want.indexOf('ETH') >= 0 ? [[t.slow, d.eth.slow], [t.std, d.eth.standard], [t.fast2, d.eth.fast]] : null;
      var btc = d.btc && want.indexOf('BTC') >= 0 ? [[t.eco, d.btc.economy], [t.oneH, d.btc.hour], [t.halfH, d.btc.halfHour], [t.fastest, d.btc.fast]] : null;
      var body;
      if (st === 'compact') body = '<div class="strip n">' + (eth ? '<span>' + icon('ETH', 16) + ' ETH<b>' + gwei(d.eth.standard.gwei) + ' gwei</b></span>' : '') + (btc ? '<span>' + icon('BTC', 16) + ' BTC<b>' + d.btc.halfHour.sat + ' sat/vB</b></span>' : '') + '</div>';
      else if (st === 'table') body = '<div class="sc"><table><thead><tr><th class="l">' + t.coin + '</th><th class="l"></th><th>' + (self.lang === 'zh' ? '费率' : 'Rate') + '</th><th>' + t.transfer + '</th></tr></thead><tbody>' + (eth ? eth.map(function (x, i) { return '<tr><td class="l">' + (i ? '' : '<div class="cn">' + icon('ETH', 20) + '<b>ETH</b></div>') + '</td><td class="l mu">' + x[0] + '</td><td class="n" style="font-weight:650">' + gwei(x[1].gwei) + ' gwei</td><td class="n mu">' + usd(x[1].usd) + '</td></tr>'; }).join('') : '') + (btc ? btc.map(function (x, i) { return '<tr><td class="l">' + (i ? '' : '<div class="cn">' + icon('BTC', 20) + '<b>BTC</b></div>') + '</td><td class="l mu">' + x[0] + '</td><td class="n" style="font-weight:650">' + x[1].sat + ' sat/vB</td><td class="n mu">' + usd(x[1].usd) + '</td></tr>'; }).join('') : '') + '</tbody></table></div>';
      else body = (eth ? '<div class="gsec"><h4>' + icon('ETH', 20) + t.ethGas + '<small>' + (self.lang === 'zh' ? '基础费 ' : 'Base ') + gwei(d.eth.base) + ' gwei · #' + d.eth.block.toLocaleString('en-US') + '</small></h4><div class="gt">' + eth.map(function (x, i) { return '<div style="' + (i === 1 ? 'border-color:var(--br)' : '') + '"><span class="lbl">' + x[0] + '</span><b class="n">' + gwei(x[1].gwei) + '</b><small>gwei · ' + usd(x[1].usd) + '</small></div>'; }).join('') + '</div></div>' : '') +
        (btc ? '<div class="gsec"><h4>' + icon('BTC', 20) + t.btcFee + '<small>sat/vB</small></h4><div class="gt">' + btc.map(function (x, i) { return '<div style="' + (i === 2 ? 'border-color:var(--br)' : '') + '"><span class="lbl">' + x[0] + '</span><b class="n">' + x[1].sat + '</b><small>' + usd(x[1].usd) + '</small></div>'; }).join('') + '</div></div>' : '') +
        '<p class="mu" style="margin:0;padding:8px 14px;font-size:11px">' + (eth ? t.tx21k : '') + (eth && btc ? ' · ' : '') + (btc ? t.tx140 : '') + '</p>';
      return { title: t.gas, sub: 'ETH · BTC', info: INFO.gas[self.lang], body: '<div data-k="gas' + st + JSON.stringify([d.eth && d.eth.standard.gwei, d.btc && d.btc.halfHour.sat]) + '">' + body + '</div>' };
    });
  };

  // 20. Live liquidations (OKX) — styles: feed | summary | compact
  W.liquidations = function () {
    var self = this, t = this.t, st = this.style || 'feed', S = this.state, zh = this.lang === 'zh', coins = coinsOf(this.el, 'BTC,ETH,SOL').filter(function (c) { return ['BTC', 'ETH', 'SOL', 'XRP', 'DOGE'].indexOf(c) >= 0; });
    if (S.n == null) S.n = Math.max(5, Math.min(60, +this.el.dataset.limit || 12));
    return get('liquidations?coins=' + (coins.length ? coins : ['BTC', 'ETH', 'SOL']).join(','), 'liq').then(function (d) {
      var seen = S.seen; S.seen = {}; d.items.forEach(function (x) { S.seen[x.coin + x.t + x.usd] = 1; });
      var nw = function (x) { return seen && !seen[x.coin + x.t + x.usd] ? ' new' : ''; };
      var items = d.items.slice(0, S.n), mx = Math.max.apply(null, items.map(function (x) { return x.usd; }).concat([1]));
      var side = function (x) { return '<span class="bd ' + (x.side === 'long' ? 'bear' : 'bull') + '">' + (x.side === 'long' ? t.longLiq : t.shortLiq) + '</span>'; };
      var win = t.window.replace('{n}', d.count).replace('{m}', d.since ? span(Date.now() - d.since, zh) : '—');
      var body;
      if (st === 'summary') { var tot = (d.longUsd + d.shortUsd) || 1, b = d.biggest; body = '<div class="lsum"><div class="st" style="margin:0;border:0;padding:0"><div><span class="lbl">' + t.longLiq + '</span><b class="n dn">$' + big(d.longUsd) + '</b></div><div><span class="lbl">' + t.shortLiq + '</span><b class="n up">$' + big(d.shortUsd) + '</b></div><div><span class="lbl">' + (zh ? '笔数' : 'Orders') + '</span><b class="n">' + d.count + '</b></div></div><div class="split"><i style="width:' + (d.longUsd / tot * 100) + '%;background:var(--dn)"></i><i style="width:' + (d.shortUsd / tot * 100) + '%;background:var(--up)"></i></div><div class="rg-l n"><span>' + (d.longUsd / tot * 100).toFixed(1) + '%</span><span>' + (d.shortUsd / tot * 100).toFixed(1) + '%</span></div>' + (b ? '<div class="trow" style="padding:12px 0 0;border:0"><div class="lbl">' + t.biggest + '</div><div class="cn" style="margin-top:6px">' + icon(b.coin, 22) + '<b>' + b.coin + '</b>' + side(b) + '<b class="n" style="margin-left:auto">$' + big(b.usd) + '</b></div><div class="mu n" style="font-size:11.5px;margin-top:4px">@ ' + price(b.px) + ' · ' + ago(b.t, zh) + '</div></div>' : '') + '<p class="mu" style="margin:10px 0 0;font-size:11px">' + win + '</p></div>'; }
      else if (st === 'compact') body = '<div class="sc"><table><tbody>' + items.map(function (x) { return '<tr class="' + nw(x) + '"><td class="l n mu">' + new Date(x.t).toTimeString().slice(0, 8) + '</td><td class="l"><div class="cn">' + icon(x.coin, 18) + '<b>' + x.coin + '</b></div></td><td class="l ' + (x.side === 'long' ? 'dn' : 'up') + '" style="font-weight:600">' + (x.side === 'long' ? t.longLiq : t.shortLiq) + '</td><td class="n" style="font-weight:650">$' + big(x.usd) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = '<div>' + items.map(function (x) { return '<div class="lq' + nw(x) + '">' + icon(x.coin, 28) + '<div class="m"><div><b>' + x.coin + '</b>' + side(x) + '</div><span class="mu n" style="font-size:11.5px">@ ' + price(x.px) + ' · ' + ago(x.t, zh) + '</span></div><div class="amt"><b class="n">$' + big(x.usd) + '</b><div class="vb" style="width:' + Math.max(6, x.usd / mx * 90) + 'px;background:var(--' + (x.side === 'long' ? 'dn' : 'up') + ')"></div></div></div>'; }).join('') + '</div><p class="mu" style="margin:0;padding:8px 14px;font-size:11px">' + win + '</p>';
      var more = st !== 'summary' && S.n < 60 ? '<button class="mb" data-act="more">' + t.more + ' ↓</button>' : '';
      return { title: t.liq, sub: 'OKX', info: INFO.liquidations[self.lang], body: '<div data-k="lq' + st + S.n + (d.items[0] ? d.items[0].t : '') + '">' + body + '</div>' + more };
    });
  };

  // 21. Open interest (OKX) — styles: chart | cards | compact
  W.oi = function () {
    var self = this, t = this.t, st = this.style || 'chart', coins = coinsOf(this.el, 'BTC,ETH').filter(function (c) { return ['BTC', 'ETH', 'SOL', 'XRP', 'DOGE'].indexOf(c) >= 0; });
    if (!coins.length) coins = ['BTC', 'ETH'];
    return get('oi?coins=' + coins.join(','), 'oi').then(function (d) {
      var list = coins.filter(function (c) { return d.coins[c]; }), body;
      if (st === 'compact') body = '<div class="sc"><table><thead><tr><th class="l">' + t.coin + '</th><th>' + t.oiV + '</th><th>' + t.chg24 + '</th><th class="hide-s">' + t.vol24 + '</th></tr></thead><tbody>' + list.map(function (c) { var x = d.coins[c]; return '<tr><td class="l"><div class="cn">' + icon(c, 22) + '<b>' + c + '</b></div></td><td class="n" style="font-weight:650">$' + big(x.oi) + '</td><td><span class="pill n ' + dir(x.chg24) + '">' + pct(x.chg24) + '</span></td><td class="n mu hide-s">$' + big(x.vol24) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else if (st === 'cards') body = '<div class="gs">' + list.map(function (c) { var x = d.coins[c]; return '<div><div class="cn">' + icon(c, 22) + '<b>' + c + '</b><span class="pill n ' + dir(x.chg24) + '" style="margin-left:auto">' + pct(x.chg24) + '</span></div><b class="n">$' + big(x.oi) + '</b><span class="mu" style="font-size:11.5px">' + t.vol24 + ' $' + big(x.vol24) + ' · ' + t.oiVol + ' ' + (x.oi / (x.vol24 || 1)).toFixed(2) + '</span></div>'; }).join('') + '</div>';
      else body = '<div class="gw">' + list.map(function (c) { var x = d.coins[c]; return '<div class="gi"><div class="gi-h">' + icon(c, 20) + c + '<small>24h</small></div><div class="pc-p" style="margin:8px 0 4px"><span class="v n" style="font-size:22px">$' + big(x.oi) + '</span><span class="pill n ' + dir(x.chg24) + '">' + pct(x.chg24) + '</span></div>' + area(x.series, 300, 70, { color: 'var(--br)', fill: 0.14, dot: true }) + '<div class="mu" style="font-size:11.5px;margin-top:6px">' + t.vol24 + ' $' + big(x.vol24) + '</div></div>'; }).join('') + '</div>';
      return { title: t.oi, sub: 'OKX · 1H', info: INFO.oi[self.lang], body: '<div data-k="oi' + st + list.map(function (c) { return d.coins[c].time; }).join('') + '">' + body + '</div>' };
    });
  };

  // 22. Latest Coinpred articles — styles: list | cards | compact (every link points back to coinpred.com)
  W.articles = function () {
    var self = this, t = this.t, st = this.style || 'list', zh = this.lang === 'zh', S = this.state;
    if (S.n == null) S.n = Math.max(3, Math.min(12, +this.el.dataset.limit || 5));
    return get('articles?lang=' + this.lang + '&limit=12', 'art').then(function (d) {
      var items = d.items.slice(0, S.n), body;
      if (st === 'cards') body = '<div class="arg">' + items.map(function (a) { return '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + (a.cover ? '<img src="' + esc(a.cover) + '" alt="" loading="lazy">' : '') + '<div><h5>' + esc(a.title) + '</h5><p>' + esc(a.date) + '</p></div></a>'; }).join('') + '</div>';
      else if (st === 'compact') body = '<div class="arc">' + items.map(function (a) { return '<a href="' + esc(a.url) + '" target="_blank" rel="noopener"><b style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(a.title) + '</b><span>' + esc(String(a.date).slice(5)) + '</span></a>'; }).join('') + '</div>';
      else body = items.map(function (a) { return '<a class="ar" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + (a.cover ? '<img src="' + esc(a.cover) + '" alt="" loading="lazy">' : '') + '<div><h5>' + esc(a.title) + '</h5><p>' + esc(a.kicker || '') + ' · ' + esc(a.date) + '</p></div></a>'; }).join('');
      var more = S.n < 12 ? '<button class="mb" data-act="more">' + t.more + ' ↓</button>' : '';
      return { title: t.art, sub: zh ? '中文' : 'English', body: '<div data-k="ar' + st + S.n + (items[0] ? items[0].url : '') + '">' + body + '</div>' + more, foot: '<a href="' + SITE + (zh ? '/zh' : '') + '/news/" target="_blank" rel="noopener">' + t.allArt + ' →</a>' };
    });
  };

  /* ------------------------------------------------------- v1.2 widgets */
  Object.assign(TTL, { ind: 60e3, piv: 300e3, lm: 300e3, tt: 300e3, tk: 300e3, dp: 20e3, opt: 600e3 });
  function num(v) { v = +v; if (!isFinite(v)) return '—'; var a = Math.abs(v); return a >= 1e6 ? big(v) : v.toLocaleString('en-US', { maximumFractionDigits: a >= 1000 ? 2 : a >= 1 ? 3 : 6 }); }
  function chip(bias, text) { return '<span class="chip b' + (bias > 0 ? 1 : bias < 0 ? -1 : 0) + '">' + esc(text) + '</span>'; }
  function indValue(it, t) {
    var v = it.values;
    return it.key === 'rsi' ? num(v.rsi) : it.key === 'macd' ? 'DIF ' + num(v.dif) + ' · DEA ' + num(v.dea) + ' · ' + t.hist + ' ' + num(v.hist) : it.key === 'kdj' ? 'K ' + num(v.k) + ' · D ' + num(v.d) + ' · J ' + num(v.j)
      : it.key === 'boll' ? t.upper + ' ' + price(v.upper) + ' · ' + t.mid2 + ' ' + price(v.mid) + ' · ' + t.lower + ' ' + price(v.lower) + ' · %B ' + v.pb : it.key === 'ema' ? '20: ' + price(v.ema20) + ' · 50: ' + price(v.ema50) + ' · 200: ' + price(v.ema200)
      : it.key === 'atr' ? price(v.atr) + ' (' + v.pct + '%)' : it.key === 'adx' ? 'ADX ' + num(v.adx) + ' · +DI ' + num(v.pdi) + ' · −DI ' + num(v.mdi) : it.key === 'obv' ? (v.change20 > 0 ? '+' : '') + big(v.change20) + ' (20)' : v.ratio + '× ' + t.vsAvg;
  }

  // 23. Technical indicator panel — styles: table | grid | matrix (indicators × intervals)
  W.indicators = function () {
    var self = this, t = this.t, st = this.style || 'table', S = this.state, coin = coinsOf(this.el, 'BTC')[0];
    if (!S.iv) S.iv = ({ '15m': 1, '1h': 1, '4h': 1, '1d': 1 })[this.el.dataset.interval] ? this.el.dataset.interval : '1h';
    var tally = function (d) { var b = d.items.filter(function (x) { return x.bias > 0; }).length, s = d.items.filter(function (x) { return x.bias < 0; }).length; return chip(d.score, t.vd[d.verdict]) + ' <span class="mu" style="font-size:11.5px">' + t.bullN + ' ' + b + ' · ' + t.bearN + ' ' + s + '</span>'; };
    if (st === 'matrix') return get('indicators?coin=' + coin + '&interval=all', 'ind').then(function (d) {
      var ivs = ['15m', '1h', '4h', '1d'], keys = d.intervals['1h'].items.map(function (x) { return x.key; });
      var rows = keys.map(function (k) { return '<tr><td class="l"><b>' + t.indN[k] + '</b></td>' + ivs.map(function (iv) { var it = d.intervals[iv].items.filter(function (x) { return x.key === k; })[0]; return '<td>' + chip(it.bias, t.stt[it.state]) + '</td>'; }).join('') + '</tr>'; }).join('');
      var foot = '<tr><td class="l"><b>' + t.sum + '</b></td>' + ivs.map(function (iv) { var x = d.intervals[iv]; return '<td>' + chip(x.score, t.vd[x.verdict]) + '</td>'; }).join('') + '</tr>';
      return { title: coin + ' · ' + t.indT, sub: '15m · 1h · 4h · 1d', info: INFO.indicators[self.lang], body: '<div class="sc mx" data-k="mx' + coin + JSON.stringify(ivs.map(function (iv) { return d.intervals[iv].score; })) + '"><table><thead><tr><th class="l">' + t.ind + '</th>' + ivs.map(function (iv) { return '<th>' + iv + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + foot + '</tbody></table></div>' };
    });
    return get('indicators?coin=' + coin + '&interval=' + S.iv, 'ind').then(function (d) {
      var head = '<div class="trow" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' + icon(coin, 22) + '<b>' + coin + '</b><span class="n" style="font-weight:650">$' + price(d.close) + '</span><span style="margin-left:auto">' + tally(d) + '</span></div>', body;
      if (st === 'grid') body = '<div class="ig">' + d.items.map(function (it) { return '<div><span class="lbl">' + t.indN[it.key] + '</span>' + chip(it.bias, t.stt[it.state]) + '<span class="sub n">' + indValue(it, t) + '</span></div>'; }).join('') + '</div>';
      else body = '<div class="sc"><table><thead><tr><th class="l">' + t.ind + '</th><th class="l hide-s">' + t.val + '</th><th>' + (self.lang === 'zh' ? '状态' : 'State') + '</th></tr></thead><tbody>' + d.items.map(function (it) { return '<tr><td class="l"><b>' + t.indN[it.key] + '</b></td><td class="l n mu hide-s" style="white-space:normal;font-size:12px">' + indValue(it, t) + '</td><td>' + chip(it.bias, t.stt[it.state]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      return { title: t.indT, ctrl: ivSeg(S.iv), info: INFO.indicators[self.lang], body: '<div data-k="ind' + st + S.iv + coin + d.score + d.close + '">' + head + body + '</div>' };
    });
  };

  // 24. Pivot points — styles: ladder | table | compact; method switch inside the widget
  W.pivots = function () {
    var self = this, t = this.t, st = this.style || 'ladder', S = this.state, coin = coinsOf(this.el, 'BTC')[0];
    if (!S.pm) S.pm = ({ classic: 1, fib: 1, camarilla: 1 })[this.el.dataset.method] ? this.el.dataset.method : 'classic';
    return Promise.all([get('pivots?coin=' + coin, 'piv'), market().catch(function () { return { coins: [] }; })]).then(function (r) {
      var d = r[0], live = (pickMarket(r[1], [coin])[0] || {}).p || d.price, lv = d[S.pm], keys = Object.keys(lv).sort(function (a, b) { return lv[b] - lv[a]; });
      var kind = function (k) { return k === 'p' ? 'p' : k[0] === 'r' ? 'r' : 's'; }, dist = function (v) { return pct((v / live - 1) * 100, 2); };
      var above = keys.filter(function (k) { return lv[k] > live; }), below = keys.filter(function (k) { return lv[k] <= live; });
      var nr = above.length ? above[above.length - 1] : null, ns = below.length ? below[0] : null, body;
      var seg = '<div class="seg">' + ['classic', 'fib', 'camarilla'].map(function (m) { return '<button data-act="pm" data-v="' + m + '" aria-pressed="' + (S.pm === m) + '">' + t.pm[m] + '</button>'; }).join('') + '</div>';
      if (st === 'table') { var ms = ['classic', 'fib', 'camarilla'], all = ['r4', 'r3', 'r2', 'r1', 'p', 's1', 's2', 's3', 's4']; body = '<div class="sc"><table><thead><tr><th class="l"></th>' + ms.map(function (m) { return '<th>' + t.pm[m] + '</th>'; }).join('') + '</tr></thead><tbody>' + all.map(function (k) { return '<tr><td class="l"><b class="' + (kind(k) === 'r' ? 'dn' : kind(k) === 's' ? 'up' : '') + '">' + k.toUpperCase() + '</b></td>' + ms.map(function (m) { return '<td class="n">' + (d[m][k] != null ? price(d[m][k]) : '—') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; seg = ''; }
      else if (st === 'compact') body = '<div class="strip n"><span>' + icon(coin, 16) + ' ' + coin + '<b>$' + price(live) + '</b></span>' + (nr ? '<span>' + t.near + t.res + ' ' + nr.toUpperCase() + '<b class="dn">' + price(lv[nr]) + '</b> <em class="mu" style="font-style:normal">' + dist(lv[nr]) + '</em></span>' : '') + (ns ? '<span>' + t.near + t.sup + ' ' + ns.toUpperCase() + '<b class="up">' + price(lv[ns]) + '</b> <em class="mu" style="font-style:normal">' + dist(lv[ns]) + '</em></span>' : '') + '</div>';
      else { var row = function (k) { return '<div class="ld-r"><span class="k ' + kind(k) + '">' + k.toUpperCase() + '</span><b class="n">' + price(lv[k]) + '</b><span class="n mu" style="font-size:12px">' + dist(lv[k]) + '</span></div>'; }; body = '<div class="ld">' + above.map(row).join('') + '<div class="ld-now n">' + t.now + ' $' + price(live) + '</div>' + below.map(row).join('') + '</div>'; }
      return { title: coin + ' · ' + t.piv, ctrl: seg, info: INFO.pivots[self.lang], body: '<div data-k="pv' + st + S.pm + d.date + Math.round(live) + '">' + body + '<p class="mu" style="margin:0;padding:8px 14px;font-size:11px;border-top:1px solid var(--ln2)">' + t.basedOn.replace('{d}', d.date) + ' · H ' + price(d.prev.h) + ' · L ' + price(d.prev.l) + ' · C ' + price(d.prev.c) + '</p></div>' };
    });
  };

  // 25. Liquidation map (estimated) — styles: bars | heat | summary
  W.liqmap = function () {
    var self = this, t = this.t, st = this.style || 'bars', coin = coinsOf(this.el, 'BTC')[0];
    return get('liqmap?coin=' + coin, 'lm').then(function (d) {
      var range = st === 'heat' ? 0.1 : 0.06, bins = d.bins.filter(function (b) { return Math.abs(b.p / d.price - 1) <= range; }).reverse(), mx = Math.max.apply(null, bins.map(function (b) { return Math.max(b.l, b.s); }).concat([1]));
      var cur = bins.findIndex(function (b) { return b.p < d.price; }), body;
      if (st === 'summary') { var tl = d.near3Long, ts = d.near3Short, tot = tl + ts || 1, z = function (b, side) { return b ? '<div class="trow" style="padding:10px 0 0;border:0"><div class="lbl">' + t.strongest + ' · ' + (side === 'l' ? t.longZ : t.shortZ) + '</div><div class="cn" style="margin-top:4px"><b class="n ' + (side === 'l' ? 'dn' : 'up') + '">$' + price(b.price) + '</b><span class="mu n" style="font-size:12px">' + t.dist + ' ' + pct((b.price / d.price - 1) * 100, 2) + '</span><b class="n" style="margin-left:auto">$' + big(b.usd) + '</b></div></div>' : ''; };
        body = '<div class="lsum"><div class="st" style="margin:0;border:0;padding:0"><div><span class="lbl">' + t.longZ + ' · ' + t.in3 + '</span><b class="n dn">$' + big(tl) + '</b></div><div><span class="lbl">' + t.shortZ + ' · ' + t.in3 + '</span><b class="n up">$' + big(ts) + '</b></div><div><span class="lbl">' + t.now + '</span><b class="n">$' + price(d.price) + '</b></div></div><div class="split"><i style="width:' + (tl / tot * 100) + '%;background:var(--dn)"></i><i style="width:' + (ts / tot * 100) + '%;background:var(--up)"></i></div>' + z(d.topShort, 's') + z(d.topLong, 'l') + '</div>'; }
      else if (st === 'heat') body = '<div class="hc">' + bins.map(function (b, i) { var v = Math.max(b.l, b.s) / mx, col = b.p > d.price ? '22,199,132' : '234,57,67'; return (i === cur ? '<div class="lm-cur n"><span>$' + price(d.price) + '</span><span></span></div>' : '') + '<div class="hc-r n"><span>' + price(b.p) + '</span><i style="background:rgba(' + col + ',' + (0.08 + v * 0.92).toFixed(2) + ')"></i></div>'; }).join('') + '</div>';
      else body = '<div class="lm">' + bins.map(function (b, i) { var above = b.p > d.price, v = above ? b.s : b.l; return (i === cur ? '<div class="lm-cur n"><span>' + t.now + ' $' + price(d.price) + '</span><span></span></div>' : '') + '<div class="lm-r n"><span class="pz">' + price(b.p) + '</span><i style="width:' + Math.max(1, v / mx * 100) + '%;background:var(--' + (above ? 'up' : 'dn') + ');opacity:' + (0.35 + 0.65 * v / mx).toFixed(2) + '"></i><span class="u">' + (v ? '$' + big(v) : '') + '</span></div>'; }).join('') + '</div>';
      return { title: coin + ' · ' + t.liqm, sub: t.est, info: INFO.liqmap[self.lang], body: '<div data-k="lm' + st + Math.round(d.price) + d.totalLong + '">' + body + '</div>' };
    });
  };

  // 26. Top traders vs everyone (OKX) — styles: compare | chart | compact
  W.toptrader = function () {
    var self = this, t = this.t, st = this.style || 'compare', coin = coinsOf(this.el, 'BTC')[0];
    return get('toptrader?coin=' + coin, 'tt').then(function (d) {
      var rows = [[t.topPos, d.topPosition, '#f7931a'], [t.topAcc, d.topAccount, '#5b8def'], [t.allAcc, d.allAccount, '#9aa5b5']];
      var gap = d.topPosition.longPct - d.allAccount.longPct, note = gap <= -10 ? t.ttNote.morebear : gap >= 10 ? t.ttNote.morebull : t.ttNote.same, body;
      var bar = function (x) { return '<div class="ls2"><i style="width:' + x.longPct + '%;background:var(--up)"></i><i style="width:' + (100 - x.longPct) + '%;background:var(--dn)"></i></div><div class="rg-l n"><span class="up">' + t.long + ' ' + x.longPct.toFixed(1) + '%</span><span class="dn">' + t.short + ' ' + (100 - x.longPct).toFixed(1) + '%</span></div>'; };
      if (st === 'chart') { var W2 = 320, H2 = 120, all = rows.reduce(function (a, r) { return a.concat(r[1].series); }, []), lo = Math.min.apply(null, all) - 2, hi = Math.max.apply(null, all) + 2, Y = function (v) { return 6 + (1 - (v - lo) / (hi - lo)) * (H2 - 12); };
        body = '<div style="padding:12px 14px 4px"><svg viewBox="0 0 ' + W2 + ' ' + H2 + '" preserveAspectRatio="none" style="width:100%;height:140px;display:block">' + (lo < 50 && hi > 50 ? '<line x1="0" x2="' + W2 + '" y1="' + Y(50) + '" y2="' + Y(50) + '" stroke="var(--mu2)" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>' : '') + rows.map(function (r) { var s = r[1].series; return '<polyline points="' + s.map(function (v, i) { return (i * W2 / (s.length - 1)).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ') + '" fill="none" stroke="' + r[2] + '" stroke-width="2" vector-effect="non-scaling-stroke"/>'; }).join('') + '</svg><div class="doml" style="margin-top:6px">' + rows.map(function (r) { return '<span><i style="background:' + r[2] + '"></i>' + r[0] + ' <b class="n">' + r[1].longPct.toFixed(1) + '%</b></span>'; }).join('') + '</div><div class="lbl" style="margin-top:6px">' + t.hist24 + '</div></div>'; }
      else if (st === 'compact') body = '<div class="sc"><table><thead><tr><th class="l"></th><th>' + t.ratio + '</th><th>' + t.share + '</th><th class="hide-s">24h</th></tr></thead><tbody>' + rows.map(function (r) { var x = r[1]; return '<tr><td class="l"><b>' + r[0] + '</b></td><td class="n">' + x.ratio.toFixed(2) + '</td><td class="n ' + (x.longPct >= 50 ? 'up' : 'dn') + '" style="font-weight:650">' + x.longPct.toFixed(1) + '%</td><td class="n mu hide-s">' + x.prev.toFixed(2) + ' → ' + x.ratio.toFixed(2) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = rows.map(function (r) { return '<div class="ttr"><div class="top"><b>' + r[0] + '</b><span class="mu n" style="font-size:12px">' + t.ratio + ' <b style="color:var(--tx)">' + r[1].ratio.toFixed(2) + '</b></span></div>' + bar(r[1]) + '</div>'; }).join('');
      return { title: coin + ' · ' + t.tt, sub: 'OKX · 1H', info: INFO.toptrader[self.lang], body: '<div data-k="tt' + st + coin + d.topPosition.ratio + d.allAccount.ratio + '">' + body + '<p style="margin:0;padding:10px 16px;font-size:12px;font-weight:600;border-top:1px solid var(--ln2)">' + icon(coin, 16) + ' ' + note + '</p></div>' };
    });
  };

  // 27. Taker buy/sell volume (OKX) — styles: bars | gauge | compact
  W.taker = function () {
    var self = this, t = this.t, st = this.style || 'bars', coin = coinsOf(this.el, 'BTC')[0];
    return get('taker?coin=' + coin, 'tk').then(function (d) {
      var mx = Math.max.apply(null, d.series.map(function (x) { return Math.max(x.buy, x.sell); }).concat([1])), body;
      var stats = '<div class="st" style="margin:0;padding:10px 14px;border-top:1px solid var(--ln2)"><div><span class="lbl">' + t.buyV + ' 24h</span><b class="n up">$' + big(d.buy24) + '</b></div><div><span class="lbl">' + t.sellV + ' 24h</span><b class="n dn">$' + big(d.sell24) + '</b></div><div><span class="lbl">' + t.netV + '</span><b class="n ' + dir(d.net) + '">' + (d.net >= 0 ? '+$' : '−$') + big(Math.abs(d.net)) + '</b></div></div>';
      if (st === 'gauge') body = '<div class="gw" data-k="tkg' + d.buyPct + '">' + gaugeBlock('dial', { head: icon(coin, 20) + coin + ' · ' + t.buySh + '<small>24h</small>', value: d.buyPct, dec: 1, label: t.bsr + ' ' + d.ratio.toFixed(2), col: d.buyPct >= 50 ? '#16c784' : '#ea3943', zones: [[0, 45, '#ea3943'], [45, 55, '#9aa5b5'], [55, 100, '#16c784']], stats: [[t.buyV, '$' + big(d.buy24)], [t.sellV, '$' + big(d.sell24)], [t.netV, '<span class="' + dir(d.net) + '">' + (d.net >= 0 ? '+' : '−') + big(Math.abs(d.net)) + '</span>']] }) + '</div>';
      else if (st === 'compact') body = '<div class="strip n"><span>' + icon(coin, 16) + ' ' + coin + ' ' + t.buySh + '<b class="' + (d.buyPct >= 50 ? 'up' : 'dn') + '">' + d.buyPct.toFixed(1) + '%</b></span><span>' + t.bsr + '<b>' + d.ratio.toFixed(2) + '</b></span><span>' + t.netV + '<b class="' + dir(d.net) + '">' + (d.net >= 0 ? '+$' : '−$') + big(Math.abs(d.net)) + '</b></span></div>';
      else body = '<div class="tkb">' + d.series.map(function (x) { return '<div title="' + new Date(x.t).toTimeString().slice(0, 5) + ' · ' + t.buyV + ' $' + big(x.buy) + ' · ' + t.sellV + ' $' + big(x.sell) + '"><span style="flex:1;display:flex;align-items:flex-end"><i style="width:100%;height:' + (x.buy / mx * 100).toFixed(1) + '%;background:var(--up);opacity:.85"></i></span><span style="flex:1;display:flex;align-items:flex-start"><i class="s" style="width:100%;height:' + (x.sell / mx * 100).toFixed(1) + '%;background:var(--dn);opacity:.85"></i></span></div>'; }).join('') + '</div><div class="rg-l n" style="padding:0 14px 8px"><span>' + new Date(d.series[0].t).toTimeString().slice(0, 5) + '</span><span>' + new Date(d.series[d.series.length - 1].t).toTimeString().slice(0, 5) + '</span></div>' + stats;
      return { title: coin + ' · ' + t.tkT, sub: 'OKX · 1H', info: INFO.taker[self.lang], body: '<div data-k="tk' + st + coin + d.buy24 + '">' + body + '</div>', after: function (first) { if (st === 'gauge') animateGauges(self, first); } };
    });
  };

  // 28. Order book depth (OKX full book) — styles: chart | walls | compact
  W.depth = function () {
    var self = this, t = this.t, st = this.style || 'chart', coin = coinsOf(this.el, 'BTC')[0];
    return get('depth?coin=' + coin, 'dp').then(function (d) {
      var body, imb = function (v) { return '<b class="n ' + dir(v) + '">' + (v > 0 ? '+' : '') + v + '%</b>'; };
      var bands = '<div class="st" style="margin:0;padding:10px 14px;border-top:1px solid var(--ln2)"><div><span class="lbl">±0.5% ' + t.bids + ' / ' + t.asks + '</span><b class="n"><span class="up">$' + big(d.bid05) + '</span> / <span class="dn">$' + big(d.ask05) + '</span></b></div><div><span class="lbl">±1% ' + t.bids + ' / ' + t.asks + '</span><b class="n"><span class="up">$' + big(d.bid1) + '</span> / <span class="dn">$' + big(d.ask1) + '</span></b></div><div><span class="lbl">' + t.imb + ' ±1%</span>' + imb(d.imb1) + '</div></div>';
      if (st === 'walls') { var wr = function (w, side) { return '<tr><td class="l"><span class="chip b' + (side === 'b' ? 1 : -1) + '">' + (side === 'b' ? t.bidW : t.askW) + '</span></td><td class="n">' + price(w.p) + '</td><td class="n mu">' + pct(w.dist, 2) + '</td><td class="n" style="font-weight:650">$' + big(w.usd) + '</td></tr>'; };
        body = '<div class="sc"><table><thead><tr><th class="l"></th><th>' + t.price + '</th><th>' + t.dist + '</th><th>' + t.size + '</th></tr></thead><tbody>' + d.askWalls.slice().reverse().map(function (w) { return wr(w, 'a'); }).join('') + '<tr><td colspan="4" class="l" style="color:var(--br);font-weight:650">' + t.now + ' $' + price(d.mid) + ' · ' + t.spread + ' ' + d.spread + '%</td></tr>' + d.bidWalls.map(function (w) { return wr(w, 'b'); }).join('') + '</tbody></table></div>' + bands; }
      else if (st === 'compact') { var tot = d.bid1 + d.ask1 || 1; body = '<div style="padding:12px 14px"><div class="rg-l n"><span class="up">' + t.bids + ' $' + big(d.bid1) + '</span><span class="mu">±1%</span><span class="dn">' + t.asks + ' $' + big(d.ask1) + '</span></div><div class="split ls2"><i style="width:' + (d.bid1 / tot * 100) + '%;background:var(--up)"></i><i style="width:' + (d.ask1 / tot * 100) + '%;background:var(--dn)"></i></div><div class="mu n" style="font-size:11.5px">' + t.imb + ' ' + (d.imb1 > 0 ? '+' : '') + d.imb1 + '% · ' + t.spread + ' ' + d.spread + '%</div></div>'; }
      else { var Wd = 520, Hd = 180, all = d.bidCurve.concat(d.askCurve), mxv = Math.max.apply(null, all.map(function (x) { return x[1]; }).concat([1])), lo = d.bidCurve[d.bidCurve.length - 1][0], hi = d.askCurve[d.askCurve.length - 1][0];
        var X = function (p) { return (p - lo) / (hi - lo) * Wd; }, Y = function (v) { return 8 + (1 - v / mxv) * (Hd - 28); };
        var path = function (c, close) { var pts = c.map(function (x) { return X(x[0]).toFixed(1) + ' ' + Y(x[1]).toFixed(1); }); return 'M' + X(d.mid).toFixed(1) + ' ' + (Hd - 20) + ' L' + pts.join(' L') + ' L' + X(c[c.length - 1][0]).toFixed(1) + ' ' + (Hd - 20) + 'Z'; };
        body = '<div class="dpc"><svg viewBox="0 0 ' + Wd + ' ' + Hd + '" preserveAspectRatio="none" style="height:' + Hd + 'px"><path d="' + path(d.bidCurve) + '" fill="var(--up)" fill-opacity=".18" stroke="var(--up)" stroke-width="1.6" vector-effect="non-scaling-stroke"/><path d="' + path(d.askCurve) + '" fill="var(--dn)" fill-opacity=".18" stroke="var(--dn)" stroke-width="1.6" vector-effect="non-scaling-stroke"/><line x1="' + X(d.mid) + '" x2="' + X(d.mid) + '" y1="4" y2="' + (Hd - 20) + '" stroke="var(--mu2)" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/></svg><div class="rg-l n" style="padding:0 14px"><span>' + price(lo) + ' (−1.5%)</span><span style="color:var(--tx);font-weight:650">$' + price(d.mid) + '</span><span>' + price(hi) + ' (+1.5%)</span></div></div>' + bands; }
      return { title: coin + ' · ' + t.dep, sub: 'OKX · ' + t.reach.replace('{r}', d.reach), info: INFO.depth[self.lang], body: '<div data-k="dp' + st + coin + d.mid + d.bid1 + '">' + body + '</div>' };
    });
  };

  // 29. Options (Deribit) — styles: summary | expiries | strikes
  W.options = function () {
    var self = this, t = this.t, st = this.style || 'summary', coin = coinsOf(this.el, 'BTC')[0] === 'ETH' ? 'ETH' : 'BTC';
    return get('options?coin=' + coin, 'opt').then(function (d) {
      var ne = d.expiries[0] || {}, mo = d.expiries.filter(function (e) { return e.notional > d.notional * 0.05; })[0] || ne, body;
      var zh2 = self.lang === 'zh', pcChip = function (v, word) { var b = v > 1 ? -1 : v < 0.7 ? 1 : 0; return chip(b, word ? (b > 0 ? (zh2 ? '偏看涨' : 'Call-heavy') : b < 0 ? (zh2 ? '偏看跌' : 'Put-heavy') : (zh2 ? '中性' : 'Balanced')) : v.toFixed(2)); };
      if (st === 'expiries') body = '<div class="sc"><table><thead><tr><th class="l">' + t.expiry + '</th><th>' + t.calls + '</th><th>' + t.puts + '</th><th>P/C</th><th>' + t.maxPain + '</th><th class="hide-s">' + t.totOI + '</th></tr></thead><tbody>' + d.expiries.slice(0, 10).map(function (e) { return '<tr><td class="l n"><b>' + e.date.slice(5) + '</b></td><td class="n up">' + num(e.callOI) + '</td><td class="n dn">' + num(e.putOI) + '</td><td>' + pcChip(e.pc) + '</td><td class="n" style="font-weight:650">$' + price(e.maxPain, 0) + '</td><td class="n mu hide-s">$' + big(e.notional) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else if (st === 'strikes') { var mx = Math.max.apply(null, d.topStrikes.map(function (s) { return Math.max(s.call, s.put); }).concat([1])); body = '<div class="ostr"><div class="ostr-r lbl"><span>' + t.strike + '</span><span style="text-align:right">' + t.puts + '</span><span>' + t.calls + '</span></div>' + d.topStrikes.map(function (s) { var near = Math.abs(s.strike / d.index - 1) < 0.03; return '<div class="ostr-r n"><span style="font-weight:' + (near ? 700 : 500) + ';color:' + (near ? 'var(--br)' : 'inherit') + '">' + price(s.strike, 0) + '</span><span class="c"><i style="width:' + (s.put / mx * 100) + '%;background:var(--dn)"></i></span><span><i style="width:' + (s.call / mx * 100) + '%;background:var(--up)"></i></span></div>'; }).join('') + '<p class="mu" style="margin:8px 0 0;font-size:11px">' + t.idx + ' $' + price(d.index, 0) + ' · ' + (self.lang === 'zh' ? '各行权价未平仓量（' + coin + '）' : 'open interest by strike (' + coin + ')') + '</p></div>'; }
      else body = '<div class="gs gs4"><div><span class="lbl">' + t.pcOI + '</span><b class="n">' + d.pcOI.toFixed(2) + '</b><span>' + pcChip(d.pcOI, 1) + '</span></div><div><span class="lbl">' + t.pcVol + ' 24h</span><b class="n">' + d.pcVol.toFixed(2) + '</b><span>' + pcChip(d.pcVol, 1) + '</span></div><div><span class="lbl">' + t.totOI + '</span><b class="n">$' + big(d.notional) + '</b><span class="mu" style="font-size:11.5px">' + num(d.callOI + d.putOI) + ' ' + coin + '</span></div><div><span class="lbl">' + t.idx + '</span><b class="n">$' + price(d.index, 0) + '</b></div></div>' +
        '<div class="trow"><div class="top"><b>' + t.maxPain + ' · ' + mo.date + '</b><span class="n" style="font-weight:700;font-size:16px">$' + price(mo.maxPain, 0) + '</span></div><div class="mu n" style="font-size:12px;margin-top:4px">' + t.dist + ' ' + pct((mo.maxPain / d.index - 1) * 100, 2) + ' · ' + t.calls + ' ' + num(mo.callOI) + ' / ' + t.puts + ' ' + num(mo.putOI) + ' ' + coin + ' · $' + big(mo.notional) + '</div></div>';
      return { title: coin + ' · ' + t.opt, sub: 'Deribit', info: INFO.options[self.lang], body: '<div data-k="op' + st + coin + d.notional + '">' + body + '</div>' };
    });
  };

  /* --------------------------------------------- v1.3 on-chain widgets */
  // Data: Coinpred's on-chain monitor (coinpred.com/onchain/), collected every 10 minutes; top traders every 3 hours.
  Object.assign(TTL, { wh: 30e3, exf: 60e3, hlw: 60e3, stb: 120e3, trd: 300e3 });
  CSS += [
    '.bd.neu{background:var(--bg3);color:var(--tx2)}',
    '.wt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:2px 0 1px;font-size:12px;line-height:1.45;color:var(--tx2);text-decoration:none}a.wt:hover{color:var(--br)}',
    '.ocp{padding:0 14px 12px}.ocp .st{margin-top:10px}.ocp .big{font-size:24px;font-weight:700;margin-top:2px}',
    '.fx{display:grid;grid-template-columns:78px 1fr 86px;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--ln2);text-decoration:none}.fx:last-child{border-bottom:0}',
    '.fx-n{font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fx:hover .fx-n{color:var(--br)}',
    '.fx-b{height:8px;border-radius:4px;background:var(--bg3);overflow:hidden}.fx-b i{display:block;height:100%;border-radius:4px}.fx-b i.up{background:var(--up)}.fx-b i.dn{background:var(--dn)}.fx b{text-align:right;font-size:12.5px;font-weight:650}',
    'a.ttr{display:block;text-decoration:none}a.ttr:hover b{color:var(--br)}',
    '.fxc{display:flex;gap:6px;height:150px;margin-top:14px}.fxc-d{flex:1;min-width:0;display:flex;flex-direction:column}.fxc-u,.fxc-l{flex:1;display:flex}.fxc-u{align-items:flex-end;border-bottom:1px solid var(--ln)}.fxc-l{align-items:flex-start}.fxc i{display:block;width:64%;margin:0 auto;border-radius:2px;min-height:1px}.fxc-u i{background:var(--up)}.fxc-l i{background:var(--dn)}.fxc span{margin-top:5px;font-size:10px;color:var(--mu);text-align:center;white-space:nowrap;overflow:hidden}',
  ].join('');
  var KIND = { exchange_in: ['充值到交易所', 'To exchange'], exchange_out: ['从交易所提币', 'From exchange'], exchange_move: ['交易所间转移', 'Exchange move'], mint: ['增发', 'Mint'], burn: ['销毁', 'Burn'], stake: ['质押', 'Stake'], unstake: ['解除质押', 'Unstake'], defi: ['DeFi', 'DeFi'], whale: ['大额转账', 'Transfer'] };
  function L(w, zh, en) { return w.lang === 'zh' ? zh : en; }
  function big0(v) { return +v ? big(Math.abs(v)) : '0'; }
  function sUsd(v) { return (v > 0 ? '+$' : v < 0 ? '-$' : '$') + big0(v); }
  function lsBar(l, s) { var tot = (l + s) || 1; return '<div class="ls2"><i style="width:' + (l / tot * 100).toFixed(1) + '%;background:var(--up)"></i><i style="width:' + (s / tot * 100).toFixed(1) + '%;background:var(--dn)"></i></div>'; }
  function ocFoot(href, text) { return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(text) + ' →</a>'; }
  function utcDay(t) { return new Date(t).toISOString().slice(5, 10); }
  function kindBadge(x, zh) { var k = KIND[x.kind] || [x.kind, x.kind]; return '<span class="bd ' + (x.dir === 'up' ? 'bull' : x.dir === 'dn' ? 'bear' : 'neu') + '">' + esc(k[zh ? 0 : 1]) + '</span>'; }
  Object.assign(INFO, {
    whales: { zh: '<b>数据来源</b>：Coinpred 链上监控，每 10 分钟扫描以太坊和比特币区块，记录超过金额门槛的转账，并用公开地址标签识别交易所、做市商和机构。<br><b>颜色</b>：绿色 = 充值到交易所或稳定币增发，红色 = 从交易所提币或销毁，灰色 = 普通钱包之间的大额转账。<br>链上转账只说明资金去向，不代表买入或卖出。', en: '<b>Source</b>: Coinpred’s on-chain monitor scans Ethereum and Bitcoin blocks every 10 minutes, records transfers above the size thresholds and labels exchanges, market makers and funds from public address labels.<br><b>Colours</b>: green = deposit to an exchange or stablecoin mint, red = withdrawal from an exchange or burn, grey = a large move between ordinary wallets.<br>A transfer shows where money went, not whether anyone bought or sold.' },
    exflows: { zh: '<b>数据来源</b>：Coinpred 链上监控按交易所公开热钱包和冷钱包地址，统计最近 24 小时超过门槛的充值（流入）和提币（流出），全部资产按转账时的美元价值合计。<br><b>净流向</b> = 流入 − 流出。绿色 = 净流入交易所，红色 = 净流出。只统计监控到的大额转账，不是交易所的全部资金变化。', en: '<b>Source</b>: Coinpred’s on-chain monitor sums deposits (inflow) and withdrawals (outflow) above the thresholds to and from known exchange wallets over the last 24 hours, in USD at the time of transfer, all assets.<br><b>Net</b> = inflow − outflow; green = net inflow to exchanges, red = net outflow. Only large tracked transfers are counted, not every change in exchange balances.' },
    hlwhales: { zh: '<b>数据来源</b>：Hyperliquid 公开接口。Coinpred 跟踪账户价值最高、历史盈利为正的一批 Hyperliquid 账户，每 10 分钟读取它们的永续合约持仓。<br><b>金额</b>：仓位名义价值（美元），绿色为多单，红色为空单。只代表这些被跟踪的账户，不是全市场持仓。', en: '<b>Source</b>: Hyperliquid public API. Coinpred tracks a set of the largest Hyperliquid accounts with positive all-time PnL and reads their perpetual positions every 10 minutes.<br><b>Amounts</b>: position notional in USD, green for longs and red for shorts. It covers only the tracked accounts, not the whole market.' },
    stablecoins: { zh: '<b>数据来源</b>：总供应和各稳定币流通量来自 DefiLlama（全链合计），变化 = 当前供应 − 1 / 7 / 30 天前的供应。增发与销毁来自 Coinpred 链上监控记录的以太坊铸造和销毁交易。<br>稳定币供应增加通常表示有新的美元资金进入加密市场，减少则相反；这只是资金面参考。', en: '<b>Source</b>: total supply and per-coin circulation from DefiLlama (all chains); change = current supply − supply 1 / 7 / 30 days ago. Mints and burns are Ethereum mint and burn transactions recorded by Coinpred’s on-chain monitor.<br>Growing stablecoin supply usually means new dollars entering crypto, shrinking supply the opposite; it is context, not a forecast.' },
    traders: { zh: '<b>数据来源</b>：OKX、币安、Hyperliquid 的公开交易员排行榜，Coinpred 每 3 小时读取一次上榜交易员公开的当前持仓。<br><b>人数</b>：持有该币多单或空单的交易员数量；下方金额是多单和空单的名义价值合计。只是排行榜交易员的持仓结构，不是喊单，也不构成投资建议。', en: '<b>Source</b>: the public trader leaderboards of OKX, Binance and Hyperliquid; every 3 hours Coinpred reads the open positions those traders share publicly.<br><b>Counts</b>: how many of them are long or short the coin; the amounts below are the long and short notional. It describes leaderboard positioning only, not a call or investment advice.' },
  });

  // 31. Whale transfers — styles: feed | compact. data-coins: ALL | BTC | ETH | STABLE
  W.whales = function () {
    var self = this, st = this.style || 'feed', S = this.state, zh = this.lang === 'zh', pick = (this.el.dataset.coins || 'ALL').toUpperCase();
    if (['ALL', 'BTC', 'ETH', 'STABLE'].indexOf(pick) < 0) pick = 'ALL';
    if (S.n == null) S.n = Math.max(5, Math.min(40, +this.el.dataset.limit || 10));
    return get('whales?coin=' + pick + '&lang=' + this.lang, 'wh').then(function (d) {
      var seen = S.seen; S.seen = {}; d.items.forEach(function (x) { S.seen[x.id] = 1; });
      var nw = function (x) { return seen && !seen[x.id] ? ' new' : ''; };
      var items = d.items.slice(0, S.n), mx = Math.max.apply(null, items.map(function (x) { return x.usd; }).concat([1])), body;
      if (!items.length) body = '<div class="msg">' + L(self, '最近没有达到门槛的转账', 'No transfers above the thresholds yet') + '</div>';
      else if (st === 'compact') body = '<div class="sc"><table><tbody>' + items.map(function (x) { return '<tr class="' + nw(x) + '"><td class="l n mu">' + ago(x.t, zh) + '</td><td class="l"><a class="cn" href="' + esc(x.url) + '" target="_blank" rel="noopener" style="text-decoration:none">' + icon(x.coin, 18) + '<b>' + esc(x.coin) + '</b></a></td><td class="l">' + kindBadge(x, zh) + '</td><td class="n ' + x.dir + '" style="font-weight:650">$' + big0(x.usd) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = items.map(function (x) { return '<div class="lq' + nw(x) + '">' + icon(x.coin, 28) + '<div class="m"><div><b>' + esc(x.coin) + '</b>' + kindBadge(x, zh) + '<span class="mu n" style="font-size:11.5px">' + ago(x.t, zh) + '</span></div><a class="wt" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.text) + '</a></div><div class="amt"><b class="n ' + x.dir + '">$' + big0(x.usd) + '</b><div class="vb" style="width:' + Math.max(6, x.usd / mx * 90) + 'px;background:var(--' + (x.dir || 'mu2') + ')"></div></div></div>'; }).join('');
      var more = items.length && S.n < 40 ? '<button class="mb" data-act="more">' + self.t.more + ' ↓</button>' : '';
      return { title: L(self, '巨鲸大额转账', 'Whale transfers'), sub: pick === 'ALL' ? L(self, 'BTC · ETH · 稳定币', 'BTC · ETH · stables') : pick === 'STABLE' ? L(self, '稳定币', 'Stablecoins') : pick, info: INFO.whales[self.lang], body: '<div data-k="wh' + st + S.n + (d.items[0] ? d.items[0].id : '') + '">' + body + '</div>' + more, foot: ocFoot(d.page, L(self, '全部巨鲸转账', 'All whale alerts')) };
    });
  };

  // 32. Exchange flows — styles: bars | chart | compact
  W.exflows = function () {
    var self = this, st = this.style || 'bars';
    return get('exflows?lang=' + this.lang, 'exf').then(function (d) {
      var ex = d.exchanges, mx = Math.max.apply(null, ex.map(function (x) { return Math.abs(x.net); }).concat([1])), body;
      var head = '<div class="st"><div><span class="lbl">' + L(self, '24h 流入交易所', '24h inflow') + '</span><b class="n up">$' + big0(d.inflow) + '</b></div><div><span class="lbl">' + L(self, '24h 流出交易所', '24h outflow') + '</span><b class="n dn">$' + big0(d.outflow) + '</b></div><div><span class="lbl">' + L(self, '净流向', 'Net') + '</span><b class="n ' + dir(d.net) + '">' + sUsd(d.net) + '</b></div></div>';
      if (st === 'compact') body = '<div class="sc"><table><thead><tr><th class="l">' + L(self, '交易所', 'Exchange') + '</th><th>' + L(self, '流入', 'In') + '</th><th>' + L(self, '流出', 'Out') + '</th><th>' + L(self, '净流向', 'Net') + '</th></tr></thead><tbody>' + ex.map(function (x) { return '<tr><td class="l"><a href="' + esc(x.url) + '" target="_blank" rel="noopener" style="text-decoration:none"><b>' + esc(x.name) + '</b></a></td><td class="n up">$' + big0(x.inflow) + '</td><td class="n dn">$' + big0(x.outflow) + '</td><td class="n ' + dir(x.net) + '" style="font-weight:650">' + sUsd(x.net) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else if (st === 'chart') {
        var days = d.days, m2 = Math.max.apply(null, days.map(function (x) { return Math.abs(x.net); }).concat([1]));
        body = '<div class="ocp">' + head + '<div class="fxc">' + days.map(function (x) { var h = (Math.abs(x.net) / m2 * 100).toFixed(1) + '%', tip = utcDay(x.t) + ' ' + sUsd(x.net); return '<div class="fxc-d" title="' + tip + '"><div class="fxc-u">' + (x.net > 0 ? '<i style="height:' + h + '"></i>' : '') + '</div><div class="fxc-l">' + (x.net < 0 ? '<i style="height:' + h + '"></i>' : '') + '</div><span>' + utcDay(x.t) + '</span></div>'; }).join('') + '</div><div class="lbl" style="margin-top:6px">' + L(self, '每日净流向 · 7 天（UTC）。绿 = 净流入交易所，红 = 净流出', 'Daily net flow · 7 days (UTC). Green = net inflow to exchanges, red = net outflow') + '</div></div>';
      } else body = '<div class="ocp">' + head + '<div style="margin-top:8px">' + ex.map(function (x) { return '<a class="fx" href="' + esc(x.url) + '" target="_blank" rel="noopener"><span class="fx-n">' + esc(x.name) + '</span><span class="fx-b"><i class="' + (x.net >= 0 ? 'up' : 'dn') + '" style="width:' + Math.max(2, Math.abs(x.net) / mx * 100).toFixed(1) + '%"></i></span><b class="n ' + dir(x.net) + '">' + sUsd(x.net) + '</b></a>'; }).join('') + '</div></div>';
      return { title: L(self, '交易所资金流向', 'Exchange flows'), sub: L(self, '链上 · 24h', 'On-chain · 24h'), info: INFO.exflows[self.lang], body: '<div data-k="exf' + st + d.net + '">' + body + '</div>', foot: ocFoot(d.page, L(self, '各交易所详情', 'All exchanges')) };
    });
  };

  // 33. Hyperliquid whale positions — styles: summary | coins | compact
  W.hlwhales = function () {
    var self = this, st = this.style || 'summary', t = this.t;
    return get('hlwhales?lang=' + this.lang, 'hlw').then(function (d) {
      var lp = d.long / ((d.long + d.short) || 1) * 100, body;
      var row = function (c) { return '<div class="ttr"><div class="top"><div class="cn">' + icon(c.coin, 18) + '<b>' + esc(c.coin) + '</b><span class="mu" style="font-size:11.5px">' + c.n + L(self, ' 个账户', ' accounts') + '</span></div><span class="n" style="font-size:12px"><span class="up">$' + big0(c.long) + '</span> / <span class="dn">$' + big0(c.short) + '</span></span></div>' + lsBar(c.long, c.short) + '</div>'; };
      if (st === 'compact') body = '<div class="sc"><table><thead><tr><th class="l">' + t.coin + '</th><th>' + t.long + '</th><th>' + t.short + '</th><th>' + L(self, '多单占比', 'Long %') + '</th></tr></thead><tbody>' + d.coins.slice(0, 10).map(function (c) { var s = (c.long + c.short) || 1; return '<tr><td class="l"><div class="cn">' + icon(c.coin, 20) + '<b>' + esc(c.coin) + '</b></div></td><td class="n up">$' + big0(c.long) + '</td><td class="n dn">$' + big0(c.short) + '</td><td class="n ' + (c.long >= c.short ? 'up' : 'dn') + '" style="font-weight:650">' + (c.long / s * 100).toFixed(0) + '%</td></tr>'; }).join('') + '</tbody></table></div>';
      else if (st === 'coins') body = d.coins.slice(0, 10).map(row).join('');
      else body = '<div class="ocp"><div class="st"><div><span class="lbl">' + L(self, '多单合计', 'Total long') + '</span><b class="n up">$' + big0(d.long) + '</b></div><div><span class="lbl">' + L(self, '空单合计', 'Total short') + '</span><b class="n dn">$' + big0(d.short) + '</b></div><div><span class="lbl">' + L(self, '多单占比', 'Long share') + '</span><b class="n ' + (lp >= 50 ? 'up' : 'dn') + '">' + lp.toFixed(1) + '%</b></div></div>' + lsBar(d.long, d.short) + '</div>' + d.coins.slice(0, 5).map(row).join('');
      return { title: L(self, 'Hyperliquid 巨鲸多空', 'Hyperliquid whale positions'), sub: d.wallets + L(self, ' 个巨鲸账户', ' whale accounts'), info: INFO.hlwhales[self.lang], body: '<div data-k="hlw' + st + d.long + d.short + '">' + body + '</div>', foot: ocFoot(d.page, L(self, '全部持仓', 'All positions')) };
    });
  };

  // 34. Stablecoin supply — styles: summary | feed
  W.stablecoins = function () {
    var self = this, st = this.style || 'summary', zh = this.lang === 'zh';
    return get('stablecoins?lang=' + this.lang, 'stb').then(function (d) {
      var chg = function (v, lb) { return '<div><span class="lbl">' + lb + '</span><b class="n ' + dir(v) + '">' + (v == null ? '—' : sUsd(v)) + '</b></div>'; };
      var head = '<div class="ocp" style="padding-top:12px"><div class="lbl">' + L(self, '稳定币总供应', 'Total stablecoin supply') + '</div><div class="n big">$' + big0(d.total) + '</div><div class="st">' + chg(d.chg1d, L(self, '24 小时', '24h')) + chg(d.chg7d, L(self, '7 天', '7d')) + chg(d.chg30d, L(self, '30 天', '30d')) + '</div></div>', body;
      if (st === 'feed') body = head + (d.events.slice(0, 8).map(function (x) { return '<div class="lq">' + icon(x.coin, 24) + '<div class="m"><div><b>' + esc(x.coin) + '</b>' + kindBadge(x, zh) + '<span class="mu n" style="font-size:11.5px">' + ago(x.t, zh) + '</span></div></div><div class="amt"><b class="n ' + x.dir + '">$' + big0(x.usd) + '</b></div></div>'; }).join('') || '<div class="msg">' + L(self, '最近没有增发或销毁', 'No recent mints or burns') + '</div>');
      else body = head + '<div class="sc"><table><thead><tr><th class="l">' + L(self, '稳定币', 'Stablecoin') + '</th><th>' + L(self, '流通量', 'Supply') + '</th><th>' + L(self, '7 天变化', '7d change') + '</th></tr></thead><tbody>' + d.coins.map(function (c) { return '<tr><td class="l"><div class="cn">' + icon(c.sym, 20) + '<b>' + esc(c.sym) + '</b></div></td><td class="n">$' + big0(c.supply) + '</td><td class="n ' + dir(c.chg7d) + '">' + (c.chg7d == null ? '—' : sUsd(c.chg7d)) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      return { title: L(self, '稳定币供应', 'Stablecoin supply'), sub: L(self, 'DefiLlama · 链上', 'DefiLlama · on-chain'), info: INFO.stablecoins[self.lang], body: '<div data-k="stb' + st + Math.round(d.total || 0) + (d.events[0] ? d.events[0].id : '') + '">' + body + '</div>', foot: ocFoot(d.page, L(self, '增发与销毁记录', 'Mints and burns')) };
    });
  };

  // 35. Top traders long vs short — styles: bars | compact
  W.traders = function () {
    var self = this, st = this.style || 'bars', t = this.t;
    return get('traders?lang=' + this.lang, 'trd').then(function (d) {
      var list = d.coins.slice(0, 8), body;
      if (st === 'compact') body = '<div class="sc"><table><thead><tr><th class="l">' + t.coin + '</th><th>' + t.long + '</th><th>' + t.short + '</th><th class="hide-s">' + L(self, '多 / 空金额', 'Long / short $') + '</th></tr></thead><tbody>' + list.map(function (c) { return '<tr><td class="l"><a class="cn" href="' + esc(c.url) + '" target="_blank" rel="noopener" style="text-decoration:none">' + icon(c.coin, 20) + '<b>' + esc(c.coin) + '</b></a></td><td class="n up" style="font-weight:650">' + c.long + '</td><td class="n dn" style="font-weight:650">' + c.short + '</td><td class="n mu hide-s">$' + big0(c.longUsd) + ' / $' + big0(c.shortUsd) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      else body = list.map(function (c) { return '<a class="ttr" href="' + esc(c.url) + '" target="_blank" rel="noopener"><div class="top"><div class="cn">' + icon(c.coin, 18) + '<b>' + esc(c.coin) + '</b></div><span class="n" style="font-size:12px"><span class="up">' + t.long + ' ' + c.long + '</span> · <span class="dn">' + t.short + ' ' + c.short + '</span></span></div>' + lsBar(c.long, c.short) + '<div class="rg-l n mu" style="font-size:11px"><span>$' + big0(c.longUsd) + '</span><span>$' + big0(c.shortUsd) + '</span></div></a>'; }).join('');
      return { title: L(self, '顶级交易员多空', 'Top traders: long vs short'), sub: d.traders + L(self, ' 位交易员', ' traders'), info: INFO.traders[self.lang], body: '<div data-k="trd' + st + list.map(function (c) { return c.coin + c.long + '-' + c.short; }).join('') + '">' + body + '</div>', foot: ocFoot(d.page, L(self, '全部交易员', 'All traders')) };
    });
  };

  /* -------------------------------------------------------- interactions */
  function bindCommon(w) {
    w.on('[data-act="info"]', 'click', function (b) { var p = w.root.querySelector('.info'); if (p) { p.hidden = !p.hidden; b.setAttribute('aria-pressed', String(!p.hidden)); } });
    w.on('[data-act="sort"]', 'click', function (b) { w.state.sort = b.getAttribute('data-v'); w.draw(); });
    var LIM = { whales: [40, 10], signals: [50, 10], heatmap: [100, 50], liquidations: [60, 20], articles: [12, 3] };
    w.on('[data-act="more"]', 'click', function () { var l = LIM[w.type] || [100, 10]; w.state.n = Math.min(l[0], (w.state.n || 10) + l[1]); w.draw(); });
    w.on('[data-act="less"]', 'click', function () { w.state.n = w.type === 'heatmap' ? Math.max(20, +w.el.dataset.limit || 50) : Math.max(5, +w.el.dataset.limit || 10); w.draw(); });
    w.on('[data-act="iv"]', 'click', function (b) { w.state.iv = b.getAttribute('data-v'); w.draw(); });
    w.on('[data-act="pm"]', 'click', function (b) { w.state.pm = b.getAttribute('data-v'); w.draw(); });
    w.on('[data-act="size"]', 'click', function (b) { w.state.size = b.getAttribute('data-v'); w.draw(); });
    w.on('[data-act="kc"]', 'click', function (b) { w.state.coin = b.getAttribute('data-v'); w.draw(); });
    w.on('[data-act="pop-x"]', 'click', function () { var p = w.root.querySelector('.pop'); if (p) p.hidden = true; });
    w.on('.hm-i', 'click', function (b) { openPop(w, w.state.order[+b.getAttribute('data-i')]); });
    w.on('.amt', 'input', function (i) { w.state.amt = i.value; calc(w); });
    w.on('[data-swap]', 'click', function () { var s = w.state, x = s.from; s.from = s.to; s.to = x; calc(w); });
    w.on('[data-qk]', 'click', function (b) { w.state.amt = b.getAttribute('data-qk'); var i = w.root.querySelector('.amt'); if (i) i.value = w.state.amt; calc(w); });
    w.on('[data-pk]', 'click', function (b) { var pk = b.closest('.pk'), m = pk.querySelector('.pk-m'), open = m.hidden; w.root.querySelectorAll('.pk-m').forEach(function (x) { x.hidden = true; }); if (open) { m.hidden = false; pickerList(w, pk, ''); var q = m.querySelector('input'); q.value = ''; q.focus(); } });
    w.on('.pk-m input', 'input', function (i) { pickerList(w, i.closest('.pk'), i.value); });
    w.on('[data-pick]', 'click', function (b) { var pk = b.closest('.pk'); w.state[pk.getAttribute('data-side')] = b.getAttribute('data-pick'); pk.querySelector('.pk-m').hidden = true; calc(w); });
    w.root.addEventListener('click', function (e) {
      if (!e.target.closest('.pk')) w.root.querySelectorAll('.pk-m').forEach(function (x) { x.hidden = true; });
      var p = w.root.querySelector('.pop'); if (p && !p.hidden && !e.target.closest('.pop') && !e.target.closest('.hm-i') && e.target.tagName !== 'CANVAS') p.hidden = true;
    });
  }

  var EVERY = { fng: 900e3, kronos: 600e3, longshort: 300e3, funding: 300e3, signals: 30e3, chart: 60e3, ta: 60e3, global: 600e3, altseason: 1800e3, halving: 60e3, gas: 30e3, liquidations: 20e3, oi: 300e3, articles: 600e3, label: 30e3, indicators: 60e3, pivots: 300e3, liqmap: 300e3, toptrader: 300e3, taker: 300e3, depth: 20e3, options: 600e3, whales: 30e3, exflows: 120e3, hlwhales: 120e3, stablecoins: 300e3, traders: 600e3 };
  // Embed statistics (server/widget-stats.js): one load per widget type per page, and links back to coinpred.com get
  // ?ref=w-<type> only at the moment they are clicked (the page's own HTML, and so its backlink, stays unchanged).
  // Only the host name of the embedding page is sent; nothing is stored in the visitor's browser.
  var counted = {}, OWN_HOST = /(^|\.)coinpred\.com$|^localhost$|^127\./;
  function countLoad(type) {
    if (counted[type] || OWN_HOST.test(location.hostname)) return; counted[type] = 1;
    try { var img = new Image(); img.src = SITE + '/api/widgets/hit?w=' + encodeURIComponent(type) + '&h=' + encodeURIComponent(location.hostname); } catch (e) {}
  }
  function tagClicks(el, type) {
    var tag = function (e) {
      var path = e.composedPath ? e.composedPath() : [e.target], a = null;
      for (var i = 0; i < path.length && !a; i++) if (path[i] && path[i].tagName === 'A' && path[i].href) a = path[i];
      if (!a || a.href.indexOf(SITE + '/') !== 0 || OWN_HOST.test(location.hostname)) return;
      var orig = a.getAttribute('href');
      try { var u = new URL(a.href); u.searchParams.set('ref', 'w-' + type); a.setAttribute('href', u.toString()); } catch (x) { return; }
      setTimeout(function () { a.setAttribute('href', orig); }, 0);
    };
    el.addEventListener('click', tag, true); el.addEventListener('auxclick', tag, true);
  }
  function mount(el) {
    if (el.__cp || !W[el.dataset.widget]) return; el.__cp = 1;
    var w = new Widget(el); bindCommon(w); w.draw(); countLoad(w.type); tagClicks(el, w.type);
    w.timer = setInterval(function () { if (!document.hidden && document.contains(el)) w.draw(); else if (!document.contains(el)) { clearInterval(w.timer); clearInterval(w.state.cd); } }, EVERY[w.type] || 30e3);
    return w;
  }
  function scan() { [].forEach.call(document.querySelectorAll('.coinpred-widget[data-widget]'), mount); }
  window.CoinpredWidgets = { v: 1, scan: scan, mount: mount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
