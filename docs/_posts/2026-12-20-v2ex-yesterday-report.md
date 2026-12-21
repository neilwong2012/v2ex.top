---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-20"
date: 2026-12-20 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-20
generated_at: "2026-12-21 09:07:52"
summary: "昨日主题 135 个，过滤 53 个，OpenAI 分析 82 个，保留高价值内容 18 个。"
count_all: 135
count_excluded: 53
count_included: 82
count_high_signal: 0
count_valuable: 18
report_url: "/2026/12/20/"
data_url: "/data/2026-12-20.json"
---

# V2EX 2026-12-20 昨日新帖报告

<details class="topic-card" data-topic-id="1266032" data-tags="工具与项目|Google Drive|云存储|开源" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">Hollow：利用 Google Drive 空间挂载云盘</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Hollow 是作者用 Go 编写的开源工具，尝试将 Google Drive 空间作为电脑的扩展存储，适用于大量小文件的云端保存。项目支持 macOS、Linux 和 Windows，提供云盘挂载、单向快照备份及多设备双向同步。仓库：[wspl/hollow](https://github.com/wspl/hollow)。

### 关键要点
- 目录树、文件属性和块索引保存在本地 SQLite WAL；写入先落本地，再聚合成 16–64 MiB 数据包上传，以减少小文件请求。
- 大文件按 64 KiB 加密帧切分，随机读取使用 HTTP Range；另有内存和 SSD 两级缓存，以及加密元数据快照。
- 作者在模拟 800 ms 延迟、100 Mbps 带宽的环境下测试：上传 200 个 64 KiB 文件，Hollow 耗时 5.61 秒，rclone+crypt 为 24.28 秒。结果来自作者测试，未见独立验证。
- 作者称已将约 55 GiB、113 万个小文件迁入生产挂载，观察 10 小时无报错后删除本地副本；这不等于长期可靠性已获验证。

### 评论补充
作者称该案例的元数据丢失后需下载约 400 MB 元数据；完整数据恢复时间取决于带宽和文件大小。对于订阅失效后的数据，作者称仍可保留但无法继续上传，并提醒 Google Drive 空间满后可能影响 Gmail 收信，相关规则需另行核实。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266032" target="_blank" rel="noopener noreferrer">为了充分利用 Gemini Ultra 订阅，做了个工具利用 Google Drive 给电脑扩容 30T 的磁盘空间，性能极其强悍</a></span><span class="topic-stats">回复 18 · 收藏 22</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266095" data-tags="工具与项目|本地大模型|推理优化|开源" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">12GB 3080 Ti 上优化 Qwen 推理至约 50 tok/s</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者自述在 R9 5900X、128GB DDR4 和 12GB RTX 3080 Ti 上，使用自研开源引擎 Pedal 运行 83.62GB 的 Qwen3.8 Flash Next IQ3_S。逐题平均速度从 Strata 原版的 33.35 提升至 50.83 tok/s，整组合并为 48.63 tok/s；11,523 个输出位置逐 token 一致，未删专家或降低精度。结果尚无独立验证。

