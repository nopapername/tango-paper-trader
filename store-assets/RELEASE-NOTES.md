# Tango Paper Trader 0.3.59

[官网 / Website](https://tango-paper-lab.quirkylily.chatgpt.site/) · [详细教程 / Guide](https://tango-paper-lab.quirkylily.chatgpt.site/tutorial/) · [隐私政策 / Privacy](https://github.com/nopapername/tango-paper-trader/blob/v0.3.59/PRIVACY.md)

## 中文

- 适配新版 GMGN 普通战壕、组合战壕和详情页内嵌战壕。模拟快买按钮跟随四档尺寸设置，改善窄列显示，修复切回单链后按钮消失的问题。
- 单链按列读取金额，组合卡片按所属链取 Tango 原生币预设。余额和今日盈亏标明当前查看的账户链。
- 修复详情页首屏错误估算和过期报价混用。市值优先取明确报价，仅在有已验证单价和精确总供应量时用“≈”提示 FDV 估算。保留 2% 一致性校验。
- 修复兼容图表空白、买卖标记刷新和复盘坐标问题。勾选免提示后仅在模拟成交成功时保存该偏好。
- 关闭总开关后停止解析行情响应。持仓抽屉仅从指定 HTTPS 域名加载代币图标，隐私政策同步更新。

## English

- Restores paper quick buys in the updated single-chain, combined and embedded GMGN trenches. Buttons follow all four sizes, fit narrow columns and reappear when switching back to a single chain.
- Single-chain amounts follow their column. Combined cards use Tango presets for each card’s chain. Balance and daily PnL identify the account being viewed.
- Fixes incorrect startup estimates and stale quote reuse. Reported market cap takes precedence. “≈” marks FDV estimates based on a verified price and exact total supply. The 2% consistency check remains in place.
- Fixes blank compatible charts, trade marker redraws and replay positioning. The option to skip future confirmations takes effect only after a successful paper fill.
- Turning off the master switch stops parsing market responses. The position drawer restricts token icons to approved HTTPS hosts. The privacy policy documents these requests.

## 下载与校验 / Download and verify

- [插件安装包 / Extension ZIP](https://github.com/nopapername/tango-paper-trader/releases/download/v0.3.59/tango-paper-trader-0.3.59.zip)
- 校验文件 / Checksums — `tango-paper-trader-0.3.59.zip.sha256` · `PACKAGE-SHA256.json`
- [验收记录 / Verification](https://github.com/nopapername/tango-paper-trader/blob/v0.3.59/docs/development/GMGN-ACCEPTANCE-0.3.59.zh-CN.md) · [中英文上架资料 / Store materials](https://github.com/nopapername/tango-paper-trader/tree/v0.3.59/store-assets)

1,450 项自动化测试通过，ZIP 内 45 个文件与验收目录逐项一致。在线核对了六链快买界面，模拟成交仅在独立账户的 ETH UNI 上完成。手动安装请解压上述插件 ZIP 并加载含 `manifest.json` 的目录。更新前请备份本地数据，避免同时启用商店版和解压版。

All 1,450 automated tests passed. All 45 files in the ZIP match the verified build. Live checks covered quick-buy controls on six chains. Only UNI on Ethereum was paper-traded in a separate test account. For manual installation, extract the extension ZIP above and load the directory containing `manifest.json`. Back up local data before updating. Avoid enabling the store and unpacked versions together.

SHA-256 `918b8d0cef1a3bf077ea232be8ff1ce3f8ce1a288f4f455c2250953a7567dca0`
