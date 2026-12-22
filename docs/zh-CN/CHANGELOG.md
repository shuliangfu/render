# 变更日志

本项目的重要变更将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

---

## [1.5.7] - 2026-12-22

### 新增

- View 客户端 `hydrate` 把 `when`（`load`、`idle`、`visible`、`interaction`）
  交给 `@dreamer/view`。省略或传入 `load` 时，仍在本次调用里水合。组件树在交给
  view 的函数内创建，因此推迟的 `when` 也会等到那时才调用组件。时机到达前
  `unmount` 会取消等待。`createReactiveRootHydrate` 不接收 `when`。React 与
  Preact 忽略该字段。默认 `mismatchMode` 仍是 `continue`。

### 变更

- **依赖**：`@dreamer/view` `^3.1.2` → `^3.2.0`；`@dreamer/i18n` `^1.1.2` →
  `^1.1.3`；`@dreamer/runtime-adapter` `^1.2.2` → `^1.2.4`；`@dreamer/test`
  `^1.2.4` → `^1.2.6`；`preact` `^11.2.0` → `^11.3.0`；`tsx` `^4.23.15` →
  `^4.23.16`。

## [1.5.6] - 2026-11-17

### 移除

- SSR 不再向 HTML 注入 `window.__DATA__`。`load()` 的数据仍通过渲染结果的
  `pageData` / `layoutData` 返回。同时删除了仅服务于该注入的压缩和懒加载
  辅助函数。

### 变更

- **依赖**：`@dreamer/view` `^3.1.0` → `^3.1.2`。

## [1.5.5] - 2026-11-15

### 变更

- **依赖**：`@dreamer/view` `^3.0.6` → `^3.1.0`（样式／URL／store 安全加固，
  以及 `@dreamer/view/escape`）。

## [1.5.4] - 2026-11-15

### 变更

- **依赖**：`@dreamer/view` `^3.0.4` → `^3.0.6`；`preact` `^11.1.1` →
  `^11.2.0`；`@dreamer/test` `^1.2.3` → `^1.2.4`。

## [1.5.3] - 2026-11-06

### 变更

- **依赖**：`@dreamer/view` `^3.0.3` → `^3.0.4`（DevTools 浮标默认右下角
  bottom-right）。

## [1.5.2] - 2026-11-06

### 变更

- **依赖**：`@dreamer/view` `^3.0.2` → `^3.0.3`（断连时 function-ref 调度；
  DevTools 浮标可拖＋开面板藏标；Affix SSG hydrate）。

## [1.5.1] - 2026-11-06

### 变更

- **依赖**：`@dreamer/view` `^3.0.1` → `^3.0.2`（DEV DevTools 自动挂载；对
  render 适配层非破坏）。

## [1.5.0] - 2026-11-05

### 变更

- **Preact 11**：`preact` `^10.29.8` → `^11.1.1`；钉死
  `preact-render-to-string@6.8.2`（Preact 11 新 VNode 标记所需；旧 6.7.x 在
  Bun／Node 下 SSR 会吐空 HTML）。
- **依赖**：`@dreamer/view` `^3.0.0` → `^3.0.1`；`happy-dom` `^20` → `^21.0.4`。
- **测试**：Preact 浏览器 fixture 改为从包 import map 取 `preact`（原硬钉
  `npm:preact@10.28.3`，与适配器双实例）。

### 说明

- 仍用 Preact 10 的消费方请升到 Preact ≥11，并配
  `preact-render-to-string@≥6.8.2`。React／View 路径仍为 `react@^19.3.1`／
  `@dreamer/view@^3.0.1`。

---

## [1.4.0] - 2026-11-05

### 新增

- **HydrationOptions（view）**：透传
  `mismatchMode`／`bindings`／`warnMismatch`／ `onMismatch` 至 `@dreamer/view`
  `HydrateOptions`。适配器**默认**仍为 `mismatchMode: "continue"`（不跟随 view
  3.0 省略默认）。
- **`createReactiveRootHydrate` 第四参**：可选 view 水合字段。
- **`SSROptions.asyncSSR`**：仅 view；`true` 时走 `renderToStringAsync`（默认
  sync）。 `stream: true` 时忽略。
- **`view-csr`**：自 `@dreamer/view/csr` 导入 `mount`。

### 变更

- **依赖**：`@dreamer/view` `^2.2.0` → `^3.0.0`。
- **文档**：要求 View ≥3.0；标明绑定表由 dweb／compiler 产出，本包只透传。