### 关键要点
- **减少线程**：作者将工作线程从 10 降至 4，配合自动分工和独立搬运流，解码达到 39.19 tok/s；其解释是 4 个满载 AVX2 线程已吃满双通道 DDR4 带宽。
- **批量验证**：使用 4 位置 MTP 验证及 0.55 的 PCIe 分工，使一次专家权重读取可核对最多 4 个 token，达到 47.22 tok/s。
- **复用优于预取**：跨层专家预取发起命中率虽为 88.61%，按总 PCIe 需求计算的覆盖率仅 12.18%；每层设置 6 个精确复用槽，占用 562 MiB 显存，以减少搬运。
- **控制测试负载**：桌面负载曾使新旧程序同时降速，作者随后采用同机、同负载、ABAB 交替冷启动比较。
- **许可边界**：作者称公开版本基于 MIT 许可代码，较新非商业许可版本仅作本机参照。[Pedal 仓库](https://github.com/xinbs/pedal-infer)提供源码。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266095" target="_blank" rel="noopener noreferrer">12GB 显存的 3080 Ti，Qwen3.8 从 33 提到 50 tok/s：自研引擎 Pedal 实战</a></span><span class="topic-stats">回复 0 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266012" data-tags="AI与开发|Prompt Cache|AI编程|开源" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">agy Prompt Cache 失效时间实测与防护工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分析一个月内 137 个本地会话库、6,306 次模型调用，发现缓存失效不像固定的两小时到期，但**失效率随闲置时间上升，且不同本机结果差异很大**。作者以 `cache_read / prev_ctx ＜ 0.5` 定义 Miss，过滤短会话、切模型、压缩等情况后得到 5,762 组相邻调用，主要涉及 Gemini 4 Neon。

### 关键要点
- 作者样本中，闲置 30～69 分钟的 Miss 率为 18.4%，70～179 分钟约为 70%；较长间隔的样本较少，不能据此认定统一过期时间。
- 含 mp4 会话的短间隔突发失效率为 4.14%，纯文本为 1.28%；作者建议将视频处理与大型代码会话分开，但这只是相关性观察。
- 作者估算新建窗口需重新读取约 35k～50k 个未缓存 token，不宜仅为担心失效就频繁重开。
- 开源工具 [agy-cache-guard](https://github.com/picasso250/agy-cache-guard) 利用 Hook 在发送前按上下文大小和闲置时间提醒；弹窗及无头进程检测目前按 Windows 编写。

### 评论补充
一位评论者称其本机 8～10 分钟 Miss 率已达 65.5%，新窗口冷启动成本中位数约 15,535 token，且媒体影响不明显。因此工具默认阈值和重开成本应结合本机数据调整；差异原因尚未证实。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266012" target="_blank" rel="noopener noreferrer">调查了 agy 的 Prompt Cache 过期时间</a></span><span class="topic-stats">回复 3 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265990" data-tags="工具与项目|离线同步|Rust|开源" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">Stow 开源 Rust 同步引擎：离线冲突与后续修改路由</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Stow 开源了 Rust 同步引擎，作者重点解决离线冲突后的修改路由：设备尚不知道任务已产生冲突副本时，仍可能用原任务 ID 提交修改；如果直接按 ID 更新，修改可能落到错误的版本。

### 关键要点
- 每次保存备注时记录完整文本及编辑所基于的版本；不同位置的修改可按行进行三方合并。
- 出现冲突后，引擎沿版本历史查找修改所属分支，将后续修改送到对应副本。副本 ID 由原任务 ID 和首次分叉的写入标记推导，使设备可独立算出相同结果。
- 作者考察了 Automerge、Yrs 和 Loro；以 Automerge 为例，即使通过 `get_all()` 取得并发值，如何创建可独立编辑的任务及路由后续修改仍需应用决定。
- 仓库包含引擎、任务模型和可自架的 SQLite relay；合并在设备端完成，relay 负责存储和转发。可用 `cargo run --locked -p stow-engine --example notes` 运行双设备示例。

作者提供了[三设备测试用例](https://github.com/dreamfliper/stow-engine/blob/main/conformance/sync/sp10-redirect-unaware-device-continues.json)供核对；文中没有独立运行验证或性能数据。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265990" target="_blank" rel="noopener noreferrer">开源了 Stow 的 Rust 同步引擎，聊聊为什么自己写了离线合并逻辑</a></span><span class="topic-stats">回复 1 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265991" data-tags="工具与项目|AI编程|开源|终端" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">Herdr 开源插件：跨机器管理 Agent 与终端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者开源了 [Herdr Ultimate Sidebar](https://github.com/jwu/herdr-sidebar-mods)，用于在 Herdr 桌面版中跨机器查看工作区和 Agent 状态。正文中的 8 台机器、32 个 Agent 是模拟数据，并非性能测试结果。

### 关键要点
- 支持按机器查看项目、Git 状态和监听端口，也可按需处理、已回复、未读和运行中等状态排列会话。主会话已回复但子任务仍运行时，用黄点与转动圆环区分。
- 远程端口点击后复制主机名和端口；Mac 防休眠按钮调用 `caffeinate`，但合盖仍会休眠。
- `Send back` 收起子任务窗格但不结束任务；`Close terminal` 会结束进程。未读状态可设为手动清除。
- 需要 Herdr App 0.1.19 或更新版本。下载解压发布包后运行 `sh scripts/install.sh`，再用 `herdr-app do layout.switch '{"name":"main-mine"}'` 切换布局；脚本会更新五个同名 Mod。
- 大仓库可通过 `shared.json` 的 `sidebar.git.pathModes` 配置 `refs`，避免扫描工作区文件改动；规则按最长匹配路径生效。

### 评论补充
一位评论者认可主任务与子任务状态分开的设计；作者补充称自己日常同时使用约 10 至 20 个 Agent，并用未读标记保留待处理回复。功能效果尚无独立测量。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265991" target="_blank" rel="noopener noreferrer">分享一个我做的 Herdr 插件，方便在多台机器上同时管理大量 Agent</a></span><span class="topic-stats">回复 2 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266063" data-tags="工具与项目|去中心化社交|独立博客|开源" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">Atoll：以个人域名部署的去中心化社交网络</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

Atoll 是一个以个人域名和自部署实例为基础的社交项目。作者称，帖子和回复存储在各自实例上，其他实例直接拉取更新，无需公共目录、转发或聚合服务器；实例也可作为独立博客使用。

### 关键要点

- 提供订阅、信息流、回复、点赞、可见性控制和私有群组；引用他人内容时，由本地实例访问并验证链接。
- 可选的分布式发现功能使用本地 embedding 模型和 DHT 搜索内容。作者称常规运行约需 40 MB 内存，开启该功能约需 300 MB。
- 复用 HTTP Message Signatures、JSON Feed 和 Webmention 等标准，信息流可由 RSS 阅读器订阅。
- 需自行准备域名和服务器；作者称项目为内置网站与数据库的 Go 单二进制文件，并提供[协议文档](https://github.com/jysperm/Atoll/blob/main/PROTOCOL.md)。上述功能与资源用量尚无评论独立验证。

### 评论补充

评论指出，自部署门槛和社交网络规模效应限制普通用户加入；作者确认主要面向独立博客用户。域名失效或被抢注也是当前硬伤：作者考虑过用原公钥签名消息、经关注者手动确认后迁移账号，但通知机制仍未解决。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266063" target="_blank" rel="noopener noreferrer">因为 Twitter 被封，我直接做了一个比 Mastodon 更加去中心化的社交网络</a></span><span class="topic-stats">回复 5 · 收藏 9</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265993" data-tags="工具与项目|文件传输|Docker|端到端加密" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">FileCodeBox：支持端到端加密的自部署文件传输工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
FileCodeBox 是一款可通过 Docker 自部署的文件和文字传输工具：上传后生成 6 位取件码，对方凭码或链接取件，内容到期自动销毁。作者称加密在浏览器内完成，服务器只保存密文；**加密功能需要 HTTPS**，可通过反向代理或 Cloudflare Tunnel 配置。

### 关键要点
- 作者列出的默认限制为单文件 10GB、总量 30GB、每次最多 30 个，均可在后台调整；有效期可选 1 小时、1 天、7 天或 30 天，也可阅后即焚。
- 支持本地磁盘、Cloudflare R2、S3、WebDAV、FTP 和 SFTP，提供 amd64、arm64 Docker 镜像。[项目地址](https://github.com/ChenJay88/filecodebox)
- 容器内部端口为 `8000`，示例映射至主机 `3003`，并将数据目录挂载到 `/data`。后台地址为 `/admin`，默认密码 `admin123`，首次登录需修改。
- 忘记密码时，作者称可在数据目录创建 `reset-password.txt` 并写入新密码，重启后生效；应妥善保护该目录和取件码。

### 评论补充
一位试用者反馈修改管理员密码时出现 `unauthorized`，通过密码重置文件和重启解决；上传时还遇到 `importKey` 相关报错，原因未确认。作者回复称已更新内容，但未给出该问题的明确解决方案。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265993" target="_blank" rel="noopener noreferrer">文件快递柜 FileCodeBox：端到端加密，取件码即密钥，服务器只存密文｜Docker 一键部署</a></span><span class="topic-stats">回复 3 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266081" data-tags="生活与消费|ChatGPT|礼品卡|海外支付" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">GPT Pro 订阅与礼品卡购买渠道讨论</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者以往通过苹果官网礼品卡或 Pockyt 购买 GPT 会员，但遇到苹果网页 404、Pockyt 缺货，因此询问其他渠道。评论提供了官方礼品卡、零售商和虚拟卡等选项，但多数是个人经验，不能保证当前有货或适用于 GPT Pro。

### 关键要点

- 作者称可购买苹果自营礼品卡，再通过 App Store 订阅 GPT Pro；但电子卡有时需两天才到账。
- 有评论者称近期在美亚买到礼品卡；另一位建议使用官方 Apple Store App 切换美国商店，购买电子卡并以 Apple Pay 结账，作为网页 404 时的替代方式。
- 一条评论提供了 [OpenAI 礼品卡说明](https://help.openai.com/en/articles/20001491-buying-and-redeeming-openai-gift-cards)和 Best Buy 商品链接。购买前应核对地区及具体订阅方案的适用条件。
- 虚拟加密卡也是评论中提到的支付方式，但使用者报告的是 Plus，另有开卡和充值成本，不能直接视为 Pro 可用的验证。

### 评论补充

Bitrefill 是否有货存在分歧；也有评论提醒低价转售礼品卡可能涉及盗刷及账号风险。支付成功率、发货时间和地区限制均可能变化，购买前宜自行核实。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266081" target="_blank" rel="noopener noreferrer">GPT Pro 哪里买？Pockyt 没有货，是不是只能从苹果官网买礼品卡</a></span><span class="topic-stats">回复 17 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266108" data-tags="工具与项目|全文检索|开源|MCP" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">兔搜：支持 OCR 和 MCP 的本地全文检索工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
兔搜是一款面向 macOS 和 Windows 的开源本地全文检索工具，适合跨多种文档格式查找内容。作者介绍其结合 MCP，可作为本地知识库使用；功能描述主要来自作者自述。

### 关键要点
- 支持索引 PDF、Office、WPS、iWork、电子书、笔记、代码和网页等内容；可用多关键词、短语、排除词、正则和文件属性筛选。
- 本地 OCR 可识别图片、扫描版 PDF 及 Office 内嵌图片中的文字；预览时可定位 PDF 原页或图片原图。
- AI 功能包括自然语言转换筛选条件、带出处编号的资料问答和文件夹向量化。只读 MCP 服务默认关闭，需按项目授权。
- [项目地址](https://github.com/Chandler-Lu/rabsou)；作者说明 Windows 版本尚未验证。

### 评论补充
一位用户反馈无法在 macOS Sequoia 上使用，兼容性情况有待进一步验证。作者表示产品更侧重跨平台内容搜索，而非仅搜索文件名。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266108" target="_blank" rel="noopener noreferrer">开发了一个本地文件全文检索工具，请各位大佬给提提意见</a></span><span class="topic-stats">回复 2 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266059" data-tags="生活与消费|银行卡|境外支付|优惠活动" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">招行万事达借记卡开卡礼与境外支付汇率讨论</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者为订阅国外 AI 服务，办理了招行万事达人民币 IC 借记卡普卡，并领取到 30 元立减金。作者称活动于 12 月 31 日截止，但未说明年份、领取入口和完整资格条件，具体规则应以银行公布的信息为准。

### 关键要点
- 作者通过招行 App 预约开卡，收到短信后致电询问所需材料，再前往办理；帖子未列出具体材料。
- 有需求的持卡人可留意是否有开卡礼，并检查短信通知费；文中未说明该费用的具体标准。
- 办卡动机是境外订阅，但帖子没有提供该卡成功支付具体 AI 服务的验证，不能据此确认所有订阅均可使用。

### 评论补充
有评论者称此前七月办卡，后来仍领到奖励；另一人称领到 10 元，说明实际金额和资格可能不同，也有人表示办卡时未获得奖励。关于境外支付汇率，一方认为招行汇差较大，另一方称该卡使用万事达汇率；双方均未提供测算或来源，尚不能据此判断实际成本。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266059" target="_blank" rel="noopener noreferrer">招行万事达借记卡小羊毛</a></span><span class="topic-stats">回复 14 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266079" data-tags="工具与项目|RSS|开源|分享创造" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">基于 Cloudflare Workers、D1 和 Gemini 的 RSS 过滤器</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[cf-rss-filter](https://github.com/isafe/cf-rss-filter) 是作者开源的 RSS 过滤与聚合服务，运行于 Cloudflare Workers 和 D1。它先用关键词、正则屏蔽标题，再调用作者所称的 Gemini Decision 2 批量进行语义打分；主帖未提供过滤效果或费用测量。

### 关键要点

- 支持 RSS 1.0/2.0、Atom 1.0 和 JSON Feed 1.0/1.1。单源路径 `/{slug}` 保留原格式并剔除命中条目；`/all` 查询定时抓取入库的数据，输出 RSS 2.0。
- 可配置全局或单源偏好与相关性阈值。相同标题和兴趣描述的评分缓存在 D1，调整阈值无需重新打分。
- `/admin` 使用 Token 鉴权，可管理源、手动同步并查看拦截原因。
- 部署需通过 Wrangler 创建 D1 数据库、填写 database_id、初始化数据库，并配置 Gemini API 密钥和管理 Token。

### 评论补充

作者表示，该项目目前只用于过滤信息噪音，不提供大模型点评或讨论；总结等功能可以考虑放在 RSS 阅读器中。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266079" target="_blank" rel="noopener noreferrer">[开源] 基于 Cloudflare Workers + D1 + Gemini Decision 的 RSS 智能过滤器</a></span><span class="topic-stats">回复 2 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266111" data-tags="AI与开发|AI编程|代码审查|OpenAI" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">Astra 审查大型代码库反复发现 P2、P3 问题如何处理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Astra 在多轮审查大型代码库时，可能每轮都报告新的 P2、P3 问题。收到的回复建议结合业务逐项判断，而不是把所有报告都当成必须修复的缺陷；也有人选择继续多轮审查和修复。

### 关键要点
- **判断业务相关性**：AI 可能不了解业务逻辑，部分报告涉及过度防御或过度设计。应结合项目实际判断是否修改。
- **评估修改方案**：一位评论者分享的检查框架关注四点：是否解决已确认的问题、收益是否值得长期复杂度、是否符合领域语义与既有约定、结果能否验证。
- **寻找修改依据**：可从文档和测试中寻找修改理由，并用针对性测试、静态检查或已有覆盖验证结果。

### 评论补充
有人建议多 Agent 交叉审查，并明确要求避免过度工程；也有人通常只处理 P0、P1。另有评论者称多轮处理后可以解决问题，但未提供复现数据，因此不能认定该方法一定收敛。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266111" target="_blank" rel="noopener noreferrer">让 Astra 审核一个大型代码库，每一轮都可以找出新的 P2 P3 问题，你遇到这种情况你怎么办？</a></span><span class="topic-stats">回复 20 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266031" data-tags="工具与项目|macOS|本地开发|开源" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">Loyado：集中管理 Mac 本地 Web 项目</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[Loyado](https://github.com/evanchoigo/Loyado) 是作者用 Tauri 和 Rust 开发的 Mac 小工具，面向需要同时管理多个本地 Node 项目的用户。它试图减少查找项目目录、手动运行开发服务器和记忆端口的操作。以下功能均为作者介绍，现有回复尚未提供实际使用验证。

### 关键要点
- 在菜单栏集中启停、重启项目，自动分配 `xxx.localhost` 域名，并提供 HTTP 和 WebSocket/HMR 反向代理，无需修改 hosts。
- 可选用 macOS 自带的 pf 配置 80 端口转发，以省略地址中的端口号。
- 自动识别 `package.json` 脚本、包管理器和 nvm 环境，提供实时日志以及打开终端、编辑器和目录的入口。
- 内置 MCP Server、CLI 和 Agent Skill，可接入 Cursor、Claude Code 等工具，让代理添加、启动项目或查看错误日志。

### 评论补充
有读者询问同一项目的不同 worktree 能否分别启动；作者表示目前尚未支持，可通过添加项目时的配置扩展。项目提供 [下载页面](https://github.com/evanchoigo/Loyado/releases/latest)。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266031" target="_blank" rel="noopener noreferrer">做了个 Mac 小工具，用来统一管平时 vibe coding 写的一堆本地 Web 项目</a></span><span class="topic-stats">回复 3 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266073" data-tags="工具与项目|PostgreSQL|高可用|开源" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">pg-ha：内置 Raft 与代理的 PostgreSQL 高可用工具</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

[pg-ha](https://github.com/seraphico/pg-ha) 是一个 Rust 编写的 PostgreSQL 高可用项目，尝试将共识、代理和故障转移整合到每节点一个进程中，减少对 etcd 和 HAProxy 等组件的依赖。项目目前为 v0.2.8，仍在快速迭代，采用 Apache-2.0 协议。

### 关键要点

- 内置基于 openraft 的共识和 TCP 代理，支持读写分离、主动健康检查；Raft RPC 默认使用双向 TLS。
- 提供自动故障转移、quorum 同步复制、REST API 和 CLI。可用 `make up` 启动 PostgreSQL 18 三节点 Docker 集群体验。
- 作者称 12 小时故障注入测试中，395 次故障均恢复，254,909 次已确认写入在最终主库上均未丢失，也未出现双主同时接写。
- 项目尚未覆盖 Patroni 的全部配置选项，TODO 中列出了包括若干 quorum 边界情况在内的已知缺口；上述测试结果也未见独立验证。

### 评论补充

有读者对生产环境替换 Patroni 持谨慎态度；作者回应称已有实际运行，但未提供部署细节。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266073" target="_blank" rel="noopener noreferrer">用 Rust 写了个 PostgreSQL 高可用：内置 Raft 不用 etcd，内置代理不用 HAProxy</a></span><span class="topic-stats">回复 4 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266057" data-tags="工具与项目|自动化|自托管|开源" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">Pilotlight：自托管手机与无头脚本自动化平台</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Pilotlight 是作者开发的自托管自动化平台，试图在同一 Web 控制台管理手机真机和无设备脚本。项目支持 TypeScript／JavaScript，提供 Docker 完整版、纯无头版和源码运行方式，使用内置 SQLite，无需另设数据库。

### 关键要点
- **设备控制**：Android 支持浏览器投屏、点控、无线调试配对和端侧 OCR；作者提示 iOS 支持有限，推荐真机自动化使用 Android。
- **脚本与调度**：支持批量运行、Cron、随机时间窗口、多账号环境变量和通知；可将浏览器抓包的 cURL／HAR 转成 TS 脚本。
- **人工接管**：脚本遇到验证码或登录墙时可暂停并通知用户，在浏览器中手动处理后继续。
- **权限与运维**：作者称脚本在启用 Node 24 权限限制的子进程中运行，需声明权限及可读变量；另提供日志脱敏、审计和 SSH 命令白名单。
- **扩展与部署**：支持 OpenAI 兼容模型、MCP、脚本在线编辑和演练。部署步骤见[快速开始](https://aidevjoe.github.io/pilotlight/zh/guide/getting-started)。

以上功能及安全隔离效果均为作者自述，帖子未提供独立验证或实际运行结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266057" target="_blank" rel="noopener noreferrer">Pilotlight：一个自托管自动化平台，支持手机 + HTTP / 定时脚本</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266080" data-tags="工具与项目|macOS|截图|录屏" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">macOS 截图工具墨截：选区标注与窗口局部监看</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享 macOS 原生截图与录屏工具[墨截（mShot）](https://github.com/snsogbl/mShot)，主打选区内直接标注，以及将窗口局部区域显示为实时小窗。目前提供 GitHub 下载，App Store 版本仍在准备；功能和隐私描述均来自作者自述，尚无评论验证。

### 关键要点
- 截图选区内可直接添加箭头、文字、马赛克等标注；编号说明可在复制、保存或导出时汇总到右下角。
- v1.0.10 新增“盯窗口”：按 `⌃4` 框选窗口局部，生成置顶小窗，支持多个小窗和 5／15／30fps 刷新率。
- 还支持滚动长截图、本地 OCR、自动打码及 GIF／MP4 录屏。作者称截图不上传，版本更新检查和下载会联网。
- 需要 macOS 14 及以上和屏幕录制权限；部分功能还需辅助功能或麦克风权限，DRM 内容无法捕获。
- 源窗口最小化时小窗暂停刷新；切换桌面后的表现取决于源应用，作者称企业微信可继续更新，微信会停止。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266080" target="_blank" rel="noopener noreferrer">分享一个我做的 macOS 截图工具「墨截」：选区内直接标注，还能实时盯住窗口局部</a></span><span class="topic-stats">回复 0 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266115" data-tags="工具与项目|Windows|软件解包|开源" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">UnpackStation：提取 Windows 安装包文件</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
[UnpackStation](https://github.com/ciphersaw/UnpackStation) 是一款 Windows 安装包解包工具。作者称，它可以不运行安装程序，直接将文件提取到指定目录，适用于只需提取文件或无法运行安装程序的场景。

### 关键要点
- 从 GitHub Releases 下载 `bundled` 版，解压后运行；将 exe 或 msi 安装包拖入工具，识别格式并选择输出目录。
- 作者列出的支持格式包括 Inno Setup、MSI、NSIS、CAB SFX、7z 和 zip 等；不支持的格式会提示原因。
- 工具为便携式 WPF 程序，作者称标准用户权限即可运行，无需另装 .NET 环境；项目使用 MIT 协议。
- 作者称解包不会运行提取出的文件，并具有路径穿越、解压炸弹等防护逻辑。

以上功能和安全性主要来自作者介绍，现有回复没有提供实际测试结果。解出文件也不等于所有软件都能脱离安装步骤正常运行，使用时仍需遵守设备管理规定。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266115" target="_blank" rel="noopener noreferrer">电脑受限装不了软件？推荐个工具，把 exe/msi 安装包直接解成绿色程序</a></span><span class="topic-stats">回复 1 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265995" data-tags="工具与项目|写作工具|AI写作|文档批注" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">AI 写作批注与多会话管理工具比较</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者需要对 AI 生成的文字逐段精修，希望工具同时支持灵活批注、会话管理和多文件预览。试用多种组合后，作者在回复中表示找到了符合需求的 [crit](https://github.com/tomasz-tomczyk/crit)，但未提供具体使用步骤或验证结果。

### 关键要点
- **Obsidian + Claudian 等对话插件**：可自动将打开的文档和选中文本加入上下文，文件预览方便；会话多时难管理，自动上下文也容易混淆。
- **ChatGPT app**：可手动添加选中文本作为上下文，但操作稍繁琐，无法多处批注，文件管理与预览不如 Obsidian 方便。
- **Obsidian 批注类插件**：作者仅初步测试，感觉其优缺点与对话类插件相反，尚无深入比较。
- **REX + plannotator-tui**：在 agent 中调用批注较方便，但从文件调用不便，多对话内容可能未被完整捕捉，文件预览需配合其他工具。
- **plannotator**：作者认为其 annotate 页面和文件夹支持便于处理多文件，但提交批注后流程会中断，体验偏一次性。

### 评论补充
作者通过 [plannotator 的相关 issue](https://github.com/backnotprop/plannotator/issues/1116) 找到 crit，并称其契合需求；这一评价属于作者自述，尚无独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265995" target="_blank" rel="noopener noreferrer">有没有 comment 灵活方便点的工具，求推荐</a></span><span class="topic-stats">回复 1 · 收藏 1</span></p>

</div>

</details>
