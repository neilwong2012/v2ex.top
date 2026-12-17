---
layout: report-post
title: "V2EX 每日热点回顾 · 2026-12-16"
date: 2026-12-16 08:30:00 +0800
categories: [v2ex, daily-report]
status: success
target_date: 2026-12-16
generated_at: "2026-12-17 10:17:38"
summary: "昨日主题 298 个，过滤 198 个，OpenAI 分析 100 个，保留高价值内容 22 个。"
count_all: 298
count_excluded: 198
count_included: 100
count_high_signal: 0
count_valuable: 22
report_url: "/2026/12/16/"
data_url: "/data/2026-12-16.json"
---

# V2EX 2026-12-16 昨日新帖报告

<details class="topic-card" data-topic-id="1265266" data-tags="经验与教程|SwiftUI|iOS|键盘焦点" markdown="1">
<summary>
<span class="topic-rank">1</span>
<span class="topic-title">SwiftUI 输入框首次点击不弹键盘的排查与桥接修复</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者在 iPhone Duo 竖屏模拟器中遇到 SwiftUI `TextField` 首次点击不弹出小数键盘的问题。改用 `UIViewRepresentable` 封装 `UITextField` 后，坐标触摸首次点击即显示键盘，输入 `123` 也能更新金额和汇率结果。系统内部根因尚未确认。

### 关键要点
- **验证真实触摸**：无障碍元素激活成功并不等于首次屏幕触摸成功；作者改用 RocketSim 坐标触摸逐次观察键盘状态。
- **排除干扰但不推断根因**：移除全局收键盘手势，并调整焦点、点击区域和滚动行为后，问题仍未稳定解决。
- **桥接状态**：用 `editingChanged` 将文本写回 `@Binding`，用 `UITextFieldDelegate` 同步编辑焦点；在 `updateUIView` 中根据焦点状态控制第一响应者。
- **统一收键盘入口**：小数键盘没有默认返回键；作者改用 SwiftUI“完成”按钮清除焦点，并在当前模拟器中验证了收起及再次点击弹出。
- **避免键盘影响布局判断**：键盘缩小 `GeometryReader` 可用高度后，页面曾将三列误判为两列；改由父页面传入基于屏幕尺寸判断的形态后，键盘显示前后均保持三列。

作者还通过记录输入框坐标，在输入框外发生短距离触摸时清除焦点，避免恢复无差别的页面级收焦点手势。以上结果仅针对所述页面和模拟器场景。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265266" target="_blank" rel="noopener noreferrer">修复 SwiftUI 输入框需要点击两次才能弹出键盘：排查误判与 UIViewRepresentable 桥接记录</a></span><span class="topic-stats">回复 2 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265085" data-tags="经验与教程|软件测试|自动化测试|AI 编程" markdown="1">
<summary>
<span class="topic-rank">2</span>
<span class="topic-title">复杂业务测试瓶颈：用例管理与分层自动化</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

AI 提升开发速度后，复杂业务的测试可能成为瓶颈。楼主的业务存在数百至上千种分支组合，界面复杂，用例分散在 XMind 和 Excel 中，已有主流程接口自动化但缺乏维护；核心业务也不敢完全依赖自测。

### 关键要点

- **压缩组合**：列出状态、角色、开关和边界值等条件，考虑用成对组合生成用例，再单独补充历史故障、资金及核心流程等高风险组合。成对覆盖不能替代所有高阶交互测试。
- **统一用例**：评论建议将用例整理为结构化表格或 YAML，记录前置条件、输入、预期结果并关联需求，方便人和 AI 共同维护。
- **分层执行**：先修复主流程接口自动化并接入提交后的检查；需要验证界面的部分再使用 Agent，保留截图、接口返回或日志，供人工复核失败项和高风险项。

### 评论补充

一位实践者称曾让模型生成测试方案，再用较便宜的模型调用浏览器工具自测简单模块；另一位使用 Codex 测试框架进行 UI 自动化，但遇到不稳定和测试效果难验证的问题。个人业务实践者还报告，AI UI 测试消耗的 token 可能很高，截图仍需人工查看。这些均为个案或建议，尚无复杂业务落地效果的独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265085" target="_blank" rel="noopener noreferrer">有个非常困惑的问题，现在 AI 提效后，测试瓶颈比较明显，大家都是如何解决的。</a></span><span class="topic-stats">回复 52 · 收藏 59</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265101" data-tags="工具与项目|微信小程序|视频下载|云函数" markdown="1">
<summary>
<span class="topic-rank">3</span>
<span class="topic-title">微信小程序提取原图视频及云函数分片下载方案</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开发了一款微信小程序，称可从小红书、B 站和抖音分享链接提取图片、视频及文案，无广告、无需登录。主帖给出的搜索名为「轻取原图」，作者在回复中又称「轻量原图」，名称存在出入；目前不支持视频号。

