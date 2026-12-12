# julius_ts → H5 / 微信小游戏：项目文档索引

本目录记录把 Julius（Caesar III 开源重实现）以**纯 TypeScript**带上 H5 与微信小游戏平台的约定、决议与执行台账。

**当前阶段：M0 源码级对齐（尚未开始审核）。**

| 类别 | 文档 | 说明 |
|---|---|---|
| 总纲 | [00-charter.md](00-charter.md) | 目标、非目标、成功判据、术语 |
| 现状 | [01-as-is.md](01-as-is.md) | 仓库盘点、翻译工具停用、已知缺口 |
| 决议 | [01-decisions/README.md](01-decisions/README.md) | ADR 索引与模板；含「待决议」清单 |
| 计划 | [02-roadmap.md](02-roadmap.md) | M0–M4 里程碑与退出条件 |
| 风险 | [02-risk-register.md](02-risk-register.md) | 风险、预警信号、应对 |
| 对齐台账 | [02-source-alignment-checklist.md](02-source-alignment-checklist.md) | 逐文件对齐规则与进度说明 |
| 对齐台账 | [02-alignment-tracker.csv](02-alignment-tracker.csv) | **353 个游戏逻辑文件的进度表**（可筛选） |
| 对齐台账 | [02-review-report-template.md](02-review-report-template.md) | 单文件审核报告模板 |
| 操作 | [03-operations.md](03-operations.md) | 对齐、审核、构建、提交的实操手册 |

原有文档保留：[BUILDING.md](BUILDING.md)、[RUNNING.md](RUNNING.md)、[SOURCE_C_STRUCTURE.md](SOURCE_C_STRUCTURE.md)（C 源码结构与阅读顺序）。

> 本目录只记录**决定与事实**。推测性内容一律标注「待决议」并写明触发条件，不直接写进结论。
