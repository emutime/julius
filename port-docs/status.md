# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 34、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 34 / 0 |
| 未开始 | 282（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 34（RR-001～RR-034） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-034](reports/RR-034.md)：`city/data.ts` 通过——9 函数控制流 80/80、数字 155/155；393 条存档读写条目顺序逐条一致（保留 a6/a7 读取交换）；`city_data` 改共享 `city/data_private`；`memset` 整块清零待 RR-035（`data_private.ts` 按 ADR-009 改造）收口；隔离验证 19 项全过。
- [RR-033](reports/RR-033.md)：`city/culture.ts` 通过——18 函数控制流 21/21、数字 36/36，6 处整数除法按 ADR-010 复核；`city_data` 改为共享 `city/data_private`；`coverage` 按 ADR-009 改 56B packed `StructView`；隔离验证 31 项全过。
- [RR-032](reports/RR-032.md)：`city/constants.ts` 通过——纯枚举头文件无函数；`advisor_type` 13、`low_mood_cause` 6、`no_immigration_cause` 6、`festival_size` 4、`god_type` 5、`resource_trade_status` 3 共 37 项值与顺序逐项一致；清理首行空行。
- [RR-031](reports/RR-031.md)：`city/buildings.ts` 通过——31 函数控制流 20/20、调用 9/9、数字 26/26；修复 `city_data` 本地重复 `new` 改为共享导入 `city/data_private`；清理首行空行；2 个未使用 import 登记不删；3 处比较返回 boolean 登记；隔离验证 33 项全过。
- [RR-030](reports/RR-030.md)：`warehouse.ts` 通过——16 函数控制流 173/173、调用 202→204（+`Array`/`fill`）、数字 143/143（`0→null` 与 `fill(0)` 抵消）；修复 `granary_resources` 局部数组未初始化；清理 L25 双分号；隔离验证 56 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=35 `city/data_private.ts`，需按 ADR-009 将 `city_data_t` 及嵌套结构改为共享 backing `StructView`，并收口 RR-034 的 `memset` 清零依赖）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：除 `data_private.ts` 外仍有 20 个 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符（`buildings.ts`、`culture.ts`、`data.ts` 已修）；轮到各 city 文件时改为从 `city/data_private` 共享导入。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
