---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-24"
date: 2026-12-24 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-24
generated_at: "2026-12-25 10:27:09"
summary: "昨日主题 296 个，过滤 196 个，OpenAI 分析 100 个，保留高价值内容 23 个。"
count_all: 296
count_excluded: 196
count_included: 100
count_high_signal: 0
count_valuable: 23
report_url: "/2026/12/24/"
data_url: "/data/2026-12-24.json"
---

# V2EX 2026-12-24 昨日新帖报告

<details class="topic-card" data-topic-id="1267111" data-tags="经验与教程|国际专线|网络接入|企业网络" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">国际上网专线试点：审批流程、费用与测试体验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者记录了一次运营商国际上网专线试点：从 3 月开始申请，10 月完成审批，随后进行线路和审计设备调试。最终验收及 Portal 账号仍未完成，现有体验基于运营商调试账号，正式使用最快需等到 2027 年。

### 关键要点
- 运营商提供白名单、黑名单和开放三种模式：白名单模式据称 15 天交付；黑名单不公开、交付周期不确定；开放模式有注册资金和社保人数等资质要求。作者选择黑名单模式。
- 100Mbps 接入需配套审计设备，审计日志外发不能使用国际专线自身，作者因此另装普通宽带；国际线路需 Portal 身份和短信认证。
- 申请材料包括企业资料、使用人及设备信息、网络拓扑、隔离和认证方案、NAT 日志方案，以及审计日志保存不少于 180 天的证明。部分无线设备还需型号认证证明。
- 作者称测试中 GitHub Clone 可跑满 100Mbps，多个海外网站可访问；AI 服务中仅 Grok 可用。这些结果不代表所有服务或地区均相同。

### 评论补充
作者提供了至 X 和 Google 的路由跟踪，并称普通线路报价为 40 元/M、CMIN2 优化线路为 160 元/M；试点期间相关业务按 0 元办理。总费用还包括特定 POP 传输费和增值业务费，未提供完整报价。上述流程、资质和价格均为单次试点经验，实际以运营商要求为准。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267111" target="_blank" rel="noopener noreferrer">国际上网专线安装及体验记录</a></span><span class="topic-stats">回复 33 · 收藏 20</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267309" data-tags="工具与项目|Mihomo|终端工具|Linux" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">lazyclash：Linux 终端 Mihomo 客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[lazyclash](https://github.com/lazyclash/lazyclash) 是面向终端的 Mihomo 客户端，适合在没有桌面环境的 Linux 服务器上管理代理。它支持通过鼠标或键盘测速、切换节点和查看连接，也提供[在线体验](https://lazyclash.pages.dev/#demo)及[安装指南](https://lazyclash.pages.dev/guide/start/)。

### 关键要点
- 目前支持 Linux 的 amd64、arm64 架构；作者称可在 Docker 中使用，Windows 和 macOS 尚待适配。
- 支持 Clash 格式 YAML 订阅及其 Base64 编码形式，添加订阅时可自定义请求头 UA；纯节点链接的 Base64 订阅暂不支持，可手动批量导入节点分享链接。
- 支持规则覆写及前置、后置追加，订阅更新后保留；也可可视化修改节点和规则并持久化保存。

### 评论补充
一位用户遇到配置校验超时，最终确认是安装时 GEO 数据下载不完整。作者建议进入「设置 → 内核配置 → 运行与资源 → 补齐默认 GEO 数据」；该用户确认了问题原因，但现有回复未明确说明补齐后的验证结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267309" target="_blank" rel="noopener noreferrer">lazyclash，终端里的 Mihomo 客户端</a></span><span class="topic-stats">回复 19 · 收藏 9</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267376" data-tags="工具与项目|IPTV|播放器|组播" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">IPTV 播放器支持 FCC 和反交错，tvOS 尚未上线</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
开发者推出 IPTV 播放器 tivinbplus，针对运营商组播场景提供 FCC 换台、1080i 反交错等功能。播放器不提供频道或订阅，需自备播放列表；功能和换台效果目前主要来自作者介绍，尚缺独立实测。

