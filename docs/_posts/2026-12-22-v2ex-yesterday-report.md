---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-22"
date: 2026-12-22 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-22
generated_at: "2026-12-23 10:33:38"
summary: "昨日主题 330 个，过滤 230 个，OpenAI 分析 100 个，保留高价值内容 20 个。"
count_all: 330
count_excluded: 230
count_included: 100
count_high_signal: 0
count_valuable: 20
report_url: "/2026/12/22/"
data_url: "/data/2026-12-22.json"
---

# V2EX 2026-12-22 昨日新帖报告

<details class="topic-card" data-topic-id="1266635" data-tags="经验与教程|WORLD|游戏攻略" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">WORLD 新手指引：采矿、种咖啡与造船</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
WORLD 目前有七座岛，游戏内 24 小时约为现实 4 小时，与论坛共用铜币；没有任务链和自动寻路。新手可从森林岛采集、制作工具，再前往太阳岛种咖啡，积累造船材料。

### 关键要点
- 卡顿时按 `O` 降低画质；首次加载新场景会编译着色器，可能暂时卡顿。`L` 显示可购买地块，`V` 仅在建筑、轮渡、矿洞等封闭空间内语音。
- 森林岛徒手按 `E` 砍树，初始背包最多装 5 根原木；每根可锯成 2 块木板，但成品可能被别人捡走。木材可烧炭，再配合矿石炼锭、制作工具。
- 太阳岛没有锯木厂，计划在那里做工具应提前带木板。咖啡豆种植、收获并烘焙后可出售或自用；饮用后 1 小时移速增加 25%。船和飞艇需等班次，飞艇遇大雾可能延误。
- 造船需到森林岛造船坞付定金，并准备木板、铁锭、木炭、麻绳和船帆。船速受风向影响，完全顶风无法前进；关闭浏览器后船仍会按原方向航行。

### 评论补充
主帖称铁矿不能徒手挖，但评论者实测可以，只是效率较低，锄头约三四下即可挖取。作者也确认，正文中相关价格的“金币”应为铜币；具体价格可能波动。上述玩法及已知问题主要来自玩家自述，可能随游戏更新变化。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266635" target="_blank" rel="noopener noreferrer">WORLD 游玩笔记 &amp; 新手指引</a></span><span class="topic-stats">回复 11 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266536" data-tags="生活与消费|噪音|空调|邻里沟通" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">邻居空调嗡嗡声的定位与减振经验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
关窗后听到持续嗡嗡声，但开窗或向外查看时难以定位，未必能直接确定是哪家的空调。评论者提到，室外机振动可能跨楼层传播；主帖尚未确认声源。

### 关键要点
- **先排查声源**：可请物业到家中听取并协助逐户排查；一位评论者在物业排查后发现当晚噪音消失，但不确定原因是否已找到。
- **配合开关测试**：一位外机使用者称，墙内能听到持续嗡声，再与邻居配合开关空调，对照声音变化后确定了声源。墙体嗡声本身不足以单独证明原因。
- **确认后维修**：该案例请专业师傅给外机支架加减振橡胶垫片，花费 300 元，含高空作业费，事后问题得到解决。另一人称曾通过物业协调加装橡胶垫，但未提供具体花费。
- **临时缓解**：有评论建议换房间内的睡觉位置，也有人使用耳塞或耳机；效果因人和环境而异。

### 评论补充
邻居未必愿意配合，即使提出承担维修费也可能遭拒。评论中的费用与效果均为个人经历，不能保证适用于所有住户。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266536" target="_blank" rel="noopener noreferrer">冬天邻居开空调发出的嗡嗡声怎么解决</a></span><span class="topic-stats">回复 25 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266624" data-tags="经验与教程|AI视频|Google Flow|视频制作" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">使用 Google Flow 额度制作 AI 短片的流程与限制</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者利用订阅中的 Google Flow 点数制作短片《最后一次编译》：先确定剧本和分镜，再用 Gemini 生成图片、制作静态帧试映，确认配乐后逐镜头生成视频。主要时间花在剧本和细节微调上。

### 关键要点

