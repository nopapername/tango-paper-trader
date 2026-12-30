# Tango Paper Trader 谷歌商店后台填写教程

适用安装包：0.3.59。资料日期：2026-12-30。以下是准备好的填写内容，不表示已获 Google 审核批准。后台字段可能随账号、地区和界面版本变化；身份、地址、邮箱及经营身份必须填写发布者自己的真实信息。

## 1 注册与账号设置

入口：https://chrome.google.com/webstore/devconsole

登录长期使用的 Google 账号，按页面支付一次性注册费、阅读并接受协议，开启 Google 两步验证。

| 字段 | 填写方式 |
| --- | --- |
| Publisher name 发布者名称 | 你的真实公开发布者名称；可以使用 Tango 项目的品牌名称，但不要冒充 GMGN 或 Google |
| Contact email 联系邮箱 | 你长期接收审核和支持邮件的真实邮箱，完成邮件验证；GitHub Issues 不能代替账号必填邮箱 |
| Trader / Non-Trader | 按你的实际经营身份选择，免费不自动等于 Non-Trader |
| 法定姓名、地址、电话、身份材料 | 仅在 Google 正式后台按实际要求填写，不粘贴项目资料中的占位信息 |
| 网站所有权验证 | 有自己的网站再验证；没有时不要声称已验证 GMGN 或 github.com 的所有权 |

## 2 上传软件包

在开发者后台打开现有扩展 Tango Paper Trader（ID 为 `geajcgajdpbiaenjjneccjddbbmipdae`），进入 Package 上传新版本 `tango-paper-trader-0.3.59.zip`。核对名称、版本 0.3.59 和 Manifest V3。保留原商品条目和扩展 ID，避免新建重复商品。

ZIP 根目录直接是 manifest.json、src、assets 等安装文件。不要上传整个 GitHub 仓库 ZIP，不要把 store-assets、用户 JSON 备份和测试日志一起上传。

## 3 商品详情 Store listing

| 字段 | 具体填写 |
| --- | --- |
| Name | 简体中文：Tango Paper Trader — Meme模拟交易练习；英文：Tango Paper Trader；从本地化 manifest 读取 |
| Summary / Short description | 简体中文：在 GMGN 练习六链 Meme 模拟交易，查看仓位、盈亏、买卖复盘与日报。无需连接钱包。英文见 LISTING.en.md；从本地化 manifest 读取 |
| Detailed description | 默认简体中文页复制 LISTING.zh-CN.md 的详细说明正文；英文语言页复制 LISTING.en.md 的 Detailed description 正文；不复制标题、版本或编辑备注 |
| Category | 从实际选项选择最符合交易练习和分析工具的类别；若有 Tools 可优先考虑，不要随意归为真实金融交易服务 |
| Language | 默认语言选择简体中文（zh_CN），保留 English（en）语言页，各填对应语言文案 |
| Homepage / Website | https://tango-paper-lab.quirkylily.chatgpt.site/ |
| Support URL | https://github.com/nopapername/tango-paper-trader/issues |
| Official URL / Verified publisher | 没有验证自己域名时留空；不要把 GitHub 仓库链接冒充已验证域名 |
| Promotional video | 没有视频时留空，不填写无关视频 |

安装包包含 _locales/zh_CN 和 _locales/en，并设置 default_locale 为 zh_CN。上传新版后核对后台简体中文默认语言与英文语言页；名称和简短说明由 manifest 本地化消息提供，长描述分别粘贴。浏览器显示名称会跟随其语言选择。插件内语言偏好仍由原有设置控制，不会重置。

## 4 图像上传

| 字段 | 选择文件 |
| --- | --- |
| Store icon 128×128 | 安装目录 assets/icons/icon-128.png |
| Small promotional tile 440×280 | store-assets/promo-440x280.png |
| Screenshot 1 | screenshot-05-trenches-sol.jpg |
| Screenshot 2 | screenshot-04-trenches-bsc.jpg |
| Screenshot 3 | screenshot-01-trading.jpg |
| Screenshot 4 | screenshot-02-replay.jpg |
| Screenshot 5 | screenshot-03-chart-refresh.jpg |
| Marquee 1400×560 | 未制作，非必需项可留空 |

五张截图均为 1280×800 JPEG，来自 0.3.38 的实际页面。它们早于组合战壕和本次按钮尺寸适配，复用前检查展示内容是否仍然准确。上传后检查裁切、排序和清晰度。推广图和截图都不上传到 Package 页。

