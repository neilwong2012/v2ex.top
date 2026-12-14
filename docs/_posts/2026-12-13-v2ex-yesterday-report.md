---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-13"
date: 2026-12-13 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-13
generated_at: "2026-12-14 20:08:09"
summary: "昨日主题 162 个，过滤 62 个，OpenAI 分析 100 个，保留高价值内容 22 个。"
count_all: 162
count_excluded: 62
count_included: 100
count_high_signal: 0
count_valuable: 22
report_url: "/2026/12/13/"
data_url: "/data/2026-12-13.json"
---

# V2EX 2026-12-13 昨日新帖报告

<details class="topic-card" data-topic-id="1264361" data-tags="商业与行业|独立开发|产品出海|获客" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">海外独立项目收款观察：细分需求、获客与定价</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者称追踪了 3700 多个关联 Stripe、RevenueCat 的海外项目，筛选后重点观察近 2000 个小团队：近一半过去 30 天零进账，有收入项目的月收中位数为 300 多美元。数据来源、筛选方法和项目流水未在帖中公开，结论暂不能视为行业总体情况。

### 关键要点
- 作者称开发工具和效率应用月收超过 3000 美元的比例约一成，销售获客和外呼工具约三成；可优先调研已有付费习惯的细分行业。
- 在作者统计的 500 多个月收过 3000 美元的项目中，近一半未挂推特；帖子列举搜索、应用商店和短视频作为其他获客渠道，但未证明各渠道的普遍效果。
- 作者称月收过千美元的项目中，近三成主要采用买断或预充点数；Dodo、Polar、Lemon Squeezy 等平台也是帖子提及的收款选项。

### 评论补充
评论指出，程序员未必有机会接触企业老系统或传统行业；细分产品即使需求明确，如何找到并触达付费客户仍是难点。也有读者提醒，项目仍需经历调研、规划、落地和推广，不能照搬成功故事。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264361" target="_blank" rel="noopener noreferrer">盯了三千多个海外独立项目的真实收款流水，聊几个看下来很明确的规律</a></span><span class="topic-stats">回复 28 · 收藏 82</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264305" data-tags="工具与项目|Jellyfin|Emby|媒体播放器" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">Jellume：免费跨平台 Jellyfin 与 Emby 客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Jellume 是开发者自荐的 Jellyfin / Emby 第三方播放器，支持手机、平板和电视。客户端功能目前免费，使用前需自行准备服务器和账号；应用不提供影视资源。项目仍在内测，各平台功能完成度及兼容性可能不同。

### 关键要点
- 采用 MPV 内核，支持原片直放、服务器转码、音轨与字幕切换、进度同步；部分平台支持 TrueHD 本地解码。
- 弹幕可来自服务器插件、自定义 API 或本地文件；内置迅雷字幕搜索。
- AI 字幕翻译支持兼容 OpenAI API 的服务、双语显示和导出 SRT，但仅支持文本字幕，第三方模型服务可能收费。
- 支持 iCloud、Google Drive 和 WebDAV 加密备份；部分跨设备备份流程仍在验证。