- 每段镜头按 4～8 秒制作，通过分镜串成长片；旁白使用 Qwen3-TTS，剪辑和字幕用 Python、FFmpeg 脚本处理。
- 视频模型生成文字效果不理想，片中的终端和代码由作者自行绘制后贴入画面。
- 作者称 Pro 每月有 1000 点、每天刷新 50 点；Omni 1.2 Flash 每秒 3 点，Veo 3.1 Lite 每 8 秒 10 点，但后者实测效果较差。额度和价格均为作者使用时的描述。
- 1080p 重塑可能导致人物变形，远景小人尤其明显；部分镜头还有纹理跳变，作者通过混用 720p 和部分 1080p 画面处理。
- 配乐使用 Google Flow Music，作者对其效果评价较高，并用 Gemini 辅助选择配乐。

### 评论补充

作者澄清，短片由 Pro 账号制作并使用了 1080p 重塑；其备用免费账号不能使用该功能。上述效果和账户限制主要来自作者自述，实际情况需以使用时为准。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266624" target="_blank" rel="noopener noreferrer">拿闲置的 Google Flow 额度做了部短片《最后一次编译》，致所有还在思考的程序员</a></span><span class="topic-stats">回复 8 · 收藏 11</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266522" data-tags="工具与项目|代理客户端|开源|sing-box" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">Linker：基于 sing-box 的开源智能代理客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Linker 是基于 sing-box、采用 GPL-3.0 协议的开源代理客户端。作者介绍，其重点是可视化排查连接和按应用分流；项目仍处早期，Windows 和安卓版本可能存在问题。节点与订阅需用户自行合法获取。

### 关键要点
- 请求页面展示应用、命中规则和线路；也可用 `linker route explain --host api.openai.com --process Cursor` 查询路由。
- 支持通过界面设置应用分流、策略组和规则，导入订阅及 Clash/mihomo 配置。自动选路据称参考实际下载速度，而非只看延迟。
- 同一网络设备可使用局域网共享；增强模式可作为网关，作者建议只在可信网络开启。
- 作者称 AI 助手修改规则前需用户确认，命令行支持 `--dry-run` 预览；项目提供 macOS、Windows 桌面版及 Linux 命令行和服务器版。

### 评论补充
一位用户反馈从 Clash 导入订阅后，许多线路无法连接，且未找到删除入口；作者表示会查看。另有用户询问 iOS 版，作者称已有 TestFlight 版本，但开放方式尚未确定。上述功能和兼容性尚缺少独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266522" target="_blank" rel="noopener noreferrer">告别 surge/clash 等，做了个 AI 时代的更好看好用的智能代理软件</a></span><span class="topic-stats">回复 177 · 收藏 138</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266481" data-tags="工具与项目|Android|AI编程|本地模型" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">本地 Qwen 开发的 V2EX 安卓原生客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享了一款 V2EX 安卓原生客户端，称从建项目到测试、提交和发布均由本地模型 `qwen4-35b-a3b-cyber-gsq-rco-iq3xxs` 搭配 DSH 完成，历时两天、消耗约 10 亿 token。项目提供[源码](https://github.com/lzfgit-byte/v2ex)及 [v0.1.33 APK](https://github.com/lzfgit-byte/v2ex/releases/download/v0.1.33/v2ex-native-v0.1.33-release.apk)。

### 关键要点
- 客户端通过拉取 HTML 解析内容，提供请求审计，可查看请求地址及是否走代理。
- 支持按 v2next 格式解析记事本标签、保存草稿、强制同步记事本，以及记录图片上传后的 Imgur 地址。
- 作者称开发时将 DSH 配置到本地 Qwen API，硬件为 32GB 内存、16GB 显存的 5070 Ti，使用 512k 上下文，平均速度 170 token/s；这些性能数据未经独立验证。
- 作者称 Agent 曾擅自发帖导致账号被封，自动化操作存在误发风险。

### 评论补充
一名用户表示已使用且界面简洁；作者承认顶部时间被隐藏、尚无自动检查更新功能。Phantom 登录是否支持未得到确认。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266481" target="_blank" rel="noopener noreferrer">V2EX 安卓原生客户端(全程 qwen4-35b-a3b)</a></span><span class="topic-stats">回复 27 · 收藏 9</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266615" data-tags="生活与消费|消费经验|软件工具|电子产品" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">年度好物分享：电子产品、软件与订阅体验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者分享了一组年度购买体验，涵盖耳机、鼠标、软件和订阅。部分产品有明确使用场景，但评价主要来自个人体验，价格、舒适度和故障情况未获独立验证。