### 关键要点

- 后端使用 CloudBase 的 Node.js 云函数。作者称通过 `mediaProxy` 以 700KB HTTP Range 分片、8 路并发下载，并按序写入本地文件，避开 `callFunction` 的 1MB 返回体限制。
- 解析记录据称仅存本地，24 小时后清理；图片工具使用本地 Canvas，另有视频取封面、压缩等功能。
- 作者称提审时为图片和文本场景接入了 `img_sec_check` 和 `msg_sec_check`。

### 评论补充

作者介绍，服务端先从分享文案提取短链并跟随 302 重定向，再使用模拟浏览器请求头和平台 Cookie 获取页面数据或接口结果：小红书解析页面初始状态，B 站调用作品及播放接口，抖音解析分享页数据并替换播放地址。上述兼容性、速度及零额外成本主要来自作者自述，尚缺独立测试和具体成本边界。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265101" target="_blank" rel="noopener noreferrer">平时刷小红书、B 站、抖音看到想存的原图或高清视频，要么得开电脑敲 yt-dlp，要么去用各种小程序——结果点进去不是满屏弹窗就是强迫看 30 秒激励广告，还限制每天次数。</a></span><span class="topic-stats">回复 23 · 收藏 13</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265236" data-tags="经验与教程|Gemini|网络排障|Google Gemini" markdown="1">
<summary>
<span class="topic-rank">4</span>
<span class="topic-title">Gemini 提示地区不支持：节点与网络排查</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者使用 Gemini 时突然遇到“目前不支持你所在的地区”，更换节点后恢复。多名评论者报告了类似现象，但具体原因尚未确认；Google 搜索显示的地区正常，也不代表 Gemini 一定能正常访问。

### 关键要点

- **更换节点排查**：作者和多名评论者换节点后恢复，可先对比不同出口的表现。
- **检查代理模式**：一名评论者未换节点，将规则模式改为全局模式后恢复，并称可以稳定复现。
- **检查 IPv4 与 IPv6**：一名评论者怀疑与 IPv6 有关，称 VPS 强制使用 IPv4 后，Gemini 和反重力恢复；这只是单个案例。

### 评论补充

有人使用固定 IP 时遇到问题，Google 地区仍显示美国，换用其他出口后恢复；作者也称自己的节点是自建的。这些案例说明不能仅凭搜索地区或节点类型判断原因。另有评论建议检查账号归属地，但未验证它与本次故障的关系。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265236" target="_blank" rel="noopener noreferrer">突然提示：Gemini 目前不支持你所在的地区</a></span><span class="topic-stats">回复 19 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265068" data-tags="工具与项目|输入法|AI工具|分享创造" markdown="1">
<summary>
<span class="topic-rank">5</span>
<span class="topic-title">UnimeType：通过 AI 转换拼音的免切换输入法</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
UnimeType 尝试解决跨应用时中英文输入法切换的问题：始终使用英文模式，输入中文时先键入拼音，再发送给 AI 转换。作者称已用于 VS Code、终端、微信等场景；首次转换接受率超过 90%，延迟约 500 毫秒，但这些数据尚无独立验证。

### 关键要点
- 产品支持自带 API Key（BYOK）免费使用；实际模型调用成本未说明。
- 作者称支持小鹤双拼和自然码，大写字母通过 `Shift + 字母`输入。
- 输入单个汉字时，可输入拼音后长按 convert 或双击 Caps Lock，打开转换子菜单选字。

### 评论补充
有用户在 Mac 引导过程中找不到输入法。作者建议在设置的搜索框搜索 UnimeType，或到「英文 / English」分类查找，因为它本质上是英文输入法。另有试用者反馈单字或低频词输入不便，作者给出了上述选字方法，但回复中尚无后续验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265068" target="_blank" rel="noopener noreferrer">UnimeType: AI 免切换输入法， 彻底解决中英切换问题</a></span><span class="topic-stats">回复 53 · 收藏 6</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265054" data-tags="工具与项目|VPS|云计算" markdown="1">
<summary>
<span class="topic-rank">6</span>
<span class="topic-title">TierHive 按小时计费的 NAT VPS：价格与限制</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者推荐 NAT VPS 平台 TierHive，称实例按小时计费，删除后停止计费；最低配置月费约 0.1 美元，适合测试网站、监控和尝试操作系统。其“全网唯一”和最低价说法均无独立验证。

