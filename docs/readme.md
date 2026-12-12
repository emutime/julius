# docs 文档索引

本目录记录把 Julius（Caesar III 开源重实现）以**纯 TypeScript**移植到 H5 / 微信小游戏的约定、决议、台账与操作手册。

> **git 是唯一真相来源。** 所有操作流程、新增决议、进度变更都必须提交到 git。切换模型或上下文丢失后，从 [status.md](status.md) 读起。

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

原有上游文档保留：[BUILDING.md](BUILDING.md)、[RUNNING.md](RUNNING.md)、[SOURCE_C_STRUCTURE.md](SOURCE_C_STRUCTURE.md)（C 源码结构与阅读顺序）。

## 维护规则

1. 里程碑相关改动 → 改 `roadmap.md` + `status.md`，一起提交。
2. 新增决议 → 在 `decisions/` 新建 `ADR-xxx` + 更新 `decisions/README.md` + 更新 `status.md`，一起提交。
3. 审核进度 → 更新 `alignment-tracker.csv`，审核报告存 `reports/`，提交。
4. 操作流程变化 → 改 `operations.md`，提交。
5. 所有改动以 git 提交为准；未提交的内容不视为项目状态。