### 本版不做

- React 真 undrained `renderSSRStream`（头／脚本注入管线未对齐；继续用缓冲
  `stream: true` + 仅 view 的 `renderSSRStream`）。
- 选择性 Suspense 流；把库默认水合改成 assert／remount（那要 render@2）。

---

## [1.3.0] - 2026-08-26

### 新增

- **`renderSSRStream`** — 仅 view 的真流式 SSR，返回
  `StreamRenderResult { body: ReadableStream<Uint8Array> }`（无 `html`
  字符串）。 头注入在 `</head>` 处刷出；body 脚本在 `</body>` 前拼接
  （`utils/html-stream-inject.ts`）。React/Preact 请继续使用 `renderSSR()`。
- 导出 **`StreamRenderResult`** 类型。
- View 适配器 **`renderSSRToStream`**：不 drain 的 `renderToStream` 路径（可选
  template outlet / body 包装）；现有 `renderSSR` + `stream: true`
  仍缓冲为字符串。

### 变更

- **`SSROptions.stream` JSDoc**：标明为缓冲后拼字符串；需要 ReadableStream
  时请用 `renderSSRStream`。
- README：流式说明 — 仅 view pipe；View 流为粗粒度（整页快照 + 可选再渲染）；
  **不**宣称 Suspense 选择性流式。

---

## [1.2.0] - 2026-07-23

### 新增

- **Node.js 22+ 兼容** — `@dreamer/render` 现可运行于 Deno 2.9+、Bun 1.3+、
  Node.js 22+。
  - `package.json`：`engines.node >= 22`，`test:node` 脚本经 tsx 执行。
  - `test-node.mjs`：Node 测试运行器——每文件在主进程执行（无 `--test`
    fork/IPC），规避测试向 stdout 输出时 "Unable to deserialize cloned data"
    问题。排除浏览器测试。
  - `tsconfig.json`：Bundler 模块解析 + `dom` lib，跨运行时类型一致。
  - CI：9-job 矩阵（3 Deno v2.9 + 3 Bun + 3 Node 22，无 Chromium）。

### 变更

- **依赖**：`@dreamer/view` 从 `^2.1.0` 升至 `^2.2.0`（Node 兼容版本）；
  `@dreamer/runtime-adapter` `^1.2.2`；`@dreamer/test` `^1.2.3`；
  `@dreamer/i18n` `^1.1.2`——`deno.json` 与 `package.json` 同步。 向
  `package.json` devDependencies 补充 `happy-dom`（此前缺失，导致 Node
  测试失败）。
- **`dom-setup-happy-dom.ts`**：将直接 `globalThis.X = value` 赋值替换为
  `Object.defineProperty`。Node 21+ 的全局 `navigator` 为只读属性（仅有
  getter），直接赋值会抛 `TypeError`。`defineProperty` 在 Deno / Bun / Node
  三端行为一致。

### 测试

- **Deno** 266 通过 / 0 失败；**Bun** 249 通过 / 0 失败 / 14 文件； **Node.js
  22** 12/12 文件通过——三端 0 失败。
- 浏览器测试（`client-browser.test.ts`、`adapters-view-client.test.ts`） 排除于
  Node CI（需 Playwright/Chromium）。

---

## [1.1.8] - 2026-05-08

### 修复

- **依赖**：在 `deno.json` 与 `package.json` 中将 React / react-dom 的 caret
  范围统一为 `^19.2.6`，避免 Deno 解析 CLI 或 SSR 依赖图时触发 React 19
  运行时版本不一致错误。

---

## [1.1.7] - 2026-04-21

### 变更

- **依赖**：将 `@dreamer/test` 升至 `^1.1.8`；React / react-dom `^19.2.5`；
  scheduler `^0.27.0`；Preact `^10.29.1`；preact-render-to-string `^6.6.7`；
  happy-dom `^20.9.0`（**`deno.json`** imports）；**`package.json`** 中同一 npm
  栈 使用语义化 caret 范围对齐。

---

## [1.1.6] - 2026-04-20

### 变更

- **依赖**：**`deno.json`** / **`package.json`** 将 **`@dreamer/view`** 升为
  **`^2.0.2`**；**`@dreamer/test`** 升为 **`^1.1.6`**（**`deno.json`** 的
  imports 与 **`package.json`** 的 devDependencies）。

### 修复

