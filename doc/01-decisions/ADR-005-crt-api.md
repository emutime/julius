# ADR-005 依赖的 CRT API 如何适配

- 状态：待决议
- 日期：2026-12-12
- 决策人：待定

## 背景

C 源码依赖 CRT/标准库：`malloc/free`、`memset/memcpy`、`stdio`（`fopen/fread/fprintf`）、`string`（`strlen/strcmp/sprintf`）、`ctype`、`time`、`assert`、`errno` 等。现有 `ext/crt/index.ts` 提供部分垫片（如 `Ref`、`PtrBuffer`、`malloc`、`free`、`memset`、`memcpy`），其余散落在 `src/core/stdio.ts`、`src/core/string.ts`、`src/core/file.ts` 等文件中。

微信小游戏环境没有 CRT，文件 API 是 `wx.getFileSystemManager()`，用户目录是 `wx.env.USER_DATA_PATH`；H5 环境则是 File API / IndexedDB。不同宿主的差异必须在适配层统一。

## 候选方案

| 方案 | 优点 | 代价 | 风险 |
|---|---|---|---|
| A. 扩充 `ext/crt`，全量垫片化 | 改动集中；游戏逻辑无需感知宿主 | 垫片要实现大量 C 内存/文件语义 | 模拟开销；行为细节难对齐 |
| B. 逐 API 改为 TS 原生 | 无垫片开销；可读性好 | 需改所有调用点；文件 I/O 改动尤其大 | 行为不等价风险高；审核量大 |
| C. 分层：`ext/crt` 保留内存类垫片，I/O 类改为平台接口 | 兼顾改动量与运行环境差异 | 需要定义接口边界 | 接口设计不当会在 M1/M3 反复返工 |

## 结论

**待决议。** 决议前按临时规则：

- M0 审核中，登记每个文件依赖的 CRT API 与调用位置，写入审核报告「CRT 依赖」栏，不急于改写。
- 对行为等价有明确影响的 CRT 语义（如 `memset` 的对象/数组差异、`sprintf` 格式化、`fopen` 路径），必须在报告中标注为「待适配」，不能默认通过。
- 平台 I/O 类 API 的适配留给 M1（H5）与 M3（微信）分别实现。

## 后果

- 决议若选择 B/C，需回改所有登记了 CRT 依赖的文件并重审。
- 决议必须明确：`ext/crt` 是否继续保留、保留哪些 API、I/O 接口签名由谁定义。

## 复评（决议）触发条件

出现以下任一情况时必须形成决议：

1. M0 审核中，因 CRT 语义导致行为不等价的案例 ≥ 1；
2. M1 开始实现 H5 文件/存档前（必须先定接口）；
3. 微信小游戏分包方案确定后（`USER_DATA_PATH` 与包内路径的映射需要接口支持）。