### 评论补充
[TestFlight 内测](https://testflight.apple.com/join/mhN9Z3Xh)说明曾显示试用和付费信息，开发者称那是旧文案，已移除付费代码并修改说明。Android 用户可从 [GitHub Releases](https://github.com/eater-altria/Jellume/releases/latest) 获取 APK；Google Play 测试需先加入[测试组](https://groups.google.com/g/jellume-test)，再进入[测试页面](https://play.google.com/apps/testing/app.altriayu.jellume.play)。开发者称电视端适配仍需打磨。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264305" target="_blank" rel="noopener noreferrer">超好看超好用的「免费」Jellyfin/Emby 播放器</a></span><span class="topic-stats">回复 41 · 收藏 23</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264356" data-tags="AI与开发|AI编程|软件工程|代码审查" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">一年 AI 开发实践：按项目风险选择人工验收</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者对比了两个项目的 AI 开发经历：长期维护的手写项目中，中等需求经方案修正、人工调码和测试后，耗时一个月，实际新增约 500 行；以展示层和 CRUD 为主的纯 Vibe 项目，中小需求三天新增约 2000 行，前端和 SQL 优化效果明显。两者风险和需求不同，不能直接比较效率。

### 关键要点
- 高风险项目需检查 AI 是否加入无用防御代码、影响业务的 fallback，或擅自修改既有逻辑。
- 作者建议用 AI 调研，由人把握方案，并按项目风险决定代码验收深度。
- 脚本、定位 Bug、方案调研和周报等目标较明确或生命周期短的任务，适合更多交给 AI；调研结果仍需判断。
- 作者自述产出约为年初的五倍，但这是个人周报对比，并非受控测量。纯 Vibe 项目此前也曾难以维护，接手后经一个多月的 AI 辅助与人工验收才恢复可维护性。

### 评论补充
有评论建议明确架构、需求和验收条件，过程中及时监督纠偏；也有人强调复杂业务需要先厘清定义，例如「累计学习天数」究竟如何计算。作者认为需求歧义难以彻底消除，也有评论认为减少人工参与可能改善瓶颈，相关判断仍有分歧。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264356" target="_blank" rel="noopener noreferrer">从手写代码转向 Ai 开发一年的体会</a></span><span class="topic-stats">回复 16 · 收藏 10</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264249" data-tags="安全与风险|API 密钥|DeepSeek|账户安全" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">DeepSeek 测试密钥被盗刷与密钥管理建议</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

楼主早前创建的 DeepSeek 测试密钥未删除，收到余额提醒后发现，过去一个月该密钥被异常使用，有几天每天消耗数十元；泄漏途径不明。案例提醒用户定期检查密钥用量，并及时清理不再使用的密钥。

### 关键要点

- 测试密钥单独创建，用完即删；按项目分配密钥，便于检查和处理。
- 控制测试账户余额，降低余额提醒阈值，减少异常消耗的发现时间和潜在损失。
- 不要将 `.env` 提交到 Git，也不要把包含密钥的完整配置贴给网页或 AI Agent。
- 服务支持时可设置 IP 白名单，限制密钥使用来源。

### 评论补充

有评论者怀疑向网页 AI 提交配置或让 Agent 读取密钥可能造成泄漏，并分享了类似经历，但这不能证明楼主的泄漏原因。另有评论称 DeepSeek 不支持 IP 白名单，该产品功能现状有待核验。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264249" target="_blank" rel="noopener noreferrer">deepseek 被盗刷了！</a></span><span class="topic-stats">回复 22 · 收藏 10</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264367" data-tags="经验与教程|随身WiFi|开源|频段解锁" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">Inseego M3200 获取 root 与解锁部分频段</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者使用开源项目 [M3200-OpenUI](https://github.com/dklasens/M3200-OpenUI)，为 Inseego MiFi X PRO 5G M3200 开启 SSH root、解除部分软件频段限制并安装网页控制台。其设备仍无 N41，因此不适合移动、广电；基带锁定只是作者推测。

### 关键要点
- 操作前准备 Python 3.9+、pip 和 Node.js，设备版本不高于 `THN-1.33.1.1-5.4-2.526.1.1-144.1.2-144.1.2`，并通过 USB 连接电脑。
- 脚本利用设备以 root 运行的 OpenVPN 客户端执行命令。遇到 SSH host key 不兼容时，作者指定 root 密码运行脚本，再用 `artifacts/id_ecdsa` 密钥及 `HostKeyAlgorithms=+ssh-rsa` 登录验证，随后测试密码登录。
- 按项目说明安装控制台后，访问 `http://192.168.1.1:8080/` 验证。另一工具 [outblindstop](https://github.com/JoshAtticus/outblindstop) 支持更多型号，但没有网页控制台。
- 作者还提供了用 iptables 修改 TTL 和设置开机脚本的方法，但开机方案未经其确认；频段能否解锁也受设备限制。

### 评论补充
一位用户称其美版 M3100 同样没有 N41；另一位 FX3100 用户称破解后的设备支持 N41。已有 root 的设备可能只需安装控制台，但型号显示和内部 API 兼容性尚待验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264367" target="_blank" rel="noopener noreferrer">在黄鱼买了个外国品牌随身 WiFi (Inseego M3200)，花了两个周末用开源项目拿到 ssh root、解锁了 部份 4G 5G 频段限制，不算完美，不适合移动、广电，但至少覆盖到电信、联通</a></span><span class="topic-stats">回复 12 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264219" data-tags="工具与项目|摄影|iPhone|图像处理" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">FilmReal：iPhone 胶片模拟与后期重对焦工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

FilmReal 是一款面向 iPhone 的胶片模拟相机与暗房工具。作者称其以公开的乳剂感色和特性曲线为基础，并对照胶片扫描校准，可模拟高光过渡、片基光晕及景深效果。其真实胶片还原程度目前主要来自作者描述和用户主观反馈。

### 关键要点

- 支持拍摄或导入照片进行胶片处理，包括 RAW、HEIF 和实况照片；提供曝光、迫冲、颗粒及裁剪等调节。
- 支持点击重对焦和光圈虚化。作者表示，景深处理会结合 LiDAR 和小模型，导入照片仅使用小模型。
- 作者称应用本地离线运行，无账号、上传和广告追踪，默认导出时移除 GPS 信息；支持 Display P3 和 HDR 增益图导出。
- 可先通过 [Web Lab](https://filmreal.bitsflow.org/zh/lab/) 上传照片试用，也可通过 [TestFlight](https://testflight.apple.com/join/CbAJM1Be) 体验。

### 评论补充

有用户认可色彩效果，但反馈调整等待时间较长，建议在导入阶段预处理；作者回应称主要是景深初次处理较慢。另有用户反馈 Duo 展开预览裁切和旋转问题，作者称已通过模拟器支持。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264219" target="_blank" rel="noopener noreferrer">做了个物理胶片相机 FilmReal：光谱显影、真实光晕与后期重对焦</a></span><span class="topic-stats">回复 19 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264286" data-tags="工具与项目|NixOS|VPS|系统部署" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">NixSeed：面向小内存 VPS 的 NixOS 安装与回退</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[NixSeed](https://github.com/ihciah/NixSeed) 尝试仅通过 SSH，将 Debian 或 Ubuntu 原地转换为 NixOS，目标是在 384–512MB 内存的机器上运行，并在失败时自动回退。构建在另一台机器完成，目标机只接收缺失的 Nix store 路径。

### 关键要点
- 安装前先通过 kexec 进入临时维护环境，验证与最终系统共用的内核、驱动、网络和 SSH 配置；`--trial-only` 可只试跑，之后回到旧系统。
- 擦除旧系统前失败时自动重启回旧系统；擦除后失败则回到维护环境，修复配置后可重新执行安装，**不能恢复已擦除的旧系统**。
- 作者称通过修改 kexec-tools 降低加载时的内存需求，并在 arm64 上提前下线非启动 CPU，以避免切换时卡死。
- 作者报告 QEMU 覆盖 17 个场景，并在 AWS t3.nano 和 Oracle Cloud 实例上测试；这些结果尚无独立验证。建议先在可丢弃的机器上试用。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264286" target="_blank" rel="noopener noreferrer">NixSeed: 面向小内存机器的 nixos-anywhere 替代方案</a></span><span class="topic-stats">回复 0 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264294" data-tags="工具与项目|DNF|macOS|开源" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">DNF 60级版本移植至苹果电脑并开源</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者将《地下城与勇士》（DNF）60 级满级版本的部分内容移植到苹果电脑，并提供[开源项目](https://github.com/Yeekyo/DNF-Fight)。目前是体积一百多兆的单机版本，仅包含决斗场和死亡之塔，并非完整游戏。

### 关键要点

- 新增可调整难度的人机对战、由易到难的闯关模式，以及局域网对战。
- 死亡之塔和闯关模式使用原版段位体系，通过提升段位解锁更高角色等级。
- 当前版本仍有不少问题：只有鬼剑士可以选择武器，删除了很多音效，部分职业技能特效尚未还原。

### 评论补充

作者表示开发中使用了 Opus；认为可以制作网页版，但体验会差一些。对于 70 级版本，作者称其与 60 级版本差异较大，需要另开项目，计划先完善现有版本。另有评论提到其他版本的模拟端，但客户端仍限于 Windows。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264294" target="_blank" rel="noopener noreferrer">[开源]我把 DNF 移植到了苹果电脑端</a></span><span class="topic-stats">回复 14 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264256" data-tags="AI与开发|Android|Jetpack Compose|音频处理" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">Android 语音交互的 AGC、手势与异步删除竞态</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者记录了 Kotlin + Jetpack Compose 语音客户端中的三个问题：AGC 放大底噪导致波形异常、按钮缩放影响手势流，以及异步回调通过 upsert 恢复已删除消息。对应思路是分离显示与识别数据、固定手势热区，以及限制迟到回调的写入权限。

### 关键要点
- **波形与识别分路**：电平在增益前从原始 PCM 计算；上传 ASR 的 OGG/Opus 流仍保留增益。作者的 AGC 目标为 -20 dBFS、增益上限为 +30 dB，安静时会显著放大底噪。
- **触摸层与动画层分离**：在不缩放的祖先容器上设置固定的 88dp × 88dp 透明手势层，视觉按钮单独缩放；滑动距离从初始触点计算。
- **避免删除后复活**：仅主会话流创建回合时允许插入；评测和改写回调按主键更新，禁止创建，记录不存在时丢弃结果。
- 这些做法来自作者的开源项目实践；单元测试与真机回归如何分工，帖子没有给出定论。

### 评论补充
评论也建议将触摸响应组件与动画组件分开，以避免缩放时影响触摸流。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264256" target="_blank" rel="noopener noreferrer">写 Android 语音交互踩的三个隐蔽坑：AGC 底噪满格、Compose 按钮放大断触、异步回调复活已删消息</a></span><span class="topic-stats">回复 1 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264279" data-tags="AI与开发|AI编程|模型选型|程序员" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">AI 编程：高级模型设计、低成本模型实现是否划算</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
高级模型负责设计和验收、低成本模型负责编码仍可作为预算受限时的方案，但是否划算取决于任务难度、套餐价格，以及返工和审查成本。讨论主要基于个人使用体验，不能据此断定某个模型组合普遍最优。

### 关键要点
- **适合低成本模型**：需求清晰、改动局部、实现思路明确且容易验收的任务；模板代码也可考虑交给它生成。
- **适合直接使用更强模型**：需要跨多个文件理解上下文、需求不清晰，或难以具体验收的任务。低价实现可能因返工和 review 抵消节省。
- **预算受限时**：可让高级模型负责调研、方案和验收，低成本模型执行；遇到方案不明确时，及时回到高级模型澄清，避免实现跑偏。
- **比较完整成本**：同时考虑订阅或 API 费用、套餐用量、模型组合测试和人工审查，不要只比较单次调用价格。

### 评论补充
有评论倾向于日常直接使用 GPT，拿不准时再用 Gemini 交叉 review；也有评论建议设计方案先由多家模型交叉审视。不同订阅和用量下，直接使用高级模型也可能比调用低成本模型 API 便宜，需按自身情况核算。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264279" target="_blank" rel="noopener noreferrer">还有必要用高级模型设计，用低级模型实现吗？</a></span><span class="topic-stats">回复 16 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264331" data-tags="经验与教程|ChatGPT|Claude|虚拟信用卡" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">华为手机订阅 Claude 和 ChatGPT 的支付路径与成本</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者记录了一条不依赖苹果或安卓手机的订阅支付路径：通过交易平台购买 USDT，转入美国虚拟信用卡，再用卡支付 Claude 或 ChatGPT。实测链路有明显手续费，且虚拟卡最低充值额可能造成余额滞留。

### 关键要点
- 作者使用融达虚拟信用卡和 OKX，称后者支持支付宝购买虚拟货币；注册过程中均需进行身份验证。
- 虚拟卡每次最低充值 35 USDT，低于该金额不会入账；作者列出的开卡费及首充手续费合计 3.36 美元。
- 作者购买 42 USDT 后，卡内最终可用 37.4 美元，估算损耗约 11.2%；支付含税 23.41 美元的 ChatGPT 订阅后，余额 13.99 美元，不足以支付下一笔 20 美元订阅。

### 评论补充
有读者称可在 SEAGM 购买 ChatGPT 礼品卡，通过网页兑换余额后订阅，成本约 140 元；该读者同时提及自己的代充推广，价格及适用性需自行核实。另一位读者称鸿蒙手机的出境易中可拉起台区付款页面，但尚未实际付款，不能据此确认订阅成功。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264331" target="_blank" rel="noopener noreferrer">[教程]没有苹果手机没有安卓手机只有华为，怎么给 Claude/chatgpt 充值（防自己忘了）</a></span><span class="topic-stats">回复 2 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264333" data-tags="工具与项目|AI搜索|开源|网络爬虫" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">中文 AI 引用信源数据集与 robots.txt 爬虫核验工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者公开了中文 AI 搜索引用域名数据、文章匹配脚本和 robots.txt 爬虫核验工具。数据来自单一品类的 45 道题，不能代表行业均值；工具效果和数据结论均来自作者自述。

### 关键要点
- 11 月四轮监测中，10 个引擎返回 14,919 条引用，涉及 2,518 个域名；前 100 个域名占引用的 58.9%。公开快照保留了未跑满引擎的标记。
- 统计自有文章引用时，域名或路径通配可能严重误判。作者改用文章 ID 跨镜像域精确匹配，并提供含 27 个单元测试的脚本。
- [数据集及脚本](https://github.com/ZhiMaHang/chinese-ai-engine-sources)中，数据和题集采用 CC BY 4.0，脚本采用 MIT 许可。
- [robots.txt 核验页](https://zhimahang.com/tools/ai-crawler-check/)可粘贴规则，检查 14 个抓取器的放行状态和命中行；作者称计算在浏览器本地完成。
- robots.txt 放行不等于一定被引用，还需结合 CDN、WAF 和访问日志核对；作者的日志观察仅适用于所述站点和时间窗口。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264333" target="_blank" rel="noopener noreferrer">开源了几个月实测的中文 AI 引擎引用信源数据集（CC BY 4.0），顺手做了个纯前端 robots.txt AI 爬虫自查工具</a></span><span class="topic-stats">回复 0 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264260" data-tags="工具与项目|macOS|触控板|开源" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">MotiTouch：macOS 原生触控板手势工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[MotiTouch](https://github.com/vincentchyu/motitouch) 是 MIT 开源的 macOS 菜单栏触控板工具。v0.3.0 支持 macOS 15 及以上，提供 arm64 和 x86_64 通用版本。作者称该版本仅需辅助功能权限，不再使用输入监控权限。

### 关键要点

- 支持三指合并、四指轻触、四指双击和四指物理点按，可配置关闭标签页、全屏、鼠标中键或快捷键等动作；双击默认关闭。
- 三指合并通过检测平移和指距变化，尝试避免与系统三指拖拽冲突；内置和外接触控板使用独立状态机。
- 全屏操作优先使用辅助功能的 `AXFullScreen` 属性，其次尝试绿色全屏按钮，必要时回退至 `⌃⌘F`。
- 可按应用 Bundle ID 禁用或覆盖动作，并通过触控雷达和演练模式测试。功能与兼容性目前主要依据作者描述，尚无评论验证。
- 可通过 Homebrew Cask 或 Releases 安装；作者说明 Cask 安装脚本会清除 Gatekeeper 隔离属性，安装前应知悉这一行为。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264260" target="_blank" rel="noopener noreferrer">厌倦了大型手势软件的厚重与误触，自己写了个极简 macOS 原生触控板工具 MotiTouch</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264297" data-tags="工具与项目|Three.js|Blender|三维可视化" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">Blender 与 Three.js 按真实比例重建海口湾</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者用 Blender 5.3 建模、Three.js 和 WebGL2 构建了可在浏览器中自由飞行的海口湾三维场景，并开放了 25 座地标的数据集。画面为 CG 渲染，并非航拍。

### 关键要点
- 坐标系对齐 WGS-84 / UTM 49N，场景中 1 个单位对应 1 米；建筑轮廓取自 OSM，逐栋清洗校准。
- 云洞图书馆、天空之山和世纪大桥为手工精模；滨海大道 22 栋楼按真实高度还原，最高 268 米，周边城市肌理由 bpy 程序化生成。
- 网页支持 WASD 飞行、24 小时太阳光影模拟和按米读数的 3D 测距。场景使用 Draco 和 KTX2 压缩至约 30MB；首页不加载 WebGL，进入 viewer 后才初始化引擎。
- [地标数据集](https://haikou.leiping.dev/viewer/landmarks.json)包含高度、层数、经纬度和 3D 坐标，采用 CC BY 4.0 许可；另有[体验页面](https://haikou.leiping.dev/viewer/)和[制作过程](https://haikou.leiping.dev/making-of/)。

### 评论补充
有用户反映加载过慢；作者表示会持续优化，并称非晚高峰时段速度较快。实际加载表现可能随使用时段和设备而异。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264297" target="_blank" rel="noopener noreferrer">用 Blender 按真实比例重建了海口湾，浏览器里可以直接飞</a></span><span class="topic-stats">回复 3 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264217" data-tags="工具与项目|BiglyBT|qBittorrent|WebUI" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">BiglyBT 插件移植 qBittorrent WebUI 与 SWT 控件</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享了一个 BiglyBT 插件，用 qBittorrent 风格的 WebUI 和远程控制功能，尝试减少操作 BiglyBT 时对 noVNC 的依赖。项目由 Astra 6.3 辅助生成，代码仓库已公开，实际兼容性仍需自行验证。

### 关键要点
- 插件移植了 qBittorrent WebAPI；作者认为第三方软件理论上可将其作为 qBittorrent 下载器接入，但兼容程度仍有限制。
- WebUI 支持串流查看和操作 SWT 原生控件，侧栏、底栏等位置会随插件增减动态调整。
- 上下文菜单、设置界面等也可通过 SWT 控件或远程控制功能操作，以覆盖 WebUI 未直接实现的部分。
- 项目地址：[biglybt-qbittorrentwebui](https://github.com/PBH-BTN/biglybt-qbittorrentwebui)。

### 评论补充
有读者建议同时改造界面外观；作者表示保留两边用户熟悉的使用感受是其设计取向。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264217" target="_blank" rel="noopener noreferrer">用 Astra 6.3 给 BiglyBT 蹬了个 qBittorrent 的 WebUI，以及 SWT 的混合嵌入</a></span><span class="topic-stats">回复 4 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264227" data-tags="AI与开发|AI编程|开源|远程协作" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">用 AI Agent 远程协作交付 OA 项目的实践</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享了一次使用 AI Agent 协作交付 OA 项目的经历：产品人员先用 WorkBuddy 制作演示并对齐需求，但缺乏技术能力；作者则准备文档、架构和约束，通过自己的电脑提供开发环境，对方远程提出需求、测试并推进实现，作者抽时间校验。项目耗时两周交付，收入由参与者分配。

### 关键要点

- 项目以 CRUD 为主，作者认为从演示走向成品，需要规范文档、工程结构和门禁约束，并注意防止实现漂移。
- 工具最初基于 OpenCode，后来改为用 Go 编写的原生 Agent。作者称更换与其 Claude 账号被封、额度补充及对性能和 token 消耗的考量有关；这些效果仅为个人体验。
- 协作工具已开源：[hoxi](https://github.com/hoxiai/hoxi)。项目细节、实际费用和质量指标未在帖子中披露。

### 评论补充

评论者认同尽量复用现有工具、不重复造轮子的做法。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264227" target="_blank" rel="noopener noreferrer">40 岁，我是如何通过蹬 AI 收到第一笔钱的</a></span><span class="topic-stats">回复 1 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264264" data-tags="工具与项目|剪贴板|脚本自动化|开源" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">ClipHub：跨平台剪贴板历史与脚本自动化工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
ClipHub 是一款基于 Go、Wails v3 和 Vue 3 开发的开源工具，将剪贴板历史与轻量脚本自动化结合，支持 macOS、Windows 和 Linux。项目采用 MIT 协议，作者表示三平台 CI 打包已跑通；其定位是覆盖常用快捷键、模板和剪贴板改写场景，并非完整替代 AutoHotkey。

### 关键要点
- 命令支持静态片段、动态模板、多语言脚本和系统动作；内嵌 Goja 可直接运行 JavaScript，也支持调用外部脚本环境。
- 可手动、通过全局快捷键、剪贴板变更或关键词／正则规则触发，提供试运行、执行日志和 JSON 导入导出。内置示例包括 JSON 格式化和 URL 追踪参数清理。
- 剪贴板历史支持文本、富文本、图片和文件列表，并提供全文检索、顺序粘贴及多选合并。
- 作者称数据保存在本地、不进行联网同步，并提供无痕模式、应用黑名单和敏感词过滤；工具本身仍支持执行 HTTP 请求。默认操作为仅复制，自动粘贴需另行设置。
- Linux 的 Wayland 和 X11 功能分别依赖相应外部工具。项目仍在打磨平台细节，兼容性和隐私声明尚无评论验证。

[项目仓库](https://github.com/wefantasy/cliphub) · [下载页面](https://github.com/wefantasy/cliphub/releases)

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264264" target="_blank" rel="noopener noreferrer">开源自荐：ClipHub — 剪贴板历史 + 轻量跨平台脚本自动化（Go + Wails v3 + 内置 JS 引擎）</a></span><span class="topic-stats">回复 1 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264287" data-tags="工具与项目|AI Agent|开源|远程控制" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">Tarobird 1.10.0：多 Agent 协作与远程控制更新</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

开源项目 [Tarobird](https://github.com/cloveric/tarobird) 1.10.0 增加了 Teamwork 多 Agent 协作，支持在画布中安排可跨机器的固定工作流，并更新了远程控制和模型适配。作者称远程控制现已能够稳定工作，但仍计划继续优化。

### 关键要点

- **Teamwork**：可指定 Agent 协助布置画布，将组网内机器作为工作流环节。作者举例称，其工作流能把 X 上的文章转成视频并发布到自媒体平台。
- **远程控制**：支持多端，包括手机；稳定性评价来自作者，帖子未提供独立测试数据。
- **其他更新**：适配 Astra 6.3 的 persistent 功能、增加 OpenCode 支持，并修复部分问题、优化界面。

### 评论补充

用户反馈连接二维码信息过长、扫描困难，跨局域网使用时自行组网也较麻烦。作者建议扫码失败时使用「导入二维码图片」或「粘贴连接信息」；不使用 Tailscale 时，可考虑 VPS 中转或 Cloudflare Tunnel。关于用 Tauri 缩小安装包体积的建议，作者表示会评估，尚未承诺采用。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264287" target="_blank" rel="noopener noreferrer">[Tarobird 1.10.0 更新] Teamwork 功能、更稳定的远程控制功能、Astra 6.3 persistent 适配等其他一些列优化</a></span><span class="topic-stats">回复 4 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264335" data-tags="工具与项目|开源|网络热梗|分享创造" markdown="1">
<summary>
<span class="topic-rank">19</span>
<span class="topic-title">开源网络热梗词典「好好说话」</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

「好好说话」是一个开源网络热梗词典，除解释梗的含义外，还提供对应的普通说法，帮助读者理解热梗并寻找不用梗表达的方式。作者表示不主张禁止热梗，而是希望使用者也能用其他方式表达。

### 关键要点

- 目前收录 78 条，支持按梗名、别名和意思搜索。
- 网站为纯静态页面，无需登录即可使用；技术栈为原生 JavaScript 和 Vite，部署在 GitHub Pages。
- [在线使用](https://r0exper.github.io/say-it-well/)，[查看源码](https://github.com/r0eXpeR/say-it-well)。

### 评论补充

有评论建议参考[能不能好好说话？](https://lab.magiconch.com/nbnhhsh/)，增加拼音缩写查询；这是功能建议，并非已实现的功能。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264335" target="_blank" rel="noopener noreferrer">做了个开源的网络热梗词典：好好说话</a></span><span class="topic-stats">回复 4 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264212" data-tags="工具与项目|Kindle|电子纸|Home Assistant" markdown="1">
<summary>
<span class="topic-rank">20</span>
<span class="topic-title">kdview：将旧 Kindle 改作家庭电子纸看板</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

kdview 是一个将旧 Kindle 改作家庭电子纸看板的项目。作者介绍，它可用于展示照片、日程、天气、温湿度、倒数日和家庭留言，也支持展示资讯、股票及 TOKEN 信息。布局、照片和设置可通过手机或电脑上的云端工作台调整。

### 关键要点

- 使用前需要 Kindle 已有 KPM 环境，并先查阅[安装页与机型兼容性表](https://kdview.context-tech.com/install.html)，确认设备兼容。
- 添加项目仓库：`;kpm add-repo https://kdview.context-tech.com/kpm/manifest.v2.json`。
- 更新并安装：依次执行 `;kpm update` 和 `;kpm install kdview`。
- 温湿度功能可结合 Home Assistant 的只读数据；看板也可放在玄关、书桌或床头，作为家庭信息展示屏。

作者正在征集测试和安装、兼容性反馈。上述功能与适配情况来自项目作者介绍，帖子中暂无实际使用反馈验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264212" target="_blank" rel="noopener noreferrer">旧 Kindle 别吃灰，我把它改成了家庭电子纸看板</a></span><span class="topic-stats">回复 0 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264267" data-tags="工具与项目|Chrome 插件|AI 阅读|API" markdown="1">
<summary>
<span class="topic-rank">21</span>
<span class="topic-title">Riko：支持自带 API Key 的信息流筛选插件</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Riko 是作者开发的闭源 Chrome MV3 插件，用于快速筛选 X、Reddit、Hacker News 等站点的信息流，并辅助评估长文和撰写回复。支持自带 API Key，也提供积分制托管服务；功能和隐私保护效果目前主要来自作者介绍，尚缺独立验证。

### 关键要点
- 筛帖提示可设 1–5 档阈值；长文按五维评分，并将评分关联到原文引用，证据不足时显示区间或留空。
- 回复草稿可编辑，插件只负责填入回复框，不自动发送；选题可保存并导出 Markdown。
- BYOK 不向 Riko 付费，需填写兼容 OpenAI 的 Base URL、Key 和模型名，服务商费用自付。公开外链的短摘要仍可能由 Riko 服务器抓取并缓存最多 15 分钟。
- 插件申请所有 HTTP/HTTPS 网站访问权限；介意者可在 Chrome 扩展管理页改为仅在特定网站访问。作者称敏感页面不挂载界面、不发送请求。
- 托管模式免费送 300 积分，Pro 为每月 9.9 美元；免费信息流打分每日限 150 条，积分归零后也会暂停。

### 评论补充
有读者认为直接使用 Claude 也能回答问题；作者回应，插件主要价值是快速评分，减少人工筛帖负担。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264267" target="_blank" rel="noopener noreferrer">把自己经常用的刷推助手，做了个 Chrome 插件 Riko，支持自带 API Key</a></span><span class="topic-stats">回复 2 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1264268" data-tags="经验与教程|社区规则|开源|无要点" markdown="1">
<summary>
<span class="topic-rank">22</span>
<span class="topic-title">V2EX 发帖标题含「白嫖」触发自动移动规则</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者在「分享创造」发布开源跨端电子书阅读器后，帖子几乎立即被移至「水」节点，因此询问原因。Livid 回复称，标题中的「白嫖」命中了一条自动移动规则。

### 关键要点
- 作者起初怀疑标题措辞或发帖间隔触发了规则；得到确认的原因是标题关键词「白嫖」。
- 发布项目介绍时，可留意标题中的用词；本帖没有提供完整的关键词或审核规则清单。
- 作者称该阅读器采用 AGPL-3.0 协议，无账号和订阅要求。

### 评论补充
有评论者认为作者多次分享同一软件、只回复自己的帖子，可能被视为推广账号；但管理者给出的本次移动原因是关键词命中，不能据此认定账号推广行为触发了移动。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1264268" target="_blank" rel="noopener noreferrer">请问昨天在「分享创造」发的开源项目帖被移到「水」节点的原因（t/1264180）</a></span><span class="topic-stats">回复 5 · 收藏 0</span></p>

</div>

</details>