- **`tests/ssr-comprehensive.test.ts`**：断言与 SSR 注入的带
  **`DWEB_ROUTE_META_ATTR`** 的 **`<title>`** 一致。
- **`tests/client-browser.test.ts`**：将导出检查与性能监控合并为**一次**
  **`browser.evaluate`**，避免 **`reuseBrowser`** 下第二次 evaluate 偶发卡在
  CDP、直到用例 **60s** 超时。

---

## [1.1.5] - 2026-04-20

### 新增

- **主入口（`src/mod.ts`）**：从 **`./utils/metadata.ts`** 导出
  **`DWEB_ROUTE_META_ATTR`**、**`generateRouteMetaTagsWithoutTitle`**、
  **`generateRouteTitleTag`**，便于 Bun/npm 等从包入口解析依赖。

### 变更

- **SSR（`src/ssr.ts`）**：向 head 分两步注入 —— 先注入不含 `<title>` 的路由
  **`<meta>`**，再注入带标记的 **`<title>`**，保证 DOM 中整组 meta 位于 title
  之前（与 Hybrid 客户端导航一致）。
- **Metadata（`src/utils/metadata.ts`）**：路由级 **`<meta>` / `<title>`** 带
  **`data-dweb-route-meta="1"`**，便于客户端导航时替换；新增拆分 API
  **`generateRouteMetaTagsWithoutTitle`** / **`generateRouteTitleTag`**；
  **`generateMetaTags`** 保留，语义仍为二者拼接后的完整字符串。

### 破坏性变更

- **`LoadContext`**（`src/types.ts`）：字段 **`request`** 重命名为 **`req`**
  （可选 **`Request`**），与 **@dreamer/dweb** 及文件路由命名一致；请将
  **`loadContext.request`** 的用法改为 **`loadContext.req`**。

---

## [1.1.4] - 2026-04-06

### 变更

- **@dreamer/view**：在 **`deno.json`**（**`jsr:@dreamer/view@^2.0.0`**）与
  **`package.json`**（**`npm:@jsr/dreamer__view@^2.0.0`**）中升至 **`^2.0.0`**。
  View **v2** 在 npm 侧不再提供 **`./csr`**、**`./hybrid`**
  便捷子路径；本包改为从 **`@dreamer/view` 主入口**按需导入
  **`mount`**、**`hydrate`**、**`createRoot`**、
  **`insert`**、**`internalHydrate`**、**`stopHydration`** 等。
