---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-18"
date: 2026-12-18 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-18
generated_at: "2026-12-19 09:14:28"
summary: "昨日主题 248 个，过滤 148 个，OpenAI 分析 100 个，保留高价值内容 19 个。"
count_all: 248
count_excluded: 148
count_included: 100
count_high_signal: 0
count_valuable: 19
report_url: "/2026/12/18/"
data_url: "/data/2026-12-18.json"
---

# V2EX 2026-12-18 昨日新帖报告

<details class="topic-card" data-topic-id="1265593" data-tags="生活与消费|骑行|保暖手套|生活" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">骑行通勤保暖：电热手套、挡风与手把套</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
冬季骑行保暖不仅要考虑温度，也要兼顾转向灯、刹车和油门操作。电热手套不一定能覆盖手掌和指尖，可结合挡风设施或电热握把考虑；具体效果受气温、车速和骑行时间影响。

### 关键要点
- 一位摩托车用户在广东早晨 10—12℃、时速 60—70 公里骑行 30 分钟，戴普通加绒手套仍觉得手冷；其使用的部分电热手套只加热手背和指尖，手掌仍冷。
- 该用户购买的一款约 200 元手套电池为 18Wh，高档续航一个多小时，指尖效果不佳；另一款电池为 22.5Wh，但需要专用 DC 充电器，且其收到的手套电热丝卡住指关节，正在换货。
- 手把风挡、手闷子和电热握把是替代或叠加方案。北京一位用户自述逐步组合护手、手把套、电热握把与电热手套后基本不冷，但这是个人体验。

### 评论补充
有评论提醒，过厚手套可能影响油门敏感度；手把套也可能碰到刹把造成断电。选购和安装时应检查指关节舒适度，以及刹车、油门和灯光操作是否受阻。滑雪手套被部分用户推荐，但其低温骑行效果缺少验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265593" target="_blank" rel="noopener noreferrer">骑车/电动车/摩托车上下班的老铁，求推荐保暖/电加热手套</a></span><span class="topic-stats">回复 53 · 收藏 15</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265656" data-tags="工具与项目|NAS|Telegram|媒体下载" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">将 Telegram 收藏及 X 链接中的媒体自动保存到 NAS</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者因 Telegram 收藏内容随源频道或消息消失，使用 Codex 实现了向 NAS 自动备份媒体：个人账号读取收藏和有权访问的帖子，机器人接收附件及外站链接。正文提供的是工具组合与可交给智能体的需求，而非完整代码或独立验证结果。

### 关键要点

- 用 Python 和 Telethon 连接 Telegram；用 yt-dlp、gallery-dl 下载视频和图集，必要时用 FFmpeg 合并音视频，以 Docker Compose 常驻运行。
- 用 SQLite 记录同步进度、来源和 SHA-256 摘要；需求包括增量同步、去重、保留同名不同内容，以及源消息删除后不删除 NAS 文件。
- 机器人仅限本人私聊，提供进度、失败记录和 `/status`、`/failed` 状态查询。密钥及会话文件应放在私有目录，不发送到聊天中。
- 作者建议先用临时目录测试重复提交、删除旧消息和重启续传；迁移现有文件或重启服务前先备份并确认。

### 评论补充