### 关键要点

- 最低配置为 128 MiB 内存、1 GB SSD，CPU、IO 和网络均为最低优先级；最低充值 3 美元。
- 每实例提供 20 个共享 IPv4 端口映射，可通过 HAProxy 反向代理使用 80/443；部分地区支持 IPv6。
- 内存和资源优先级可调整，硬盘只能升级，降级需新建实例；备份另收费。作者建议安装时提高配置和优先级，完成后再调低。
- 共享 IP 可能被墙，部分地区 IO 受限，不宜对中国大陆网络加速效果抱有过高预期。

### 评论补充

一位用户称 2 GB 内存、25 GB SSD 配置按全天运行计算约 1.7 美元／月，但指出 CPU 和带宽仅以优先级描述，具体资源不够明确；另一位用户称可用支付宝充值。有用户表示在中国无法注册，也有评论对服务条款提出疑虑；作者对此有不同解释，实际注册资格和条款需自行核实。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265054" target="_blank" rel="noopener noreferrer">推荐一个全网唯一按小时计费的 NAT VPS</a></span><span class="topic-stats">回复 8 · 收藏 14</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265102" data-tags="工具与项目|AI Agent|安卓|远程桌面" markdown="1">
<summary>
<span class="topic-rank">7</span>
<span class="topic-title">开源安卓 Agent 傻妞：虚拟屏幕与单 VPN 双代理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

「傻妞」（Silly Girl）是基于 opencyvis-phone 开发的开源安卓 AI Agent，面向备用机远程控制和自动化场景。作者称项目免费且不收集隐私；这一声明及各项能力尚缺少独立验证。

### 关键要点

