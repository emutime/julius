# 项目章程

## 目标

把 Julius（Caesar III 的开源 C 重实现）以**纯 TypeScript**移植到浏览器 H5 与微信小游戏，不使用 wasm。

## 非目标

- 不采用 wasm / Emscripten 路线。
- **不再使用 `tool/ast` 翻译工具**继续生成代码（见 [ADR-002](decisions/ADR-002-stop-transpiler.md)）。该工具保留作历史参考，不删除，也不再运行。
- 不追求与 C 源码在**变量名、初始化写法、类名、联合体表示**上的字面一致。
- 不做联机、不做与原版存档的二进制兼容（除非后续另行决议）。

## 只读边界

被移植的 Julius 原项目内容全部作为**只读参照物**，移植过程中不得修改：

- **源码**：`src/` 下所有 `.c` / `.h` 文件。C 源码是源码级对齐的基准，改动即失去参照。
- **目录结构**：上游目录布局保持不变；移植新增内容放在独立目录（如 `port-docs/`）或明确区分的移植层。
- **上游文档**：`doc/` 下的 `BUILDING.md`、`RUNNING.md`、`SOURCE_C_STRUCTURE.md` 保持原样。
- **其他上游文件**：`res/`、`ext/` 等原项目文件同样只读。

理由：保持一份可与上游对照的纯净基线，使审核可追溯、后续可同步上游更新。

如需改动上述任何内容，必须先形成 ADR 决议，不得在操作过程中直接修改。

## 关键定义

- **源码级对齐**：以 C 源码为参照，核对 TS 代码的**游戏逻辑行为**是否等价——状态转移、数值计算、事件顺序、边界条件、存档语义。对齐的对象是行为，不是字面代码。
- **允许的差异**：变量名、初始化写法、类名、联合体（union）的表示方式可以与 C 不一致，但必须在审核报告中记录，且不得改变可观察行为。
- **平台适配层**：`src/` 下的 `platform/`、`input/`、`graphics/`、`sound/` 四类目录，即宿主设备、渲染、输入、音频的适配实现。源码对齐范围**不包含**平台适配层（见 [ADR-003](decisions/ADR-003-alignment-scope.md)）。
- **游戏逻辑文件**：`src/` 下除上述四个目录之外的 321 个 `.ts` 文件（含 `types.d.ts`，后者标记为「不适用」）。

## 成功判据

按里程碑逐级验收。里程碑的编号、顺序、范围与退出条件**只在 [roadmap.md](roadmap.md) 定义**，本文件不重复列举。

## 平台硬约束（已核实，微信小游戏）

- 宿主 iOS=JavaScriptCore / Android=V8，**无 `document`、`window`**，需 Adapter 层（`wx.createCanvas` / `wx.createImage`）。
- 渲染可用 Canvas2D / WebGL / WebGL2。
- 输入只有触摸事件，无鼠标右键与滚轮。
- 代码包：主包 ≤ 4M，主包 + 所有分包 ≤ 30M，单分包不限。
- 音频 `InnerAudioContext` / `WebAudioContext`；文件 `wx.getFileSystemManager`，用户目录 `wx.env.USER_DATA_PATH`。

## 决议索引

见 [decisions/README.md](decisions/README.md)。其中「待决议」项不得在台账中被当作既定结论使用。
