---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-23"
date: 2026-12-23 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-23
generated_at: "2026-12-24 10:27:28"
summary: "昨日主题 314 个，过滤 214 个，OpenAI 分析 99 个，保留高价值内容 14 个。"
count_all: 314
count_excluded: 214
count_included: 100
count_high_signal: 0
count_valuable: 14
report_url: "/2026/12/23/"
data_url: "/data/2026-12-23.json"
---

# V2EX 2026-12-23 昨日新帖报告

<details class="topic-card" data-topic-id="1266870" data-tags="工具与项目|AI编程|开源|远程连接" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">Condr：支持 P2P 直连的开源多 Agent 工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Condr 是作者开发的开源多 Agent 管理工具，采用 Apache-2.0 协议，提供原生桌面端和早期预览版手机端。它直接运行 Claude Code、Codex 等官方 CLI，并支持跨设备连接；Chat UI 仍在规划中。[项目地址](https://github.com/condrdev/condr)。

### 关键要点
- 作者称远程连接优先通过 P2P 打洞，失败后自动走加密中继，也支持 SSH 和固定地址直连，无需注册账号。
- 提供跨设备 Agent 看板、Git Graph、文件修改、Worktree 生命周期管理和远程端口转发。
- 作者称桌面端使用 Rust、GPUI 和 libghostty，日常内存占用约 100MB；这一数字及与竞品的性能比较尚无独立测量。
- Agent 在后台服务中运行，关闭窗口后仍会继续工作；使用者应留意后台进程。

### 评论补充
作者表示 P2P 使用 iroh，并自行部署 DNS 和中继；评论提到部分国内运营商的 UDP 支持可能影响打洞，作者称失败时会回退中继。一位试用者反馈关闭桌面窗口后 Claude 仍在后台运行，希望增加停止服务的便捷选项。另有用户提出手机端管理 Workspace 的需求，作者表示将处理。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266870" target="_blank" rel="noopener noreferrer">herdr 和 orca 都很好用但是还不够, 我写了个原生的开源多 Agent 工具 Condr：无 Electron，P2P 直连</a></span><span class="topic-stats">回复 15 · 收藏 8</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267040" data-tags="工具与项目|V2EX|开源|Android" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">V2Pal 开源客户端开启 Google Play 封闭测试</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
V2Pal 是一款作者称开源免费的 V2EX 客户端，现已开启 Google Play 封闭测试，也提供 iOS 版本和 Android APK。参与 Android 测试需先加入指定 Google 群组，再选择设备端或网页端测试入口。

