# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 18、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 18 / 0 |
| 未开始 | 298（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 18（RR-001～RR-018） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-018](reports/RR-018.md)：`house_evolution.ts` 通过——29 函数控制流 335/335、调用 132/136（仅多 4 个 `Ref` 出参）、数值/常量逐函数一致；`house.data.house` 13 字段与 63 处 `evolve_text_id` 赋值一致；清理 L38 双分号；5 个未使用 import 登记不删；`tsc` 0 错误。
- [RR-017](reports/RR-017.md)：`house.ts` 通过——3 个结构按 ADR-009 改 buffer-backed（`HOUSE_IMAGE[20]` 240B、`EXPAND_DIRECTION_DELTA[4]` 48B、`merge_data` 44B）；补 8 处未初始化局部数组；19 函数控制流 82/82、调用 117/143（+8 `Math.trunc`、+8 `Array/fill`、+2 `Ref`）；隔离验证 11 项全过。
- [RR-016](reports/RR-016.md)：`granary.ts` 通过——静态结构 `unnamed20_8` 按 ADR-009 改 420B buffer-backed（`building_ids[100]`+5×i32）；控制流 146/146、调用 69/72（+构造+2×`Math.trunc`）、常量数值一致；清理 L23 双分号，隔离验证 5 项全过。
- [RR-015](reports/RR-015.md)：`government.ts` 通过——按新定 ADR-010 将 C 整数除法改为 `Math.trunc(treasury / units)`；控制流 22/22、调用 13/14（仅多 `Math.trunc`）、常量数值一致；清理 L9 双分号，tsc 0 错误。
- [RR-014](reports/RR-014.md)：`figure.ts` 通过——46 函数控制流 447/447、调用/数值/常量逐函数一致；修复 31 处 `road` + 1 处 `boat` `map_point`、1 处 `resource_ref` 未实例化；清理首行空行/双分号，tsc 0 错误。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=19 `house_population.ts`）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
