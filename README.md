# DeepSeek 网页版 for DSH

在 **DeepSeek Harness 桌面端** 左侧栏一键打开 [chat.deepseek.com](https://chat.deepseek.com/)。对话走 DeepSeek 网页账号，不经过 Harness 的模型接口，**不消耗 Harness 的 token / 模型额度**。

插件把网页端收进 DSH 原生面板，并补上 DSH 风格的**历史对话栏、单条/批量删除、自动登录、白色鲸鱼标识**；网页切换用站点自身的 SPA 路由，通常几百毫秒完成。

![DeepSeek 网页版概览](docs/screenshots/01-overview.png)

## 功能

- **左侧栏入口**：在 DSH 侧栏注册 **DeepSeek 网页版**，点击进入独立主面板。
- **原生历史对话栏**：读取当前网页账号的会话列表；**新建对话**、**刷新**、点击历史直接切换。
- **删除对话**：悬停某条历史右侧 `×` 单条删除；点 **管理** 进入多选，支持 **全选 / 已选 N / 批量删除**，删除前弹出 DSH 风格确认框。
- **自动登录**：把网页端 `localStorage.userToken`、`__appKit_*` 登录键和可读 Cookie 保存到 DSH 前端持久存储，重启 DSH 后自动恢复，不必每次扫码。
- **DSH 视觉**：网页左上角和空状态鲸鱼替换为 DSH 白色鲸鱼；输入框下方使用 DSH 风格的提示分割线；隐藏网页自身左侧栏，避免和插件栏重复。
- **不消耗 Harness token**：插件只注册前端界面，不添加 Host 服务、工具或模型请求；对话由 DeepSeek 网页端完成。
- **更快的切换**：优先点击网页自己的“新建对话”按钮或会话链接，走 SPA 路由；找不到目标元素时才回退整页加载。
- **隐私边界**：登录信息只保存在本机 DSH profile 中，不上传；插件不读取对话正文。

![原生历史栏](docs/screenshots/02-rail.png)

![输入框与 DSH 风格底栏](docs/screenshots/03-composer.png)

![DSH 左侧栏入口](docs/screenshots/05-sidebar-entry.png)

## 安装

### 从 GitHub 安装（推荐）

把 `OWNER` 换成仓库所属的 GitHub 用户名/组织：

```bash
npx @deepseek-ai/dsh plugin --profile desktop add github:OWNER/dsh-deepseek-web-chat
```

### 从本地目录安装（开发）

```bash
npx @deepseek-ai/dsh plugin --profile desktop add file:C:\path\to\dsh-deepseek-web-chat
```

安装后在 DSH 左侧栏点击 **DeepSeek 网页版**；首次使用在页面里登录 DeepSeek 账号。首次登录后插件会保存登录态，正常重启 DSH 会自动恢复。

> 需要 DSH `>= 0.2.2-rc.5`。桌面端 Web 面板依赖 `window.dshDesktop.browser`，浏览器版 DSH 不支持这个入口。

## 使用

1. 点击左侧栏 **DeepSeek 网页版**。
2. 首次在网页里登录 DeepSeek 账号；登录成功后历史栏会自动出现。
3. **新建对话** 回到网页新对话页；**历史对话** 点击即切换。
4. 单条删除：悬停历史行，点右侧 `×`；批量删除：点 **管理**，勾选多条，点 **删除**。
5. 如果网页提示“使用环境异常”，关闭提示即可；插件只移除 UA 中的 `Electron/<version>` 标记，不冒充其他浏览器。

## 说明与限制

- **不消耗 Harness token**：对话由 `chat.deepseek.com` 网页端完成，插件不调用 Harness 模型接口。
- **登录态**：正常重启 DSH 会自动恢复；如果 DeepSeek 服务端让 token 失效，会回到登录页重新登录。HttpOnly 的 WAF Cookie 插件读不到，极少数情况下可能触发站点人机验证。
- **权限**：桌面端嵌入式浏览器会拒绝麦克风、通知、屏幕共享、下载等权限，和内置 Sidebar Browser 的策略一致。
- **首次进入**：从其他 DSH 面板切回插件时仍会重新创建 webview；只有插件内的历史/新建切换走 SPA 快速路径。
- **删除是真实删除**：删除操作调用 DeepSeek 网页端同源接口，删除后网页端历史也会同步消失；操作前请确认。

## 开发

```powershell
# 语法检查（Electron 需要以 Node 模式运行）
$env:ELECTRON_RUN_AS_NODE = '1'
& $env:DSH_NODE_EXECUTABLE --check .\client.js
& $env:DSH_NODE_EXECUTABLE --check .\index.js
```

本地安装：

```bash
npx @deepseek-ai/dsh plugin --profile desktop add file:C:\path\to\dsh-deepseek-web-chat
```

## 实现

- 左侧栏入口通过 `sidebar.panellist` 槽注册，主面板通过 `main` 键控槽注册。
- 页面通过桌面端预加载脚本暴露的 `window.dshDesktop.browser` 创建受控 `<webview>`，与内置右侧栏浏览器使用同一套租约（lease）和分区（partition）机制。
- 历史对话通过 `GET /api/v0/chat_session/fetch_page?count=40` 获取，使用 `localStorage.userToken` 作为 Bearer；删除通过 `POST /api/v0/chat_session/delete`。
- 新建/历史切换优先点击网页自身的控件，走 SPA 路由；失败才回退 `loadURL`。
- 网页端把鲸鱼渲染为内联 SVG（`viewBox="0 0 27 24"` 和 `viewBox="0 0 35 26"`），插件用 DSH 白色鲸鱼路径替换。
- 会话页输入框固定为与新建页一致的 776×123、水平居中；新建页保持原样。

## License

[MIT](LICENSE)
