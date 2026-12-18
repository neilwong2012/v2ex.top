---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-17"
date: 2026-12-17 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-17
generated_at: "2026-12-18 09:28:35"
summary: "昨日主题 251 个，过滤 151 个，OpenAI 分析 100 个，保留高价值内容 18 个。"
count_all: 251
count_excluded: 151
count_included: 100
count_high_signal: 0
count_valuable: 18
report_url: "/2026/12/17/"
data_url: "/data/2026-12-17.json"
---

# V2EX 2026-12-17 昨日新帖报告

<details class="topic-card" data-topic-id="1265412" data-tags="工具与项目|模拟器|开源|ARM" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">开源 x86 模拟器 r86：支持 Apple Watch 运行 Windows 98</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[r86](https://github.com/tcchen2026/r86) 是一个 Rust 开源 x86 模拟器。作者称其采用直接指令翻译，并在 Apple Watch S9 上通过解释器运行 Windows 98；目前仅支持 **32 位 x86**，不支持 x64。

### 关键要点

- 项目为 ARM64、ARM32、RISC-V、Thumb-2 等目标提供直接翻译后端；冷代码先解释执行，达到热度阈值后再翻译。
- 作者报告，在 RPi5 上启动 ReactOS LiveCD，r86 用时 22 秒，QEMU 用时 78 秒；另称 ARM64 JIT 性能最高提升约 2.5 倍，但未给出完整测试条件。
- 作者称 M5 Air 可在约 10 秒内进入 Windows 7，实测支持 Windows 3.1、98、2000、XP 和 7；Windows 10 尚未支持。
- 项目提供 macOS 和 Windows on ARM 预构建版本，watchOS、iOS 等版本需自行编译。

### 评论补充

作者表示设备模型参考了 v86 和 tiny386，尤其是旧版 Windows 兼容部分。一位读者称已在麒麟 9000C 的统信 Linux 上运行，并用约 10 分钟安装克隆 ISO；这属于单次使用反馈，不能代表其他设备的性能。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265412" target="_blank" rel="noopener noreferrer">超高性能的开源 x86 模拟器，可在 Apple Watch 上运行 Windows 98</a></span><span class="topic-stats">回复 23 · 收藏 32</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265340" data-tags="生活与消费|Apple礼品卡|跨境支付|程序员" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">Apple 礼品卡缺货后的官方购买渠道与支付经验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
支付宝小程序及 Pockyt Shop 的礼品卡被指全部缺货，发帖者询问其他正规购买渠道；缺货是否由 Apple 风控导致，现有文本没有独立证据。评论者主要推荐从 Apple 官网购买，也有人提到美国亚马逊。

