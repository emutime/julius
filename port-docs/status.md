# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-17 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 321 文件，已对齐 88、需返工 0；另有 2 项不适用；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 321 |
| 已对齐 / 需返工 | 88 / 0 |
| 未开始 | 231（另 2 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 88（RR-001～RR-089，缺 RR-078 为 `stdio.ts` 不适用） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-089](reports/RR-089.md)：`empire/trade_route.ts` 通过——10 函数控制流 26/26、调用 11/11、数字 22/24；`route_resource` 按 ADR-009 改 8B 共享 `StructView`，静态 20×16 连续 backing，`limit_reached` 返回 1/0；隔离验证 15 项全过。
- [RR-088](reports/RR-088.md)：`empire/trade_prices.ts` 通过——6 函数控制流 10/10、调用 9/9、数字 10/10；`trade_price` 按 ADR-009 改 8B 共享 `StructView`，修复 reset 默认值对象引用别名污染；隔离验证 11 项全过。
- [RR-087](reports/RR-087.md)：`empire/object.ts` 通过——18 函数控制流 103/103、调用 109/111、数字 91/89；三层结构 ADR-009 化并静态 200 对象连续 backing，移除多余空值分支；隔离验证 29 项全过。
- [RR-086](reports/RR-086.md)：`empire/empire.ts` 通过——15 函数控制流 54/54、调用 52/56、数字 33/35；`unnamed23_8` 按 ADR-009 改 28B 共享 `StructView`，修复 `buf` 未实例化与贸易查询整值返回；隔离验证 33 项全过。
- [RR-085](reports/RR-085.md)：`empire/city.ts` 通过——25 函数控制流 132/132、调用 124/125、数字 100/98；`empire_city` 按 ADR-009 改 176B 共享 `StructView`，静态数组连续 backing 并原地清零；隔离验证 31 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=90 `empire/type.ts`；台账末尾 id=318–321 为 RR-065 补行的 4 个 CJK 编码占位模块，按顺序排在其后）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：曾有 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符；现已全部改为从 `city/data_private` 共享导入（本轮后本地实例归零）。`data_private.ts` 已按 ADR-009 完成，`city_data` 为共享 backing `StructView`。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