### 关键要点
- Android TV v0.2.2 支持 Android 8.0 以上，可侧载；macOS 版要求 14 以上及 Apple Silicon。tvOS 版仍在筹备，暂不能下载。
- 组播 UDP/RTP 源需先通过 `rtp2httpd` 或 `udpxy` 转为 HTTP 单播，再导入播放器；支持 M3U/M3U8、Xtream Codes 和 XMLTV 节目单。
- 作者称播放列表中的 FCC 参数会被保留，并通过邻台预热和多源故障切换加速换台；tvOS/macOS 使用 FFmpeg `bwdif` 处理隔行流。
- macOS 的未公证 GitHub 构建首次打开可能需要在“隐私与安全性”中手动允许。下载和侧载说明见[项目页面](https://wangyooujin.github.io/tivinbplus-site/)。

### 评论补充
作者建议将光猫 IPTV 口映射到 OpenWRT，配置 VLAN、抓取组播地址并建立 `rtp2httpd` 服务。一位湖南电信用户分享了光猫关联 IPTV VLAN、OpenWRT 配置 VLAN 设备和路由的案例，但也表示配置耗时；地区和运营商差异较大，不能直接照搬。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267376" target="_blank" rel="noopener noreferrer">我为家里运营商 IPTV 组播写了个播放器：FCC 快速换台 + 1080i 反交错，Android TV / macOS 已可下载，tvOS 筹备上架</a></span><span class="topic-stats">回复 7 · 收藏 8</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267116" data-tags="工具与项目|Go|国际化|开源" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">Go 国际化库 go-intl 的功能与体积优化</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[go-intl](https://github.com/Waterkyuu/go-intl) 是作者开发的 Go 国际化库，支持 ICU MessageFormat 和基于 Unicode CLDR 48.2 的本地化。v0.3.0 重写格式化引擎，并通过预生成数据和按需链接减少二进制体积。

### 关键要点

- 可通过 `catalog.Translations("en", "Inbox")` 获取翻译函数，传入键和参数；支持复数、序数、嵌套模板及语言回退，也可从 JSON、YAML、TOML、CSV 加载翻译。
- 体积优化将语言继承、规则去重和格式模式解析移到代码生成阶段，运行时查静态表；稀疏位图与 `bits.OnesCount32` 用于压缩时区名称索引。
- 默认显示 GMT 偏移量；需要本地化时区名称时可传入 `intl.WithTimeZoneNames()`，不用时让链接器裁掉相关数据。
- 作者在 macOS arm64 测得简单翻译程序从 v0.2.0 的 8.34 MiB 降至 v0.3.0 的 2.53 MiB；Linux amd64 分别为 7.91 和 2.58 MiB。测试使用 `-trimpath -ldflags='-s -w'`。
- 作者的 v0.2.0 基准显示，所列翻译场景比 go-i18n 快 3.46 至 10.33 倍；这是特定环境和场景下的自测，不能直接推广到所有应用。作者还列出了基于 CLDR 数据的格式化测试，但未提供独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267116" target="_blank" rel="noopener noreferrer">我顺手打造了最好的 golang 国际化库</a></span><span class="topic-stats">回复 0 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267207" data-tags="经验与教程|iPhone|Siri|eSIM" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">国行 iPhone 通过 GestaltX 开启外版功能</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
主帖介绍通过第三方侧载工具 BariStore 安装 GestaltX，调整国行 iPhone 地区和设备限制，以尝试开启 Siri AI、部分 FaceTime 功能及添加境外 eSIM。效果和兼容性主要来自作者与评论者自述，使用前需自行核对设备及系统支持情况。

### 关键要点
- 在 GestaltX 的“智能”中将地区代码改为非中国大陆，并在“设备”中启用“解除 CH/A 的限制”。
- 作者以繁体中文为例：系统语言设为繁体中文、地区设为台湾地区、Siri 语言设为台湾普通话，并使用外区 iCloud 和 App Store ID；主帖称暂不支持简体中文。
- 作者补充，如果不需要 Siri AI，iCloud 可保留国区，其他功能仍可使用。外区 iCloud 的要求可能影响已有资料的使用。

### 评论补充
有用户称已添加的 eSIM 在删除工具后仍保留；作者称超过两张时多出的号码不会显示，升级后的具体表现尚未充分验证。一名用户称 Siri 出现新界面后仍跳转百度搜索。评论对系统版本支持存在分歧，后续有人称更新已支持至 iOS 27.4 Beta，版本说法有待核验。另有用户称遇到操作卡住时，需先开启 iCloud Drive 并在“文件”中打开一次。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267207" target="_blank" rel="noopener noreferrer">国行 iPhone 开启 Siri AI 等相关外版功能</a></span><span class="topic-stats">回复 22 · 收藏 11</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267316" data-tags="AI与开发|AI编程|知识管理|团队协作" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">Obsidian、Codex CLI 与多模型协作工作流</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享了一套个人 AI 开发与团队联调工作流：用本地知识库保存经验，分别交由不同模型规划、编码和审查，再用团队工单承载联调上下文。效率改善主要来自作者自述，缺少独立测量。

### 关键要点
- **知识积累**：用 Obsidian 保存排障记录、部署配置和代码规则，GitHub 私有仓库用于备份同步；配置 `.gitignore`，不要明文记录密码和 Token。
- **分工与复核**：Antigravity（Gemini）梳理改动范围和验收条件，Codex CLI 在本地修改并编译；随后检查 `git status`、`git diff`，由人复核并决定提交。
- **联调留痕**：作者用 Multica 工单记录接口、参数、日志和责任边界，将公共文档与个人笔记分开；Agent 读取工单上下文，整理排查和验证结果。
- **避免掩盖问题**：不要只靠默认值或异常捕获消除报错，应先查明根因；工具按实际痛点逐步引入。

### 评论补充
一位使用者称，Multica 配置三个 Agent 后，即使流程简单也很快耗尽 Token；作者回应该工具更适合团队。另有评论认为直接让 IDE Agent 读代码、修改并运行脚本即可，也有人指出团队成员使用 AI 的程度不同，统一流程可能有难度。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267316" target="_blank" rel="noopener noreferrer">写代码第十年，我把自己的 AI 工作流折腾成了这样</a></span><span class="topic-stats">回复 32 · 收藏 27</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267144" data-tags="AI与开发|AI编程|代码审查|Gemini" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">Gemini4 Neon 与 GPT6.3 Astra 编程体验及协作方法</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

帖主使用 Codex 后转向 Antigravity 中的 Gemini4 Neon，自述后者处理需求的体验较好，希望了解它与 GPT6.3 Astra 的编程能力差异。现有回复主要是个人体验，没有统一任务或量化测试，无法确定哪款模型总体更强；文中产品和模型名称也有待核验。

### 关键要点

- 有评论认为 Astra 在 Rust 编码中较少出现语法和导入错误；另一条评论则认为 Neon 在大型复杂工程中更强，两者适用任务不同，不能直接比较。
- 一位用户认为 Astra 较严谨，但有时增加了不需要的校验；Neon 更贴合其需求表达，却可能遗漏场景或过于乐观。这些均为个人观察。
- 可尝试让一个模型实现、另一个模型审查：一位用户用 Neon 编写 Go 程序、Astra 检查并提出修改意见，再由 Neon 修改，自述最终运行时暂未发现问题。

### 评论补充

模型协作不一定需要专用编排工具：有用户在两个软件中分别新建项目并指向同一目录，让另一个模型检查目录里的改动。也有用户提到 Orca、T3 Code 或自行编写 handoff 规则，并提醒协作可能增加 token 和额度消耗。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267144" target="_blank" rel="noopener noreferrer">Gemini4 Neon 和 GPT6.3Astra 谁写代码更强一点？</a></span><span class="topic-stats">回复 85 · 收藏 28</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267240" data-tags="工具与项目|网页游戏|three.js|AI编程" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">「火花」网页游戏平台：three.js 开发与部署经验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者用 TypeScript、three.js 和 Vite 制作了[火花网页游戏平台](https://game.charbos.com/)，现有三款免登录游戏，适配触屏和键鼠。作者称从动手到上线耗时一天半，代码主要由 Opus 5.6 编写；这些成本和性能数据均为作者自述。

### 关键要点
- 两款游戏使用 WebGL2；滑雪游戏优先使用 WebGPU，不支持时退回 WebGL2。两套着色器不通用，中途切换需要重写。
- 腾讯 EdgeOne Pages 免费版可上传 ZIP 部署；作者使用云函数和 Blob 存储处理许愿。单文件上限 25 MB，免费额度和域名节点限制需留意。
- 静态文件长期缓存需自行配置响应头；three.js WebGPU 加后期后，同帧多次预热可能被跳过，作者称这导致手机切场景卡顿。
- 作者称 iPhone 静音时网页游戏需设置 `navigator.audioSession`；其项目的震动功能仅在安卓可用。
- 难度通过不同水平的自动玩家成绩评估，手感仍靠人工试玩；作者在小米 14 上实测基本 60 帧。

### 评论补充
作者回复称已整理好《坠星》代码，链接放在帖子附言中；提供的文本未包含该链接。另一位评论者反馈游戏好玩，但未提供具体测试细节。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267240" target="_blank" rel="noopener noreferrer">赶在圣诞前，为了烧 token 做了个网页小游戏平台「火花」，欢迎体验</a></span><span class="topic-stats">回复 6 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267186" data-tags="工具与项目|历史资料|OCR|开源" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">民国旧报 OCR 数据集开放下载，约 1303 万字</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

「百年前的今天」正在整理 1911—1949 年的主流报纸，并开放搜索和下载。作者称，目前已公开约 1.1 万条文章、2,464 个整版 OCR 文本，合计约 1,303 万字，另有 328 条历史地图与影像资料。项目仍在持续整理，尚未完成。

### 关键要点

- 可通过[全文搜索](https://bainian.today/search)查找人名、街道或历史生活资料，再打开原报对照；内容也包括广告、商情、招聘和寻人启事。
- [报海回溯](https://bainian.today/backfill/)支持查看其他年份旧报；[百年舆图城志](https://bainian.today/city/)首批收录北京、上海、沈阳及辽宁、杭州、南京、广州的地图或影像资料。
- [Hugging Face 数据集](https://huggingface.co/datasets/mengxyHF/minguo-newspapers-bainian)可供下载，用于研究、文本分析或个人知识库；[项目代码](https://github.com/mengxy/minguo-newspaper-archive)也已公开。
- 作者使用 Gemini 套餐附带的 Colab 额度批量识别旧报。OCR 存在错误，使用具体内容时应核对原报；作者表示会将使用中精校的文字补回资料库。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267186" target="_blank" rel="noopener noreferrer">把 Gemini 送的 Colab 额度拿来读旧报，攒了一千多万字，开放下载</a></span><span class="topic-stats">回复 6 · 收藏 7</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267129" data-tags="工具与项目|版本控制|Jujutsu|代码审查" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">Jujutsu 与 JayJay 的多工作区和代码审查实践</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享了以 Jujutsu（`jj`）管理版本、用自制客户端 JayJay 审查代码的工作流。开源版 jj 默认以 Git 为底层存储，可对接现有 Git 远程仓库；作者称自己使用 jj 的同时，团队其他成员仍可使用 Git。

### 关键要点
- 现有 Git 仓库可运行 `jj git init` 混用；工作区变更自动快照，切换任务可用 `jj new`，部分提交可用 `split`。
- 用 `jj workspace add` 为不同 Agent 创建独立目录；`jj op log`、`jj undo` 和 `jj evolog` 可用于查看操作或变更历史及回退。
- 据作者介绍，JayJay 支持按代码块记录评审状态、代码行标注、远程 SSH 和多工作区总览；Agent 可通过 CLI 或 MCP 读取标注。
- 公开 GitHub PR 可将链接中的 `github.com` 换成 `diff.hewig.dev`，在 JayJay Diff 中查看；作者称网页版功能略弱于客户端。

### 评论补充
一位使用者认为 jj 会让 Git 提交记录难以阅读，不适合团队项目；作者则表示混用不影响其团队。另有评论不习惯没有暂存区，作者建议用 `split` 处理部分提交。这些体验存在分歧，帖内未提供独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267129" target="_blank" rel="noopener noreferrer">用 jj 和 JayJay 彻底取代 git 和 GitHub Desktop</a></span><span class="topic-stats">回复 8 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267120" data-tags="工具与项目|Windows|蓝牙|开源" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">Edgewalker：将 Windows 键鼠用于手机和 Mac</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[Edgewalker](https://github.com/kjstart/edgewalker) 是一款开源 Windows 小工具，可将电脑键鼠虚拟为蓝牙键鼠，用于控制附近设备。作者称已实测配对 Mac 笔记本和 iPhone；其他 Windows 电脑与安卓设备理论上受支持，但未提供实测结果。

### 关键要点

- 可让非蓝牙键盘用于手机，也可在两台电脑网络不通时共享键鼠。
- 作者称鼠标移动到另一块屏幕后，键盘即可输入，以减少其 K380 切换设备时的重连等待。
- 工具仅提供键鼠控制，鼠标帧率较低，连接稳定性依赖软硬件环境，适合有特定限制的场景。
- GitHub 提供源代码及工作流构建的版本，可直接下载安装。

### 评论补充

一位用户反馈试用体验良好，但未说明测试环境和细节。作者随后表示已发布新版以提升稳定性，并建议更新；具体改善幅度未给出。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267120" target="_blank" rel="noopener noreferrer">Windows 电脑作为手机和 Mac 的蓝牙键盘鼠标</a></span><span class="topic-stats">回复 2 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267118" data-tags="生活与消费|人工智能|健身|生活助手" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">AI 在健身、旅行和日常生活中的用法</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

主帖分享了将 AI 用于健身管理的个人经验：结合饮食和运动记录复盘，再调整备餐与训练。作者自述体重从 210 斤降至 140 多斤，力量和心肺能力也有所提升，但未提供独立验证，也无法据此判断 AI 的具体贡献。

### 关键要点

- **饮食**：关注健康食品折扣，按建议批量备餐；记录每日摄入，让 AI 结合训练状态和减脂目标提出调整建议。
- **训练**：用训练 App 和 Apple Watch 记录运动数据，定期补充体重、三围，让 AI 复盘动作与组数；也可上传训练视频，询问动作问题。
- **受伤调整**：作者称手腕受伤后，AI 建议将正手引体换成对握引体。这是个人经历，不代表适用于其他伤情。

### 评论补充

一位用户称用 Muse 规划巴塞罗那旅行：5 个需购票景点只成功购买了 1 个，其余付款被机器人检测拦截，但助手整理了余票、时间和购买链接；浏览器操作也偏慢。其他回复提到邮件及订阅提醒、账单整理、作业讲解，以及用 AI 辅助 Home Assistant 配置。这些用法多为用户自述，具体效果和适用条件尚未验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267118" target="_blank" rel="noopener noreferrer">聊聊除了写代码和简单问答，大家平时还会怎么把 AI 融入生活？</a></span><span class="topic-stats">回复 14 · 收藏 7</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267230" data-tags="工具与项目|DNS|网络工具|开源" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">DNSRace：通过 TCP 和 UDP 竞速缓解 DNS 延迟</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者用 AI 开发了 [DNSRace](https://github.com/ttklym/DNSRace)，用于两台服务器之间的 DNS 请求传输：通过 TCP 和 UDP 同时发送，以先到达的数据为准，减少线路抖动带来的额外延迟。工具解决的是传输延迟问题，而非 DNS 分流。

### 关键要点
- 客户端接收 TCP DNS 请求后加密转发；服务端丢弃后到的重复请求，解析结果也通过两种协议竞速返回，并支持 UDP 多倍发包应对丢包。
- 作者在上海、香港两台云服务器上运行一天，称上海端 AdGuard Home 显示上游平均响应时间为 37ms，稳定时两机 ping 约 31.5ms；这是个人环境的短期结果。
- 作者称明文 DNS 仅在本机回环地址传输，服务器之间传输密文；原方案使用自定义加密，作者正在尝试改为 TLS 和 DTLS，安全性尚无独立验证。

### 评论补充
有评论建议使用乐观缓存与 DNS 分流，或让国内、国外域名分别走本地 DNS 和代理；作者认为多地区、多运营商客户端场景下缓存可能不适用。另有评论提醒，额外服务器会增加故障节点。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267230" target="_blank" rel="noopener noreferrer">分享一下用 AI 给我搓的 DNS 小工具</a></span><span class="topic-stats">回复 12 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267336" data-tags="工具与项目|远程工作|招聘|RSS" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">绿魔脚 RemoteJob：程序员远程岗位聚合站</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[绿魔脚 RemoteJob](https://remotejob.work/) 是作者开发的远程岗位聚合站，面向程序员及 AI、大模型、Agent 等方向。作者称，网站只保留近 30 天内的岗位，超时自动下线，目前有 840 多个在招岗位；这一数量和岗位有效性尚无独立验证。

### 关键要点

- 可按 AI 专区、出海远程、国内远程、兼职合同、中文沟通及有薪资等条件筛选。
- 作者称跨平台重复岗位会自动去重合并，并保留原始来源和直达链接，便于查看招聘信息。
- 可根据当前筛选条件生成 RSS 订阅，也有推送精选岗位的 Telegram 频道；网站无需注册登录、无弹窗。
- 作者表示服务运行在单台 1C 机器上，使用 Python 和 SQLite。

### 评论补充

一位评论者表示，曾在站内看到自己前一天在别处见过的岗位。这只能说明有岗位被收录，不能验证全部岗位的时效性或去重效果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267336" target="_blank" rel="noopener noreferrer">撸了一个极简码农远程工作聚合站—绿魔脚</a></span><span class="topic-stats">回复 1 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267127" data-tags="工具与项目|网站开发|产品设计|分享创造" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">个人网站的每日彩蛋：冷知识日历与节日印章</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者为自己的[网站](https://rebang.today/)加入每日彩蛋：用 AI 筛选了 500 多条奇闻冷知识，每天展示一条。弹窗设计成日历，并为一年中的 18 个常见节日配置专属配色和印章，点击印章有小动效。入口位于桌面端右侧栏下方，手机端在菜单里。

### 关键要点
- 这个功能展示了一种个人网站的轻量互动设计：固定位置展示每日内容，再用节日视觉和点击反馈增加变化。
- 作者没有提供冷知识的筛选流程或准确性验证，内容是否可靠需自行判断。

### 评论补充
作者称桌面端与移动端用户约各占一半，两端通常同步开发。网站还提供正常列表、看板、Excel、VSCode 和飞书文档五种主题；正常列表下可选无图或精简模式。想定制内容的用户，可在“订阅”菜单选择节点，再将默认打开菜单设为“订阅”。

有用户反馈部分微博链接打开后无内容。作者称网站会根据微博登录状态选择页面，而移动页面有时同一网址内容不稳定；可尝试登录微博 PC 站或刷新页面，作者表示会尝试优化。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267127" target="_blank" rel="noopener noreferrer">拥有自己网站最爽的事：可以在角落里塞一个「今日彩蛋」自嗨</a></span><span class="topic-stats">回复 20 · 收藏 8</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267123" data-tags="AI与开发|AI Agent|浏览器自动化|CDP" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">通过 CDP 让 Agent 操作已登录的浏览器</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者介绍了一种让 Agent 自动操作网页的方法：为 360 极速浏览器或 Chrome 添加远程调试端口，再告诉 Agent 使用该端口完成指定网站操作，例如 V2EX 签到。浏览器保持登录或能够自动填充密码时，无需直接向 Agent 提供账号密码；复杂验证码可能无法通过。

### 关键要点

- 启动参数示例：`--remote-debugging-port=19222`。
- 向 Agent 指明浏览器、CDP 端口、目标网站和具体操作；实际效果取决于 Agent 能力。
- 作者称该方式可减少手写自动化代码，但与 Selenium、Playwright 等框架的效果对比只是其个人判断，未提供测试。

### 评论补充

有评论担心自动化触发平台风控或导致账号受限；另一位用户称使用第三方工具只查询、不发帖一个多月未遇问题。这些均为个人判断或经历，不能保证其他平台或操作安全。评论还提供了 [Chrome DevTools MCP 介绍](https://developer.chrome.com/blog/chrome-devtools-mcp-debug-your-browser-session?hl=zh-cn)，可作为相关资料。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267123" target="_blank" rel="noopener noreferrer">以防你还不知道，现在的 Agent 已经可以轻松完成很多网页功能的自动化了</a></span><span class="topic-stats">回复 23 · 收藏 9</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267291" data-tags="生活与消费|摩托车|交强险|问与答" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">摩托车交强险续保渠道与脱保风险</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

摩托车交强险需要留意到期时间和保单生效时间。楼主通过交管 12123 发现自己已脱保两天，随后补交；他表示脱保时没有收到提醒。

### 关键要点

- 有评论者称上午补交保险、下午发生事故，但保单次日才生效，之后还缴了罚款。补保时应核对保单的具体生效时间。
- 续保渠道因地区和保险公司而异：有人称当地只能到指定营业厅办理，也有人分享过线上投保经历。
- 楼主称山东济南可通过“山东省保险行业协会”公众号跳转至保险公司页面办理，但其认为可能仅支持山东地区，且只能在牌照归属地购买，具体限制仍需核实。

### 评论补充

一位北京评论者称首年线下办理后可线上续保；另一位评论者称曾通过微信搜索利宝保险办理。也有人找他人代办时额外购买了意外险。以上均为个人经历，办理前宜确认渠道、费用和保障内容。有评论提及农村户口免车船税，但未提供依据，不能据此认定适用条件。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267291" target="_blank" rel="noopener noreferrer">各位摩友，你们的交强险都及时缴了没</a></span><span class="topic-stats">回复 14 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267402" data-tags="工具与项目|Windows|多显示器|开源" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">WinD-Plus：让 Win+D 只操作当前显示器</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[WinD-Plus](https://github.com/ok365/WinD-Plus) 是一款开源 Windows 小工具，旨在让多显示器用户按 `Win+D` 时只显示目标屏幕的桌面，不影响其他屏幕。作者称再次按快捷键可恢复此前最小化的窗口。

### 关键要点

- 可在焦点窗口所在屏幕、鼠标所在屏幕和 Windows 原始行为三种模式间切换；通过托盘或主界面配置，无需重启软件。
- 作者称软件支持托盘常驻、开机自启动、暂停接管和本地保存设置，提供 32 位及 64 位版本，单文件小于 300KB。
- 工具使用全局底层键盘钩子拦截 `Win+D`，再通过窗口枚举和显示器边界筛选目标窗口；不依赖 Electron、.NET 或其他第三方运行时。

以上功能和体积为作者介绍；现有回复没有提供具体使用测试或兼容性验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267402" target="_blank" rel="noopener noreferrer">开源的 WinD-Plus：让多显示器模式的 Win + D 只作用于当前显示器屏幕，不打扰另一个屏幕的心流</a></span><span class="topic-stats">回复 3 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267306" data-tags="工具与项目|macOS|截图工具|开源" markdown="1">
<summary>
<span class="topic-rank">19</span>
<span class="topic-title">SnipWeave：支持长截图和原地标注的开源 Mac 工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

SnipWeave 是作者开发的免费开源 Mac 截图工具，使用 Swift 原生开发，无需注册。作者称 v0.9.1 的 DMG 安装包约 1.9 MB，截图与文字识别均在本地处理；目前仅支持 Apple Silicon（M1 及以上）和 macOS 14 及以上版本。

### 关键要点

- 框选后可原地添加矩形、箭头、文字、马赛克和放大镜，双击即可复制；还支持 OCR、二维码识别、屏幕取色、贴图和截图历史。
- 滚动长截图可手动控制速度并实时查看缩略图，回滚时自动裁掉多截部分；作者提醒，部分复杂页面仍可能出现拼接问题。
- 默认快捷键为 `⌘ + Shift + A` 普通截图、`⌘ + Shift + S` 滚动长截图；支持自定义快捷键、工具栏和多显示器。
- 预览版尚未经过 Apple 公证，介意的用户可自行编译。源码和演示见 [GitHub 项目](https://github.com/h8848studio/SnipWeave)，安装包见 [v0.9.1 发布页](https://github.com/h8848studio/SnipWeave/releases/tag/v0.9.1)。

以上功能及本地处理情况均为作者介绍，提供的文本中没有独立试用或验证结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267306" target="_blank" rel="noopener noreferrer">自己写了一个不到 2MB 的 Mac 截图工具，支持滚动长截图、原地标注，免费开源</a></span><span class="topic-stats">回复 0 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267128" data-tags="职场与招聘|求职|AI 编程|自动化测试" markdown="1">
<summary>
<span class="topic-rank">20</span>
<span class="topic-title">成都或远程求职：后端架构与 AI Agent 开发</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者自述有 12 年研发与架构经验，主力语言为 Go，目前在职，寻求成都本地或全职远程的后端架构、AI Agent 平台研发或 Tech Lead 岗位，不考虑外包和驻场。近期工作包括 Go MCP Server、TS 脚本沙箱及团队 Coding Agent 规范；个人项目是插件化 AI Agent 工作台。项目进展和成果均为作者自述。

### 关键要点

- 作者称日常以契约规范、测试门禁和人工架构审查控制 AI 协作开发的质量。
- 快速内环运行增量静态检查、受影响单测和冒烟 E2E，并隔离测试库、避免重型任务并发争抢。
- 交付前检查架构边界、类型与密钥，运行单测、E2E 和必要的视觉回归；提示词或工具等变更还需进行 Agent 评测集回归。
- 合并前安排隔离的只读审查者检查 diff；夜间运行深度模糊测试、突变测试和跨浏览器回归，最后由人工签收体验和交互。

### 评论补充

作者表示回答由 AI 总结，但所述流程来自项目实践；人工侧重架构、关键技术决策及最终体验，而非逐项审查细节。部分评论质疑内容空泛；现有文本未提供独立验证或具体复现结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267128" target="_blank" rel="noopener noreferrer">[求职][成都/远程] 12 年后端架构 / AI Agent 平台开发（主力 Go，AI 协作全栈，MCP &amp; 沙箱实战，带队经验）</a></span><span class="topic-stats">回复 8 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267375" data-tags="工具与项目|macOS|AI Agent|开源" markdown="1">
<summary>
<span class="topic-rank">21</span>
<span class="topic-title">AgentCurtain：为后台运行的 AI Agent 遮挡屏幕</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开源了 macOS 工具 [AgentCurtain](https://github.com/Devilsparta/AgentCurtain)，用于人在离开时遮挡屏幕，同时让底层会话保持解锁，供 AI Agent 继续操作。项目采用 MIT 许可证，要求 Apple Silicon 和 macOS 14 以上。

### 关键要点

- 使用 `⌃⌘L` 在所有显示器覆盖不透明窗口，并启用可逆的防息屏、防休眠机制；低电量时自动释放。
- 作者称 CLI、浏览器 CDP、无障碍操作和单窗口截图仍可工作；依赖全屏截图及全局坐标点击的方案则会遇到幕布。
- 退出幕布时先触发系统锁屏，再等待解锁后撤除，以避免切换时短暂露出桌面；另设看门狗应对主线程卡死。
- **幕布不等于系统锁屏**：底层会话仍未锁定，不能防范 BadUSB 等硬件注入或物理拆机。功能与防护效果目前主要来自作者自述。
- 安装命令为 `brew install --cask devilsparta/tap/agent-curtain`。应用尚未经过苹果公证，介意者可自行查看源码并编译。

### 评论补充

有读者建议使用显示器欺骗器，再关闭物理屏幕作为替代方案；该方案的实际效果在现有回复中未获验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267375" target="_blank" rel="noopener noreferrer">做了一个 macOS 小工具：让 AI 在后台操作电脑时不用真锁屏，但屏幕不会裸奔</a></span><span class="topic-stats">回复 1 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267215" data-tags="AI与开发|语音合成|聊天机器人|隐私" markdown="1">
<summary>
<span class="topic-rank">22</span>
<span class="topic-title">利用聊天记录和语音构建朋友的聊天机器人</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者想利用朋友的微信聊天记录和语音，构建模仿其交流方式的机器人，并接入 QQ 等社交工具；目前尚不清楚聊天记录导出、语音克隆和整体接入流程。作者称是朋友间娱乐，但未说明是否已取得对方同意。

### 关键要点
- 有评论建议将聊天记录整理归档，供智能体参考，以模仿说话风格；电脑端导出工具可在 GitHub 查找，但评论未给出具体项目或验证结果。
- 一位评论者自述使用阿里云语音模型克隆音色，并提出语音识别、文本模型、语音合成的链路；其实时对话演示尚未公开，也不确定实时模型能否定制音色。
- 另一条评论建议使用 `NapCat`、QQ Linux 客户端和联网服务器接入 QQ，未提供完整部署步骤或复现结果。

### 评论补充
有评论提醒伪造聊天内容可能涉及法律问题，具体后果取决于使用情境，不能仅凭帖子断定。使用他人的聊天记录和声音前，应取得明确同意，并避免冒充本人误导第三方。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267215" target="_blank" rel="noopener noreferrer">V 佬们，有个 idea，我想克隆我一朋友，我有聊天记录和它的语音该怎么操作</a></span><span class="topic-stats">回复 21 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267285" data-tags="工具与项目|开源|个人主页|分享创造" markdown="1">
<summary>
<span class="topic-rank">23</span>
<span class="topic-title">OpenBento：零数据库的开源个人主页工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

OpenBento 是作者使用 Gemini 开发的开源个人主页项目，参考 Bento.me 的页面风格。项目采用本地 JSON 保存配置，不依赖数据库；作者称可部署到 Vercel，也可使用自带的 Node.js 生产服务自行托管。

### 关键要点

- 本地运行 `npm run dev` 后，可拖拽排版、切换卡片尺寸、翻转编辑内容；粘贴链接时可自动识别元数据。
- 页面配置保存在 `src/data/page.data.json`，媒体文件存放于本地目录，可通过 Git 管理版本。
- 作者称内置 30 款卡片，覆盖 GitHub、豆瓣、Bangumi、B 站、小红书等平台，音乐卡片支持本地音频上传。
- 本地编辑完成后可通过 `git push` 部署到 Vercel；源码和具体使用说明见 [GitHub 项目](https://github.com/KorwinTeo/OpenBento)，另有[在线预览](https://www.3aux.com/)。

上述功能和部署方式均来自作者介绍，本帖未提供独立试用或部署验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267285" target="_blank" rel="noopener noreferrer">OpenBento：一个极简、零数据库的开源个人主页</a></span><span class="topic-stats">回复 0 · 收藏 4</span></p>

</div>

</details>