- **@dreamer/test**：**`deno.json`** 与 **`package.json` 的
  devDependencies`** 使用
  **`^1.1.1`**。
- **View 服务端**（`src/adapters/view.ts`）：**`renderToString`** /
  **`renderToStream`**（**`@dreamer/view/ssr`**）改为传入根工厂
  **`() => VNode`**， 不再使用 **`(container) => void`** 挂载回调；流式路径通过
  **`renderToStream` 返回的 `ReadableStream`** 配合 **`TextDecoder`** 拼出完整
  HTML。
- **View 客户端（完整）**（`src/client/adapters/view.ts`）：CSR 使用
  **`mount(() => VNode, container)`**（返回 **dispose**）；水合用
  **`hydrate(() => VNode, container, bindings)`**，无编译器绑定表时传 **`[]`**。
  **`createReactiveRoot`** 基于 **`createRoot` +
  `insert`**；**`createReactiveRootHydrate`** 使用
  **`stopHydration`**、**`internalHydrate(container, [])`** 再 **`insert`**。
  元素类型使用 **`JSXElementType`**。
- **View 客户端（仅 CSR）**（`src/client/adapters/view-csr.ts`）：以主包
  **`mount`** 替代原 **`@dreamer/view/csr`** 的 **`createRoot` + `insert`**
  包装写法。
- **View
  客户端（Hybrid）**（`src/client/adapters/view-hybrid.ts`）：**`hydrate`** /
  **`mount`** 均来自 **`@dreamer/view`**，不再从 **`@dreamer/view/hybrid`**、
  **`@dreamer/view/compiler`** 单独引 **hydrate**。
- **`deno.json`**：**`compilerOptions.jsx`: `react-jsx`**、**`jsxImportSource`:
  `@dreamer/view`**；**`imports`** 增加 **`happy-dom`** 供测试注入 DOM。

### 测试

- **`tests/dom-setup-happy-dom.ts`**：用 **happy-dom** 安装 **`Window`** /
  **`document`** 等，使 Deno 下执行会调用 **`document.createElement`** 的 View
  **Thunk** 单测可行。
- **`tests/adapters-view.test.ts`**、**`tests/ssr.test.ts`**：预加载上述 DOM；
  View 适配器 describe 按需关闭 **`sanitizeOps` / `sanitizeResources`**。
- **`tests/adapters-view-client.test.ts`**：**`buildViewTree`** 根节点按
  **Thunk** 断言（**`typeof vnode === "function"`**）；布局结构通过
  **`composeLayouts`** 配置断言，不再假设 **`{ type, props }`** 形态。

### 破坏性说明（对接方）

- 使用本版本时，业务侧 **@dreamer/view** 须 **≥ 2.0.0**。若仍停留在 **view 1.x**
  的 **`renderToString` 挂载函数 + insert** 模型，请按上文适配器实现迁移至
  **view 2** 的 SSR/客户端签名。

---

## [1.1.3] - 2026-03-26

### 变更

- **@dreamer/view**：在 **`deno.json`**（**`jsr:@dreamer/view@^1.3.7`**）与
  **`package.json`**（**`npm:@jsr/dreamer__view@^1.3.7`**）中升至 **`^1.3.7`**，
  与 **@dreamer/view v1.3.7** 对齐（上游编译器/运行时更新详见 view 变更日志）。
- **`package.json`（npm）**：将 **`@dreamer/view`**、**React**、**Preact**、
  **`preact-render-to-string`**、**`react-dom`**、**`scheduler`** 归入
  **`dependencies`**；移除原 **`peerDependencies`** 块，**`npm install`**
  时由传递依赖直接解析，无需单独安装 peer。**`@dreamer/view`** 不再放在
  **`devDependencies`** 重复声明。
- **CI**（`.github/workflows/ci.yml`）：设置工作流级
  **`FORCE_JAVASCRIPT_ACTIONS_TO_NODE24`**，供基于 Node 的 Actions 使用 Node
  24。

---

## [1.1.2] - 2026-03-21

### 变更

- **@dreamer/view（v1.3.x）**：对等依赖与 `deno.json` 锁定为 **`^1.3.1`**，对齐
  view **v1.3** 的 **`fn(container) + insert`** 根挂载模型：**`createRoot`**、
  **`hydrate`**、**`renderToString`** 均要求挂载函数 **`(container) => void`**，
  并在其内调用 **`insert(container, () => VNode)`**，不再传入「直接返回 VNode」
  的旧形态。

### 重构

- **View 服务端**（`src/adapters/view.ts`）：自 **`@dreamer/view/ssr`** 引入
  **`renderToString` / `renderToStream`**，自 **`@dreamer/view`** 引入
  **`insert`**。流式与非流式均通过 **`(c) => insert(c, rootFn)`** 挂载；在 JSR
  与 npm 类型图不一致处使用 **`Parameters<typeof insert>[0]`** 收窄断言。

### 修复

- **View 客户端**（`view.ts`、`view-csr.ts`、`view-hybrid.ts`）：CSR / 水合 / 热
  替换 / 错误回退均使用挂载函数 + **`insert`**；**`hydrate`** 来自
  **`@dreamer/view/compiler`**。
- **`createReactiveRoot` / `createReactiveRootHydrate`**：在
  **`client/adapters/view.ts`** 内用 **`createRoot` / `hydrate` + `insert`**
  实现（view 已移除内置 API）；**`view-hybrid`** 自 **`./view.ts`** 再导出以
  保持对外表面一致。
- 移除 view 水合路径上的调试 **`console.log`**。
- **测试**：水合 HTML 夹具增加包裹 **`div`**；**`hydrate().unmount()`** 断言与
  view 语义一致（**回收 effect，保留 SSR 标记**）。

### 说明

- **View 引擎下的 `SSROptions.options`**：不再向下游 **`renderToString` /
  `renderToStream`** 透传。若曾依赖该字段传递 view 专有选项，请按 **view 1.3.x**
  支持方式迁移。

---

## [1.1.1] - 2026-03-14

### 变更

- **依赖**：将 @dreamer/view 更新至 ^1.1.4，以兼容 view v1.1.4（统一 escape、
  getCreateRootDeps、directive-name、性能优化及 store/proxy 订阅者清理修复）。

---

## [1.1.0] - 2026-03-12

### 变更

- **依赖**：将 @dreamer/view 更新至 ^1.1.3，以兼容 view 动态子节点单节点优化
  （无包装 span）。

---

## [1.0.41] - 2026-02-25

### 变更

- **依赖**：更新相关依赖以保持兼容。

---

## [1.0.40] - 2026-02-25

### 变更

- **依赖**：更新 @dreamer/view 以保持兼容。

---

## [1.0.39] - 2026-02-22

### 新增

- **JSR 发布**：将 `package.json` 纳入 JSR 发布内容，便于 Bun 与 npm 消费者读取
  `peerDependencies`（Preact、React 等），在使用 `bun add jsr:@dreamer/render`
  或未来 npm 安装时避免重复运行时实例。

---

## [1.0.38] - 2026-02-21

### 新增

- **客户端导出**：新增子路径 `@dreamer/render/client/view-csr` 与
  `@dreamer/render/client/view-hybrid`。`view-csr`：仅 CSR 的 View 适配器 （从
  `@dreamer/view/csr` 导入），无需水合时 bundle 更小。`view-hybrid`： 混合应用
  View 适配器（从 `@dreamer/view/hybrid` 导入），提供 `hydrate` 与
  `createReactiveRootHydrate`，用于首屏水合及后续 patch。
- **view 适配器**：从 `@dreamer/view` 再导出 `createReactiveRootHydrate`，供
  首屏 hydrate、后续在同一根上 patch 的状态驱动场景。调试：`hydrate()` 被
  调用时打印一次日志，便于确认走的是水合分支。

### 变更

- **依赖**：更新 @dreamer/view 至 ^1.0.30。

---

## [1.0.37] - 2026-02-20

### 变更

- **依赖**：更新 @dreamer/view 至 ^1.0.29。

---

## [1.0.36] - 2026-02-20

### 变更

- **依赖**：更新 @dreamer/view 至 ^1.0.28。

---

## [1.0.35] - 2026-02-19

### 变更

- **依赖**：更新 @dreamer/view 至 ^1.0.27。

---

## [1.0.34] - 2026-02-19

### 变更

- **i18n**：i18n 在加载 i18n 模块时自动初始化；`initRenderI18n` 不再导出。已从
  `mod.ts` 中移除显式 `initRenderI18n()` 调用；`$tr` 调用时仍会确保完成初始化。
- **依赖**：升级 @dreamer/runtime-adapter、@dreamer/test、@dreamer/view。

---

## [1.0.33] - 2026-02-19

### 变更

- **i18n**：翻译方法由 `$t` 重命名为 `$tr`，避免与全局 `$t`
  冲突。请将现有代码中本包消息改为使用 `$tr`。

### 修复

- **Bun 兼容**：React fixture 改为从 client 适配器导入 `createElement`，与 root
  共用同一 React 实例（避免 Bun 下双 React 导致 `root.render()` 不更新 DOM）。
  适配器对外导出 `createElement`。View fixture 使用 `@dreamer/view/jsx-runtime`
  替代 jsr: URL，便于 Bun 解析。

---

## [1.0.32] - 2026-02-18

### 变更

- **依赖**：更新 `@dreamer/view` 至 ^1.0.21。

---

## [1.0.31] - 2026-02-18

### 变更

- **依赖**：更新相关依赖（如 `@dreamer/view` 至 ^1.0.20）。

---

## [1.0.30] - 2026-02-18

### 变更

- **依赖**：更新 `@dreamer/view` 至 ^1.0.19。

---

## [1.0.29] - 2026-02-18

### 变更

- **i18n**：仅在入口初始化；`mod.ts` 中调用一次 `initRenderI18n()`。`$t()`
  内不再调用 `ensureRenderI18n()` 或设置 locale。

---

## [1.0.28] - 2026-02-17

### 新增

- **服务端 i18n：** `SSROptions` 与 `SSGOptions` 支持可选
  `lang`；未传时从环境变量 （LANGUAGE/LC_ALL/LANG）自动检测。新增
  `i18n.ts`、`detectLocale()`、 `ensureRenderI18n()`、`$t()`；文案文件
  `en-US.json`、`zh-CN.json` 覆盖错误与日志。
- **错误/日志翻译：** SSR/SSG 抛错、error-handler 文案、generateErrorHTML 标题、
  server-data/performance/compression 的 console 输出，以及 View/Preact 适配器
  降级失败抛错均使用 `$t`。

### 变更

- **Error handler：** `handleRenderError`、`generateErrorHTML` 增加可选参数
  `lang`； 所有面向用户的字符串使用 locale 键。
- **适配器（View、Preact）：** 降级渲染失败时的抛错使用
  `$t("error.viewSsrFailed" | "error.preactSsrFailed", { message }, locale)`；
  `handleRenderError` 传入 `options.lang`。

---

## [1.0.27] - 2026-02-17

### 新增

- **SSG：** 支持 query 形式动态路由展开（如 `/user?id=[id]` →
  `/user?id=1`、`/user?id=2`）。
- **SSG：** `routeToFilePath(route)`，将 route（pathname 或
  pathname?search）映射为输出文件路径；带 query 的 route 使用
  `path/__q_key_value.html`。
- **SSG：** `filePathToRoute(filePath)`，作为 `routeToFilePath`
  的逆运算，用于生产读盘与 hydration。

### 变更

- **SSG：** `expandDynamicRoute` 现支持在 query 中占位；`renderSSG` 使用
  `routeToFilePath` 生成输出路径。
- **测试：** 共 252 个测试；新增对 `routeToFilePath`、`filePathToRoute` 及 query
  形式 `expandDynamicRoute` 的测试；中文测试报告已全文翻译。

---

## [1.0.26] - 2026-02-17

### 变更

- **文档：** 全包 JSDoc 与注释改为英文。
- **依赖：** `@dreamer/view` 设为 `^1.0.15`。

---

## [1.0.25] - 2026-02-16

### 变更

- **依赖：** 将 `@dreamer/view` 升级至 `^1.0.14`。

---

## [1.0.24] - 2026-02-16

### 变更

- **依赖：** 将 `@dreamer/view` 升级至 `^1.0.12`，并更新
  `@dreamer/test`、`@dreamer/runtime-adapter` 至最新兼容版本。

---

## [1.0.23] - 2026-02-15

### 变更

- **依赖：** 将 `@dreamer/view` 升级至 `^1.0.11`（isEmptyChild
  辅助函数；客户端与 SSR 均不再渲染 JSX 子节点中的 `false` 与 `""`）。

---

## [1.0.21] - 2026-02-15

### 变更

- **依赖**：将 `@dreamer/view` 升级为 `^1.0.9`（vIf/vShow 导致的 input value
  修复、 扩展单元测试）。

---

## [1.0.20] - 2026-02-15

### 变更

- **依赖**：将 `@dreamer/view` 升级为 `^1.0.8`（SSR 不再把普通函数源码当 HTML
  输出；getter 返回单个 Fragment 时 input 保持焦点）。

---

## [1.0.19] - 2026-02-13

### 变更

- **依赖**：将 `@dreamer/view` 升级为 `^1.0.7`（动态 getter 内 input 焦点修复、
  context/Provider 在 patch 时 DOM 更新）。

---

## [1.0.18] - 2026-02-13

### 变更

- **依赖**：将 `@dreamer/view` 升级为 `^1.0.5`，以兼容 dweb init 与
  @dreamer/esbuild 解析器（以项目 deno.json 版本为准）。

---

## [1.0.17] - 2026-02-15

### 修复

- **View 客户端适配器**（`src/client/adapters/view.ts`）：在 `viewCreateElement`
  中，当子节点仅通过第二个参数传入（如 `createComponentTree` 只调用
  `createElement(Layout, { children: childElement })` 且无第三参）时，不再用
  `undefined` 覆盖 `props.children`。使用
  `resolvedChildren = fromArgs !== undefined ? fromArgs : rest.children`，使布局能收到页面
  VNode，主体内容得以渲染。

---

## [1.0.16] - 2026-02-14

### 新增

- **View 客户端适配器**（`src/client/adapters/view.ts`）：实现 `renderCSR` 与
  `hydrate`（基于 `@dreamer/view` 的 `createRoot`、`hydrate`）；复出
  `createReactiveRoot` 并新增
  `buildViewTree(component, props, layouts?,
  skipLayouts?)`，用于状态驱动的
  View 单根对接。从 `@dreamer/render/client/view` 使用 View 引擎 CSR、Hydration
  及 `createReactiveRoot` + `buildViewTree` 集成。

---

## [1.0.15] - 2026-02-13

### 新增

- **客户端浏览器测试**：扩展为 31 个用例，三个入口
  fixture（View、Preact、React）； `browserMode: true` 与 ESM 打包；按引擎的实际
  CSR 与 Hybrid hydrate 测试（View/Preact/React 实际 CSR 渲染与 DOM 断言、实际
  Hybrid hydrate 与内容断言）； 测试报告更新为共 243 个测试。

### 修复

- **View 客户端适配器**：CSR 渲染前清空容器，使 hybrid 导航在 hydrate → unmount
  → CSR 后正确显示主体内容。
- **客户端浏览器测试**：放宽 Preact Hybrid unmount
  断言（接受容器文本为空或保留）； React CSR/unmount 后增加短暂延迟再读取
  DOM，以等待异步提交。

---

## [1.0.14] - 2026-02-13

### 新增

- **View 引擎支持**：完整支持 View 模板引擎（`@dreamer/view`）。
  - **SSR**：新增服务端适配器 `src/adapters/view.ts`，使用 `@dreamer/view` 的
    `renderToString` 与 `@dreamer/view/stream` 的
    `renderToStream`；支持布局、模板注入、流式渲染、错误处理与性能监控。
  - **CSR 与 Hydration**：新增客户端适配器 `src/client/adapters/view.ts`；通过
    `@dreamer/render/client` 使用 `engine: "view"` 的 `renderCSR` 与
    `hydrate`；支持布局、错误处理与性能监控。
  - **引擎类型**：服务端与客户端类型中的 `Engine` 现为
    `"react" | "preact" | "view"`。
  - **导出**：新增子路径 `@dreamer/render/client/view` 用于 View 客户端适配器。
  - **测试**：新增测试文件 `tests/adapters-view.test.ts`（12
    个用例）；`tests/ssr.test.ts` 中增加 View SSR 用例；`mod.test.ts`
    更新为三种引擎；共 233 个测试，全部通过。
  - **文档**：README 与文档已更新 View 引擎说明、快速开始（View SSR
    示例）、环境表、API 表、测试报告摘要（233 通过）及模板引擎支持表。

### 移除

- **Solid.js 支持**：移除 Solid 模板引擎支持。
  - Solid SSR 适配器与客户端适配器（`@dreamer/render/client/solid`）已移除。
  - `Engine` 类型不再包含 `"solid"`。
  - 与 Solid.js 相关的依赖与代码已从包中移除。

### 变更

- **许可证**：本项目采用 Apache License, Version 2.0 许可。完整条款见
  [LICENSE](../../LICENSE) 文件。`deno.json` 中的 `license` 字段为
  `"Apache-2.0"`。

---

## [1.0.13] - 2026-02-11

### 修复

- **Solid SSR 适配器**：通过动态导入
  `solid-js/web`（`getSolidWeb()`）避免服务端代码路径拉取客户端
  API，消除在路由组件未使用 SSR 专用构建（如 dweb `generate: "ssr"`）时的
  "Client-only API called on the server side" 报错。补充 SSR 编译要求说明。

### 新增

- **Preact 适配器**：在 `composeLayouts`
  之后增加调试日志（根组件名、hasChildren、layoutsCount），便于排查布局/SSR
  问题。

---

## [1.0.12] - 2026-02-11

### 修复

- **SSR 适配器**：恢复 preact、react、solid 适配器的静态导入。原先的动态导入在
  dweb 打包服务端时导致模块解析异常（如 preact-csr 出现「app 容器未找到」）。
- **客户端适配器**：客户端保持动态导入，避免将 solid-js（及其使用 `require` 的
  seroval 依赖）打入浏览器包，否则会触发 "Dynamic require of seroval is not
  supported"。
- **客户端浏览器测试**：增加 `protocolTimeout`、`reuseBrowser`；修正非浏览器
  环境测试中对 async renderCSR/hydrate 使用 `await` 以正确捕获拒绝；卸载测试
  增加 `await`。

---

## [1.0.11] - 2026-02-10

### 新增

- **Solid.js 支持**：新增 Solid 适配器，支持 SSR 及客户端子路径
  `@dreamer/render/client/solid`。engine 选项现支持 `"solid"`，与
  `"react"`、`"preact"` 并列，用于 SSR、CSR、Hydration 和 SSG。

### 变更

- **文档**：文档结构调整为 `docs/en-US/` 与 `docs/zh-CN/`；根目录 README
  保留为英文入口；修正所有文档引用链接。

---

## [1.0.10] - 2026-02-09

### 新增

- **调试选项**：在 `CSROptions`、`HydrationOptions`、`SSROptions`、`SSGOptions`
  中增加 `debug?: boolean`。传 `debug: true`
  时输出详细日志（组件类型、布局组合、 渲染阶段等），便于诊断 Windows 路径问题及
  "(void 0) is not a function" 错误。

---

## [1.0.9] - 2026-02-09

### 新增

- **Preact/React 适配器**：增加 `enhanceVoidError`，对 "(void 0) is not a
  function" 错误包装诊断提示（路由/layout chunk 的 jsx-runtime 导入失败或组件 为
  undefined）。

### 变更

- **客户端异常**：`render/src/client` 下所有抛出异常改为英文信息（如 "CSR render
  must run in browser environment"、"Invalid hydration component"、"Unsupported
  template engine"）。

### 移除

- **Preact/React 适配器**：移除冗余的 `ensurePreactAPIs` / `ensureReactAPIs`
  （多实例并非当前失败原因）。

---

## [1.0.8] - 2026-02-09

### 修复

- **布局 (createComponentTree)**：增加 component 有效性校验，避免 component 为
  undefined 时出现 "(void 0) is not a function"。当 childConfig.component 为
  falsy 时，传递 undefined 而非递归处理，避免 Preact/React 尝试渲染
  undefined（常见于 Windows 下路径匹配失败时）。
- **客户端布局**：修正布局配置的误判。原先将所有对象视为布局配置，可能把
  React/Preact 元素（含 `{ type, props }` 结构）误判为布局配置，导致真实
  children 丢失。现已显式检查布局配置格式中的 `component` 和 `props` 键。

### 变更

- **依赖**：提升 @dreamer/test 至 ^1.0.2，使用最新兼容版本。

---

## [1.0.7] - 2026-02-08

### 变更

- **依赖**：提升 @dreamer/runtime-adapter、@dreamer/test 至最新兼容版本。

---

## [1.0.6] - 2026-02-08

### 修复

- **SSG**：用 `dirname()` 替代 `substring` + `lastIndexOf` 提取目录路径，使用
  runtime-adapter 的 `join()` 确保 Windows 路径兼容。

---

## [1.0.5] - 2026-02-08

### 修复

- **React 客户端适配器**：改用具名导入 `createElement` 替代默认导入
  `React`，修复浏览器打包时的 `_.default.createElement is not a function`
  互操作问题（如 dweb CSR/SSR 客户端构建）。

---

## [1.0.4] - 2026-02-08

### 修复

- **客户端 error-handler**：在 `console.error` 输出中包含
  `err.message`，便于控制台和 e2e 测试捕获错误信息（如 dweb 浏览器渲染调试）。

---

## [1.0.3] - 2026-02-08

### 修复

- **客户端布局**：`createComponentTree` 中当 `childConfig.component` 为 falsy
  时，不再将原始 childConfig 作为 children 传给 `createElement`，避免 Preact
  尝试渲染 undefined，修复 Windows 下的 `(void 0) is not a function`
  报错（如路径解析或模块加载失败）。

---

## [1.0.2] - 2026-02-08

### 修复

- **客户端**：preact、react、error-handler 适配器中的错误信息改为英文。
- **布局**：`composeLayouts` 的 validLayouts 过滤支持 string 类型（如
  `"OuterLayout"`）。
- **布局**：`createComponentTree` 支持 string 组件（如原生元素 `"div"`）。
- **测试**：更新 client-browser、client-utils 测试以匹配新的英文文案。

---

## [1.0.1] - 2026-02-08

### 新增

- **SSG**：`SSGOptions` 新增 `headInject` 选项，可在生成 HTML 的 `</head>`
  前注入内容（如 link 标签），支持直接使用 `_app` 输出而无需包装模板。
- **依赖**：在 `deno.json` 的 imports 中补充 `scheduler`，修复 React
  客户端打包时浏览器报错 "Dynamic require of scheduler is not supported"。

### 修复

- **测试**：在 Windows CI 上跳过 4 个浏览器测试（Preact/React 的
  update、performance 相关），因此环境下 Preact/React npm 模块在浏览器 bundle
  中加载失败。

### 变更

- **SSG**：`template` 现为可选；不传时直接使用 `_app` 输出。使用 `headInject`
  注入 link 等标签。

---

## [1.0.0] - 2026-02-06

### 新增

首个稳定版本。渲染包，支持 SSR、CSR、Hydration 和 SSG，兼容 Deno 和 Bun。

（详见 [CHANGELOG.md](../en-US/CHANGELOG.md) 英文版）
