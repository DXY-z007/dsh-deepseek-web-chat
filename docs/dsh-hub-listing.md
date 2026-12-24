# DSH Hub listing copy

Use this file when opening the DSH Hub submission issue/PR.

- **Plugin name**: DeepSeek 网页版
- **GitHub**: `https://github.com/DXY-z007/dsh-deepseek-web-chat`
- **Install command**: `npx @deepseek-ai/dsh plugin --profile desktop add github:DXY-z007/dsh-deepseek-web-chat`
- **Category**: Web UI
- **License**: MIT
- **One-liner**: 在 DSH 桌面端内嵌 chat.deepseek.com：原生历史/删除栏、自动登录，不消耗 Harness token。
- **Repository topics**: `dsh-plugin`, `deepseek-harness`, `deepseek`, `web-chat`

## Short description

在 DeepSeek Harness 桌面端左侧栏一键打开 chat.deepseek.com。对话走 DeepSeek 网页账号，不经过 Harness 模型接口，因此不消耗 Harness token；插件补上原生历史对话栏、单条/批量删除和自动登录，网页内部保持 DeepSeek 原始外观。

## Longer description

DeepSeek 网页版把官方网页聊天收进 DSH 的独立主面板：

- 左侧栏注册 **DeepSeek 网页版** 入口，主面板嵌入 chat.deepseek.com。
- 原生历史对话栏支持新建、刷新、切换；单条删除和 **管理 → 多选 → 批量删除**，删除前有 DSH 风格确认框。
- 登录态保存到本机 DSH profile，重启 DSH 自动恢复，不需要每次扫码。
- 网页保持官方原貌：蓝色鲸鱼、网页自带侧栏、输入框和底栏都不被改写；插件只新增左侧的历史对话栏。
- 新建/历史切换优先走网页自身的 SPA 路由，通常几百毫秒；只有找不到目标元素时才整页加载。
- 只注册前端界面，不添加 Host 服务、工具或模型请求；不读取对话正文，登录信息不上传。

## Screenshots

- `docs/screenshots/01-overview.png`
- `docs/screenshots/02-rail.png`
- `docs/screenshots/03-composer.png`
- `docs/screenshots/05-sidebar-entry.png`

## Notes for reviewers

- Requires DSH Desktop `>= 0.2.2-rc.5`; the web panel depends on `window.dshDesktop.browser`.
- The embedded browser session denies microphone/notifications/downloads, same as DSH's built-in Sidebar Browser.
- Delete is a real DeepSeek web-side deletion; the confirmation dialog is shown before calling the API.