### 关键要点
- 先加入[测试群组](https://groups.google.com/g/v2pal)，再通过 [Google Play 设备端](https://play.google.com/store/apps/details?id=com.lusitong.v2pal)或[网页端](https://play.google.com/apps/testing/com.lusitong.v2pal)参与测试。
- [源码与问题反馈](https://github.com/lusfern/v2pal)公开；Android 用户也可从 [Releases](https://github.com/lusfern/v2pal/releases)获取 APK。
- iOS 用户可在 App Store 搜索 V2Pal，或使用作者提供的国服 TestFlight。

### 评论补充
作者称已通过热更新加入已读标题变灰和消息跳转功能；一位用户确认能跳转到具体位置。另一位用户在旧补丁上仍无法查看对应回复，作者建议在设置中检查更新，称当时最新补丁为 `v1.11.0 (01a2a2ca)`。评论还指出 Bitwarden 自动填充可能不可用，是否为个例尚不确定；评论按热度排序则计划在下个版本加入。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267040" target="_blank" rel="noopener noreferrer">V2Pal 上架 Google Play 了 - 封闭测试中，求测试人员</a></span><span class="topic-stats">回复 15 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266977" data-tags="工具与项目|Git|开源|Rust" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">GitHalo：Rust 多仓 Git 客户端与性能实测</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
GitHalo 是基于 Rust 和 GPUI 的免费开源 Git 客户端，采用 Apache-2.0 协议。v0.10.15 提供 macOS、Windows 和 Linux 安装包；它调用本机 Git CLI，作者称现有 SSH、GPG、hooks 和 `includeIf` 配置无需重配。

### 关键要点
- 拖入父目录可发现嵌套仓库，支持查看领先或落后状态、批量 fetch、跨仓搜索提交，以及查看和同步预览 worktree。
- 支持图片拉帘对比和大 diff 视口虚拟化，适合需要同时管理多个仓库的场景。
- 作者在 Apple Silicon Mac、Git 2.50.1 下测试：100 个仓库标签页切回已访问仓库，绘制历史用时 7.1 ms；17,500 余行 diff 后台完整语法高亮约 52 ms。测试条件与复现命令见项目 README，性能数据尚无评论独立验证。
- 项目地址：https://github.com/chobitsX/githalo

### 评论补充
试用者认为 diff 窗口偏小、部分低风险操作的二次确认较繁琐。作者表示分栏可拖动并会保存布局，也计划优化确认流程；这些反馈不代表全部用户体验。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266977" target="_blank" rel="noopener noreferrer">用 Rust + GPUI 写了个开源多仓 Git 客户端 GitHalo：贴一份百仓切换和大 Diff 实测</a></span><span class="topic-stats">回复 5 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266800" data-tags="工具与项目|VPN|开源|EasyConnect" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">开源 EasyConnect 客户端：三平台支持与兼容性反馈</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[UnEasyConnect](https://nemoalex.github.io/UnEasyConnect/) 是一个开源的 EasyConnect 客户端，作者称提供桌面版和命令行版，支持三个平台。已有评论反馈 EasyConnect 的 tun 模式可用，但 aTrust 的部分验证方式仍有兼容问题。

### 关键要点

- 一名用户报告开启 TOTP 后连接失败，日志显示缺少 token authentication type；作者表示计划稍晚支持。
- 另一名用户的 aTrust 连接在点选验证码环节失败，日志显示不支持该验证码挑战；作者表示计划完善 aTrust 支持。上述计划是否完成，现有文本未证实。
- 一名 macOS 用户称，该桌面版整体占用 100 多 MB；其此前使用的 Docker 方案需启动 Docker 引擎，最低占用约 700～800 MB。这是个人使用反馈，非统一测试结果。

### 评论补充

有用户分享了另一种组网经验：在公司使用 Tailscale，通过 subnet router 共享网段，并称运行稳定。这是替代组网方案，不代表能直接替代所有企业 VPN 的认证功能。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266800" target="_blank" rel="noopener noreferrer">开源的 EasyConnect 客户端</a></span><span class="topic-stats">回复 35 · 收藏 28</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266896" data-tags="工具与项目|iOS|照片管理|AI" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">CuePhoto：AI 照片打标与系统相册搜索</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
CuePhoto 是一款 iOS 照片管理应用。开发者称，它可用 AI 为照片生成说明和关键词，写入系统相册元数据，供相册搜索并随照片导出；默认在设备本地识别，也可自填 API Key 使用云端模型。

### 关键要点
- 本地模型为 Qwen3-VL-2B，下载约 1.8 GB；支持批量或自动打标，也可编辑关键词和说明。
- 智能清理标记疑似无用截图、模糊照片和大视频，用户确认后才移入“最近删除”。
- 前 50 张免费写入，此后年付 3.99 美元或买断 9.99 美元。开发者称 1 月 1 日前可用 `CUEPHOTO3M` 兑换 3 个月 Pro，限未订阅过的 Apple ID；付费页显示自动续期的问题待修复。
- 作者标注需 iOS 27 或更高版本，暂未上架中国大陆区，系统要求及促销状态需自行核验。

### 评论补充
一名用户称 3 万多张照片预计需约 50 小时；另一名用户反馈通过 PC 上的 LM Studio 使用 Qwen3-VL-4B 效果不错，并发现系统相册删除文件后，智能清理列表仍可能保留记录。开发者表示将研究该问题，云端后台打标正在开发，多线程尚未确定。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266896" target="_blank" rel="noopener noreferrer">[iOS] 有迹 CuePhoto：AI 给照片打关键词，写进系统相册离线可搜，1 月 1 日前兑换码送 3 个月 Pro</a></span><span class="topic-stats">回复 9 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266877" data-tags="工具与项目|独立开发|生成式AI|应用推广" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">换发型应用上架曝光为零：开发成本与市场疑问</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者开发的换发型、换五官应用「水分月相机」上架后曝光量为零，目前主要在小米应用商店上线。作者自述研究相关方案近三年，最终借助 Gemini 用两周迭代出新方案；具体算法和效果未披露，市场需求也尚未验证。

### 关键要点
- 作者列出的支出包括：生成式算法备案中介费数千元、商标 450 元、软著代办 1000 元、公司注册每年 2000 元、收款账户 1000 元，以及服务器每月约 2000—3000 元。
- 作者提醒关注开源代码、模型和数据的商业许可，以及调用海外图像 API 的隐私合规问题；相关要求和成本需按具体方案核实，不能视为所有项目的统一门槛。
- 作者认为产品的下一步难点是推广，并担心 AI 发展缩短其优势期。

### 评论补充
有读者认为抖音滤镜或现有模型网页已能满足类似需求；作者则称自己的应用比预设滤镜更自由，但没有提供对比测试。读者还建议尝试小程序、iOS，并指出软著可以自行申请；作者计划先观察使用情况，再考虑扩展平台。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266877" target="_blank" rel="noopener noreferrer">做了个换发型换五官的 app 上架后曝光量为 0</a></span><span class="topic-stats">回复 103 · 收藏 18</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266842" data-tags="生活与消费|健身|时间管理|生活" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">上班族坚持健身：距离、训练时间与休息安排</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享坚持健身的经验：选择近的健身房，固定一个不易被打断的时段，同时不必执着于每周五练或连续打卡。其推荐的午间训练依赖较长午休，并非所有上班族都适用。

### 关键要点

- 作者建议健身房在 15 分钟内可达，以减少天气和通勤对训练的影响。
- 午间训练精神较充足，若临时有事，晚上仍可补练；但需安排吃饭、往返和洗澡。
- 将锻炼视为长期习惯，偶尔中断不必放弃。作者也提出用身材不满意感激励自己，但这可能带来焦虑。
- 作者关于饮食顺序、碳水和午后困倦的建议主要来自个人观点，文中没有提供验证依据。

### 评论补充

有评论者分享公司附近或楼下健身房方便坚持，也有人适合下班后或早晨训练。午休仅一小时的读者质疑午练时间不够；另有评论认为每周三至四练更易平衡生活与休息。选择能长期坚持的时间和频率，比照搬五练更贴合个人条件。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266842" target="_blank" rel="noopener noreferrer">普通上班族如何坚持一周五练？</a></span><span class="topic-stats">回复 86 · 收藏 12</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266873" data-tags="工具与项目|网络代理|抓包|Surge" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">Surge 与 Proxyman 同时分流和抓包的方案</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

同时需要规则分流和抓包调试时，不一定要寻找一体化工具：评论提供了通过代理链组合 Surge 与 Proxyman 的思路。主帖作者遇到的问题是，两者同时开启可能争抢系统代理，而 Surge 的抓包功能与 Proxyman 的分流能力均未满足其需求。

### 关键要点

- 一位 macOS 用户称，可通过 Surge 将自己 App 的流量分流到 Proxyman，并设置开关，在直连和送往 Proxyman 之间切换；主帖作者认可了这一思路。
- 另一种建议是为 Proxyman 设置上游代理，让流量先进入 Proxyman，再经代理转发。评论未提供具体配置步骤或复现结果。
- 也有评论提出虚拟网卡模式配合 Proxyman，或使用 Clash 加 Proxyman 的外部代理，但缺少实施细节。

### 评论补充

有开发者推荐自家的 Ghost Proxifier 与 Snagbox 组合，声称能解决问题；另一位开发者介绍了基于 Docker 的 Browser Workbench，并称容器流量可走 Surge。这些产品能力均未见独立验证，也不能据此确认完全覆盖主帖所需功能。市场规模小、维护复杂等解释只是评论者的判断。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266873" target="_blank" rel="noopener noreferrer">是我没找到，还是真的没有一款 Surge + Proxyman 的合体工具？</a></span><span class="topic-stats">回复 27 · 收藏 10</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267034" data-tags="工具与项目|代理工具|开源|Windows" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">Dart 客户端与 Fletch 内核：资源占用和基准测试</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开源了 Windows 代理客户端 [Dart](https://github.com/blakebill/dart) 和 Rust 内核 [Fletch](https://github.com/blakebill/fletch)，目标是降低后台资源占用。客户端从 Electron 改用 WinUI 3、C# 和 NativeAOT；作者称深度休眠时客户端约占 2 MB，内核在系统代理模式下约占 12–15 MB。

### 关键要点

- 客户端支持 Windows 10/11 的 x64 和 ARM64；Fletch 内核另支持 Linux。客户端暂不计划支持其他平台。
- TUN 默认使用 Rust 用户态协议栈 smoltcp；作者称 TUN 模式内存占用约为系统代理模式的两倍。
- 作者称规则文件通过 mmap 映射以减少内存占用，并实现了支持 QUIC/H3、H2 和 TCP splice 的 Halo 协议。
- Windows 同机基准中，VLESS + TLS + Vision 的 Fletch 单流约 1002 MB/s、四并发约 2794 MB/s；AnyTLS v2 吞吐则低于对比内核。测试脚本位于 Fletch 仓库。
- 作者指出 Windows 下部分 QUIC 对比结果受时钟粒度和 UDP 缓冲影响，Linux 表现不同；特殊订阅和边界网络环境仍可能不兼容。

以上性能和兼容性均为作者自述，提供的回复中没有独立测试结果；Smart v2 和配置文件直接编辑功能仍在开发或计划中。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267034" target="_blank" rel="noopener noreferrer">本来只想给代理换个壳，结果一路把自己卷成全栈自研？</a></span><span class="topic-stats">回复 5 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266819" data-tags="生活与消费|Mac|NAS|存储" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">Mac Studio 512GB 扩容：硬盘盒与 NAS 如何选择</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者的 Mac Studio 只有 512GB 存储，主要用于办公文件、照片和少量视频，希望扩容并备份。现有回复中，侧重本地扩容和运行速度的用户多推荐硬盘盒；需要多设备访问和备份管理时，NAS 也有支持者。两者可以组合使用，但都不应省略备份安排。

### 关键要点
- **硬盘盒**：适合长期连接电脑存放项目、模型等本地文件。有人同时拥有万兆 NAS，仍将 Git 项目和模型放在硬盘盒中。
- **NAS**：有用户通过 SMB 在局域网访问，认为千兆网络日常够用，但首次整理和传输文件较耗时；其每月另用硬盘同步重要照片。
- **具体搭配**：一位用户使用阿卡西斯带风扇雷电四硬盘盒，分别搭配致钛 7100 4TB 和三星 990 Pro 2TB，称使用体验接近原装硬盘；这只是个人体验，没有给出测速数据。

### 评论补充
对 NAS 是否省心存在分歧：有人认为常用功能易于开启，也有人提醒家庭服务和网络配置可能带来额外折腾。作者表示已有富余云盘空间，主要需求是办公，因而更倾向硬盘盒。帖子没有验证具体型号的长期温度、可靠性或 NAS 噪声。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266819" target="_blank" rel="noopener noreferrer">Mac Studio 512G 不够用，NAS 还是硬盘盒？越看越迷茫</a></span><span class="topic-stats">回复 33 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266942" data-tags="AI与开发|AI编程|UI设计|用户体验" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">如何用参考素材改善 AI 生成的 UI</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

针对 AI 生成的管理后台、官网、小程序和 App 界面缺乏美感的问题，讨论中较具体的方法是：收集满意的 UI/UX 素材，让 AI 复刻并积累为 Demo，再在新项目中指定参考风格。主帖认为仅安装 skill 效果有限；评论对其效果有不同体验。

### 关键要点

- 将选定的设计风格固定到项目中，并向 AI 提供对应参考内容，减少笼统要求“好看”带来的发散。
- 先复刻并收藏多个 Demo，后续让 AI 参考其中一个或多个的风格。
- 可尝试生成三到四套设计稿后人工挑选，或先生成低保真原型，再逐步修改。
- 一位评论者建议在提示词中排除紫色、墨绿色主题及副标题、文字说明；这只是个人偏好，不是通用标准。

### 评论补充

多位评论者推荐 Claude 或 Claude Design，但评分和效果均为个人体验，未提供对照测量。也有评论提到 Apple UI 规范 skill；具体项目、适用条件和效果尚未验证。主帖进一步询问符合国内审美的素材来源，现有回复未给出充分解答。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266942" target="_blank" rel="noopener noreferrer">[如何才能让 AI 做出好看的 UI]</a></span><span class="topic-stats">回复 18 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266810" data-tags="工具与项目|游戏字幕|iPadOS|音频识别" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">ViceFrequency：通过 iPad 麦克风显示 GTA 6 双语字幕</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

开发者介绍了 GTA 6 双语字幕应用 ViceFrequency：通过 iPad 麦克风收取游戏外放声音，匹配本地音频指纹和播放进度，显示电台节目、歌曲及警用通讯字幕，无需采集卡或连接主机。目前 iPadOS 版开放 TestFlight 测试。

### 关键要点

- 首次使用需下载识别资源包并授予麦克风权限；资源下载后，识别过程据作者介绍可本地离线完成，无需上传采集的音频。
- 离线电台对白样本测试中，首次成功匹配延迟约 750 毫秒；实际表现受音量、收音距离和环境噪声影响。
- 仅支持游戏声音外放，字幕覆盖范围取决于现有识别资源和翻译内容；支持调整布局和字号。
- [TestFlight 测试入口](https://testflight.apple.com/join/3f5DC64k)及 [GitHub 项目介绍](https://github.com/CedricChanning/ViceFrequency)由作者提供；识别效果尚无所给评论中的独立验证。

### 评论补充

作者称应用包含所有播客频道，测试后计划在大陆以外地区上架；该应用不计划支持 Android，已有独立的 Android 项目可供参考。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266810" target="_blank" rel="noopener noreferrer">不用采集卡，靠 iPad 的麦克风给 GTA 6 的电台配上中文字幕</a></span><span class="topic-stats">回复 7 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266986" data-tags="安全与风险|电视盒子|PCDN|网络安全" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">免费电视盒子疑占用家庭宽带，排查流量与限速</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者使用亲友转赠的“终身免费影视”电视盒子约半年后，家中网络出现严重卡顿。移动网络工程师上门检测称入口网络正常，并在得知更换盒子后怀疑盒子占用了带宽、对外转售网络。**但帖子没有提供盒子流量记录、断开后的对比结果或转售证据**，每天获利两三元也是工程师的说法，尚未得到验证。

### 关键要点

- 遇到来路不明、宣称影视资源终身免费的盒子，应留意其网络使用情况。
- 评论建议先在路由器中查看盒子的流量，确认是否存在异常上传，而不是仅凭网速慢就认定设备有问题。
- 评论还提示区分带宽被占满与疑似 PCDN 活动触发运营商限速；这些可能性在本案例中均未得到验证。

### 评论补充

有评论称部分设备可能通过 PCDN 利用家庭网络上传流量，也有评论提出家庭宽带代理等其他可能。但帖子未提供对该盒子的具体检测，不能据此确定其用途或责任。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266986" target="_blank" rel="noopener noreferrer">免费盒子装了半年，把我家宽带给卖了</a></span><span class="topic-stats">回复 7 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1267108" data-tags="工具与项目|AI编程|开源|远程访问" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">Magi Dock：支持多款 CLI Agent 的工作台</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[Magi Dock](https://github.com/SlassGear/magi-dock) 是作者自用后公开的 MIT 许可工作台，面向同时使用 Claude Code、Codex 和 Antigravity 的个人用户，以 workspace 而非单个 Git 仓库组织会话。项目提供源码，但帖内没有安装步骤或独立测试结果。

### 关键要点
- 保留 CLI 的 `/` 命令、`$skill` 等使用习惯；会话记录仍在原生 CLI 目录，可复制 `--resume` 回终端继续。
- 支持网页、多媒体和代码预览；作者称主程序日常内存约 50 MB，未提供测量方法。
- 可选的 Moss、助手和 Wiki 使用本地 Git 仓库管理；机器专属配置放在 `shared/machines/ .md`。
- 定时任务先运行脚本筛选变化，仅在需要时调用 Agent；外部邮件或网页内容可设置人工预览、批准后再提交。
- 远程访问默认拒绝其他设备，作者建议使用 Tailscale 或带鉴权的反向代理、隧道，不要直接暴露公网。该工具定位单人本机使用，不是团队托管平台。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1267108" target="_blank" rel="noopener noreferrer">分享一个自用 Agent 工作台，支持原生的御三家 CLI，极简&amp;极低资源占用，支持远程，说话好听，不教你做事</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>
