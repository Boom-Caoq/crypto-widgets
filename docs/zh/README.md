# Coinpred 加密货币行情组件 · 文档

每个组件的参数、嵌入代码、各框架接入方式、AI 提示词和数据计算方法。在线配置：https://coinpred.com/zh/widgets/

[← README](../../README.zh-CN.md) · [English](../en/README.md)

### 市场图表

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **加密货币价格气泡图**<br><sub>气泡会漂浮、碰撞，可以拖动；点击任意气泡查看价格、区间、市值和 24 小时走势。气泡大小可按涨跌幅、成交额或市值切换。</sub> | `bubbles` | 深色光晕 · 描边 · 实心 | [文档](bubbles.md) · [预览](https://coinpred.com/zh/widgets/#bubbles) |
| **加密货币市场热力图**<br><sub>方块面积按市值（或成交额）的平方根分配，颜色是连续色阶，涨跌越大颜色越深；大方块显示图标和价格。组件内可切换市值、成交额或等大，点击方块查看详情，默认 50 个币种，可展开到 100 个。</sub> | `heatmap` | 经典色阶 · 柔和 · 蓝橙 | [文档](heatmap.md) · [预览](https://coinpred.com/zh/widgets/#heatmap) |
| **加密货币市场概览**<br><sub>全市场总市值、24 小时成交额和涨跌、收录币种数量，以及 BTC、ETH 等主要币种的市值占比。</sub> | `global` | 数据卡 · 市值占比 · 单行条 | [文档](global.md) · [预览](https://coinpred.com/zh/widgets/#global) |

### 行情

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **价格跑马灯**<br><sub>滚动显示多个币种的实时价格和 24 小时涨跌，适合网站顶部或文章上方。币种可以自由增减，三种样式可选。</sub> | `ticker` | 经典横条 · 胶囊 · 看板 | [文档](ticker.md) · [预览](https://coinpred.com/zh/widgets/#ticker) |
| **单币价格卡片**<br><sub>一个币种的实时价格、24 小时涨跌和走势图，附最高、最低、成交额；详情样式还有 24 小时区间条和市值。</sub> | `price` | 经典 · 紧凑单行 · 详情 | [文档](price.md) · [预览](https://coinpred.com/zh/widgets/#price) |
| **多币迷你行情**<br><sub>多个币种并排或成列显示价格和 24 小时走势，自动适配容器宽度。</sub> | `cards` | 卡片网格 · 列表 · 色块 | [文档](cards.md) · [预览](https://coinpred.com/zh/widgets/#cards) |
| **加密货币价格排行榜**<br><sub>带图标、市值和 24 小时走势的排行榜，组件内可切换成交额、涨幅、跌幅，并可展开查看更多（最多 100 个）。</sub> | `list` | 完整表格 · 紧凑 · 涨跌条 | [文档](list.md) · [预览](https://coinpred.com/zh/widgets/#list) |
| **24 小时涨幅榜 / 跌幅榜**<br><sub>在成交额前 100 的币种里按 24 小时涨跌排序，适合放在侧栏。默认排序可设为涨幅或跌幅。</sub> | `list` | 涨跌条 · 紧凑 · 完整表格 | [文档](gainers.md) · [预览](https://coinpred.com/zh/widgets/#gainers) |
| **K 线图**<br><sub>专业 K 线图，可切换 15 分钟、1 小时、4 小时、日线，底部带成交额；鼠标移到图上显示每根 K 线的开高低收。纯 SVG 绘制，不依赖第三方图表库。</sub> | `chart` | 实心蜡烛 · 空心蜡烛 · 面积图 | [文档](chart.md) · [预览](https://coinpred.com/zh/widgets/#chart) |
| **文章内价格标签**<br><sub>可以直接写在文章段落里的实时价签，比如“今天 BTC 价格”后面跟一个会自动更新的价格和涨跌。适合博客、快讯和行情分析文章。</sub> | `label` | 胶囊 · 纯文字 · 带走势 | [文档](label.md) · [预览](https://coinpred.com/zh/widgets/#label) |

### 技术分析

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **技术指标面板**<br><sub>一张卡片看一个币的全套指标：RSI、MACD（DIF/DEA/柱）、KDJ、布林带、EMA 20/50/200 排列、ATR、ADX、OBV 和成交量，每项都给出超买、金叉、多头排列等状态。多周期矩阵样式可同时对比 15m、1h、4h、1d。</sub> | `indicators` | 指标表 · 卡片网格 · 多周期矩阵 | [文档](indicators.md) · [预览](https://coinpred.com/zh/widgets/#indicators) |
| **枢轴点 · 支撑阻力位**<br><sub>用上一根日线计算经典、斐波那契和 Camarilla 三套枢轴点，标出当前价落在哪两档之间，以及到最近支撑、阻力的距离。</sub> | `pivots` | 价位阶梯 · 三法对比 · 单行 | [文档](pivots.md) · [预览](https://coinpred.com/zh/widgets/#pivots) |

### 衍生品与情绪

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **清算地图（估算）**<br><sub>估算当前价上下哪些价位聚集了尚未触发的多头和空头强平仓位，并给出 ±3% 内的规模和最强的清算区。使用与 Coinpred 多模型预测台相同的模型，组件内明确标注为估算。</sub> | `liqmap` | 分布柱 · 热力条 · 汇总 | [文档](liqmap.md) · [预览](https://coinpred.com/zh/widgets/#liqmap) |
| **大户 vs 散户持仓**<br><sub>OKX 大户（持仓规模前 5%）按持仓量和按账户数的多空比，与全体账户对比，并自动提示大户和散户是否背离。</sub> | `toptrader` | 对比条 · 24h 走势 · 表格 | [文档](toptrader.md) · [预览](https://coinpred.com/zh/widgets/#toptrader) |
| **主动买卖量**<br><sub>OKX 合约每小时的主动买入和主动卖出成交额、24 小时买卖比和净买入，看市价买盘还是卖盘更积极。</sub> | `taker` | 买卖柱 · 仪表盘 · 单行 | [文档](taker.md) · [预览](https://coinpred.com/zh/widgets/#taker) |
| **订单簿深度图**<br><sub>OKX 现货完整盘口的累计深度曲线、±0.5% 和 ±1% 买卖盘金额、买卖失衡和最大买墙卖墙，20 秒刷新。</sub> | `depth` | 深度曲线 · 买卖墙 · 单行 | [文档](depth.md) · [预览](https://coinpred.com/zh/widgets/#depth) |
| **BTC / ETH 期权数据**<br><sub>Deribit 期权的看跌 / 看涨比、未平仓名义价值、各到期日的最大痛点，以及未平仓最多的行权价分布。</sub> | `options` | 概览 · 到期日 · 行权价分布 | [文档](options.md) · [预览](https://coinpred.com/zh/widgets/#options) |
| **BTC / ETH 合约多空账户比**<br><sub>OKX 合约市场中持有净多头与净空头仓位的账户比例，附 24 小时变化和走势。首次加载有指针转动和数字滚动动画。</sub> | `longshort` | 仪表盘 · 刻度条 · 圆环 | [文档](longshort.md) · [预览](https://coinpred.com/zh/widgets/#longshort) |
| **加密货币恐慌与贪婪指数**<br><sub>0 到 100 的市场情绪指数，附昨日、7 天前、30 天前的数值和 30 天走势。</sub> | `fng` | 仪表盘 · 刻度条 · 圆环 | [文档](fng.md) · [预览](https://coinpred.com/zh/widgets/#fng) |
| **永续合约资金费率**<br><sub>20 个主流 USDT 永续合约的当期资金费率、年化和下次结算倒计时，也可以只显示指定币种。</sub> | `funding` | 表格 · 费率条 · 卡片 | [文档](funding.md) · [预览](https://coinpred.com/zh/widgets/#funding) |
| **技术面评级**<br><sub>汇总 7 个震荡指标和 12 条均线的买卖信号，给出强烈卖出到强烈买入的评级，可切换周期，详细样式可展开每个指标的数值。</sub> | `ta` | 仪表盘 · 分组详情 · 紧凑 | [文档](ta.md) · [预览](https://coinpred.com/zh/widgets/#ta) |
| **实时爆仓数据**<br><sub>OKX 永续合约最新的强平订单：多单爆仓和空单爆仓、价格、金额和时间，20 秒刷新，新订单高亮。汇总样式显示多空爆仓金额对比和最大一笔。</sub> | `liquidations` | 实时流 · 多空汇总 · 紧凑 | [文档](liquidations.md) · [预览](https://coinpred.com/zh/widgets/#liquidations) |
| **合约持仓量**<br><sub>BTC、ETH 在 OKX 全部合约的未平仓量（美元），附 24 小时变化、成交额和走势图。</sub> | `oi` | 走势图 · 数据卡 · 表格 | [文档](oi.md) · [预览](https://coinpred.com/zh/widgets/#oi) |
| **山寨季指数**<br><sub>市值前 50 的山寨币里，过去 90 天跑赢比特币的比例。≥75 为山寨季，≤25 为比特币季；列表样式同时给出 90 天表现最好的 10 个币。</sub> | `altseason` | 仪表盘 · 刻度条 · 排行 | [文档](altseason.md) · [预览](https://coinpred.com/zh/widgets/#altseason) |

### 链上数据

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **巨鲸大额转账**<br><sub>实时的链上大额转账：巨鲸充值到交易所、从交易所提币、稳定币增发和销毁、钱包之间的大额搬运。每条附币种、金额、方向和一句话说明，可只看 BTC、ETH 或稳定币。</sub> | `whales` | 动态流 · 紧凑表格 | [文档](whales.md) · [预览](https://coinpred.com/zh/widgets/#whales) |
| **交易所资金流向**<br><sub>最近 24 小时链上资金流入、流出各大交易所的金额和净流向，按交易所排序；图表样式显示 7 天每日净流向。绿色是净流入交易所，红色是净流出。</sub> | `exflows` | 条形图 · 7 天图表 · 表格 | [文档](exflows.md) · [预览](https://coinpred.com/zh/widgets/#exflows) |
| **Hyperliquid 巨鲸多空**<br><sub>Hyperliquid 上一批盈利巨鲸账户的多单、空单合计和多单占比，以及每个币种的多空仓位金额。</sub> | `hlwhales` | 总览 · 按币种 · 表格 | [文档](hlwhales.md) · [预览](https://coinpred.com/zh/widgets/#hlwhales) |
| **稳定币供应与增发**<br><sub>稳定币总供应和 24 小时、7 天、30 天的变化，USDT、USDC 等主要稳定币的流通量；动态样式显示最新的链上增发和销毁。</sub> | `stablecoins` | 总览 · 增发动态 | [文档](stablecoins.md) · [预览](https://coinpred.com/zh/widgets/#stablecoins) |
| **顶级交易员多空**<br><sub>OKX、币安、Hyperliquid 排行榜上的顶级交易员，每个币种有多少人做多、多少人做空，以及多空仓位金额。</sub> | `traders` | 条形图 · 表格 | [文档](traders.md) · [预览](https://coinpred.com/zh/widgets/#traders) |
| **比特币减半倒计时**<br><sub>距离下一次比特币减半（第 1,050,000 个区块）的实时倒计时，附当前区块高度、剩余区块、预计日期和区块奖励变化。</sub> | `halving` | 倒计时 · 周期进度 · 单行 | [文档](halving.md) · [预览](https://coinpred.com/zh/widgets/#halving) |
| **ETH Gas / BTC 手续费**<br><sub>以太坊慢、标准、快三档 Gas（gwei）和比特币四档手续费（sat/vB），并换算成一笔普通转账大约要花多少美元，30 秒刷新。</sub> | `gas` | 数据卡 · 表格 · 单行 | [文档](gas.md) · [预览](https://coinpred.com/zh/widgets/#gas) |

### 工具

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **加密货币换算器**<br><sub>按实时价格在 100 个币种、USDT 和 USD 之间互相换算，带图标搜索选择、对调按钮；专业样式附常用金额和多币对照。</sub> | `converter` | 兑换卡 · 单行 · 专业 | [文档](converter.md) · [预览](https://coinpred.com/zh/widgets/#converter) |

### Coinpred 独家数据

| 组件 | `data-widget` | 样式 | 文档 |
|---|---|---|---|
| **Coinpred 最新分析文章**<br><sub>自动显示 Coinpred 最新发布的指标教程和行情分析，带封面、日期和摘要，适合放在侧栏或文章底部作为延伸阅读。</sub> | `articles` | 图文列表 · 卡片 · 标题 | [文档](articles.md) · [预览](https://coinpred.com/zh/widgets/#articles) |
| **TradingView 实时信号表**<br><sub>Coinpred 公开的 TradingView 策略信号，与复盘页同一张表：每条信号的时间、方向、信号价、结算价和胜负，30 秒刷新，新信号会高亮。</sub> | `signals` | 表格 · 信号流 · 紧凑 | [文档](signals.md) · [预览](https://coinpred.com/zh/widgets/#signals) |
| **Kronos 每日预测卡**<br><sub>直接展示 Coinpred 每天发布的 BTC / ETH Kronos 日线预测图，附最新收盘以及 1、7、24 天后的预测价格，点击进入完整预测页。</sub> | `kronos` | 预测卡 · 大图 · BTC/ETH 切换 | [文档](kronos.md) · [预览](https://coinpred.com/zh/widgets/#kronos) |

## 免责声明与使用条款

- 本组件以 MIT 协议开源，初衷是开放技术、共建互联网：任何人都可以免费查看、使用、修改和分发这些代码。
- 组件中的数据全部采集自互联网公开数据，仅供参考，可能存在延迟、缺失或误差，不构成任何投资建议或交易信号。
- Coinpred 只提供开源代码和公开数据接口，不参与、不审核、也无法控制任何引用本组件的第三方网站。第三方网站嵌入本组件，不代表其与 Coinpred 存在任何合作、代理、授权或背书关系；该网站的内容、产品、服务和经营行为均由其运营者自行负责，Coinpred 不承担任何责任。
- 请勿将本组件用于任何违法违规用途，包括但不限于赌博、诈骗、传销、非法集资，或在未取得当地许可的情况下提供金融服务；也不得以任何方式暗示与 Coinpred 存在关联。因违规使用产生的一切后果由使用者自行承担。
- 对违反法律法规或本声明的网站，Coinpred 有权不经通知停止向其提供数据。
- 本组件及 coinpred.com 不面向中国大陆用户及网站提供服务，coinpred.com 已通过 Cloudflare 限制中国大陆地区访问。请勿在面向中国大陆用户的网站中嵌入使用。
- 请遵守你和你的网站所在地的法律法规。
- 使用、嵌入或修改本组件，即表示你已阅读并同意本声明。