- **单 VPN 双代理**：作者称通过一个系统 VPN 同时承接 mihomo 代理分流与 OpenVPN、Tailscale 等异地组网，可兼顾远程消息控制和内网桌面直连。
- **虚拟屏幕与远程桌面**：Agent 可在后台虚拟屏幕工作；用户可通过异地组网或 frp 接管虚拟桌面。
- 支持短信和通知转发，并宣称可通过 ACP 调用云端 Claude、AGY、Codex 协作；还列有定时任务、MCP、浏览器和 Alpine Linux 等能力。
- [GitHub 项目地址](https://github.com/Aprilming/opencyvis-silly-girl)；帖内未提供完整部署步骤、成本或权限边界。

### 评论补充

作者表示仅支持安卓，无需 root，但需要 ADB 调试，并称已在类原生系统上实装；双 VPN 功能的开发者称澎湃 OS 可用，并认为组网后的远程桌面可作为手机控制工具的替代方案。相关体验来自作者及参与开发者，不代表独立测评。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265102" target="_blank" rel="noopener noreferrer">怕被 skydive 卷死赶紧来骗星星：开源手机端 AI Agent ——「傻妞」（虚拟屏幕远程桌面 + 单 VPN 双代理）</a></span><span class="topic-stats">回复 5 · 收藏 9</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265164" data-tags="生活与消费|ChatGPT|跨境支付|订阅" markdown="1">
<summary>
<span class="topic-rank">8</span>
<span class="topic-title">ChatGPT 首月免费活动与付费订阅的支付方式</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

ChatGPT 官网首月免费活动与直接付费订阅，可能面临不同的支付限制。发帖者称，招商银行万事达卡和公司运通商务卡均被拒，尝试线上支付及绑定美区 Apple Store、Google Pay 也未成功。评论提供了若干替代渠道，但适用性仍需自行核实。

### 关键要点

- 有评论称，放弃免费试用后，可尝试通过 App Store 或 Google Play 内购订阅。
- 两位评论者分别表示，日本区 Google Pay 绑定农行 Visa、Google Play 绑定招行万事达成功；这些是个人经验，不代表所有卡或账户均可使用。
- iOS 美区礼品卡充值余额是另一种评论提及的方式，但有读者反馈当时支付宝渠道礼品卡缺货。
- 一位评论者称使用 Wise 成功领取免费月并用于后续扣款；其可用性及开户条件未获进一步验证。

### 评论补充

部分评论认为官网试用活动对银行卡审核更严格，且大陆发行卡可能不受支持，但未提供官方规则；不能据此断定拒付原因。上述渠道能否享受首月免费活动也不明确。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265164" target="_blank" rel="noopener noreferrer">国内想付费 ChatGPT 怎么如此困难</a></span><span class="topic-stats">回复 55 · 收藏 8</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265055" data-tags="生活与消费|健身|运动习惯|生活" markdown="1">
<summary>
<span class="topic-rank">9</span>
<span class="topic-title">如何坚持健身：低成本试练与习惯养成</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

多次办健身卡却坚持不到一个月的读者，可以先降低投入和目标，用短期试练判断自己是否适应，再决定是否长期投入。评论中的方法主要是个人建议和经验，效果因人而异。

### 关键要点

- **先试再买**：可选择计次或月卡健身房，每周练 1～2 次，观察身体适应情况及心理上的抗拒程度。作者附近的月卡健身房首月价格为 99 元。
- **固定出门时间**：一位评论者自述，下班吃饭后规定 7 点半前去健身房，每周至少去 3 次，至今坚持近一年；他认为最难的是出门。
- **换一种运动**：如果不喜欢健身房，可以尝试跑步、骑车、划船或打球，寻找更感兴趣的形式。
- **按需寻求外部约束**：有人建议试用私教，借助动作指导和约课促进训练；也有人选择在家用二手哑铃锻炼。

### 评论补充

对健身搭子存在分歧：作者觉得一个人健身无聊，有人认为搭子有帮助；另有人觉得协调时间和聊天反而影响效率。私教与搭子都只是可选方案，不能保证长期坚持。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265055" target="_blank" rel="noopener noreferrer">健身计划，中年老登势在必行</a></span><span class="topic-stats">回复 108 · 收藏 11</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265150" data-tags="工具与项目|DNS|开源|域名分流" markdown="1">
<summary>
<span class="topic-rank">10</span>
<span class="topic-title">SmartDNS Pro Max：Geosite 订阅与规则诊断</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

SmartDNS Pro Max 是基于 SmartDNS 的开源增强分支，面向需要维护 Geosite 分流规则的用户，将订阅更新、规则诊断和配置管理集中到 DNS 服务中。作者称，不需要这些功能的用户使用上游版本即可。

### 关键要点

- 支持从本地文件或远程 URL 引入 Geosite 数据，为每个数据源设置更新频率；内容变化后热重载，无须重启服务。
- 可通过命令行 `--check-domain-rule` 或 WebUI 检查规则命中、缓存状态、服务器组及查询结果。
- 提供 amd64、arm64 Docker 镜像和配置卷；WebUI 默认账号密码为 `admin / password`，作者建议登录后修改密码。
- 作者称修复了多处崩溃和竞态并经过 ASan 验证；性能及稳定性描述尚无帖内独立验证。

### 评论补充

针对与 mihomo 自带 DNS 的区别，作者认为 SmartDNS 更适合需要解析结果优选、按客户端配置策略、本地域名记录或独立 DNS 服务的场景；这是作者的功能比较，并非独立对测。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265150" target="_blank" rel="noopener noreferrer">[开源] SmartDNS Pro Max 解决 geosite 生态订阅的小烦恼</a></span><span class="topic-stats">回复 3 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265152" data-tags="生活与消费|Google|账号安全|订阅管理" markdown="1">
<summary>
<span class="topic-rank">11</span>
<span class="topic-title">Google AI Ultra 买号失联：退款与续费处理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
作者购买美区 Google 账号使用 Antigravity，12 月 9 日升级至 199.99 美元的 Google AI Ultra，五天后账号被踢下线。密码和二次验证通过后，系统仍要求向陌生手机号发送验证码，选择其他方式则出现会话过期循环。

### 关键要点
- 作者称手中有验证器、辅助邮箱、手机号、Passkey 和付款账单，但仍无法完成登录或进入正常申诉入口。联系 Google One 人工客服后，被告知账号恢复依赖自动化系统。
- 为防止继续扣款，作者已取消 PayPal 自动付款授权、提交退款争议，并向 Google 发工单要求停止续费；**退款和停续结果尚未公布**。
- 作者另称，其 Google AI Pro 账号的地区时常变成中国，导致 Antigravity 无法使用。

### 评论补充
两位评论者称遇到验证问题后通过自拍验证恢复；作者表示自己的账号没有该选项。另有评论者推测陌生手机号可能与原号主有关，作者认为也可能是批量注册账号，原因均未得到证实。买号及付费后无法登录的风险值得留意。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265152" target="_blank" rel="noopener noreferrer">花了 199 刀开通 Google AI Ultra，五天后账号登不上了，连取消续费都成了问题</a></span><span class="topic-stats">回复 67 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265137" data-tags="工具与项目|AI编程|macOS|开源" markdown="1">
<summary>
<span class="topic-rank">12</span>
<span class="topic-title">Capy：通过本地 MCP 为多个 AI 共享窗口上下文</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
Capy 是作者开发的开源 macOS 工具，可在后台记录用户允许采集的前台窗口文字，再通过本地 MCP 供 Claude Code、Codex、Cursor 等客户端按需查询，减少切换工具时重复交代背景的工作。

### 关键要点
- 仅支持 Apple Silicon 和 macOS 14 及以上，需授予屏幕录制和辅助功能权限。安装命令为 `brew install tajpure/tap/capy`，随后运行 `capy setup`。
- 可使用 Balanced 模式只保存文字、不保留截图，并通过白名单限制采集范围；菜单栏支持暂停 AI 查询、查看审计记录和清除最近记录。
- 作者称数据全本地保存、无遥测，使用 SQLCipher 和钥匙串加密；但 AI 客户端读取文字后仍会将其发送给对应模型商，MCP 默认不传截图。
- 自带时间线窗口 Shuttle，可用 `⌥⌘S` 呼出，回看画面和 OCR 文字。作者称后台约占 50 MiB 内存、7% CPU，静止和锁屏时暂停采集。

### 评论补充
作者确认，一位用户询问的 Homebrew 安装路径下 `Capy.app` 是需要授权的应用；该路径包含版本号，可能随安装版本变化。上述性能和隐私描述尚无评论独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265137" target="_blank" rel="noopener noreferrer">AI 越牛逼，我越像传话筒——开源个 macOS 工具，让不同 AI 共享你刚看过的内容</a></span><span class="topic-stats">回复 2 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265064" data-tags="经验与教程|Cursor|AI编程|网络代理" markdown="1">
<summary>
<span class="topic-rank">13</span>
<span class="topic-title">Cursor 第三方模型不可用的排查与恢复</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者反馈，Cursor 更新后，通过 Proxifier 使用 GPT、Sonnet 等第三方模型失效，仅 Grok 模型可用。随后作者卸载 Cursor、删除本地用户数据并重新安装，自述问题已恢复；这是一例有效处理，并不能确定所有同类故障的原因。

### 关键要点

- 有评论建议先停用 Proxifier，改用系统代理测试：若第三方模型恢复，可能是分流规则问题；若仍不可用，可尝试更换节点。
- 评论推测，新版进程名可能绕过原有代理规则，地区也可能影响 Sonnet 的可用性；这些原因在本例中均未获验证。
- 重装并删除用户数据是作者实际验证过的办法，但操作前应注意本地数据删除的影响。

### 评论补充

另有用户表示自己的第三方模型仍可使用；一位用户称 GPT 和 Claude 需要代理。评论还提到参数注入工具作为尝试方向，但没有提供有效性验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265064" target="_blank" rel="noopener noreferrer">Cursor（Grok Build）无法用使用 GPT、Sonnet 等第三方模型了，大家怎么处理的？</a></span><span class="topic-stats">回复 10 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265071" data-tags="AI与开发|大模型|模型评测|问与答" markdown="1">
<summary>
<span class="topic-rank">14</span>
<span class="topic-title">低成本检测大模型能力变化的方法</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

判断模型是否“降智”，可以从个人业务场景出发建立小型基准集，而不依赖单道通用测试题。帖子讨论了日常对比、评测工具和模型指纹识别，但没有给出实测结果。

### 关键要点

- 选取三五道自己业务中的题目，保存基准答案；怀疑能力变化时，用相同题目重跑并对比。
- Claude 与 Antigravity 分开测试，避免混测后难以判断问题来源。单次答错不足以下结论，建议至少跑两轮。
- 有评论建议使用 Langfuse 建立类似 Agent 回归测试的评测体系，但未提供具体配置或成本。

### 评论补充

模型指纹工具 [ModelTrace](https://xqy2006.github.io/ModelTrace) 被用于尝试识别模型降级；推荐者称其只能测试模型库内的模型。若模型路由未变而能力下降，仍需依靠基准测试。另有读者推荐 [dubias](https://github.com/Ikaleio/dubias)，但未说明用法或效果。以上工具及方法均缺少本帖内的独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265071" target="_blank" rel="noopener noreferrer">怎么才能低成本知道模型降没降智啊</a></span><span class="topic-stats">回复 22 · 收藏 7</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265270" data-tags="工具与项目|浏览器扩展|网络请求|开源" markdown="1">
<summary>
<span class="topic-rank">15</span>
<span class="topic-title">NetSnap：批量筛选、脱敏导出网络请求</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

NetSnap 是作者开源的 Chrome/Edge DevTools 扩展，用于整理接口联调、缺陷复现或向 AI 提供排查上下文时的网络请求。它支持筛选后批量导出，避免逐条复制或分享包含大量无关请求的完整 HAR。

### 关键要点

- 从 [GitHub 仓库](https://github.com/kuaoaoaoao/network-request-exporter) 下载 Release 中的 `network-request-exporter-1.0.3-store.zip`，解压后在扩展页开启开发者模式，选择「加载已解压的扩展程序」；若 F12 已打开，需关闭后重开。
- 在 F12 的 NetSnap 面板中执行页面操作，可记录后续请求；支持按 URL、方法和状态码筛选，并按勾选、当前筛选或全部记录导出为 TXT、JSON、HAR，也可复制可读文本。
- 可选脱敏覆盖常见认证头、Cookie 和 JSON 敏感字段，仅影响预览及导出副本，不修改原始记录；分享前仍应检查导出内容。
- 作者称扩展仅声明 `clipboardWrite` 权限，无后端和遥测，数据保存在 DevTools 页面内存中；这些隐私与功能描述尚无评论验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265270" target="_blank" rel="noopener noreferrer">开源一个 Chrome/Edge DevTools 扩展 NetSnap（网抓快照）：批量筛选导出网络请求与脱敏上下文</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265037" data-tags="工具与项目|Android|ADB|开源" markdown="1">
<summary>
<span class="topic-rank">16</span>
<span class="topic-title">Windows 安卓调试工具箱：集成 ADB、scrcpy 和串口</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者为安卓工控主板调试开发了一个 Windows 图形化工具，将 ADB、scrcpy、文件管理和串口等操作集中到一个窗口。项目使用 Python 与 tkinter 开发，以 GPL-3.0 协议开源。

### 关键要点

- 支持 USB、网络 ADB 连接，以及通过配对码进行无线调试；首次启用网络 ADB 可通过 USB 操作。
- 可用内置 scrcpy 投屏并调整码率、分辨率等参数；应用管理支持安装、卸载和查看安装目录。
- 文件管理支持电脑与设备间双向推送、拉取文件及文件夹；另有交互式 Shell、实时 logcat、截图和重启至 Recovery 等功能。
- 工具还提供串口节点查询与收发、网络/DNS 检查、U 盘挂载和相机拍摄等调试入口。
- 作者称单文件 EXE 内置 adb 和 scrcpy，目标电脑无需安装 Python 或配置环境变量；Release 约 55MB。实际兼容性和功能尚无评论验证。

源码与下载见[项目仓库](https://github.com/umqbb-Liu/adb-screen-assistant)及 [Release 页面](https://github.com/umqbb-Liu/adb-screen-assistant/releases)。作者提示仅用于自己拥有或已获授权的设备。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265037" target="_blank" rel="noopener noreferrer">做了个 Windows 安卓主板调试工具箱：ADB+scrcpy 免安装，应用管理/文件传输/无线配对/串口都集成了</a></span><span class="topic-stats">回复 3 · 收藏 4</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265227" data-tags="工具与项目|AI编程|Git|开发工具" markdown="1">
<summary>
<span class="topic-rank">17</span>
<span class="topic-title">repobento：跨仓库工作区与 Git worktree 管理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开源了 Go 命令行工具 [repobento](https://github.com/goodspb/repobento)，用于组织跨仓库 AI 开发工作区，并为不同需求批量创建 Git worktree。工具不复制原仓库；作者称工作区记录 Git remote，队友可通过同步匹配各自机器上的仓库路径。

### 关键要点

- 先运行 `rbo setup`、`rbo scan`，再用 `rbo init -p api -p web` 组合仓库；队友运行 `rbo sync` 同步本地配置。
- 用 `rbo worktree add feat-refund` 为需求创建跨项目 worktree；可通过 `-p web` 指定需修改的项目。完成后可用 `rbo worktree remove` 清理，分支保留。
- 工作区可作为 Git 仓库共享团队规则、skills 和命令；作者称本地工具配置会自动加入 `.gitignore`，工具本身离线运行。
- 支持 macOS、Linux；Windows 使用 WSL 以及 Codex、Gemini CLI 配置的兼容性仍待验证。上述功能和性能主要来自作者自述。

### 评论补充

评论指出部分 AI 工具已支持添加多个目录，OpenChamber 也可按指定目录工作。作者回应，其工具主要面向重复使用不同仓库组合、团队共享配置，以及多需求并行隔离；与 OpenChamber 的配合尚未经作者验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265227" target="_blank" rel="noopener noreferrer">做个调查（顺便骗一下星星）：你们有没有好几个仓库要放在一起让 AI 改的场景？</a></span><span class="topic-stats">回复 4 · 收藏 0</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265070" data-tags="生活与消费|家具|网购|生活" markdown="1">
<summary>
<span class="topic-rank">18</span>
<span class="topic-title">农村自建房选购沙发和茶几的渠道与注意事项</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容
农村老家购买沙发和茶几，可先比较线上价格与本地家具城，再结合实际居住频率、尺寸和配送条件决定。关于线上线下的售后和农村物流，评论体验不一致，不能一概而论。

### 关键要点
- **线下选购**：可向村里人打听乡镇或县城家具城，多逛几家、货比三家；也可留意附近经营多年的家具工厂。
- **检查用料**：一位评论者拆开旧沙发后发现内部使用废建筑木方和模板，外观难以看出问题，选购时宜关注内部用料。
- **预算参考**：有人认为线上特定品牌可在五六千元内买到，也有人称一款 2.8 米实木加真皮沙发实付 7000 元；均为个人经验，不能证明沙发加茶几一定能在预算内买齐。
- **配送与售后**：下单前应确认具体地址能否送达及安装。评论中既有农村沙发送到家门口的案例，也有偏远地区无法送货到家的反馈。

### 评论补充
有用户认为线上售后更好，也有人觉得大件网购出问题后处理麻烦。长期居住还是仅过年短住，也会影响对沙发品质和预算的选择。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265070" target="_blank" rel="noopener noreferrer">农村自建房买沙发到哪买</a></span><span class="topic-stats">回复 50 · 收藏 5</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265294" data-tags="工具与项目|医疗AI|AI编程|开源" markdown="1">
<summary>
<span class="topic-rank">19</span>
<span class="topic-title">Hodos：防止 Agent 反复拟合临床验证集的开源框架</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

Hodos 是作者开源的临床预测建模框架，旨在降低 AI Agent 在小样本队列上反复调参导致验证集过拟合的风险。作者描述的典型问题是：本地交叉验证 AUC 随多轮调参上升，但外部中心测试效果明显下降。

### 关键要点

- 先用 CPU 建立基线，再按需开放 PyTorch 加速或多文件工作区；核心依赖为 numpy、scipy、sklearn 和 pyyaml。
- 调试阶段使用合成数据 `check-local`；正式探索返回分档评分和模块消融结果，减少反复暴露精确分数。
- 通过反作弊自检和单写者账本限制 Agent 修改评分；`hodos confirm` 在读取锁箱标签前记录消费回执，阻止二次解封。
- CeilingMonitor 结合最小可检测效应、跨模型族 OOF 收敛和 kNN 误差下界，辅助判断是否继续调参。
- 项目为 Apache-2.0 许可，作者称 v1.0.1 已通过 29 项单测及 CI；可查看 [项目](https://github.com/iridyne/hodos) 和 [Colab 演示](https://colab.research.google.com/github/iridyne/hodos/blob/main/examples/hodos_60s_demo.ipynb)。

上述功能和测试结果均为作者自述，材料中没有独立验证或外部临床效果数据，不能据此认定框架能彻底防止过拟合。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265294" target="_blank" rel="noopener noreferrer">开源了一个防 AI Agent 把小样本临床预测验证集“刷烂”的建模框架 Hodos（附 60 秒 Colab 实演）</a></span><span class="topic-stats">回复 0 · 收藏 2</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265305" data-tags="工具与项目|订阅经济|商业模型|开源" markdown="1">
<summary>
<span class="topic-rank">20</span>
<span class="topic-title">IAP Break-Even：测算订阅业务回本与后续服务成本</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开源了 [IAP Break-Even](https://github.com/Dot1226/iap-break-even)，用于按月跟踪新增用户的付费、续订、退款及 Token 消耗，分别观察订单、收入确认和现金流，估算订阅业务的回本时间。核心提醒是：**账单利润转正不等于已覆盖未来服务成本，也不等于现金流安全**。

### 关键要点

- 虚构的 AI 订阅 App 案例中，全年广告预算不变、CPI 为 1.50 美元时，第 6 个月单月账单净利转正，第 12 个月累计账单净利约 28 万美元，但已售订单的后续服务成本约 108 万美元，扣除后仍差约 80 万美元。
- 同一组假设下，CPI 改为 1.10 美元，扣除后续服务成本还剩约 48 万美元，项目在第 12 个月回本。这些数字仅适用于案例假设。
- 另一个模拟中，回款时间从 7 天改为 60 天，利润不变，资金缺口峰值却增加约 62 万美元。
- 可在[案例页面](https://dot1226.github.io/iap-break-even/?case=cpi&v=1.5)调整 CPI、续订率和用量；工具采用 MIT 许可，无需注册，可下载单个 HTML 文件离线运行并导出 Excel。以上结果为作者模拟，未见独立验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265305" target="_blank" rel="noopener noreferrer">第 6 个月开始盈利，一年后为什么还没回本？我开源了一个 IAP 商业模型</a></span><span class="topic-stats">回复 0 · 收藏 1</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265320" data-tags="工具与项目|macOS|开源|磁盘清理" markdown="1">
<summary>
<span class="topic-rank">21</span>
<span class="topic-title">开源 Mac 清理工具 Whisk：约 3 MB，支持开发缓存清理</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者开源了 Mac 清理工具 Whisk（轻扫清理），安装包约 3 MB，使用 Swift 和 SwiftUI 开发。作者称在自己的机器上扫描一次不到 2 秒；该速度及清理效果尚无评论验证。

### 关键要点

- 可清理应用缓存、日志、旧安装包及 DerivedData、npm、pip、Homebrew 等开发缓存；不确定的项目标为“需确认”，默认不勾选。
- 支持查找卸载残留、逐层查看空间占用、大文件，以及长期未使用的 `node_modules`、`.build` 和 `target`。默认移至废纸篓，清空前可撤销；另有命令行和定时清理功能。
- AI 解读为可选功能，可接 DeepSeek 或本机模型。作者称只发送路径、大小等信息，不发送文件内容；不配置则不启用。
- 需要 macOS 26 及以上和 Apple 芯片。源码采用 GPL-3.0，安装包据作者称已通过苹果公证；可用 `brew install --cask woodti/tap/whisk` 安装。

### 评论补充

有读者表示尚未升级或希望支持 macOS 15，目前收到的回复没有提供实际使用效果验证。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265320" target="_blank" rel="noopener noreferrer">做了个 3 MB 的 Mac 清理工具，免费开源</a></span><span class="topic-stats">回复 4 · 收藏 3</span></p>

</div>

</details>

<details class="topic-card" data-topic-id="1265122" data-tags="经验与教程|iPhone|苹果智能|ChatGPT" markdown="1">
<summary>
<span class="topic-rank">22</span>
<span class="topic-title">港版 iPhone 17 更新后恢复 GPT 的设置经验</span>
</summary>

<div class="topic-content" markdown="1">

<div class="topic-article" markdown="1">

### 核心内容

作者称，港版 iPhone 17 更新到其所述的 27.3 后，苹果智能从 GPT 变成了千问。作者原本已使用美区账户和英文系统，后来将商店账户也设为美区，并开启全局代理，称 GPT 已恢复。

### 关键要点

- 遇到类似情况时，可检查系统语言、账户地区、商店账户地区及网络代理设置；上述组合是作者的个人解决经验。
- 作者开启了全局代理，但另一位港版用户称 iCloud 和商店均为美区，使用 Stash 且 Apple 分组直连时仍可使用 GPT，因此全局代理是否必需并无一致结论。
- 另一位日版 iPhone 16 Pro 用户称，自己的 GPT 需要开启代理才能显示登录和使用。

### 评论补充

有评论建议使用繁体中文，但未给出验证过程；也有人提及降级，未提供具体步骤。上述经验主要涉及非国行设备，不能据此判断国行是否适用。版本号及不同设置的实际效果均未经独立核验。

</div>

<p class="topic-source"><span class="topic-source-link">原链接：<a href="https://www.v2ex.com/t/1265122" target="_blank" rel="noopener noreferrer">港版的 iphone17 之前苹果智能 gpt 用的好好的 27.3 更新之后为什么也变成千问了😭</a></span><span class="topic-stats">回复 16 · 收藏 1</span></p>

</div>

</details>