### 关键要点
- [Apple 礼品卡官网](https://www.apple.com/shop/gift-cards)可作为购买入口。评论者分别自述使用招行银联信用卡和招行万事达卡付款成功；也有人建议使用 Visa 卡。
- 一位评论者介绍：国区 Apple Pay 绑定 Visa，在 Apple Store 切换至美国区域购买，再用兑换码到美区 App Store 兑换；该流程未见其他回复验证。
- 购买体验存在差异：有人称不登录即可购买，另一人不登录时遇到页面无法找到、登录时则一直转圈。

### 评论补充
金额可能影响交易结果：一位用户称购买 10 或 20 美元可成功、200 美元总被风控；另一位称近期两次购买 100 美元均成功。这些都是个人经历，不能保证其他卡片或账户适用。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265340" target="_blank" rel="noopener noreferrer">支付宝小程序礼品卡和 Pockyt Shop 全部缺货了，原因是 Apple 风控，现在还有什么正规渠道可以购买吗</a></span><span class="topic-stats">回复 34 · 收藏 20</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265331" data-tags="经验与教程|Cloudflare|无服务器|AI视频" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">Cloudflare 无服务器 AI 视频项目的任务与积分设计</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者分享了一个 AI 视频生成副业项目，整站使用 TanStack Start、Cloudflare Workers、D1 和 R2，无自有服务器。重点是处理耗时生成任务、并发积分扣减和视频存储；这些方案来自作者自述，未提供代码或独立验证。

### 关键要点

- **长任务收尾**：将任务存为状态机，由供应商回调、页面轮询和每分钟执行的 cron 三路推进；用短锁避免同时处理，回调丢失时也可收尾。
- **积分并发**：预先计算扣减明细后用 `db.batch` 一次提交，通过 `CHECK (remaining ＞= 0)` 约束余额；并发冲突时回滚重试。流水表以 `UNIQUE(type, ref_key)` 防止同一任务重复扣款或退款。
- **视频存储**：作者称 R2 不收出口流量费；上传使用预签名地址直传 R2，不经过 Worker，视频需支持 Range 才能在 Safari 中拖动进度条。

### 评论补充

有读者质疑定价偏高。作者表示未来计划聚合多个厂商的模型，并称 Stripe 可由个人申请，提到了护照和香港结算账户；其当前项目使用公司账户，也申请了个人账户。评论未说明完整申请条件或结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265331" target="_blank" rel="noopener noreferrer">怕被 AI 取代，搞了个副业：用 Cloudflare 全家桶做了个 AI 项目</a></span><span class="topic-stats">回复 30 · 收藏 10</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265458" data-tags="工具与项目|B站|开源|Rust" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">GiliGili：基于 Rust 和 GPUI 的开源 B 站桌面客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
GiliGili 是作者开发的第三方 B 站桌面客户端，基于 Rust 和 GPUI，采用 MIT 协议开源，支持 macOS、Windows 和 Linux，并提供预编译安装包。[项目地址](https://github.com/mengdehong/GiliGili)

### 关键要点
- 支持视频、番剧、直播、弹幕、字幕和画中画；可分别指定推荐、搜索和观看记录使用的账号。
- 提供推荐过滤、关键词屏蔽、无痕播放，以及主题、字体和布局自定义。
- 作者公布的基准测试中，GiliGili 0.1.18 在 1080p 播放时占用 CPU 8.52%、内存 215.16 MB，低于所列官方客户端、PiliPlus 和 Chrome 网页端数据；但帖中未说明测试环境及方法，结果仍需独立验证。

### 评论补充
一位用户反馈弹幕屏蔽词似乎未同步，作者表示计划修复，实际修复情况未见验证。作者称 GPUI 暂不支持安卓，项目目前也没有 TV 版，短期内无开发计划。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265458" target="_blank" rel="noopener noreferrer">用 Rust、GPUI 写了一个 B 站桌面客户端</a></span><span class="topic-stats">回复 58 · 收藏 27</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265343" data-tags="经验与教程|软件开发|调试|AI编程" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">没有 AI 辅助时，程序员如何写代码和解决问题</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

对于习惯 AI 写代码的开发者，评论提供了一套不依赖 AI 的工作思路：先理解需求并自行设计逻辑，遇到障碍时查文档、搜索类似方案，再通过编译、测试和调试验证。评论者认为，通用方案可以借助资料，但业务相关的取舍仍需自己判断。

### 关键要点

- **设计与协作**：与同事在白板上梳理逻辑、流程图和数据表字段；也可以结对检查问题。
- **查找方案**：查询 API 和官方文档，在 Google、Stack Overflow、GitHub 等处寻找示例，按需求修改；必要时查看底层代码或使用外部依赖。
- **验证与调试**：一位评论者分享的流程是编写逻辑和单元测试、编译并排错、运行测试，用 GDB 或 LLDB 调试，再做端到端验证并提交 PR 等待评审。
- **积累知识**：先学习到入门程度，遇到问题查资料，将有用的方法记住或记录下来，供下次查阅。

### 评论补充

有评论者称，过去一个包含 20～30 个页面的大模块，从调研到验证可能需要一两个月。这只是个人工作经历，不能直接代表所有团队的开发节奏；评论中的方法也未附完整复现案例。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265343" target="_blank" rel="noopener noreferrer">想知道以前古法编程大家在公司是怎么写代码的？</a></span><span class="topic-stats">回复 141 · 收藏 27</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265430" data-tags="工具与项目|容器|NAS|开源" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">飞牛 OS 容器化项目：无需虚拟机运行 NAS 应用</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[fnOS-Container-Edition](https://github.com/100pangci/fnOS-Container-Edition) 是一个技术预览项目，尝试在其他 Linux 发行版的容器中运行飞牛 OS 用户空间和应用生态。作者称，通过用户态兼容层将部分私有文件系统及权限语义转换为标准 Linux 操作，无需 QEMU、KVM 或飞牛私有内核模块。

### 关键要点

- 测试环境为 Fedora 45、Rootless Podman 6.2.1、SELinux Enforcing、fnOS 1.2.1202 和 XFS。
- 作者称已实机验证 Web 桌面、应用中心、音乐播放、相册索引、影视原画播放、SMB 和 WebDAV 读写，以及重启后的数据持久化。
- 项目采用 MPL-2.0 协议，不分发飞牛专有二进制文件或镜像；使用者需自行获取官方 ISO 并构建 OCI 镜像。
- 硬件转码、NFS、局域网共享及部分应用安装场景尚未完成验证，作者暂不建议用于存放重要数据。

### 评论补充

有人询问能否在群晖上使用；作者认为可能可行，但尚未测试，需要自行构建镜像并传入。现有回复没有提供独立复现结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265430" target="_blank" rel="noopener noreferrer">[开源] 我把飞牛 OS 塞进了容器，不需要虚拟机原生运行，影视、相册、音乐已跑通</a></span><span class="topic-stats">回复 7 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265569" data-tags="工具与项目|Obsidian|Markdown|图片导出" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">Obsidian 插件 Xiaozhitiao：选区与笔记导出图片</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开发了 Obsidian 桌面插件 [Xiaozhitiao](https://github.com/yuanfoudev/obsidian-xiaozhitiao)，可将选中的笔记内容重新排版为图片并粘贴分享，也支持整篇导出为长图或分页图片。文字测量、断行、分页和绘制使用共享代码，另有[手机端与 CLI 项目](https://github.com/yuanfoudev/xiaozhitiao)。

### 关键要点

- 标题、列表、引用和普通 Markdown 表格可按图卡重新排版，笔记在本地处理。
- 0.5.5 已上架 Obsidian 社区插件市场；据作者更新，该版支持导出笔记库中的 PNG、JPEG 和静态 WebP，分页时图片等比缩放且整张放在同一页。
- 网络图片仍以占位符显示，不请求外部地址；复杂公式和 HTML 不能保证还原。

### 评论补充

作者在 Mac 上测试了跨段多选：编辑模式下先选一段，再按住 Option 拖选其他段落；选错时按住 Option 单击该段高亮可取消，同时保留其他选区。最后右键选择「导出选中内容为图片」，插件会按原文顺序拼接选区。该操作及效果来自作者自述，未见独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265569" target="_blank" rel="noopener noreferrer">[分享创造] 两年前提的 Obsidian 需求，后来我把自己的便签排版也做成了插件</a></span><span class="topic-stats">回复 1 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265494" data-tags="AI与开发|AI字幕|日语|语音识别" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">Gemini 生成日语双语字幕的效果与时间轴限制</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者使用 Gemini 4 Neon 提取本地视频音轨并生成日中双语字幕，同时允许模型参考画面、联网查询和已有日语字幕文本，但不参考其时间轴。测试显示，配音清晰的动漫效果较好；多人对话和背景噪声仍容易导致遗漏或时间轴偏移。

### 关键要点
- 日剧测试使用 Medium：10 集、每集约 45 分钟，耗时 30 多分钟；作者对照日语字幕估计准确率约 96%，复杂场景的时间轴偏移难以通过 Agent 二次修复。
- 动漫测试使用 High：12 集、每集约 23 分钟，耗时 40 分钟；有日语参考文本、无参考时间轴，作者称准确率为 99.73%，时间轴体感准确。
- 两次测试各消耗 Gemini Ultra 20X 套餐约 13% 的 5 小时额度。准确率均为作者自述，未说明具体统计方法；提供参考文本也限制了结果向无参考字幕场景推广。

### 评论补充
一位字幕工具开发者建议拆分流程：本地使用 Whisper 听写和打轴，再用云端专门翻译模型翻译，以降低长视频成本，但认为语境细节可能不如 Gemini。作者则表示，日语在没有参考文本或时间轴时，本地模型效果仍不太好。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265494" target="_blank" rel="noopener noreferrer">AI 日语字幕的质量感觉快到可用的阶段</a></span><span class="topic-stats">回复 3 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265549" data-tags="工具与项目|AI 编程|浏览器扩展|用户脚本" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">Mearl 推出 agent-monkey：用 Agent 编写和调试油猴脚本</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Mearl 作者开源了 agent-monkey Skill，试图让 Agent 结合真实网页 DOM 编写、试跑和修复兼容 Tampermonkey 的用户脚本。作者称，工具可复用浏览器登录态，并通过 `chrome.userScripts` 支持 `document-start` 和 MAIN world。

### 关键要点
- 支持常见 `.user.js` 元数据、部分 GM API、依赖缓存与 SRI 校验，以及 Tampermonkey 备份导入导出。
- 提供脚本校验、创建、更新、试跑、日志和存储等命令；写入使用 revision 乐观锁，删除进入回收站。
- 作者称，MAIN world、跨域请求等高危能力须在扩展工具箱中由用户手动批准。
- 需要 Chrome 135+，并在扩展详情页开启“允许用户脚本”。安装 Mearl 后可执行 `npx @mearl/setup plugin install mearlhq/mearl --skill agent-monkey --yes`。
- 作者自述曾用该工具修复知乎布局脚本，并通过提前隐藏左栏缓解首屏闪烁；兼容性和效果尚无评论或独立验证。

项目及安装说明见 [GitHub 仓库](https://github.com/mearlhq/mearl)。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265549" target="_blank" rel="noopener noreferrer">给 Mearl 做了个「AI 油猴」Skill：让 Agent 看完网页 DOM 直接帮你写、试跑和修 Tampermonkey 脚本</a></span><span class="topic-stats">回复 0 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265396" data-tags="工具与项目|macOS|开源|系统清理" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">Sweep：开源 macOS 清理工具与安全清理流程</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

Sweep 是作者开发的 MIT 开源 macOS 清理工具，目前为 v0.5.0，支持 Apple 芯片和 Intel。作者称发布包经过 Developer ID 签名和 Apple 公证；工具没有遥测，也不进行后台自动扫描。

### 关键要点

- 扫描只读取文件，结果默认不勾选，并标明各项来源和清理理由。
- 移入废纸篓前检查路径、符号链接、文件身份、大小和修改时间；有变化或无法确认的项目会跳过，已移入的文件可在 Finder 中恢复。
- 支持浏览器、应用及 Xcode 缓存清理，也将 AI 开发工具的会话、模型和项目产物分开列出；另有空间分析、重复文件、应用卸载和保护清单等功能。
- 不提供恶意软件检测或浏览器历史清理。[GitHub 项目地址](https://github.com/amlun/sweep)。上述功能和安全机制主要来自作者自述。

### 评论补充

有用户希望增加卸载软件后的配置残留清理；作者表示计划逐个软件人工核实并增加规则，尚未说明完成时间。另有用户建议增加默认打开方式管理和应用标签。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265396" target="_blank" rel="noopener noreferrer">Sweep：开源的 macOS 清理工具，扫描只读，确认后才移入废纸篓</a></span><span class="topic-stats">回复 5 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265468" data-tags="工具与项目|网站部署|云服务器|Cloudflare" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">免备案网站部署：海外服务器与 Cloudflare 方案比较</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者计划部署面向其他用户的网站，需求约为 4H8G，希望兼顾免备案和国内访问速度。其测试中，洛杉矶服务器延迟约 100–200ms，海外服务器加 Cloudflare 为 200–500ms，Cloudflare Pages 加 Workers 为 500ms–1s；测试条件未说明，不能直接推广到其他线路。

### 关键要点

- 作者收集的腾讯云首尔、UCloud 香港方案均为 2H4G，分别标价 199 元/年、140 元/年起，低于其计算配置需求；CloudCone 洛杉矶 8H8G 方案标价 87 美元/年。价格和供应情况需自行核实。
- 香港或海外服务器是评论中提到的免备案部署选择；作者暂未采用香港入口转发至国内服务器的方案，原因是听说可能被拦截，未提供验证。
- 一位评论者建议轻量网站使用 Workers 加 IP 优选，另一位则认为香港直连比经 Cloudflare 更快；均未提供可复现测试。

### 评论补充

有用户称 2024—2025 年腾讯云首尔对国内三网及日本客户访问较流畅，但没有最新数据。另有评论建议面向国内开展业务时考虑备案与合规风险；腾讯云 EdgeOne 可供比较，但评论称未备案域名只能使用大陆以外地区加速。相关效果和条件需在选购前核实。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265468" target="_blank" rel="noopener noreferrer">关于免备案部署网站方式咨询</a></span><span class="topic-stats">回复 33 · 收藏 10</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265519" data-tags="生活与消费|家庭摄像头|隐私|本地存储" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">家庭摄像头如何禁用云服务并本地存档</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

家庭摄像头要实现数据私有化，讨论中提出的方向是：选择支持局域网接入的摄像头，将录像保存到本地设备，并通过网络规则禁止摄像头访问外网。具体兼容性需按型号验证。

### 关键要点

- 有评论建议选用支持 **ONVIF** 的摄像头，搭配 NVR；也有人提到小米摄像头可连接局域网 NAS 或使用 SD 卡保存。
- 一位用户自述使用 TP 摄像头搭配 Frigate，通过独立 VLAN 和防火墙规则禁外网，另装了 Google Coral M.2 Edge TPU；其表示 Frigate 免费功能够用，TPU 也非必需。
- 本地存储不等于已禁止厂商联网；禁外网后仍需确认局域网访问和录像功能是否正常。

### 评论补充

另一位用户称，自己 2021 年购买的萤石 C4W 可封禁外网，并通过 VPN 和海康 `ivms-4500` 跨网段访问；其对较新产品的兼容性描述部分来自传闻，不能推广到所有型号。评论还提到存储卡易损坏、硬盘需要另备，均应结合实际设备考虑。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265519" target="_blank" rel="noopener noreferrer">家庭摄像头，怎么私有化数据呢？</a></span><span class="topic-stats">回复 12 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265330" data-tags="AI与开发|ESP32|语音唤醒|语音数据集" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">ESP32-S3 自定义唤醒词的真人语料获取</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者希望为 ESP32-S3 的特定唤醒词获取真人语料：目前已用 TTS 生成约 8 小时正负样本并混入环境音，但只收集到 10 个真人样本。作者自述冻结官方网络的前几层特征提取参数、训练后续层后，TTS 测试效果可以，真人测试结果为 66%；该数字的指标定义和测试条件未说明。

### 关键要点
- 特定唤醒词需要对应的真人正样本；可考虑通过兼职群组织多人录制，覆盖不同口音和录音条件。
- 有评论建议查看[乐鑫唤醒词定制及语料要求文档](https://docs.espressif.com/projects/esp-sr/zh_CN/latest/wake_word_engine/ESP_Wake_Words_Customization.html#corpus-requirement)，并咨询付费语料。
- AISHELL、Common Voice 等数据集可作为普通真人语音来源，但作者指出，其未必包含所需的特定唤醒词。

### 评论补充
一条 AI 生成的回复建议保留少量真人样本做验证，并关注手机与目标设备的录音差异；其报价、效果和采集规模均未获独立验证。另一位评论者根据个人经验提醒，TTS 与真人语音特征可能存在差异。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265330" target="_blank" rel="noopener noreferrer">想在 ESP32S3 上训练语音唤醒词，哪里可获得真人语料呢</a></span><span class="topic-stats">回复 20 · 收藏 7</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265361" data-tags="工具与项目|macOS|截图|开源" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">开源 macOS 截图录屏工具 myShot v1.0</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
myShot 是作者用 Swift 开发的开源 macOS 截图、录屏工具，支持 macOS 13+，推荐 14+。作者称截图、OCR 和自动打码等操作在本机完成，检查更新默认关闭；这些隐私及功能声明尚无评论独立验证。

### 关键要点
- 可从 [Releases](https://github.com/xmllein/myShot/releases) 下载 DMG，或执行 `brew tap xmllein/myshot https://github.com/xmllein/myShot` 后运行 `brew install --cask myshot`。
- 截图支持多显示器、窗口吸附、标注二次编辑和滚动拼接；按 `I` 可尝试自动模糊邮箱、手机号及部分令牌等信息，结果支持撤销和微调。
- 录屏支持 MP4、MOV、GIF，以及系统声音和麦克风混音；另有本地 OCR、二维码识别、贴图和截图历史。
- 项目采用 MIT / Apache-2.0 双协议。作者称安装包已签名并公证，体积约 1–3 MB。

### 评论补充
一位读者建议调整菜单栏图标色彩，作者回复称已在 v1.0.5 中改进；现有回复未提供实际使用效果验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265361" target="_blank" rel="noopener noreferrer">[开源] myShot v1.0：100% 原生 Swift 构建的 macOS 截图录屏全家桶（默认不联网，支持 Homebrew）</a></span><span class="topic-stats">回复 3 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265469" data-tags="工具与项目|远程桌面|macOS|开源" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">CorgiDesk：连接 macOS 屏幕共享的 Windows 客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[CorgiDesk](https://github.com/chenhm26/CorgiDesk) 是作者为从 Windows 远程控制 Mac 开发的开源客户端，直接连接 macOS 自带的屏幕共享，无需在 Mac 安装软件或注册新账号。首次公开预览版为 `v0.10.0-beta.6`，Windows x64 免安装包约 2 MB。

### 关键要点
- Mac 端在「系统设置 → 通用 → 共享」开启屏幕共享并允许账号访问；Windows 端运行程序，填写 Mac 地址、短用户名和密码，选择「均衡」模式连接。
- 左 Ctrl 默认对应 Mac 的 Command。连接后可在顶栏开启原生剪贴板共享，支持文字、图片和文件夹双向传输；该功能默认关闭，断开后自动关闭。
- 程序不保存密码；地址和用户名默认不记，仅在用户勾选后加密保存在本机。
- EXE 暂无 Windows 数字签名，客户端无法核验 Mac 身份；作者建议仅在可信内网或已验证对端的 VPN 中使用，登录前核对地址。
- 作者目前只在一台 Mac 上测试过标准模式，包括桌面显示、键鼠、剪贴板开关及双向文字复制；其他机型兼容性和文件传输效果仍待更多验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265469" target="_blank" rel="noopener noreferrer">为了从 Windows 远程控制新买的 M6 Mac mini，我用 AI 搓了个开源客户端</a></span><span class="topic-stats">回复 1 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265513" data-tags="工具与项目|NAS|视频播放器|开源" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">AIxPlayer：支持 NAS 的开源短视频滑动播放器</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
AIxPlayer 是基于 Flutter 和 libmpv 的开源、离线优先播放器，面向手机本地及局域网 NAS 视频，采用竖屏滑动播放方式。项目使用 GPL-3.0 许可证；作者发布了 v0.1.2 Android arm64-v8a APK，并提供 SHA-256 校验。项目地址：[GitHub](https://github.com/youppos/AIxPlayer)。

### 关键要点
- 支持 SMB v2/v3、WebDAV 和 M3U/JSON 订阅源。作者通过绑定本地随机端口、使用 Token 校验的 HTTP Range 代理改善 SMB 拖动体验。
- 播放器最多维护前、中、后三个实例，窗口外释放解码器，并预缓冲下一条视频首帧。
- 作者称应用无广告和遥测，凭据使用系统 Keystore/Keychain；支持后台模糊遮罩、指纹或 PIN 解锁，Android 开启防截屏。
- 另有视频嗅探、断点续传、重复文件清理及可选 AI 标记；AI 支持 Ollama、LM Studio 和 Google AI Studio。

### 评论补充
一位用户反馈 WebDAV 似乎只能扫描三层目录，第五层文件未被发现；目前仅有单条反馈，尚无确认或解决方案。功能和性能描述主要来自作者自述。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265513" target="_blank" rel="noopener noreferrer">开源了一个本地与局域网 NAS 短视频滑动播放器 AIxPlayer（Flutter + libmpv），无广防社死</a></span><span class="topic-stats">回复 3 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265475" data-tags="工具与项目|AI 编程|MCP|开源" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">dsh-quest：多 Agent 分工与自动门控工作流</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

dsh-quest 是作者开源的 MCP 任务工作流工具，面向长任务中的后台执行、分工审核、失败定位和人工决策。作者称其支持 Claude Code、Codex、Cursor 等 MCP 客户端，本体不依赖模型；项目处于早期，效果尚缺独立验证。

### 关键要点

- 用 `quest_run` 执行单条命令并设置成功判据；用 `quest_plan` 编排 DAG，通过 `after` 指定依赖、`when` 设置条件分支。
- 节点可设 `manual: true` 等待人工放行；`auto_fix` 可在预算内尝试最小修复，无法修复则停止。`watch_rules` 可监控 NaN、OOM 等情况。
- 协调者负责派单，独立 Reviewer 只读审核，Worker 执行任务；方向、预算和对外发布等决策交由用户确认。
- 作者称工具提供机器判定、操作门禁、回执与追加式账本，并记录解释器版本和 Git HEAD。可通过 `npx dsh-quest-service install` 安装，代码见 [GitHub](https://github.com/AmanoTooko/dsh-quest)。

### 评论补充

一位评论者分享，将编写与只读审核分到不同上下文后，个人使用中误报和漏改减少；同时提醒应限制人工门控和自动修复的预算，避免长时间运行导致 token 成本失控。这些效果尚无具体测量数据。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265475" target="_blank" rel="noopener noreferrer">多 agent 分工的自动门控工作流</a></span><span class="topic-stats">回复 2 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265503" data-tags="AI与开发|AI编程|ChatGPT|软件工程" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">ChatGPT 生成 Spring Boot 项目的规范与代码质量问题</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者订阅 ChatGPT 20 美元套餐后，自述使用 GPT-6.3 Astra 的高推理强度从零生成 Spring Boot 项目。初版将业务逻辑和数据库操作集中在 controller；在 `AGENTS.md` 中补充 MVC 要求后，分层有所改善，但字段注释、getter/setter 及创建和更新时间等仍有遗漏。单独指出注释问题后，模型只修改了这一项。

### 关键要点
- 可以提供一两个符合团队风格的业务类，明确实体校验、service 分层、mapper 写法及注释粒度，让模型参考。
- 也可提供现有项目或 Java 规范，让模型整理行为规范，再由人确认和微调；随着开发积累业务知识、踩坑和决策记录。
- 先审查并调整计划，再分功能实现；配合人工 review 和 linter 检查代码。

### 评论补充
有评论认为持续审查和返工可能抵消效率收益，也有人表示没有遇到类似结构问题。上述方法是评论建议，帖子未提供对照测试或复现结果；模型名称及具体效果亦仅有作者自述。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265503" target="_blank" rel="noopener noreferrer">ChatGPT 怎么感觉没有我想象中的那么好？还是我使用方式不对？</a></span><span class="topic-stats">回复 21 · 收藏 4</span></p>

</div>

</details>
