---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-25"
date: 2026-12-25 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-25
generated_at: "2026-12-26 10:15:46"
summary: "昨日主题 309 个，过滤 209 个，OpenAI 分析 100 个，保留高价值内容 20 个。"
count_all: 309
count_excluded: 209
count_included: 100
count_high_signal: 0
count_valuable: 20
report_url: "/2026/12/25/"
data_url: "/data/2026-12-25.json"
---

# V2EX 2026-12-25 昨日新帖报告

<details class="topic-card" data-topic-id="1267684" data-tags="工具与项目|浏览器扩展|YouTube|开源" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">YouTubeTweak 3.x 更新：播放控制、字幕与多端支持</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
YouTube 增强扩展 YouTubeTweak 已更新至 3.2.1，项目正统一更名为 YouTweak。作者称扩展支持 Chrome、Edge、Firefox 及 macOS、iPadOS Safari，可在[官网演示](https://youtweak.org/demo/?lang=zh-CN)体验设置界面。

### 关键要点
- 可调整播放页布局、首选画质和倍速；按频道记忆倍速需先在「播放器 → 调速控件」启用倍速按钮，并使用扩展控件调速。
- 支持双语字幕及 SRT、VTT、TXT 导出，也可调整 YouTube Music 倍速与音量。新安装时不少功能需手动开启。
- 视频广告屏蔽已失效并在 3.0 移除；扩展仅支持 YouTube 主站和音乐站，不支持手机站。Safari 版仅在中国大陆以外的 App Store 上架，且只对网页版生效。
- 项目自 3.1.0 起使用 GPL-3.0-only。作者称 3.2.1 的使用统计默认关闭，用户可预览并选择是否分享。
- 作者公开了多平台自动发版流程：预检权限变化后，通过 GitHub Actions 构建、送审，再定时检查上架状态。

### 评论补充
一位用户表示长期使用且体验稳定，常用时间戳和画质控制；这属于个人反馈，不代表全部用户体验。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267684" target="_blank" rel="noopener noreferrer">一年多以前在 V 站分享的 YouTube 增强扩展 YouTubeTweak，现在更新到 3.x 了</a></span><span class="topic-stats">回复 1 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267644" data-tags="经验与教程|模型训练|Hugging Face|Ollama" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">CPU 从零训练微型 GPT 并导出发布的实践</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者自述用 CPU 约 4.8 秒训练了一个随机初始化的 120,640 参数 GPT-2 式模型，并完成 Hugging Face 和 GGUF 格式导出。模型只记忆 60 行短句，并非可用的对话助手；训练耗时及验证结果尚无评论独立复现。

### 关键要点

- 字节级词表含 256 个字节和 1 个 EOS；64 token 上下文约容纳 21 个汉字。完整训练句子可能直接触发 EOS，宜用句子前缀测试续写。
- 导出 Hugging Face 时，作者转置 Linear 权重、调整键名前缀并处理共享权重；同一输入的 logits 最大绝对误差为 `2.4e-6`。
- 写入 GGUF 时，作者将二维权重存为 F16、一维权重存为 F32，并用占位 merge 处理空 merges 导致的加载错误。这些做法针对文中环境。
- Ollama 的 `Q4_K_M` 是量化预设名；该微型模型部分矩阵尺寸不满足 K-quant 分块要求，实际使用了多种精度。重新生成 GGUF 后需重新创建 Ollama 模型。
- LM Studio 测试中，清空聊天模板、降低温度并关闭自动生成聊天名称可缓解乱码和上下文超限。代码见 [GitHub](https://github.com/markliu2013/my-gpt)。

### 评论补充

部分评论质疑帖子为 AI 生成内容；管理员表示已处理该账号，但未说明具体原因。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267644" target="_blank" rel="noopener noreferrer">不加载任何预训练权重，我在 CPU 上花 5 秒训练了一个 GPT，还把它发到了 Hugging Face</a></span><span class="topic-stats">回复 3 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267560" data-tags="工具与项目|电子书|端侧模型|文本处理" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">WTV5 端侧小说分章模型与 TXT 转 EPUB 工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者为手表离线小说阅读器开发了 WTV5 分章模型，并提供免费免登录的网页工具。模型参数量为 880 万，作者称 INT8 量化后约 9 MB；其设计利用行级排版及字符、词元特征，并结合全局动态规划，处理假目录和正文误切等问题。

### 关键要点
- [TXT 转 EPUB](https://wristtale.com/zh/tools/txt-to-epub)：支持自动分章、修改章名、合并误切段落及导出 EPUB 3。
- 另有 [TXT 分割](https://wristtale.com/zh/tools/txt-splitter)和[编码转换](https://wristtale.com/zh/tools/encoding-converter)工具，后者支持 GBK、Big5、Shift_JIS 转 UTF-8。
- 作者称网页使用 Web Worker 在本地处理，小说正文不上传；这一隐私描述尚无独立验证。作者也承认评测集有限，波兰语召回率有待提升。

### 评论补充
一位读者测试发现，同一章节用不同数字写法重复出现时，第二个标题被当作正文；“卷”和“章”也被识别为平级。作者确认目前只考虑一级目录，建议转换后检查目录和误切结果。模型暂未开源，作者表示未来会考虑。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267560" target="_blank" rel="noopener noreferrer">为醋包了盘饺子：不想写正则切小说章节，干脆自己训了个 880 万参数的端侧小模型 WTV5（附免上传 TXT 转 EPUB / 分章网页工具）</a></span><span class="topic-stats">回复 12 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267603" data-tags="AI与开发|AI编程|PCB|嘉立创EDA" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">Astra 6.3 使用嘉立创 Skill 设计 PCB 的体验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者使用 Astra 6.3 和嘉立创官方 Skill 设计常规单片机控制板，认为原理图生成、换型号、美化和计算能节省时间，但 PCB 布线耗时较长，仍出现无法避免的交叉；此次测试不涉及高速信号。

### 关键要点
- 有评论建议增加设计约束，并通过反馈循环反复修正，而非期待一次生成完美结果。
- 一位用户自述成功点亮 RP2040 板：原理图中的昂贵、难采购器件需要逐个要求替换，过多的防御性电路也需要按实际需求调整。
- 该用户先让 AI 修改布线的大问题，再花约一小时手动优化走线、移动过孔并连通地平面，总体仍认为节省了时间。
- 该案例的固件包含 FreeRTOS、LVGL、文件系统和 USB 组合设备；这是用户自述的单个项目结果，不能推广为所有设计均可直接使用。

### 评论补充
另一位用户称可通过电脑操控中的 Edge 扩展，让 Codex 操作网页版嘉立创 EDA；也有人建议使用 skydive 辅助 Astra 布线，但未提供完整操作步骤或验证结果。另有四层板正在 SMT，功能尚待测试。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267603" target="_blank" rel="noopener noreferrer">有做硬件兄弟吗，这两天折腾 6.3 astra 出 PCB 感觉不怎么样啊</a></span><span class="topic-stats">回复 13 · 收藏 11</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267426" data-tags="安全与风险|Apple|TLS|系统更新" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">Apple TLS 证书验证漏洞与系统更新建议</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者称，Apple 于 12 月 21 日发布的更新修复了 TLS 证书验证漏洞 CVE-2026-114015：能够拦截和干预流量的一方，可能在用户未安装第三方根证书、未收到安全警告的情况下，对 HTTPS 通信实施中间人攻击。作者称已有公开 PoC 和实测案例，但这些说法及漏洞编号尚未在本次分析中独立核验。

### 关键要点

- 作者列出的修复版本包括 iOS/iPadOS 27.3.1、18.7.13，以及 macOS 27.3.1、26.7.5、15.8.5、14.8.10；部分旧系统分支也有更新，具体适用机型和推送应以 [Apple 安全更新列表](https://support.apple.com/en-us/100100)为准。
- 并非所有 App 必然受影响；使用独立 TLS 实现或额外证书校验的 App 可能不受影响。暂不方便升级时，作者建议尽量避免不可信网络和代理。
- 更新不会使此前可能泄露的凭证自动失效。近期使用过不可信网络或代理的用户，可检查重要账号登录记录、注销其他会话，必要时修改密码或轮换 API Key。

### 评论补充

部分用户表示设备只提供升级至较新大版本的选项，未必能留在原系统分支。另有用户称 Air 升至 27.3.1 后 eSIM 及相关功能仍可使用，但这是个别使用反馈。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267426" target="_blank" rel="noopener noreferrer">建议尽快更新 iOS 和 macOS，存在无需安装证书即可无感 MITM HTTPS 的严重漏洞（CVE-2026-114015）</a></span><span class="topic-stats">回复 17 · 收藏 7</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267628" data-tags="经验与教程|WORLD|游戏攻略" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">WORLD 烧炭、挖矿与咖啡收益实测</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享 WORLD 中几种赚钱路线：森林岛烧炭较稳定，跨岛挖矿潜在收益更高但受资源竞争影响，咖啡和种麻暂不适合作为主业。价格、资源刷新与收益均可能随玩家数量和游戏变化而波动。

### 关键要点

- **烧炭**：1 原木可切成 2 木板，再烧成 2 木炭，售价合计 4 铜；2～3 人共用 3 台锯架时，作者体验约 180～250 铜/小时。木炭作燃料可烧 2 分钟，木板只能烧 1 分钟，但操作和背包整理会增加损耗。
- **挖矿**：32 格熔炉满炉炼矿，燃料成本约 0.125 铜/矿。森林岛—冰霜岛—火石岛三角线曾有约 500～1,000 铜/小时的玩家实测，但抢矿、航行和空洞风险使作者估计日常可能只有 120～290 铜/小时。
- **咖啡与麻**：熟咖啡豆目前在艾达和劳夫处均卖 12 铜；太阳岛咖啡种子 8 铜买、艾达 16 铜收，但每整点仅补 5 包。麻种子供应有限，加工绳或帆后每颗种子净赚约 2 铜。

### 评论补充

有玩家反映咖啡种子难抢；另有玩家称船靠岸太近可能因退潮搁浅，需等涨潮。烧炭收益的背包容量、原木供应和跑图时间条件被评论追问，现有回复未给出完整拆解。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267628" target="_blank" rel="noopener noreferrer">WORLD 实测经验分享：烧炭、挖矿、咖啡到底怎么赚最划算</a></span><span class="topic-stats">回复 21 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267414" data-tags="经验与教程|WORLD|游戏攻略|API" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">WORLD 0.90.4 四岛矿道标点与查询接口</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
WORLD 0.90.4 中有 4 座岛拥有矿道，共计 14 条矿道、120 条矿脉。作者提供了四岛矿道标点和前端接口清单；其中仅 Helkanórë 的 4 个矿洞由作者实地验证，另外三岛标点由 AI 根据公开数据生成，使用时需注意验证范围。

### 关键要点
- 世界总清单位于 [manifest.json](https://world-assets.v2ex.co/world-assets/data/1/manifest.json)，包含岛屿、矿道列表和地块数；单条矿道详情按 `tunnelId` 查询。
- `GET /world/state` 可查询指定矿道的矿点冷却和复原时间；`/world/lots/{islandId}` 可查询地块坐标、价格与认领名单。
- `/world/ferry`、`/world/airship` 分别提供交通班次等信息，`/world/shop` 提供库存、补货时间与种子售价。
- 采集、交易和交通等写操作使用 POST，需要登录态与 `once`，并受服务端距离和冷却校验。

### 评论补充
一位玩家称地图位置准确，并分享了三岛采矿贸易经验：船舱 120 加背包 72，一趟约需一至两小时，炼铁后约得 10 银；收益和金矿数量受资源竞争影响。该反馈并非对所有标点的独立逐一验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267414" target="_blank" rel="noopener noreferrer">WORLD 0.90.4｜ 4 座矿洞岛标点图</a></span><span class="topic-stats">回复 9 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267652" data-tags="工具与项目|MQTT|开源|调试工具" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">MQDesk v0.2.0：跨平台开源 MQTT 调试工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

MQDesk 是作者发布的免费开源桌面 MQTT 客户端，采用 Go、React 和 WebView，MIT 协议，当前版本为 v0.2.0。面向多 Broker 和物联网联调场景，支持 MQTT 3.1.1、5.0，以及 MQTT、MQTTS、WS 和 WSS 连接。[项目地址](https://github.com/andyxqq/MQDesk)提供源码和发布包。

### 关键要点

- 连接级变量可复用于主题和 Payload；内置时间戳、UUID、自增序号等动态变量，预览不消耗自增序号，发送时重新生成。
- 支持快捷指令、收藏和定时发布；消息可按多种编码查看，并用正则、排除条件和关键词筛选。
- 本地 SQLite 归档可导出 JSON 或 CSV；统计面板展示 5 秒滑动窗口速率和按 Topic 拆分的明细。
- Windows 需 WebView2 Runtime；macOS 安装包为临时签名、未经公证；Linux 需要 GTK 4.14+ 和 WebKitGTK 6.0。

### 评论补充

有评论担心 WebView 的内存占用；作者表示选择 WebView 是考虑其生态和表现力。提供的回复中尚无实际测量或使用验证，上述功能主要来自作者自述。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267652" target="_blank" rel="noopener noreferrer">开源自荐：MQDesk 轻量、顺手的桌面 MQTT 调试工具（Win / macOS / Linux ）</a></span><span class="topic-stats">回复 9 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267667" data-tags="工具与项目|密码管理器|Linux|开源" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">NativeWarden 支持 Linux：安装方式与休眠处理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

开源密码管理客户端 NativeWarden 新增 Linux 支持，采用 Rust、GTK 4 和 libadwaita 构建。作者称其兼容 Bitwarden 官方服务和自建 Vaultwarden，支持 Passkey 与 SSH Agent，此前已支持 Windows 和 macOS。

### 关键要点

- Debian 13、Ubuntu 24.04 及更新版本可添加 `https://repo.nativewarden.app/apt` 软件源，更新后安装 `nativewarden`。
- Fedora 和 openSUSE Tumbleweed 可添加 `https://repo.nativewarden.app/rpm/nativewarden.repo` 后安装 `nativewarden`。
- Arch Linux 可从 AUR 安装 `nativewarden` 或 `nativewarden-bin`。

### 评论补充

有用户询问官方 Linux 客户端使用 `memfd_secret` 是否影响深度休眠。作者表示 NativeWarden 未使用该机制；系统即将休眠时，客户端会请求登录管理器暂缓休眠，完成密码库锁定后再继续。作者还称锁定后密码不会出现在内存中；这些安全行为在提供的评论中没有独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267667" target="_blank" rel="noopener noreferrer">NativeWarden 支持 Linux 啦</a></span><span class="topic-stats">回复 2 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267530" data-tags="安全与风险|ZeroTier|网络安全|程序员" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">ZeroTier 控制面安全事件：用户应重建网络</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

帖子称 ZeroTier 官方控制面遭入侵、所有隧道密钥暴露，并引用了[官方状态页面](https://status.zerotier.com/posts/details/PEAUZTB)。主帖转述的官方建议是尽快重建 Network。帖内未提供事件报告全文，密钥暴露范围及自建控制面是否受影响仍需查阅官方说明确认。

### 关键要点

- 使用官方控制面的用户可优先核对官方通告，并按建议重建网络；帖子没有提供具体迁移步骤。
- 有评论建议检查账号是否出现不明 API Token，也有人建议重新创建账号或不再使用 ZeroTier Central；这些是用户建议，并非帖内已核实的官方要求。
- 关于免费设备数，一名评论者提出新旧账户额度不同，但随后确认新建 Network 共用账户设备数。另一名评论者称删除并新建 Network 不影响老账户额度；具体配额仍需以官方信息为准。

### 评论补充

部分用户表示使用自建方案，但没有提供足以验证其受影响程度的证据。另有用户提及 Tailscale 的 Tailnet Lock 可要求签名节点批准新设备加入；这是替代产品的访问控制功能，不等于本次事件的处置结论。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267530" target="_blank" rel="noopener noreferrer">ZeroTier 官方控制面遭入侵，所有隧道密钥已暴露</a></span><span class="topic-stats">回复 20 · 收藏 8</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267676" data-tags="工具与项目|macOS|开源|截图" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">Seven：集截图、翻译与剪贴板管理的 Mac 开源工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Seven 是作者用 Swift 开发的免费 Mac 菜单栏工具，采用 MIT 许可证，安装包据称不到 10 MB。它将截图、录屏、翻译、OCR 和剪贴板管理整合在一起，支持 Apple 芯片及 Intel Mac。

### 关键要点
- 截图支持标注、本机查找常见凭据并打码；录屏可暂停、标注、裁剪，导出 MP4 或 GIF。
- OCR 默认使用 Apple Vision 离线识别；支持原图翻译、划词翻译，以及用自己的 API Key 接入多种 AI 服务。
- 剪贴板历史默认关闭，开启后据称仅存本机，并跳过密码框；在线翻译、朗读和远程 AI 识图会向所选服务发送相应内容。
- 作者称语种难以判断时，最多 500 个字符可能发送给联网检测服务，可改为仅本机识别。
- 可通过 `brew install --cask crismakes/tap/seven` 安装，也可从 [GitHub](https://github.com/crismakes/Seven) 获取源码和安装包。

### 评论补充
作者回复称，滚动截图暂不支持横向滚动。以上功能和隐私说明主要来自作者自述，所给回复未提供独立测试结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267676" target="_blank" rel="noopener noreferrer">[开源自荐] 截图、录屏、AI 翻译、OCR、剪贴板管理，压进不到 10 MB 的 Mac 应用</a></span><span class="topic-stats">回复 4 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267487" data-tags="工具与项目|网页游戏|开源|AI 编程" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">网页游戏平台「火花」及弹珠游戏《坠星》开源</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享网页游戏平台「火花」：以火柴盒承载不同小游戏，并把女儿设计为主线人物。平台可在手机和电脑上游玩；作者最喜欢的弹珠游戏《坠星》已按 MIT 许可证开源，可供参考和修改。

### 关键要点

- [在线游玩](https://game.charbos.com/)；按住火柴盒上下滑动，也可划亮火柴进入游戏。
- [《坠星》源码](https://github.com/Charbo23/fallstar)采用 MIT 许可证。
- 作者为每个游戏单独设计盒面、加载动画、设置面板、分享卡片和宣传片。
- 82 秒短片《卖火柴的小女孩》使用 Blender 建模、three.js 逐帧渲染；作者称代码由 Opus 5.6 编写。

### 评论补充

有读者称玩过几关并肯定手机适配，但这些反馈未提供详细测试。作者称美术制作参考了 X 上的游戏案例，并多轮打磨玩法和界面；对于变现，作者认为仍然困难。制作过程未给出完整步骤。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267487" target="_blank" rel="noopener noreferrer">把女儿做进了游戏里，平安夜又给她拍了部《卖火柴的小女孩》，这次火柴没有灭</a></span><span class="topic-stats">回复 21 · 收藏 11</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267677" data-tags="工具与项目|资产追踪|开源|Flutter" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">蜜蜂家当 BeeAssets 全栈开源：本地资产追踪</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者将资产追踪应用「蜜蜂家当 BeeAssets」以 GNU AGPL-3.0 协议开源，称其已上架 App Store 和 Google Play。应用用于汇总资产，不提供交易功能；行情来自公开数据源，仅供参考，不应作为交易依据。

### 关键要点

- 支持股票、基金、加密货币、商品、现金和自定义资产等，按欧央行参考汇率折算 26 种法币；金额以 Decimal 字符串存储。
- 作者称数据保存在本地 SQLCipher 加密数据库，密钥存于系统钥匙串；支持加密备份、生物识别锁和隐藏金额，无账号或遥测 SDK。
- 行情通过开源 Cloudflare Worker 聚合并降级，作者称请求只包含标的代码。可通过仓库 README 部署自己的网关，并在应用设置中切换地址。
- [源码仓库](https://github.com/TNT-Likely/BeeAsset)提供 Flutter 应用、Worker 和交互原型，也提供安装包下载入口。上述功能与隐私描述均为作者自述，未见独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267677" target="_blank" rel="noopener noreferrer">把上架了 App Store 和 Google Play 的多类资产追踪 App「蜜蜂家当 BeeAssets」全栈开源了（Flutter + SQLCipher + 自建 Worker）</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267438" data-tags="工具与项目|部署|开源|SSH" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">devingPanel：本机构建并通过 SSH 发布到多台服务器</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

devingPanel 是作者用 Go 开发的开源桌面发布工具，面向维护少量 VPS 的独立开发者和小团队。它在本地构建，通过 SSH 和 SFTP 将产物传至 Linux 服务器，目标机无需安装面板或代理，但仍须准备组件所需的运行环境。以下功能来自作者自述，所提供评论中没有独立试用验证。

### 关键要点

- 项目根目录使用 `devingpanel.yaml` 配置，可混合发布 Java JAR、Go 二进制、Node.js 服务、静态网站和 Docker Compose，并指定顺序与目标主机。
- Docker 镜像默认在本地导出，经 SFTP 上传后在目标机加载启动，无须单独配置镜像仓库。
- 发布前预检；默认逐台更新，检查通过后再更新下一台，出错即停止。断网造成状态不明时标记为待核实，重连后核对。
- 应用和网站通过版本目录及 `current` 软链接切换，常驻服务由 systemd 管理，默认保留最近 3 个版本；应用可按组件回滚，Compose 按整组恢复。
- 项目采用 Apache 2.0 协议，提供 Windows、macOS、Linux 安装包；不提供多人权限或复杂流水线编排，也不以替代 K8s 为目标。

### 评论补充

一位运维开发者认可默认串行和失败即停的设计，同时指出中途失败可能留下新旧版本并存的状态。此前已更新的节点如何统一回退，现有文本未给出明确答复。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267438" target="_blank" rel="noopener noreferrer">项目发布工具 devingPanel：本机构建、SSH 直传多台服务器，不用在 VPS 上装面板</a></span><span class="topic-stats">回复 1 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267548" data-tags="经验与教程|Python|Unicode|日志" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">Python 字典日志中的 Unicode 字符转义</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者处理用户生成内容时，用 `json.loads()` 得到字典，再以 `str(dict)` 写入调试日志。恶意输入中的部分 Unicode 字符被原样保留，干扰日志查看、复制和粘贴；需求是在保留中文等可读内容的同时转义其他字符。

### 关键要点
- 有评论建议对日志字符串逐字符检查：保留 `c.isprintable()` 为真的字符，否则用 `c.encode('unicode_escape').decode('ascii')` 转义。
- 该方法取决于 Python 的可打印字符判定，不等同于自定义的“适合人类观看”范围；作者称遇到的问题属于组合字符，所给示例尚未验证能否解决这一情况。
- 也有评论建议定义允许字符范围，再将范围外字符转义，但如何划定覆盖面合适的范围仍是难点。

### 评论补充
`json.dumps(dict, ensure_ascii=False)` 可让中文直接显示，但作者质疑它不能同时转义所需的特殊字符。作者表示会测试评论中的字符样例，未给出测试结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267548" target="_blank" rel="noopener noreferrer">dict 转 str 的时候怎么控制很细节的具体行为？</a></span><span class="topic-stats">回复 18 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267581" data-tags="工具与项目|macOS|开源|键盘音效" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">开源 macOS 键盘音效工具 KeyThock</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[KeyThock](https://github.com/lei1024/keythock) 是作者基于 KeyCream 分支维护的 MIT 开源 macOS 菜单栏工具，可为打字添加机械键盘音效。作者提供了适用于 Apple 芯片和 Intel 的 v0.4.0 DMG；功能与隐私描述目前主要来自作者自述。

### 关键要点

- 内置 14 套轴体和键帽音效，支持导入 Mechvibes、Kliq 音效包，也可按应用绑定音色。
- 作者称通话或远程控制时可自动降音量；蓝牙耳机断连、声音切至内置扬声器时可自动静音。
- 附带木鱼、麻将、Lo-Fi、摩斯电报等玩法，以及夜间安静模式和环境音。
- 打字热力图据称只在本地记录各键次数，不记录顺序或文字。
- 应用未经过苹果公证，首次打开需通过右键菜单或系统设置确认，并授予输入监控权限；默认全局开关为 `⌃⌥K`。使用前应自行评估权限与来源。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267581" target="_blank" rel="noopener noreferrer">开源写了个 Mac 机械键盘音效工具 KeyThock，塞进木鱼/Lo-Fi/麻将音等 8 种解压玩法</a></span><span class="topic-stats">回复 2 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267454" data-tags="经验与教程|Telegram|账号登录|短信验证" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">大陆手机号登录 Telegram 收不到验证码的处理经验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者多次尝试登录 Telegram 旧账号，未收到大陆手机号的短信验证码。随后重试时，通过已绑定邮箱收到验证码，再输入密码，成功登录。因此，个案并不支持“大陆手机号均无法登录”的结论。

### 关键要点

- 如果账号已绑定邮箱，可尝试查看邮箱验证码，并在提示时输入账号密码；作者报告该方法有效。
- 有评论称，手机收不到验证码时，已登录的电脑端可以收到；适用于仍保有其他已登录设备的情况。
- 有用户建议使用 Passkey 或保留多台登录设备，但帖子未验证这些方式对所有账号或登录场景均有效。

### 评论补充

一名用户称可以登录，另一名新注册的联通用户则称收不到验证码，情况存在差异。另有评论提供了遇到 SMS Fee 提示及购买 Premium 后仍未收到短信的[个人处理记录](https://www.shuijingwanwq.com/2026/03/02/9330/)，具体流程未在帖内展开。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267454" target="_blank" rel="noopener noreferrer">现在是不是中国大陆的手机号都已经没有办法注册，或者手机重装系统后没办法重新登录 telegram 了？那你们怎么办？要去国外弄一个国外的手机号吗？</a></span><span class="topic-stats">回复 9 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267704" data-tags="AI与开发|AI编程|文档管理|程序员" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">AI 维护内部文档后，人工维护还有价值吗</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者近两年主要让 AI 维护仓库文档，却因不信任内容、文字冗长而很少阅读，由此提出是否仍需人工维护。现有回复认为，AI 可以辅助起草，但面向人阅读的文档仍需要人工编写或修改；这些判断主要来自个人经验，缺少对不同工具和流程的系统验证。

### 关键要点

- **区分内容类型**：业务定义、需求和工作流等代码不能完整表达的内容，可以由人先写提纲和关键要求，再借助 AI 补充。
- **按读者调整投入**：有评论者让 AI 起草审核、行政流程文档；内部协作文档则部分亲写、部分修改 AI 段落；给自己看的文档投入更多人工整理。
- **关注准确性和重点**：评论指出，AI 文档可能篇幅冗长、重点不足，也可能混淆原始需求与生成的判断或推测；审核时需留意这些区别及文档与代码不同步的问题。

### 评论补充

一位评论者建议把文档作为代码快照，用于差异审查；另一位则认为代码本身已能提供信息，不必重复生成文档。两种看法均为个人观点，适用性尚未验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267704" target="_blank" rel="noopener noreferrer">2026 年底的如今还需要人工维护内部文档吗</a></span><span class="topic-stats">回复 9 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267607" data-tags="工具与项目|Go|开源|学习资源" markdown="1">
<summary>
<span class="topic-rank">19</span>
<span class="topic-title">Go 学习与文档简体中文版 v2 上线</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[Go 学习与文档简体中文版 v2](https://go-dev.shuijingwanwq.com/) 是个人维护的非官方开源项目，在交互式《Go 语言之旅》之外，扩展了学习资源和技术文档，适合寻找中文 Go 入门材料的读者。

### 关键要点

- 可在浏览器中阅读教程、修改、格式化和运行 Go 代码，无须先配置本地环境。
- 新增学习路径、Web 和命令行开发等资源；部分第三方资源仍链接至原站。
- 本地化文档涵盖安装、模块、Gin RESTful API、泛型、模糊测试、垃圾回收及关系型数据库等主题。
- 作者称项目支持英文及 65 种本地化语言，但目前率先完成 v2 升级的是简体中文，也并非 Go 官网所有内容均已翻译。项目借助 ChatGPT 和 Codex 开发、翻译及审核，目标是持续跟随官方更新。
- 翻译或示例问题可通过 [GitHub Issues](https://github.com/shuijingwan/go-tour-i18n/issues) 反馈。

### 评论补充

有读者询问该项目相比浏览器自带翻译的优势，但现有回复未提供对比或验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267607" target="_blank" rel="noopener noreferrer">从 Go 语言之旅到 Go 学习与文档，折腾了两个多月，简体中文版 v2 终于上线了</a></span><span class="topic-stats">回复 2 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267415" data-tags="工具与项目|AI订阅|API中转|开源" markdown="1">
<summary>
<span class="topic-rank">20</span>
<span class="topic-title">开源工具 AI Price Memory：订阅比价与中转站监测</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开发了开源网站 [AI Price Memory](https://ai.pricememo.cn/)，用于比较 AI 订阅报价和监测 API 中转站。作者称目前收录 1,055 家公开店铺、2.1 万余条报价及 35 家中转站；数据和功能尚未见评论独立验证。[项目仓库](https://github.com/BeterXie/ai_price_radar)采用 MIT 许可证。

### 关键要点

- **订阅比价**：按交付方式、周期和质保分类，仅用可比且有库存的商品计算主最低价；低于 1 元或同类中位价 40% 的报价会被标记。
- **店铺监测**：展示近 90 天价格与库存变化、近 30 天上下架和调价次数等，不设置商家信誉分。
- **中转站监测**：作者称每小时测试，记录近 7 天请求成功率、连接和首字延迟、总耗时及缓存读取比例；SVG 生成测试不能单独证明模型是否降智。
- **其他功能**：提供到价通知、费用计算器、只读 REST API 和 JSON 快照；凭证格式转换据称在浏览器本地完成。

网站不参与交易或担保，报价保留原始链接和采集时间；作者表示广告和赞助位单独标注，不影响排序和统计。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267415" target="_blank" rel="noopener noreferrer">做了一个开源的 AI 订阅比价与 API 中转站监测网站</a></span><span class="topic-stats">回复 2 · 收藏 1</span></p>

</div>

</details>
