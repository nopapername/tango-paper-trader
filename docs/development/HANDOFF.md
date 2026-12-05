# 开发交接状态

更新日期：2026-12-05，Asia/Shanghai。

新电脑可直接复制使用：[完整 Codex 项目交接提示词](CODEX-HANDOFF-PROMPT.zh-CN.md)。环境安装与构建步骤见仓库根目录 `DEVELOPMENT.md`。

## 可恢复基线

- 已发布并经用户验收的插件版本：**0.3.57**。
- 运行发布标签：`v0.3.57`；运行文件所在发布提交：`9e4241b728fd7e25a2535899b41bbc3861b695b6`。
- 随后的主分支元数据提交 `d46320a9c5f2f3b0f50cc44b353f1602ba939233` 移除了额外上架资料 ZIP，插件运行文件未改变。当前主分支还包含本次完整开发资料；以 `git log` 为准，不要重置到旧发布提交来开始开发。
- 唯一商店插件包：`store-assets/tango-paper-trader-0.3.57.zip`。
- ZIP SHA-256：`d42f55d0ceeea95d96eaffe81b6a901248cef03edc3196e6d7a46d0579b3f63f`。
- ZIP 内45个运行文件；完整测试基线1,378项通过。开发文件不进入该ZIP。

## 最新功能及回归边界

- 详情面板“代币复盘”为买入余额上方的紧凑绿色图标入口。一个输入框，每链、每合约、浏览器本地日期一份笔记。
- 盈亏日历提供独立“每日复盘”，支持日期/链筛选和编辑；日历日期原来的盈亏日报分享保留。
- 笔记使用独立本地存储、closed Shadow DOM、4,000字符/份和1 MiB独立总空间。保留草稿关闭保护、多标签修订冲突检测和旧备份兼容。账户重置不会清除笔记。
- JSON备份包含笔记；含笔记的新备份导入替换笔记，不含笔记的旧备份导入保留现有笔记。不要自动导入或修改用户数据。
- 0.3.51–0.3.54 包含详情内嵌战壕快买、GMGN买后导航同步、卖出报价失败主动刷新和官网链接身份误判修复。报价失败不会自动重试卖出。
- 单链快买跟随GMGN明确输入；组合页每张卡片使用其链的Tango原生币预设1/2。不要把组合栏金额跨链换算下单。
- 底部是当前查看链的本地日期已实现“今日盈亏”，不是总浮动盈亏。余额、持仓及日历历史不随日期重置。
- 最近在线验收覆盖BSC/SOL和组合战壕、持仓抽屉、已有持仓估值与历史买卖点、盈亏日报原生币/USD、复盘草稿、面板折叠和预设编辑取消。最后一轮未新增成交，未重新验收扩展内部面板和实际扬声器音效。不要声称六链已在本轮重新完成连续交易。
- 未发现已确认、尚待修复的新缺陷；此结论仅限已完成范围，未来GMGN改版、网络或行情缺失需重新验证。

## PR #1 已合并，待 GMGN 在线验收与发布