## 5 隐私规范 Privacy practices

### 单一用途 Single purpose

可直接复制英文：

Provide local Meme-token paper-trading practice and review on supported GMGN pages, including simulated positions, profit/loss and recorded trade replay. The extension does not connect wallets, sign transactions or broadcast real trades.

### 权限用途 Permissions justification

storage：

Store paper accounts, preferences, retained simulated fills, daily PnL aggregates, token review notes and bounded replay data in the current browser. Session storage records the user's temporary confirmation preference. No Tango account synchronization server is used.

https://gmgn.ai/*：

Read public chain/token market observations from the active GMGN page, bind the current token, display labeled paper-trading controls and valuation badges, and render compatible chart markers. The site-context observer extracts relevant market and chart-axis fields. Turning the master switch off stops market response parsing. The observer does not provide arbitrary extension API access to the website.

https://api.coingecko.com/*：

Request public native-asset/USD reference prices used to value simulated accounts and display USD summaries. Paper-account balances, fills and preferences are not included in these requests.

https://api.dexscreener.com/*：

Request fallback public token quotes on supported chains when an eligible GMGN observation is unavailable. Requests identify the public chain and token contract, not a user's wallet or paper account.

不额外申请 tabs、history、debugger、userScripts 或全部网站权限。若后台出现与实际 manifest 不符的权限，先确认上传包，不要随意编造用途。

### 远程代码 Remote code

当前有网站图表 iframe 恢复逻辑，建议明确选择有相关远程执行情形并提交下面的技术解释，交由审核判断隔离上下文例外；不要只因扩展自身脚本本地打包就不披露图表恢复。

All extension application logic is packaged locally. For a persistently empty identified GMGN native chart iframe, the website MAIN-world helper reuses the site's original chart HTML after checking the same-origin GMGN TradingView base and script paths. It does not execute that document in extension-origin popup or dashboard pages and does not give the site's code access to extension APIs. This behavior is disclosed for assessment under the MV3 exception for contexts isolated from extension APIs; no approval of that exception is presumed. Quote endpoints return data. GMGN Handgun/Kaching audio is media, not remotely loaded application JavaScript. See src/content/page-main.js and the privacy policy.

### 数据类型 Data usage

本地处理也必须披露。下面是根据0.3.59行为的填写建议，按后台具体定义核对：

| 数据类别 | 当前填写建议及范围 |
| --- | --- |
| Website content 网站内容 | 勾选：读取GMGN公开代币、价格、市值、供应量、图表和相关响应字段 |
| Web history 浏览活动 | 按涉及页面URL的定义披露：仅当前GMGN链/代币路由，用于绑定交易对象；无全浏览器历史采集 |
| User activity 用户活动 | 勾选：插件内用户主动模拟下单、设置、成交复盘记录和主动填写的代币笔记；非全站点击或键盘追踪 |
| Financial/payment information | 不处理真实银行卡、支付凭证、钱包密钥或真实资产账户；模拟本金、仓位和成交需在说明中明确。若后台类别定义同时包含模拟财务记录，则按该定义勾选并注明模拟范围 |
| Personally identifiable information | 不收集姓名、邮箱、电话等用户身份信息 |
| Authentication information | 不读取密码、私钥、助记词或认证Cookie |
| Personal communications | 不采集私信或邮件；不把旁边社媒面板显示的内容作为插件采集数据 |
| Health information | 不采集 |
| Location | 不主动定位或进行IP地理位置推断；行情、音频和图标提供方能收到连接 IP 等网络信息，隐私政策已说明 |

可复制补充说明：

GMGN page observations and the current token route are used only for the visible paper-trading features. Simulated account settings, orders, positions, review notes and fills are processed/stored in the current browser, not uploaded to a Tango server. Quote, audio and icon requests expose connection metadata to the providers without including simulated balances or history. The position drawer only loads HTTPS icons from gmgn.ai, gmgnstatic.com and their subdomains, without sending a referrer. No browser-wide browsing history, authentication credentials, real payment details or wallet secrets are collected.

Limited Use 三项声明：仅在核对与实际行为一致后勾选“不出售数据”“不用于无关用途”“不用于信用评估或放贷”。不要将处理数据一栏全部选无。

### 隐私政策 URL

https://github.com/nopapername/tango-paper-trader/blob/main/PRIVACY.md

