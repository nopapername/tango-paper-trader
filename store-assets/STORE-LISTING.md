# Tango Paper Trader · Chrome Web Store · 0.3.59

以下为中英文上架说明及审核资料。简体中文为默认语言，英文为独立语言页。上架由发布者在现有商店条目提交审核。[填写步骤](SUBMISSION-GUIDE.zh-CN.md) · [版本校验](VERIFICATION.md)

## 中文商店文案

名称　Tango Paper Trader — Meme模拟交易练习

简短说明　在 GMGN 练习六链 Meme 模拟交易，查看仓位、盈亏、买卖复盘与日报。无需连接钱包。

### 详细说明

Tango 是独立于 GMGN 的免费 Meme 模拟交易工具。在 GMGN 页面用模拟资金练习入场、加仓、分批卖出和收回本金。无需连接钱包，Tango 不签名或广播真实交易。练习时请认准带有“模拟盘”标识的按钮。

战壕快买

支持 Solana、BSC、Ethereum、Base、Robinhood Chain 和 X Layer。每条链有独立的模拟余额和仓位。普通战壕和代币详情页内嵌战壕都支持模拟快买。

单链时，主按钮跟随 GMGN 对应列的金额，第二档跟随相应预设。明确留空时沿用正数模拟兜底金额，明确为零或输入无效时禁用对应按钮。组合战壕按卡片所属链使用 Tango 的第 1、2 档原生币买入预设。余额和今日盈亏标明正在查看的账户链。

0.3.59 适配新版战壕布局，模拟按钮跟随 GMGN 的四档大小设置，并在窄列内调整尺寸。打开一次 GMGN“自定义”以同步“买后代币详情”选项，可选择新标签、当前页或不打开。读取前默认不打开。

查看估值和盈亏

详情交易面板显示持仓数量、原生币估值、市值和盈亏。优先显示行情明确提供的市值。若只能按已验证单价和精确总供应量推算，面板会以“≈”标注完全稀释估值（FDV），它可能与流通市值不同。

“今日盈亏”统计当前查看链按浏览器本地日期计算的已实现净盈亏，不包含未平仓的浮动盈亏。跨日重新统计，余额、持仓和日历历史保留。拖动面板或盈亏框边角可分别缩放至 75%–150%，点击“↺”恢复默认大小。

复盘与备份

在兼容图表上查看模拟成交横线，从历史记录或详情页查看买卖点。缺少完整行情时，虚线只连接成交点。点击买入余额上方的“代币复盘”记下思路，在盈亏日历的“每日复盘”按日期和链查看或编辑。可导出日报和成交图片、CSV 记录及含笔记的 JSON 备份。导入不含笔记的旧备份时保留当前笔记。

支持简体中文、英文及深浅主题。确认交易时选择的免提示偏好在成交成功后生效，可在设置中重新开启确认。扩展弹窗提供使用教程、隐私政策和作者入口。

数据与外部服务

模拟账户和笔记保存在当前浏览器。Tango 读取 GMGN 公开行情，可能向 CoinGecko 和 DEX Screener 请求参考报价，并请求 GMGN 音效及受限来源的代币图标。关闭总开关后停止解析行情响应。“打开 GMGN”使用邀请码 X9cuc5jd，GMGN 可能建立推荐关系，不承诺用户手续费折扣。模拟练习不要求使用邀请码。

网页改版、行情缺失或延迟可能影响显示和模拟结果。模拟结果不保证实际交易收益。

## English store copy

Name — Tango Paper Trader

Short description — Paper trade tokens across six GMGN chains with local, bilingual portfolio analytics.

### Detailed description

Tango is a free, independent tool for practicing meme token trades on GMGN. Use simulated funds to enter a position, add to it, sell in stages or recover your principal. No wallet connection is required. Tango never signs or broadcasts real trades. Use only the controls labeled for paper trading.

Quick buys in Trenches

Practice on Solana, BSC, Ethereum, Base, Robinhood Chain and X Layer. Each chain has its own simulated balance and positions. Paper quick buys work in the main trenches and in trenches embedded on token pages.

