# 00 项目章程

## 目标

把 Julius（Caesar III 的开源 C 重实现）以**纯 TypeScript**移植到浏览器 H5 与微信小游戏，不使用 wasm。

## 非目标

- 不采用 wasm / Emscripten 路线。
- **不再使用 `tool/ast` 翻译工具**继续生成代码（见 [ADR-002](01-decisions/ADR-002-stop-transpiler.md)）。该工具保留作历史参考，不删除，也不再运行。
- 不追求与 C 源码在**变量名、初始化写法、类名、联合体表示**上的字面一致。
- 不做联机、不做与原版存档的二进制兼容（除非后续另行决议）。

## 关键定义

- **源码级对齐**：以 C 源码为参照，核对 TS 代码的**游戏逻辑行为**是否等价——状态转移、数值计算、事件顺序、边界条件、存档语义。对齐的对象是行为，不是字面代码。
- **允许的差异**：变量名、初始化写法、类名、联合体（union）的表示方式可以与 C 不一致，但必须在审核报告中记录，且不得改变可观察行为。
- **平台适配层**：`src/platform/` 以及与宿主环境绑定的渲染、输入、音频、文件系统实现。M0 的对齐范围**不包含**平台适配层。
- **游戏逻辑文件**：`src/` 下除 `platform/` 之外的 353 个 `.ts` 文件（含 `types.d.ts`，后者标记为「不适用」）。

## 成功判据

按里程碑逐级验收，详见 [02-roadmap.md](02-roadmap.md)：

1. M0：每个游戏逻辑文件都有对齐状态与审核报告编号。
2. M1：浏览器 H5 + Canvas 跑通主循环，能进入一局并渲染帧。
3. M2：H5 上完成开局→建造→存读档→关卡切换的完整闭环。
4. M3：微信小游戏真机跑通（启动、触摸、音频、存档、包体达标）。
5. M4：资源合规、分包、启动优化，具备提审条件。

## 平台硬约束（已核实，微信小游戏）

- 宿主 iOS=JavaScriptCore / Android=V8，**无 `document`、`window`**，需 Adapter 层（`wx.createCanvas` / `wx.createImage`）。
- 渲染可用 Canvas2D / WebGL / WebGL2。
- 输入只有触摸事件，无鼠标右键与滚轮。
- 代码包：主包 ≤ 4M，主包 + 所有分包 ≤ 30M，单分包不限。
- 音频 `InnerAudioContext` / `WebAudioContext`；文件 `wx.getFileSystemManager`，用户目录 `wx.env.USER_DATA_PATH`。

## 决议索引

见 [01-decisions/README.md](01-decisions/README.md)。其中「待决议」项不得在台账中被当作既定结论使用。