作者称 X 上受限视频可能需要 cookies。另有评论者推荐已有项目 [telegram-download-daemon](https://github.com/alfem/telegram-download-daemon)，称其长期未更新但仍可使用；该说法未见独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265656" target="_blank" rel="noopener noreferrer">实现了电报以及 X 上收集的小姐姐自动搬到 NAS 上</a></span><span class="topic-stats">回复 31 · 收藏 18</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265635" data-tags="经验与教程|Codex|额度管理|定时任务" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">用定时任务提前启动 Codex 5 小时额度窗口</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者称，Codex 的 5 小时额度窗口从首次使用时开始计时，因此可在预计工作前运行一个轻量任务，提前启动倒计时。若工作时恰好接近重置点，就有机会连续使用两轮额度；这并不意味着增加长期总额度。

### 关键要点

- 作者用 Hermes 每 10 分钟检查一次重置时间，检测到剩余时间大于或等于 5 小时时，自动抓取 20 条新闻。使用“≥”是因为观察到重置时间有时会超过 5 小时几分钟。
- 任务也可换成天气、待办摘要或短消息；其他能查询额度并运行定时任务的 Agent 理论上也可使用。
- 效果取决于实际额度规则、任务触发时间和工作时段，文中未验证所有账户或套餐均适用。

### 评论补充

有评论者称使用 Codex 云端定时任务发送短消息，关机也能触发；另有人反馈定时任务曾比设定时间提前几分钟执行。评论还提到周额度及不同账户限制可能不同，使用前应检查自己的额度显示。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265635" target="_blank" rel="noopener noreferrer">分享一个最大化利用 ChatGPT（Codex）5 小时额度的小技巧</a></span><span class="topic-stats">回复 20 · 收藏 18</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265667" data-tags="经验与教程|量化回测|前视偏差|AI编程" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">回测仓位未 shift 导致前视偏差：BTC 1小时收益由亏转盈</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者比较 EMA20 上穿 EMA50 买入、下穿卖出的 BTCUSDT 现货做多回测，每边手续费 0.05%。若用当根收盘才确定的仓位乘以当根收益，会引入前视偏差；改用 `pos.shift(1) * ret` 后，近一年 1 小时线结果从 +31.5% 变为 -19.8%，4 小时线从 +32.8% 变为 +9.6%。这些数字是作者自述，未见独立复核。

### 关键要点
- 明确信号生成和成交时间：收盘信号不能提前用于计算同一根 K 线的收益；逐根回测按下一根开盘成交，与收盘到收盘口径不同。
- 与买入持有比较，并检查更长周期及收益对少数交易的依赖。作者称 4 小时策略近两年收益 +6.0%，去掉最好两笔后逐笔收益之和为负。
- 可记录数据可获取时间、信号、下单和成交时间，并把延迟及滑点纳入回测。

### 评论补充
评论建议每新增因子时，用测试随机打乱未来数据，检查当前因子值是否变化；该方法只能检查时序问题，不能替代对信号与成交逻辑的审查。作者另测 `EMA20/EMA50−1` 因子的月度 Spearman IC，所列周期均值为负；这是因子检验，不能直接等同于策略收益。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265667" target="_blank" rel="noopener noreferrer">让 AI 写回测，少一行 shift(1)，BTC 1 小时线一年 -19.8% 被算成 +31.5%</a></span><span class="topic-stats">回复 7 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265750" data-tags="工具与项目|开源|AI编程|蓝牙" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">利用剩余 AI 订阅额度协助开源项目修复问题</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者提出利用 Claude Ultra、Google Ultra 和 ChatGPT 周期末剩余额度，免费协助公开开源项目修 Bug、补测试和做代码审查。提交需求时需提供仓库链接、具体问题和验收标准；不接闭源、商业外包或从零开发完整项目。作者计划尽量在本地跑通测试后提交 PR 或排查报告。

### 关键要点
- 一位维护者反馈 [darwin-bt-remote](https://github.com/jqssun/darwin-bt-remote) 在 macOS 通过经典蓝牙连接安卓平板时鼠标延迟明显。
- 作者称原因是鼠标事件发送过快，数据包积压；[修复 PR](https://github.com/jqssun/darwin-bt-remote/pull/20) 限制在途数据包数量，并合并等待发送的鼠标位移，同时保留按键事件顺序。
- 作者称 macOS 和 iOS 均已编译通过，但尚未在安卓平板实测，实际效果仍待验证。项目内说明称 BLE 模式不支持安卓，因此该修复针对经典蓝牙。

### 评论补充
另一位维护者提交了 Python 编译器自举优化需求：给出当前耗时、性能分析、运行条件和验收方式，包括比较产物 SHA-256、交替多次测速，以及不使用缓存或跳过检查；目前尚无处理结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265750" target="_blank" rel="noopener noreferrer">手头 Claude Ultra / Google Ultra / ChatGPT 周期末尾常有富余额度，免费帮 V 友的开源项目修 Bug / 提 PR</a></span><span class="topic-stats">回复 16 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265662" data-tags="经验与教程|Google AI|Antigravity|账号验证" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">Google AI 订阅后 Antigravity 验证问题及处理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者自行注册 Google 账号并订阅 Google AI 后，可以使用网页版 Gemini，却因手机验证无法使用 Antigravity；联系客服后未获退款。评论提供了几种验证思路，作者最终表示问题已解决。

### 关键要点

- 一条建议是将手机网络分流改为全局代理，扫描屏幕二维码并发送验证短信，再等待网页进入后续流程。作者使用 Shadowrocket 尝试后反馈短信发送失败，说明该方法并非对所有情况有效。
- 作者后来发现，验证页面除了短信扫码，还出现了手机自拍视频选项；帖内未验证该方式的效果。
- 对于 iOS 扫码未跳转 YouTube 的情况，一位评论者建议检查并更新 YouTube 版本。作者确认版本确实是问题所在，随后表示已解决；帖内没有完整记录后续操作。

### 评论补充

另有评论者称登录 Gmail 也可完成验证，但作者当时已解决问题，未反馈这一方法的效果。不同账号出现的验证选项和处理结果可能不同。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265662" target="_blank" rel="noopener noreferrer">自己注册的 Google 账号 订阅了 Google AI 发现 Antigravity 需要验证用不了</a></span><span class="topic-stats">回复 10 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265751" data-tags="工具与项目|OCR|开源|全文检索" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">民国旧报档案：PaddleOCR-VL 识别与全文检索</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

「百年前的今天」将民国旧报的扫描版面转为可检索档案，并提供原图与文字对照。作者称，改用本地 PaddleOCR-VL 1.8 后，单版有效转录从几百字增至平均约 6,000 字；这是项目自述，效果尚无评论独立验证。

### 关键要点

- OCR 流程使用 PP-DocLayoutV4 检测版面，再通过 Apple Silicon MLX 8bit 识别；批处理结束后回收资源。淡印扫描件会进行自适应直方图增强、γ 平衡和锐化，清晰版面则跳过。
- 版面检测输出坐标和阅读顺序，用于新闻切片及原报红框对照。作者称 96.5% 的新闻切片可命中版面块坐标，近七成无需调用视觉模型即可裁出。
- 全文检索采用繁简归一和中文 bigram 索引；条目保留白话摘要与 OCR 原文，可回看影印原图核对。
- 作者称已公开 19 天、214 个版面和 3,552 条档案。[网站](https://bainian.today/)提供检索，[源码](https://github.com/mengxy/minguo-newspaper-archive)以 MIT 协议开放。

### 评论补充

有读者对普通人的生活、物价和广告题材表示兴趣；现有回复未验证 OCR 准确率或检索效果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265751" target="_blank" rel="noopener noreferrer">「百年前的今天」十天迭代：换了本地 PaddleOCR-VL 后识别字数翻了十倍，补齐了全报结构化检索，也把社会民生与老广告整理成了小红书</a></span><span class="topic-stats">回复 3 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265642" data-tags="生活与消费|云存储|数据备份|iCloud" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">手机云服务与 NAS：备份便利性和成本比较</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
手机大容量存储不能替代异地备份：设备丢失或损坏时，未另存的照片等资料可能随之丢失。云服务、NAS 和自行备份各有成本与使用习惯上的差异。

### 关键要点
- 作者称 iCloud 2TB 为每月 68 元、每年 816 元；两人均分费用约每人每年 408 元，适合容量需求较大的家庭参考。
- 一位用户称，家庭相册有三万多张照片和视频、云端占用约 200～300GB，手机本地仅占个位数 GB；这是个人使用情况。
- 有用户建议选择满足需求的最低云容量，同时定期备份到 NAS；也有人只把重要资料存入 NAS。
- 自建方案应考虑硬盘、设备、电费和维护精力；云服务则有持续订阅成本。

### 评论补充
有 iPhone 用户认为 iCloud 自动同步方便，第三方方案可能需要手动打开应用，后台备份体验也不稳定；另有用户不信任云服务，倾向自行备份，并质疑双向同步盘。价格和体验均为参与者自述，选用时应核对当前套餐及备份范围，不能把同步与独立备份简单等同。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265642" target="_blank" rel="noopener noreferrer">早上跟同事讨论了手机上的云服务的问题. 大伙都开云服务了吗?</a></span><span class="topic-stats">回复 69 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265608" data-tags="工具与项目|运动|网页应用|开源" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">工位微练：四项微运动音游式跟练网页</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享了一个纯前端跟练网页，将勾脚、提肛、颈椎舒缓操和 YTWL 开肩美背四项运动做成节奏游戏。作者称，打开浏览器即可使用，无需安装依赖、注册或启动后端；[在线体验](http://199311.xyz/office-run/)和[源码](https://github.com/dhjz/office-run)均已提供。

### 关键要点

- 四项训练各有节拍、关卡和动作提示，通过下落音符、判定线和实时计数辅助跟练。
- 节拍和音效由 Web Audio API 实时合成；每日进度保存在当前浏览器的 `localStorage` 中。
- 支持移动端和 PC、键盘快捷键、暂停与静音；代码集中在单个 `index.html`，便于部署和修改。

### 评论补充

有用户建议增加标准动作动画，称自己曾长期做错提肛动作；也有人反映暂停遮罩挡住了动作示意，不便暂停学习。工位空间可能限制部分动作，作者也承认 YTWL 在工位上不太方便。帖子未提供动作准确性或训练效果的独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265608" target="_blank" rel="noopener noreferrer">在线网页, 把「勾脚」「提肛」「颈椎舒缓操」「YTWL 开肩美背」四项微运动做成音游式跟练</a></span><span class="topic-stats">回复 8 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265689" data-tags="工具与项目|浏览器端AI|AI模型|WebGPU" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">Web AI Models：浏览器端 AI 模型与 Demo 导航</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[Web AI Models](https://browseraimodels.xyz/zh) 是作者整理的浏览器端 AI 模型导航站，可用于按场景查找模型和工具。作者称目前收录 129 条记录、覆盖 10 个分类，并提供 42 个交互 Demo；Demo 同时包含真实推理和模拟实现，需查看页面标注。

### 关键要点
- 目录整理了模型体积、运行时、开源协议和浏览器支持情况，可作为技术选型的起点。
- 覆盖文本、图像、音频、多模态、搜索与 RAG 等场景；可到 [Demo 页面](https://browseraimodels.xyz/zh/demos)体验。
- 端侧处理可能减少数据上传和服务端推理成本；部分功能在模型下载缓存后可离线使用。
- 首次下载耗时、内存占用、设备性能差异和 WebGPU 兼容性是主要限制；不同设备的性能测试仍在计划中。

### 评论补充
作者另列出一些端侧工具及所用模型，例如 Whisper 音频转写、Demucs 音频分轨和 PaddleOCR 文字识别，称首次使用需要下载模型。一位读者反馈图片去水印效果不佳，作者认可小模型的效果局限；这些工具的隐私和性能表现尚无独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265689" target="_blank" rel="noopener noreferrer">浏览器已经能跑很多 AI 模型了，做了一个浏览器端 AI 模型导航站</a></span><span class="topic-stats">回复 4 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265590" data-tags="工具与项目|Siri|大语言模型|Shadowrocket" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">通过拦截千问请求让国行 Siri 使用其他模型</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享 [SirilLM/siri-llm](https://github.com/SirilLM/siri-llm)：通过拦截并转发千问请求，让国行 Siri 使用 Claude 等模型。作者称在 iOS 27.3 亲测可用，并提供了 AI 生成的 [Shadowrocket 安装教程](https://gist.github.com/tangzekk/2dc65219f57008b33006d0ced15b3bac)。另一位评论者也称亲测可用，但未提供具体测试过程。

### 关键要点

- 教程涉及 Shadowrocket 拦截；设置入口中的“反馈与申诉”页面会变成模块设置页。
- 有评论者找不到千问设置项，后来在 Siri 页面找到；另一人因未开启代理导致页面未变更，开启后确认了原因。
- 作者称用 AI 检查仓库未发现后门，但这不能替代安全审计。请求经拦截和转发，使用前应自行评估数据与隐私风险。

### 评论补充

部分评论者认为，更换模型未必明显改善体验，限制可能还在 Siri 和 Apple 智能本身的功能；也有人表示接入 ChatGPT 后体验仍不理想。这些是个人体验，不能代表所有使用场景。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265590" target="_blank" rel="noopener noreferrer">好消息好消息 国行我 siri 用上 claude 等模型了</a></span><span class="topic-stats">回复 15 · 收藏 9</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265728" data-tags="经验与教程|应用上架|软件著作权|Google Play" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">国内软著与 Google Play、苹果应用上架经验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享了独立开发应用的上架经历：国内软著申请可能耗时较长，建议有国内上架计划的开发者在制作首个 demo 时就开始申请；Google Play 和苹果商店的费用、认证及测试流程也有所不同。

### 关键要点
- **国内软著**：作者称申请被要求修改后长期没有进展，正在考虑花 600 元办理“APP 软著认证电子版权”；该替代方案的适用范围和实际效果未获验证。
- **Google Play**：作者称开发者认证费用为 25 美元，填写地址须与水电或信用卡账单一致；审核通过后还需找 12 人连续测试 14 天。具体适用条件应以上架时的平台要求为准。
- **苹果商店**：作者称年费为 99 美元或 688 元，缴费并通过审核后即可供用户下载。

### 评论补充
一位评论者称软著申请被驳回后重新提交，仍处于待受理状态；作者也遇到类似情况。另一位评论者称其苹果应用审核两三天通过，并选择暂不进入国内及欧盟市场。这些均为个人经历，不代表所有申请结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265728" target="_blank" rel="noopener noreferrer">独立开大坑之上架</a></span><span class="topic-stats">回复 21 · 收藏 11</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265607" data-tags="生活与消费|交通事故|保险理赔|生活" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">自行车事故对方失联后，向其保险公司报案理赔</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者骑自行车与起步调头的小汽车发生碰撞，交警认定汽车一方全责。对方表示走保险后离开，但随后自行车店查不到保险报案记录，作者也联系不上车主。作者根据 AI 建议，联系对方保险公司，引用《保险法》第 65 条并说明对方怠于赔偿，保险公司安排理赔专员处理；作者称约半天处理完成。

### 关键要点
- 作者建议事故需要走保险时，尽量在现场向保险公司报案，避免事后发现对方没有报案。
- 本案事故单上有对方保险公司信息。对方失联后，作者以非车主身份联系该公司报案。
- 车店定损为 1880 元；作者称保险定损为 1800 元，另有 200 元医药费用。

### 评论补充
有读者建议现场确定责任和赔偿；作者回应称，现场通常不会定赔偿，私了除外，并强调应现场报保险公司。另一名读者称其事故因对方迟迟未提交资料而尚未获赔。本案援引的法条适用范围及处理结果均未获独立验证，不能据此保证类似案件一定能直接理赔。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265607" target="_blank" rel="noopener noreferrer">分享前几天自行车事故后续，对方失联解决方式。</a></span><span class="topic-stats">回复 7 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265577" data-tags="工具与项目|影音播放器|开源|NAS" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">开源播放器 NTV v1.3.0：跨端播放与插件扩展</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
NTV 是一款采用 Apache-2.0 协议的开源播放器，作者发布了 v1.3.0，提供 Android、Android TV 和 Windows 安装包，支持通过插件扩展片源与界面。功能和性能主要来自作者介绍，尚缺少独立实测。

### 关键要点
- 作者称手机包为 32.6 MB、Windows 包为 36.3 MB，支持蓝光 ISO、磁力链接、外挂及双字幕、高清音轨直通。
- 可连接 SMB、WebDAV 等片源；作者称支持海报刮削、跨设备加密同步续播及 Stremio 插件。
- 项目不内置影视内容或资源地址，片源需由用户配置。[仓库](https://github.com/Ackites/NTV)提供下载入口和插件开发文档。

### 评论补充
有读者询问能否直接连接网盘，并表示似乎需要 OpenList。作者回应目前只写了夸克网盘示例插件，其他网盘可自行编写插件；因此选用前应确认目标网盘的接入方式。功能兼容性和播放效果尚无评论实测验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265577" target="_blank" rel="noopener noreferrer">32MB 四端 ！我开源了一个全原生播放器 NTV：手机/平板/电视/Windows 通吃，200+ 编码、蓝光原盘、磁力秒播、全景声直通等</a></span><span class="topic-stats">回复 7 · 收藏 10</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265683" data-tags="生活与消费|家电|延保|消费维权" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">京东洗衣机8年换新服务：4年后故障获全额退款</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者自述，2022 年购买洗衣机时花 141 元加购了 8 年免费换新服务。使用约 4 年后机器故障，京东回收旧机，因同款无货退还全款；作者称退款还包括当年抵扣的约 60 元京豆、红包。申请理赔到退款不到 36 小时。这是个案，不代表所有延保都能如此理赔。

### 关键要点
- 作者判断故障与波轮、变速箱花键磨损有关，估计自行更换相关部件的物料费不足 100 元；这一判断和费用未获独立验证。
- 作者随后又购买了小天鹅洗衣机，称价格比上一台低 500 元，新购换新服务为 60 元。
- 选购时应区分额外购买的换新服务与普通保修，并核对故障范围、检测要求、无货时的处理和退款规则。

### 评论补充
有评论者也报告换新商品无货后获退款；另有评论者称自己的延保理赔长期未解决，或遇到只能退延保费、按使用期限折旧等情况，服务体验存在差异。关于京东如何盈利，评论提出未出险用户分摊风险、旧机回收及复购等解释，但均未提供成本数据。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265683" target="_blank" rel="noopener noreferrer">延保 141，用 4 年退全款，京东图啥？</a></span><span class="topic-stats">回复 26 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265587" data-tags="工具与项目|Chrome|浏览器扩展|书签管理" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">Bookmark Native：基于 Chrome 原生书签的新标签页</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Bookmark Native 是作者开发的 Chrome 新标签页扩展，直接读取原生书签，保留原有目录和排序，无需维护第二套书签库。它适合希望用新标签页浏览和搜索现有书签的用户，而不是替代 Chrome 原生书签管理器。

### 关键要点
- 使用横排分组，宽屏下展示 4–6 列卡片及 24px 图标，便于按图标识别网站。
- 按 `/` 或点击搜索框，可搜索标题、域名、端口、目录名、中文全拼或首字母、中英混输及英文驼峰；回车在新标签页打开结果。
- 作者称扩展仅申请 `bookmarks`、`favicon`、`storage` 权限，只读且不主动外联，也没有常驻后台 Service Worker；这些隐私和性能描述尚未独立验证。
- 项目提供 [GitHub 仓库](https://github.com/zcp1997/chrome-nativemark)和 [Chrome 商店页面](https://chromewebstore.google.com/detail/bookmark-native/gonchlbfbehkkfbghbdiooljmdenjfle)。

### 评论补充
一位回复者表示试用后觉得好用，但未提供具体测试过程或限制。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265587" target="_blank" rel="noopener noreferrer">写了个克制的 Chrome 原生书签新标签页插件：只读、零外联、横排认图、拼音快搜</a></span><span class="topic-stats">回复 1 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265786" data-tags="工具与项目|视频处理|浏览器工具|FFmpeg" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">VideoUnmark：浏览器本地视频去水印工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

VideoUnmark 是作者发布的浏览器端视频去水印工具，适合处理自己有权编辑的素材，例如旧视频角标或烧录字幕。操作流程为选取一帧、框选区域、本地处理，再下载 MP4。作者称视频不上传，建议使用浏览器 Network 面板检查请求。

### 关键要点

- 支持 MP4、MOV 和 WebM；基于 `ffmpeg.wasm` 的 delogo 滤镜，首次处理前需下载约 31MB 引擎。
- 作者称 v0.1 预览期全部功能开放测试、没有次数限制；免费档限制单文件不超过 60 秒、100MB，导出最高 720p。
- 滤镜使用邻域像素插值，并非 AI 生成；小面积角标较适合，大块复杂背景可能模糊。
- 单线程处理较慢，作者估计 30 秒视频需 1–3 分钟；导出会重新编码为 H.264 + AAC。

### 评论补充

有读者询问是否开源，作者表示后续会考虑。隐私、处理速度和效果目前均为作者描述，所提供回复中没有独立测试。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265786" target="_blank" rel="noopener noreferrer">做了个纯浏览器本地跑的视频去水印工具：不上传、免登录，视频不出本机</a></span><span class="topic-stats">回复 2 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265651" data-tags="安全与风险|信息安全|微信|AI" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">Candiru 利用 AI 攻击微信安卓端零点击漏洞</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
据主帖转述的报道，Citizen Lab 披露以色列间谍软件公司 Candiru 利用 AI 工具攻击微信漏洞：攻击者可发送携带恶意代码的好友请求，在受害者无需点击链接的情况下感染其安卓手机。主帖称这是已知较早出现的间谍软件公司利用 AI 发动攻击的案例之一。

### 关键要点
- 攻击涉及安卓手机，触发方式被描述为恶意好友请求，而非诱导用户点击链接。
- 一条评论称，研究人员于 2026 年 10 月 1 日向腾讯通报漏洞，10 月 10 日确认服务器端已阻断攻击链；微信 8.0.80 正式版于 10 月 28 日包含完整客户端修复。
- 安卓微信用户可检查版本并及时更新；上述修复时间线来自评论，文本中没有提供可核对的来源。

### 评论补充
有评论猜测漏洞属于 Android 而非微信，也有人据此推论 iOS 应同样受影响；现有文本均不足以确认漏洞归属或 iOS 是否受影响。AI 在此次攻击中的具体作用及技术细节，主帖也未说明。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265651" target="_blank" rel="noopener noreferrer">以色列间谍软件公司 Candiru 利用 AI 工具，攻破了腾讯微信的安全漏，怎么看？</a></span><span class="topic-stats">回复 9 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265669" data-tags="经验与教程|Oracle Cloud|网络线路|云服务器" markdown="1">
<summary>
<span class="topic-rank">19</span>
<span class="topic-title">Oracle Cloud 韩国节点的电信线路体验与区域比较</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者测试 Oracle Cloud 首尔节点时，电信回国线路体验较差：更换普通公网 IP 和预留公网 IP 后，路由基本仍绕日本、美国，延迟约 300ms，部分 IP 丢包达 70%，带宽约 1Mbps。结果属于个人测试，不能代表所有地区和时段。

### 关键要点
- 作者通过私有协议强制启用 UDP、TCP 双隧道包复制后，测得约 25Mbps 下行、30Mbps 上行；晚高峰表现尚未验证，该方案也依赖其自建协议栈。
- 首尔 ARM 机器仍可用于自托管 GitHub Runner，不必仅以回国网络体验判断其用途。
- 换 IP 未明显改善作者的回国路由；选区前可结合本地运营商、晚高峰丢包和带宽分别测试。

### 评论补充
北京电信用户称东京节点平时延迟百余毫秒，晚高峰升至 300—1000ms，丢包超过 30%；另一位西南电信用户称春川节点延迟约 60ms、带宽约 50M。苏州电信用户则称法兰克福 IPv6 直连下载较快，中转后延迟降低但带宽下降。这些都是个别线路体验，适用性取决于地区和时段。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265669" target="_blank" rel="noopener noreferrer">还有人在用 oracle 韩国吗, 电信速度怎么样啊</a></span><span class="topic-stats">回复 8 · 收藏 0</span></p>

</div>

</details>
