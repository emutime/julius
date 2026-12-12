# port-docs 文档索引

本目录（`port-docs/`）记录把 Julius（Caesar III 开源重实现）以**纯 TypeScript**移植到 H5 / 微信小游戏的约定、决议、台账与操作手册。

> **git 是唯一真相来源。** 所有操作流程、新增决议、进度变更都必须提交到 git。切换模型或上下文丢失后，从 [status.md](status.md) 读起。
>
> 本目录是**移植工程新增的流程文档**，与被移植的上游 Julius 文档分开存放：上游文档在仓库根目录的 [`doc/`](../doc/) 下，未被修改。

## 文档清单

| 文档 | 作用 |
|---|---|
| [status.md](status.md) | **当前状态入口**：里程碑、进度、待办、上下文恢复指引。每次变更都要更新并提交 |
| [charter.md](charter.md) | 项目章程：目标、非目标、关键定义、平台硬约束 |
| [as-is.md](as-is.md) | 仓库现状盘点：代码规模、工具状态、工作区已有改动 |
| [roadmap.md](roadmap.md) | 里程碑 `M0–M4` 的**唯一定义处**：编号、顺序、范围、退出条件 |
| [alignment-tracker.csv](alignment-tracker.csv) | 353 个游戏逻辑文件的对齐进度表（可筛选） |
| [source-alignment-checklist.md](source-alignment-checklist.md) | 对齐台账的规则、状态定义、审核流程 |
| [review-report-template.md](review-report-template.md) | 单文件源码对齐审核报告模板 |
| [decisions/README.md](decisions/README.md) | ADR 索引与模板；含「待决议」清单 |
| [operations.md](operations.md) | 实操手册：对齐、审核、提交、构建流程与常用命令 |
| [risk-register.md](risk-register.md) | 风险登记：预警信号、应对、关联 ADR |

[decisions/](decisions/) 下的 `ADR-xxx` 是同类决议序列，按编号递增；其余分类文档不再加数字前缀。

上游 Julius 文档（未修改，供参考）：[BUILDING.md](../doc/BUILDING.md)、[RUNNING.md](../doc/RUNNING.md)、[SOURCE_C_STRUCTURE.md](../doc/SOURCE_C_STRUCTURE.md)。

## 上下文恢复

切换模型或上下文丢失后，按以下顺序读取：

1. [status.md](status.md) — 当前状态与下一步（**读此文件即可接上**）。
2. 本文件 — 文档索引与维护规则。
3. [roadmap.md](roadmap.md) — 里程碑定义与退出条件。
4. [decisions/README.md](decisions/README.md) — 已定/待决议；待决议项不得当作结论执行。
5. [alignment-tracker.csv](alignment-tracker.csv) — 逐文件进度。
6. `git log --oneline -10` — 提交历史与更早的记录。

## 维护规则

1. 里程碑相关改动 → 改 `roadmap.md` + `status.md`，一起提交。
2. 新增决议 → 在 `decisions/` 新建 `ADR-xxx` + 更新 `decisions/README.md` + 更新 `status.md`，一起提交。
3. 审核进度 → 更新 `alignment-tracker.csv`，审核报告存 `reports/`，提交。
4. 操作流程变化 → 改 `operations.md`，提交。
5. 所有改动以 git 提交为准；未提交的内容不视为项目状态。
6. **`status.md` 的内容纪律**（防止膨胀）：
   - 只记当前里程碑状态、进度快照、最近完成、下一步；**不记历史流水账**。
   - 「最近完成」滚动保留最多 **5 条**，新条目进来删最旧的；提交明细查 `git log`。
   - **总长度不超过 3000 字**，超出时先删最旧的完成条目，再精简表述。
   - 稳定的规则（恢复顺序、变更归档表）放本文件，不放 `status.md`。

## 变更必须归档

| 变更类型 | 必须更新 | 一起提交 |
|---|---|---|
| 里程碑 / 进度 | `status.md`（+ `roadmap.md` 若涉及定义） | 是 |
| 新增 / 修改决议 | `status.md`、`decisions/README.md`、新 `ADR-xxx` | 是 |
| 审核进度 | `alignment-tracker.csv`、`reports/RR-xxx.md`、`status.md` 统计栏 | 是 |
| 操作流程 | `operations.md` | 是 |
| 风险变化 | `risk-register.md` | 是 |