On a single chain, the first button follows the GMGN column amount and the second follows the corresponding preset. A confirmed blank field uses a positive paper fallback. Zero or invalid input disables that action. In combined trenches, each card uses Tango native-asset presets 1 and 2 for its own chain. The balance and daily PnL show which account you are viewing.

Version 0.3.59 adapts to the updated GMGN layout, follows all four button sizes and fits narrow columns. Open GMGN Custom once to sync your after-buy preference. Choose a new tab, the current tab or no navigation. Tango stays on the page until it reads that preference.

Valuation and PnL

The detail panel shows token quantity, holding value in the native asset, market cap and PnL. It prioritizes explicitly reported market cap. When only a verified unit price and exact total supply are available, “≈” marks the estimated fully diluted valuation (FDV), which can differ from circulating market cap.

Today's PnL shows realized net PnL for the selected chain on the browser's local date. It excludes unrealized gains and losses. Each new day starts a new total without resetting balances, positions or calendar history. Drag the edges or corners of the panel and PnL bar to resize each independently from 75% to 150%. Click ↺ to restore the default size.

Review and backup

See simulated trade lines on compatible charts and inspect fills from History or a token page. When market history is incomplete, dashed lines only connect recorded fills. Write a token note above the buy balance and review or edit notes by date and chain in the PnL calendar. Export daily reports, trade images, CSV history and JSON backups with notes. Importing an older backup without notes preserves existing notes.

Choose English or Simplified Chinese and light or dark mode. A request to skip future confirmations takes effect after a successful fill. Re-enable confirmations in Settings. The popup links to the guide, privacy policy and author profile.

Data and external services

Paper accounts and notes stay in this browser. Tango reads public GMGN market data and may request quotes from CoinGecko and DEX Screener, GMGN sounds and token icons from permitted hosts. Turning off the master switch stops parsing market responses. “Open GMGN” uses code X9cuc5jd. GMGN may establish a referral relationship. No fee discount is promised and no referral is required for paper trading.

Site changes, missing data and delays can affect display and simulated results. Simulated results do not guarantee real returns.

## Privacy and permission fields

Single purpose / 单一用途：Provide local simulated Meme-token trading practice and review on supported GMGN pages. / 在受支持的 GMGN 页面提供本地 Meme 模拟交易练习和复盘。

- `storage` keeps paper accounts, settings, fills, daily totals, notes and a bounded replay cache in the current browser. Session storage holds the temporary confirmation preference.
- https://gmgn.ai/*: identify current-chain/token public observations, display clearly labeled paper controls and overlay compatible chart markers. MAIN-world scripts passively observe relevant market responses and chart axes. The master switch disables market response parsing.
- https://api.coingecko.com/*: obtain native-asset/USD public reference prices.
- https://api.dexscreener.com/*: obtain fallback public token quotes only on explicitly supported chains.
- The manifest requests no tabs, history, wallet, debugger, userScripts or all-sites permission.

Privacy URL after publishing and verifying the updated policy: https://github.com/nopapername/tango-paper-trader/blob/main/PRIVACY.md . The same policy is included in privacy.html and linked inside the extension. Verify the published main-branch policy before entering that URL in a submission.

Support: https://github.com/nopapername/tango-paper-trader/issues
Homepage: https://tango-paper-lab.quirkylily.chatgpt.site/
Tutorial: https://tango-paper-lab.quirkylily.chatgpt.site/tutorial/

Data-use answers must describe actual behavior, not assume that local-first means no data handling. The extension handles paper activity/settings locally and reads GMGN website content. External quote requests contain public asset identifiers/token contracts and expose ordinary network metadata to providers. No paper-account server upload, advertising analytics, wallet credentials, authentication collection or real financial transactions are implemented. Review the current dashboard's field definitions before selecting categories. Do not claim browser-wide history collection or upload of paper balances.

