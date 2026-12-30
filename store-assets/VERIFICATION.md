# 0.3.59 验收摘要 / Verification

2026-12-30 · Windows · Node.js 22.18.0 · Chrome

- [tango-paper-trader-0.3.59.zip](tango-paper-trader-0.3.59.zip) · 258,270 bytes · 45 files
- SHA-256 `918b8d0cef1a3bf077ea232be8ff1ce3f8ce1a288f4f455c2250953a7567dca0`
- [逐文件 SHA-256 / Per-file SHA-256](PACKAGE-SHA256.json) · [完整验收记录 / Test log summary](../docs/development/GMGN-ACCEPTANCE-0.3.59.zh-CN.md)

## 中文

1. 重新执行 `npm.cmd test`、`npm.cmd run check`、`npm.cmd run build`。1,450 项测试全部通过，零失败、零跳过，26 个引用通过检查。
2. 以重建前的在线验收目录为准，比对源码、重新构建输出与 ZIP 解压内容。45 个相对路径和文件字节逐一相同。根目录为扩展清单所在层级，未打入测试、开发交接文档、账户备份和上架材料。
3. 内置浏览器核验了六链快买界面、组合切换、按钮四档大小和详情页内嵌战壕。独立模拟账户在 ETH UNI 完成一买两卖，核对复盘、盈亏日历与日报。最终市值复验覆盖 ETH UNI 和 BSC LINK，结果与 GMGN 标注的市值一致。两页没有单列 FDV，市值与 FDV 不同的情形由隔离样本覆盖。
4. 未逐链完成线上成交，也未逐项在线复测全部买后跳转、扩展内部页面及扬声器音效。五张商店截图来自 0.3.38。Chrome 商店提交和审核另行进行。

## English

1. All 1,450 automated tests passed with no skips. The manifest check found all 26 referenced files. The build succeeded.
2. All 45 paths and file contents in the ZIP match the accepted unpacked extension, source files and fresh build. The manifest sits at the archive root.
3. Live checks covered the six supported chains, combined and embedded Trenches, and four button sizes. An isolated paper account completed one ETH UNI buy and two sells. Replay, calendar and daily report were checked. Final market caps matched GMGN on ETH UNI and BSC LINK. Neither page displayed a separate FDV. Distinct FDV and market-cap values were tested with isolated data.
4. Live fills on the other chains, every post-buy navigation mode, extension-only pages and speaker output were outside this final run. The five store screenshots are from 0.3.38. Chrome Web Store submission and review are separate steps.
