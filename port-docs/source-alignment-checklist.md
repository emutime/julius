# 源码级对齐台账说明

逐文件进度表：[alignment-tracker.csv](alignment-tracker.csv)（317 个游戏逻辑文件，可用表格软件筛选）。范围依据 [ADR-003](decisions/ADR-003-alignment-scope.md)；审核顺序按台账行顺序，详见下文。

## 台账字段

| 字段 | 含义 |
|---|---|
| id | 顺序编号 |
| wave | 分组标签（W1 → W4），仅作参考，不决定审核顺序 |
| dir | 所属目录 |
| ts_file | 待审核 TS 文件（相对 `src/`） |
| c_source | 对照的 C 源文件（`.c` 优先，缺失时用 `.h`） |
| status | `未开始` / `审核中` / `已对齐` / `需返工` / `不适用` |
| report | 审核报告编号（如 `RR-001`），对应 `port-docs/reports/` 下的文件 |
| reviewer | 审核人 |
| date | 审核日期（YYYY-MM-DD） |
| notes | 差异、关注点、阻塞项摘要 |

## 审核流程

1. 按台账行顺序取第一个 `未开始` 的文件，状态改为 `审核中`，填写审核人。审核顺序只由台账决定：从上往下，第一个未开始的即下一个任务，不按 `wave`、`PRIOR-SAMPLE` 等标签调整。
2. 打开 TS 文件与 `c_source` 对照，按 [ADR-003](decisions/ADR-003-alignment-scope.md) 判定行为是否等价。
3. 写审核报告：复制 [review-report-template.md](review-report-template.md)，编号 `RR-xxx`，存到 `port-docs/reports/`。
4. 回填台账：`status`、`report`、`date`、`notes`。
5. 若不通过，状态设为 `需返工`，并在 notes 写明具体问题；修改后重新审核，报告编号沿用并追加修订记录。
6. 遇到规则性问题（如某类 union 全部无法判定），先开 ADR，再继续审核。

## 审核顺序

审核顺序**唯一规则**：按台账行顺序（id 从小到大）从上往下，取第一个 `未开始` 的文件为下一个任务。完成一个、回填状态后，下一个自动顺延。不另设优先级，不按 `wave`、`PRIOR-SAMPLE`、`BASELINE` 等标签插队。

`wave` 仅作分组标签，描述各批次的目录与性质，不影响先后顺序：W1 `core/`、`game/`（基础设施与主循环）；W2 `building/`、`city/`、`map/` 等（玩法核心）；W3 `widget/`、`window/`（UI 与交互）；W4 `translation/`（数据型）。`types.d.ts` 标 `不适用`。

## 特殊说明

- 平台适配层（`platform/`、`input/`、`graphics/`、`sound/`）**不在 M0 范围**，未列入台账（见 [ADR-003](decisions/ADR-003-alignment-scope.md)）。
- `PRIOR-SAMPLE`（6 个，已有人工修正）与 `BASELINE`（45 个，工具产物）标记只记录文件来源，不改变审核顺序。
- 当前所有文件初始状态为 `未开始`，报告编号为空。审核开始后按流程填写。