Limited Use: certify only the practices described in the included privacy policy. No sale of user data, personalized-ad use, creditworthiness/lending use, or unrelated tracking.

## Remote code and chart recovery reviewer notes

All extension application logic is packaged locally. No eval, new Function, remotely imported application module or remotely interpreted command is used. Market endpoints provide JSON data. Buy/sell audio is requested from GMGN Handgun.mp3 / Kaching.mp3 at runtime, with locally synthesized fallback cues. No remote JavaScript is loaded for audio playback.

The extension also operates on a third-party website that has its own remote TradingView code. src/content/page-main.js runs only in GMGN's MAIN world. For a persistently empty, identified native chart iframe, recovery captures only the site's original HTML blob, verifies its same-origin GMGN TradingView base and script paths, and reuses that unchanged document as the native iframe's srcdoc once. It does not run that HTML in popup/dashboard/extension-origin pages, grant the site's JavaScript extension API access, or load third-party code as extension application logic. The isolated content script uses narrowly handled DOM/market messages, not arbitrary site commands. Navigating to another chart removes obsolete recovery content.

This behavior is disclosed for review under the MV3 exception for code in contexts isolated from extension APIs. It is not a claim that every iframe automatically qualifies, nor a request to bypass review. Policy: https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements

Regression coverage: healthy/disabled/unrelated frame preservation, one recovery only, asynchronous navigation, stale-srcdoc removal, wrong external script/base rejection and no chart-recovery imports in extension pages. No production chart-recovery behavior was removed for this store preparation.

The position drawer fetches token icons only over HTTPS from gmgn.ai, gmgnstatic.com and their subdomains. Requests omit the referrer. Icon and audio services may receive ordinary connection metadata, including IP address, requested resource and time. Other icon sources fall back to a text initial.

The “Open GMGN” buttons use referral code X9cuc5jd. GMGN may associate a referral with that click. There is no promise of a fee discount. Tango does not inject a code into pages in the background. The code does not affect paper results. Users can practice without a referral.

## Reviewer test instructions

1. Use a clean standard Chrome profile for this package. No Tango account, keys or real wallet are required. Access to GMGN can vary by region.
2. Choose language and simulated starting capital. Check the “Open GMGN” action and the packaged privacy policy. Use only labeled Tango paper controls for the tests.
3. On SOL and BSC, change the GMGN quick-buy size. Inspect the four available sizes in regular and narrow columns, then verify both amounts. Entering zero disables the corresponding paper button.
4. Switch to combined trenches and verify the native-asset presets on each card. Check the displayed account chain. Open a token detail page and inspect its embedded trenches. Return to one chain and check the buttons reappear.
5. With confirmations enabled, cancel a test order and verify the next one still requires confirmation. On a quoted token, paper-buy a small amount and sell 25%, then the remainder. Confirm fills, sounds, daily PnL and the native balance. Never use a pre-existing position.
6. Compare both displayed market caps to GMGN. An estimate is marked “≈”. Check markers after reload on a compatible chart, then inspect recorded fills and dashed lines in replay.
7. Save a synthetic note and review it by date and chain. Use the dashboard tabs, history search, daily reports, CSV, JSON and PNG exports. Do not reset or import over existing user data.
8. Verify the guide, author and support links. Toggle sounds and the master switch. Check that visual feedback still works if browser audio is blocked.

## Assets and publisher tasks

- Icons are under `assets/icons/` in 16, 32, 48 and 128 px sizes. Use `promo-440x280.png` for the small promotional tile.
- The five screenshots are 1280 × 800 JPEGs captured with 0.3.38. They predate combined trenches and later UI refinements. Check their accuracy before reuse.
- The packaged audio fallback is synthesized locally. The publisher reports no authorization issue for GMGN media. Independent licensing verification is outside this test. See `assets/NOTICE.txt`.
- Upload only `tango-paper-trader-0.3.59.zip` with `manifest.json` at its root. Listing copy and images stay outside the package. The publisher verifies the account, distribution, permissions, disclosures and agreements before submitting for review. No Google review outcome is implied.