- 修复点击新标后快速买入反复提示“无法获得实时价格”（`invalidQuote`）的链路问题，并在确认弹窗增加永久关闭选项：
  - `src/content/content.js`、`src/shared/i18n.js`：
    - `preferObservationDimensions()` 补齐对称清理逻辑：当实时 DOM 仅提供 `priceUsd > 0` 且 `marketCapUsd === 0`（如 GMGN 新标页 `BaseInfoPriceView` 未渲染 MC 项）时，清空较旧的 `GMGN_NETWORK` 缓存 `marketCapUsd`，避免实时 DOM 价格与较旧网络缓存市值配对触发 `coherence` 误杀；`resolvePaperTradeQuote()` 同步启用该优先路径，并在具备 `GMGN_EXACT` 精确供应量时用 `priceUsd * totalSupply` 补齐 `executionMarketCap`。
    - `buy()` 在详情页首次解析不到有效报价时（包含 `fastMode`）补齐 `entryDetailNeedsRead` -> `readEntryDetailContext`，再通过 `resolveCommitPaperTradeQuote` 读取已验证实时 DOM 头部报价；`resolveCommitPaperTradeQuote` 在 `position` 为空时保留 `persistedQuoteContext`；新增 `recoverRejectedBuyQuote`，在 `buy()`/`commitBuy()` 报价被拒时记录 `data-tango-buy-rejection` 并触发后台静默刷新。
    - 确认弹窗新增受信任事件保护的「永久不再提示（可在设置中重新开启）」勾选框（`#tango-skip-permanent-confirm`），勾选并确认后仅通过 `patchRuntimeSettings({ confirmationEnabled: false })` 持久化生效，不再设置 `runtime.suppressConfirmForSession`（确保设置页重新开启或保存返回 `storageFull` 失败时仍保持确认生效）；保留原有会话级免提示（`#tango-skip-session-confirm`）及非信任事件拦截。
    - `renderPanel()` 的「当前市值」仅展示已观测真实市值或「实时单价 × 已验证 `GMGN_EXACT` 精确供应量」推导值，不再把 `LAUNCHPAD_RULE`/`UNKNOWN_FALLBACK` 等 `$3,200` 占位市值展示为当前市值。
    - `patchRuntimeSettings()` 对幂等的设置保存增加 1 次 120ms 瞬态重试（跳过 `extensionReloadRequired`/`invalidSettings`/`storageFull`），并在扩展重载失效时明确提示刷新页面而非误报「无法保存设置」。
  - `src/content/content.js`、`src/core/engine.js`：保持主分支 `86c2c9b` 原有的严格 `2%` 精确供应量市值一致性校验，不按整档数值猜测放宽网络或跨来源报价。
  - `src/core/state-coordinator.js`、`src/core/state.js`：未知供应量新标的事实报价回退白名单补充 `DEXSCREENER`。
- 已复审提交 `b5b2f10`，合并提交为 `e9cd79e`。主分支源码已包含上述修复，清单版本目前仍为 0.3.57。已发布的 0.3.57 ZIP 对应原发布提交；准备发版时应更新版本并重建 ZIP。
- 新增 11 项回归测试（`tests/content-runtime.test.js`、`tests/engine.test.js`、`tests/state-coordinator.test.js`）。
- 合并前在 Windows / Node 22 运行完整测试：1,389 项通过、0 失败、0 跳过，含无头 Chrome；另有 3 项独立回归通过（恢复确认、设置写入失败、隐藏 Fourmeme 占位市值）。静态检查和构建通过。
- 待办：使用隔离的 Chrome 测试环境加载 dist/tango-paper-trader，在线验收 GMGN 新标买入、实时市值和永久确认开关。行情页面消息来源认证与第三方代币图片仍是既有安全和隐私待办。

## 继续工作的位置

仓库根目录现在就是完整开发工作区；不要再依赖旧电脑Temp路径。性能测试引用的两份历史源码已纳入 `tests/fixtures`。浏览器DOM回归需要本机Chrome/Chromium；非标准位置使用 `CHROME_PATH`。

生产功能源码、安装包和隐私政策未因本次换机整理而修改。发布工作流在 `.github/workflows/release.yml`，主分支不提交生成的 `dist`、临时审计结果、浏览器配置、账户备份或私钥。

商店文案和5张旧截图在 `store-assets/`。截图实际拍摄于0.3.38，未展示后续紧凑复盘入口，不要标注为最新截图。教程、作者入口、邀请码及现有外链行为未改动；相关调整须遵循用户的当前要求。

## 新电脑首次验收

长期交接约定：用户会经常换电脑。每次重要开发、修复、验收、发布或环境变化后，更新本文的当前版本、完成进度、实际测试及未验证范围、已知问题、待重载/手动步骤和下一步；当开发指南或完整提示词过时时一并更新。经授权同步主分支时，交接文档随代码一起提交推送，无需用户再次提醒。未完成工作明确标记，不把历史测试写成本轮结果，不记录私密账户数据；不因此擅自发布新版本。

1. 确认仓库与分支，阅读 `DEVELOPMENT.md`。
2. Node.js22+、Chrome就绪后运行 `npm test`、`npm run check`、`npm run build`；Windows可用 `npm.cmd`。
3. 确认构建输出文件与已发布ZIP一致；当前目录新增的开发文件不得出现在输出中。
4. 新浏览器加载构建目录后再做只读验收；需要账户数据时由用户从对应旧浏览器备份迁移。
5. 开始新功能前记录实际测试基线和待办，避免只依赖旧聊天上下文。