0.3.59 隐私政策已说明持仓图标的来源与网络请求。提交前请在未登录GitHub的窗口验证该链接公开可访问。

## 6 测试说明 Test instructions

可直接复制：

1. Install the submitted extension in standard desktop Chrome. No Tango login, wallet or real funds are required.
2. Complete initial simulated-capital setup. Click Open GMGN to save setup and open GMGN.
3. Open https://gmgn.ai/?chain=sol or https://gmgn.ai/?chain=bsc and locate controls labeled Tango/Paper. Do not use GMGN real-trading controls.
4. Paper-buy a small amount, wait for settlement, then sell 25% and the remainder. Check the ledger, account balance and PnL. Simulated fees/slippage can create an immediate loss.
5. Open token trade replay, inspect points and fill details. Dashed fill-to-fill lines are not historical market candles. Compatible native charts show paper-entry/exit lines.
6. Open the extension dashboard in standard Chrome. Check Overview, Positions, History, Calendar and CSV/JSON/PNG export. Do not reset or overwrite another user's data.
7. Verify sound toggle, master switch, GMGN navigation and privacy link. No credentials are supplied or required by Tango. GMGN website availability is controlled by that service.
8. Test all four GMGN quick-buy sizes and check the matching paper controls in narrow columns. Switch between single, combined and embedded trenches. Check the card's chain and native amount, then the account chain on the balance and daily PnL.
9. Compare the two market cap values with the GMGN header. Estimates based on verified price and exact total supply carry an “≈” mark. Save a test note and check it by date and chain in Daily review.

## 7 分发 Distribution

价格选 Free。可见性：准备公开上架选 Public；只让持链接者访问可选 Unlisted；限定测试人员可选 Private，并配置实际测试账号。按目标地区及后台验证要求选择分发地区。不要假设免费就免除身份验证。

若出现广告、推广或商业模式的问题，按实际功能如实回答；不要为了通过审核填写与代码行为不符的答案。发布者本人完成协议、付款和身份验证。

## 8 最后检查与提交

确认版本 0.3.59、安装 ZIP 含 45 个文件，并核对图标、截图、长描述、支持入口、隐私政策、权限理由和数据声明。1,450 项自动化测试通过，在线检查覆盖六链快买界面，模拟成交仅在独立账户的 ETH UNI 上完成。详见 [VERIFICATION.md](VERIFICATION.md)。

建议选择审核通过后手动发布，避免未经最终检查自动上线。保存所有资料；具体字段和提示以你账号的实际后台为准。本文不代替实际审核结果。

## 官方操作文档

- https://developer.chrome.com/docs/webstore/publish
- https://developer.chrome.com/docs/webstore/cws-dashboard-listing
- https://developer.chrome.com/docs/webstore/cws-dashboard-privacy
- https://developer.chrome.com/docs/webstore/program-policies/user-data-faq
- https://developer.chrome.com/docs/webstore/cws-dashboard-distribution
- https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements

## 既有界面调整

GMGN入口统一为“打开 GMGN / Open GMGN”，无邀请入口及仅保存设置按钮已移除。首次点击会保存设置并打开原有GMGN地址。盈亏日历保留“当前链交易记录”，底部改为新人扫链教程；扩展弹窗也有教程入口，详情交易面板不显示教程。教程链接：https://t.co/H2RSVQV4sX 。

## 已保留的本地化

简体中文为默认扩展元数据，同时保留英文；插件内语言偏好不变。英文隐私政策使用当前按钮名称“Open GMGN”。

## 0.3.59 变更与审核补充

- 战壕按钮跟随 GMGN 自定义中的四档大小。检查窄列、双按钮、从组合切回单链、详情页内嵌战壕和明确输入零金额时的行为。组合模式使用卡片所属链的 Tango 原生币买入预设。
- 详情面板优先显示明确的市值，估算的 FDV 标有“≈”。本轮保留 2% 报价一致性检查，修复兼容图表的恢复与买卖标记重绘。仅成交成功后保存勾选的免确认偏好。
- 持仓抽屉限制代币图标来源，关闭总开关后停用行情响应解析。按本次隐私政策核对第三方请求和本地笔记。
- “打开 GMGN”使用邀请码 X9cuc5jd，GMGN 可能据此建立推荐关系。插件不承诺手续费折扣，不在后台追加或替换浏览页面的邀请码。发布者需按真实推广安排和后台要求核对披露内容。