### 关键要点
- **AirPods Pro 3**：作者认为与苹果生态配合好，但自己长时间佩戴会耳痛；是否普遍存在这一问题尚未证实。
- **京造 JZM5 鼠标**：支持 USB-C 接收器和 1000 Hz 回报率。作者称初期偶有断触，更新几次固件后基本满意；人体工学表现据评测不如 MX Master 3S。
- **Mole**：作者用它清理 Mac 文件、卸载软件、分析磁盘占用和管理更新。**SenPlayer** 使用体验尚可；**EasyTier** 的 iOS 版花 1 美元购买后尚未使用，不能据此判断效果。
- **订阅与服务**：作者称 Codex 20x 的费用基本由公司覆盖；年费 100 美元的 CN2 GIA VPS 用于部署网络工具，但搭建 RustDesk 远程连接回家时延迟较高。
- **酷态科 10 mini**：作者使用大半年后选择保留；文中提到 10 Ultra 的相关争议及退货信息，但未提供可独立核验的细节。

### 评论补充
有评论称 88VIP 需选择购物券权益，才能获得每天一张、当天有效的券；具体权益以实际页面为准。另一位用户称 FreeClip 2 适合长时间开会佩戴，可在 Windows 和 iPhone 间切换。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266615" target="_blank" rel="noopener noreferrer">2026 年快结束了，大家今年买到最值的东西是什么？</a></span><span class="topic-stats">回复 72 · 收藏 29</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266534" data-tags="生活与消费|骑行|眼镜防雾|生活" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">冬季骑电动车戴眼镜起雾的解决方法</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
冬天戴口罩骑电动车时，呼出的热气可能使眼镜起雾，尤其在夜间影响视线。评论提供了防雾用品和调整呼气路径两类思路，但效果主要来自个人体验，尚无独立测试。

### 关键要点
- **防雾用品**：有评论推荐喷剂；另一位试过湿巾、喷剂、笔和液体的用户称，多数效果不佳，迪卡侬防雾笔有一点效果，但容量少、价格较高且会留下痕迹。
- **防雾面罩**：一位用户称，鼻部有支撑结构和压条、能将呼气向脖子及头盔外引导的面罩对自己有效；其提到的款式标价 59 元，优惠后约 30 元。
- **适用限制**：同一用户认为防雾涂层在不太冷时尚可，零下效果差；面罩鼻部可能凝水。以上均为个人经验，不能保证普遍有效。

### 评论补充
楼主称自己用过有呼吸孔、呼气朝下的面罩，但起雾更严重；已下单防雾湿巾，尚未反馈效果。有人建议不戴眼镜，但楼主表示自己有散光，不戴也不安全。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266534" target="_blank" rel="noopener noreferrer">请问各位：冬天骑车怎么解决戴眼镜起雾的问题</a></span><span class="topic-stats">回复 56 · 收藏 13</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266552" data-tags="经验与教程|联通云盘|网易爆米花|iOS" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">网易爆米花挂载联通云盘：定向流量与后台播放体验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者使用联通云 Plus 套餐赠送的联通云盘会员和每月 500G 定向流量，在服务端通过 muse 下载、上传视频，在 iOS 上用网易爆米花观看。作者实测该组合未挤掉服务端上传任务，播放时使用定向流量，并可播放原画、记忆进度和选集。

### 关键要点
- 作者称官方客户端存在同类型设备互踢、后台播放不便，以及偶发的转码截断问题；原文件下载后播放正常。
- 网易爆米花可直接登录联通云盘，无需另行部署；作者使用时未遇到开屏广告和弹窗。
- iOS 后台播放：回到桌面后，从左上角下拉通知中心，或在锁屏媒体卡片中点击播放；作者称唤醒后控制中心的播放按钮也恢复正常。
- 定向流量是否生效、设备是否互踢，以及后台播放体验均为作者自述；实际使用需结合套餐规则和流量账单确认。

### 评论补充
对于将定向流量转作通用流量的提问，作者认为不值得折腾，并提示可能产生通用流量费用或触发风控；这些判断未获独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266552" target="_blank" rel="noopener noreferrer">折腾联通云盘-成功白嫖每月 500G 定向流量 + 2T 空间，顺便彻底逃离垃圾官方 App</a></span><span class="topic-stats">回复 3 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266617" data-tags="工具与项目|Markdown|开源|编辑器" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">TypeDown：跨平台开源原生 Markdown 编辑器</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
TypeDown 是一款开源 Markdown 编辑器，支持 Windows、macOS 和 Linux。作者称其不使用 WebView，没有账号、遥测和云同步，底层保留 `.md` 文件，未修改的字节会原样写回。项目地址：[GitHub](https://github.com/DejavuMoe/TypeDown)。

### 关键要点
- 支持所见即所得编辑、离线 TeX 公式、Mermaid 图表、24 种代码着色，以及按需展开行内标记。
- 提供三套纸感主题，可按四套模板导出 PDF、2× 长图和 A4 HTML。
- 作者称 Windows 主程序为 19.9 MB，便携包为 9.8 MB；十万词文稿打字延迟 P50 为 0.174 ms、P95 为 0.421 ms。性能数据未见独立验证。

### 评论补充
有试用者认为操作流畅。作者表示多标签效果不理想，目前可通过左侧边栏切换编辑多个文件；图片上传接口只是后续可能增加的功能。另有评论指出 Windows 商店存在同名 Typedown 项目，查找时需注意区分。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266617" target="_blank" rel="noopener noreferrer">做了一款跨平台开源 Markdown 编辑器</a></span><span class="topic-stats">回复 18 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266785" data-tags="经验与教程|Obsidian|卡片写作|知识管理" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">用 Obsidian 搭建卡片拆分与文章拼装工作流</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者在 Obsidian 中借鉴 Ulysses 的卡片写作方式：将长文拆成独立笔记，再通过嵌入卡片和添加过渡句组合成文。作者称本文本身即用该方式拼装。

### 关键要点
- **拆分与嵌入**：使用内置 Note Composer 将选中段落移动到新笔记，再把原位置的双链改为 `![[卡片名]]`，使卡片正文显示在文章中。
- **调整外观**：将自定义 CSS 放入设置中打开的 snippets 文件夹，刷新并启用；在文章属性中设置 `cssclasses: [clean-embeds]`，用于隐藏嵌入块的边框、标题和滚动条。
- **模板与编辑**：作者使用 Templater 填入当前目录、创建时间和卡片占位链接；使用 Embed Editor 就地编辑嵌入卡片。
- **附件与扩展**：Custom Attachment Location 配合 Advanced Rename and Delete Handler 管理附件；Note Refactor 和 Transclusion Extractor 可分别用于批量拆分旧文、展开成稿。

CSS 和模板源码未贴在正文中，需参考作者的[原文](https://y4code.xin/notes/obsidian-card-writing/)。插件效果及完整流程为作者自述，未提供独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266785" target="_blank" rel="noopener noreferrer">正在沉迷卡片写作法：在 Obsidian 里搭一套类 Ulysses 的拼装工作流</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266623" data-tags="工具与项目|AI Agent|开源|开发工具" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">开源 AI 元数据注册表：Agent 配置与模型服务接入</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开源了两份机器可读的元数据注册表：`@agent-nota/providers` 整理模型服务商的协议、接入地址与模型列表信息；`@agent-nota/agents` 整理 AI Agent 的跨平台配置路径和覆盖优先级。两者均可通过在线目录、npm 包或静态 HTTP 数据使用。

### 关键要点

- Providers 区分服务类型、能力和接入协议；对 Azure 等动态地址提供变量说明，也记录模型列表地址和响应格式。
- Agents 按指令、MCP、Skills 和通用设置四类记录路径，并标注作用域、平台差异、官方文档及核对日期；不记录配置文件内部字段或权限语义。
- 可在 [Providers 目录](https://agent-nota.github.io/providers/)和 [Agents 目录](https://agent-nota.github.io/agents/)筛选查阅，或通过 `pnpm add` 安装对应包。Agents 包为纯 ESM，要求 Node.js 24 及以上。
- 静态镜像提供全量及单条 JSON，适合非 Node.js 项目按需读取；作者称数据通过 JSON Schema 和 CI 校验。

接入地址与配置路径可能随产品更新，使用时应结合记录的核对日期和官方文档确认。上述功能及维护情况来自作者介绍，当前没有评论提供独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266623" target="_blank" rel="noopener noreferrer">开源两份 AI 元数据注册表：@agent-nota/agents 与 @agent-nota/providers</a></span><span class="topic-stats">回复 0 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266585" data-tags="生活与消费|商业医疗保险|好医保|消费决策" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">好医保中老年长期医疗续保涨价与换保注意事项</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者称，2025 年 3 月为父母购买支付宝“好医保-中老年长期医疗”，月费分别为 103 元、126 元；2026 年 3 月自动续保后涨至 150 元、178 元。同名 2025 版重新投保报价为 125 元、144 元。客服称合同不同，但具体差异及涨价原因尚未核实。

### 关键要点

- 对比续保与新投保价格时，还需核对合同保障内容、保证续保条款及未来费率，不能只看当年月费。
- 换保前应注意健康告知和等待期；评论称续保通常无需重新等待，新投保可能有等待期，具体以合同为准。
- 作者补充，可在支付宝的“保单服务—延续保障”查看下一年保费。

### 评论补充

多位评论者认为年龄会影响保费，但不能据此确认本例涨价的全部原因。有评论者称父母曾获理赔，担心之后难以通过新保单的健康告知。新农合是否足够、是否需要商业保险，讨论中没有可直接适用于所有人的结论。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266585" target="_blank" rel="noopener noreferrer">支付宝 好医保有点坑啊</a></span><span class="topic-stats">回复 30 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266650" data-tags="生活与消费|交通事故|保险理赔|生活" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">汽车与电瓶车相撞：垫付修车费后的索赔经过</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者直行闯黄灯，与左转闯红灯的电瓶车相撞，经认定汽车方负次责、电瓶车方负主责，双方无异议。电瓶车已投保，作者为避免影响提车，与对方保险专员协商后先垫付修车费，凭发票索赔。维修费共 1000 元，最终收到对方承担的 700 元。

### 关键要点
- 事故发生于 9 月 5 日，9 月 14 日提交维修发票；9 月 28 日首次询问时，理赔尚未开始。
- 11 月及 12 月追问时，保险专员称电瓶车驾驶员资料不全，流程受阻。作者联系车主未接通，随后向专员提及保险法和联系客服。
- 12 月 21 日，专员联系上车主；其表示配合提供资料，次日作者收到赔偿。按所列日期，从事故到到账约三个半月。

### 评论补充
有读者提出可考虑代位追偿；作者称当初因对方有保险，双方专员和自己都预计理赔顺利，因此未考虑。该案例未验证代位追偿的适用条件。对于资料迟迟未提交的原因，评论与作者存在不同猜测，无法据此确认。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266650" target="_blank" rel="noopener noreferrer">记录一次交通事故索赔，汽车与电瓶车相撞</a></span><span class="topic-stats">回复 26 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266606" data-tags="经验与教程|WORLD|游戏攻略" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">WORLD 0.90.4：岛屿、交通与生产玩法指南</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
WORLD 0.90.4 的七岛海域提供土地认领、跨岛交通、造船与生产玩法。以下数据来自作者整理，适合玩家规划路线和资源，具体表现仍需在游戏中验证。

### 关键要点
- 海域面积为 16,384 × 16,384 米，现实 4 小时对应游戏内一昼夜；共有 682 块可认领地，单块为 28 × 28 米，标价从 50 银到 5 金。
- 主岛 Aldanórë 有六条渡船航线，每 16 分钟一班，票价 11–19 铜。往返 Anarnórë 的飞艇票价 30 铜，仅两个座位，遇多种恶劣天气停飞。
- 私人帆船需自备材料，分五步支付工钱，总额依船型为 1 银 50 铜至 4 银。船只无法在顶风约 30° 内航行；搁浅时可按住 `S` 撑离。
- 麻只能在主岛种植，咖啡只能在 Anarnórë「鸽井」绿地种植。炼铁、炼金和烘豆需使用木炭；烘焙咖啡豆食用后移速增加 25%，持续 1 小时，上限 3 小时。
- 两处告示板发帖 20 铜、回复 10 铜；内容上限 140 字，存续 24 小时，回复可续期，每人最多同时挂 3 条。

### 评论补充
一位玩家称当地咖啡馆老板只以 12 铜收购烘焙咖啡豆；另一位建议运回主岛卖给 Edda，但评论没有提供主岛收购价或利润数据。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266606" target="_blank" rel="noopener noreferrer">WORLD 0.90.4｜目前可公开的情报</a></span><span class="topic-stats">回复 4 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266532" data-tags="经验与教程|Session|Web开发|Spring Boot" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">网页关闭后服务端 Session 的过期与资源回收</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Spring Boot + Vue SPA 场景下，作者希望用户关闭网页后注销服务端业务 Session 并释放资源，但 WebSocket 在页面刷新时也会断开，不能直接把断连等同于退出。评论建议优先结合业务确定可接受的回收延迟，再选择过期或心跳机制；讨论中没有经过验证的完整实现。

### 关键要点
- **过期回收**：为 Session 设置有效期，结合惰性删除或定时任务清理；主动退出时可直接删除。是否需要数秒内回收，应由业务资源需求决定。
- **心跳续期**：客户端定期请求以延长服务端缓存键的有效期，超时后回收；评论举例使用 10 秒期限，也提出轮询而非长连接。
- **断连缓冲**：WebSocket 断开后等待一段时间再注销，是区分刷新与关闭的候选思路，但具体时限需结合业务判断。

### 评论补充
多标签页是重要边界：关闭一个页面就注销，可能影响其他仍在使用的页面。另有评论提到浏览器 Cookie 或 `sessionStorage` 过期，但客户端凭据消失不等于服务端业务资源已被回收，仍需考虑服务端清理。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266532" target="_blank" rel="noopener noreferrer">Web 应用如何在用户关闭网页后，自动注销服务端 Session？</a></span><span class="topic-stats">回复 31 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266539" data-tags="工具与项目|Markdown|开源|Git" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">砚台：面向 Git 与 AI 协作的开源桌面 Markdown 知识库</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

砚台（Inkstone）是一款 MIT 开源的跨平台桌面 Markdown 知识库，支持 macOS、Windows 和 Linux。作者希望用它直接管理本地文档目录，减少编辑造成的 Git Diff，并为外部 AI 修改文件提供历史与冲突保护。[项目地址](https://github.com/hstarorg/Inkstone)提供源码和下载入口。

### 关键要点

- 作者称配置、历史和备份存于系统应用数据目录，而非在打开的目录中创建配置文件；粘贴图片时则会将图片写入 `assets/`。
- 保存时以 LCS 比对顶层块，未改动部分保留原始字节和行尾；作者称 CI 使用 26 篇以上复杂样本检查往返一致性。
- 提供编辑、源码和只读三种模式，以及代码块粘贴、全文检索和表格粘贴等功能。
- 作者称工具监听外部文件变更，保存历史并热重载；存在未保存草稿时显示冲突提示，还支持回滚和 ZIP 备份。
- 不提供账号、云绑定或插件市场。上述功能与可靠性主要依据作者自述，所给评论未提供独立测试结果。

### 评论补充

有读者认同不生成隐藏配置目录和减少 Git Diff 的设计；另一位工具作者介绍了用于将网页及图片保存为 Markdown 的 DownMark，认为可与砚台配合，但未报告实际联用结果。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266539" target="_blank" rel="noopener noreferrer">开源了一款零侵入、原生面向 Git 与 AI 协同的极简桌面 Markdown 知识库：砚台（Inkstone）</a></span><span class="topic-stats">回复 3 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266632" data-tags="安全与风险|iOS|输入法|隐私" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">iOS 输入法完全访问权限与主 App 联网的区别</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

紫毫输入法开发者解释：iOS 的「允许完全访问」针对键盘扩展，关闭后键盘扩展不能联网，但从桌面打开的主 App 仍可联网。因此，未开启该权限不代表输入法的整个 App 都不会发起网络请求。

### 关键要点

- 据作者介绍，首次打开紫毫主 App 时，它可能自动下载约 3.6 MB 的「紫毫口语」语法模型；请求不包含输入文字，但下载端可看到 IP 等连接信息。
- 作者称，键盘未获完全访问权限时仍可只读共享容器；紫毫目前使用自带词库，要使用导入的 Rime 方案和主 App 设置则需开启权限，这是产品当前的实现限制。
- 开启完全访问后，日常打字和纠错仍在本机进行，但键盘具备联网能力；配置第三方在线听写时，音频会发给所选服务商。
- 可在「设置 → 隐私与安全性 → App 隐私报告」开启记录，分别测试首次打开主 App 和在备忘录打字。报告显示联系过的域名，不能仅凭域名判断传输了什么。

作者提出了尚未实现的模式：不开完全访问也能读取导入词库，但新学词无法写回并同步到电脑。以上产品行为和权限细节主要来自开发者自述，未见独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266632" target="_blank" rel="noopener noreferrer">输入法没开「允许完全访问」，怎么还会有网络请求？</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266758" data-tags="工具与项目|Clash|开源|网络代理" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">Caral：基于 mihomo 的原生 Clash 客户端</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

Caral 是作者个人开发的 Clash 客户端，使用 mihomo 内核，支持 macOS、Windows 和 Android。项目采用 MIT 许可证，作者称其不提供节点，也无意获利或频繁更新；文中功能均为作者自述，尚无使用反馈验证。

### 关键要点

- 支持 Clash 订阅、节点分享链接及从 Clash Verge 一键导入；多个订阅的节点可合并使用。
- 可按应用选择线路，也可搜索添加应用、按类别添加 AI 服务或自行填写域名。
- 自动换节点默认关闭，可在「线路 → 智能选路」开启。作者称切换前会下载少量数据比较，并可限定国家、按网络分别记忆节点及查看切换记录。
- 作者称设备可在局域网配对，同步订阅和自定义规则，并使用端到端加密；Mac 版还支持管理 hosts 和从 SwitchHosts 导入。
- 不提供 iOS 版；作者正在考虑移除 GitHub 上已发布的版本，之后可能需要自行编译。[项目地址](https://github.com/csswork/Caral)。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266758" target="_blank" rel="noopener noreferrer">看到 Linker 火了，我也来蹭个热度。原生界面的 Clash 客户端 Caral</a></span><span class="topic-stats">回复 0 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266523" data-tags="工具与项目|macOS|画中画|分享创造" markdown="1">
<summary>
<span class="topic-rank">19</span>
<span class="topic-title">macOS 画中画应用 iFloat 自 1.0.4 起免费</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
macOS 应用 iFloat 可将 Mac 上的画面变为画中画。作者宣布，从 **1.0.4 版本**起全功能免费，并称将为已付费用户全额原路退款；目前仅保留打赏链接。

### 关键要点
- 作者称免费开放的原因是核心技术泄漏，并在回复中确认应用被逆向。
- 作者表示应用支持离屏渲染，使用的是不同于虚拟屏或砸壳的新方案；具体实现和资源开销尚无独立验证。
- 作者称应用无遥测、不存储、无需授权；新交互模式将在修复部分问题后推出。这些均为作者自述。
- 有需要的用户可通过 [iFloat 官网](https://ifloat.app/)了解产品，并注意确认所用版本。

### 评论补充
一位用户表示试用后感觉好用；另一位提到 fuwa 也能实现类似的画中画效果。作者认为工具类产品的核心技术容易被复刻，但这属于其个人经验判断。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266523" target="_blank" rel="noopener noreferrer">iFloat 免费啦，对，就是那个 macOS 画中画应用</a></span><span class="topic-stats">回复 16 · 收藏 12</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1266682" data-tags="生活与消费|Apple|礼品卡|消费经验" markdown="1">
<summary>
<span class="topic-rank">20</span>
<span class="topic-title">美国 Apple 官网礼品卡邮件延迟与垃圾邮件排查</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者以访客身份在美国 Apple 官网购买礼品卡，信用卡已扣款并收到订单邮件，但五小时后仍未找到兑换码。最终发现兑换码邮件在下单约十分钟后就已进入垃圾邮件箱。遇到类似情况，可先检查垃圾邮件，而不必仅凭未在收件箱看到邮件就认定尚未发卡。

### 评论补充
- 一位用户称订单一直显示处理中，约六小时后收到；另有人表示两次购买均在半小时内收到，也有人称两分钟收到，个人经历差异较大。
- 有评论称使用中国大陆 IP、国内 Visa 卡及国内联系方式成功购买；这些是个人案例，不能保证所有订单都适用。
- 一位用户称用 Apple Pay 付款时曾等待超过六小时，但所给信息不足以判断支付方式与到账速度之间是否存在稳定关系。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1266682" target="_blank" rel="noopener noreferrer">最近有大佬在美国 Apple 官网买过礼品卡么，有点慌。</a></span><span class="topic-stats">回复 16 · 收藏 1</span></p>

</div>

</details>
