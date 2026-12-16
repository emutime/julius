# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-17 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 53、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 53 / 0 |
| 未开始 | 263（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 53（RR-001～RR-053） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-053](reports/RR-053.md)：`city/sentiment.ts` 通过——13 函数控制流 97/97、调用 72/76（+4 `Math.trunc`）、数字 108/105（-3 `false`）；`city_data` 改共享导入；隔离验证 56 项全过。
- [RR-052](reports/RR-052.md)：`city/resource.ts` 通过——31 函数控制流 79/79、调用 85/87（+2 `Math.trunc`）、数字 79/75（-4 `null`）；`resource_list`/`unnamed14_8` 按 ADR-009 改 `StructView`；`city_data` 改共享导入；隔离验证 56 项全过。
- [RR-051](reports/RR-051.md)：`city/ratings.ts` 通过——27 函数控制流 223/223、调用 182/185（+3 `Math.trunc`）、数字 234/234；`city_data` 改共享导入；补 49 处缺失分号；隔离验证 92 项全过。
- [RR-050](reports/RR-050.md)：`city/population.ts` 通过——37 函数控制流 50/50、调用 67/69（+2 `Math.trunc`）、数字 80/80；修复出生/死亡表 `fill` 初始化缺陷；`city_data` 改共享导入；隔离验证 42 项全过。
- [RR-049](reports/RR-049.md)：`city/mission.ts` 通过——7 函数控制流 9/9、调用 2/2、数字 8/8；`city_data` 改共享导入；隔离验证 14 项全过。
- [RR-046](reports/RR-046.md)：`city/message.ts` 通过——34 函数控制流 152/152、调用 154/155（+1 `Math.trunc`）、数字 123/120（-3）；3 个 struct 按 ADR-009 改 packed `StructView` 并修复 null 初始化缺陷；修复 `city_message_mark_population_shown` 恒返回 1；收窄 3 个私有常量；隔离验证 116 项全过。
- [RR-045](reports/RR-045.md)：`city/map.ts` 通过——12 函数控制流 16/16、调用 11/11、数字 12/12；`city_data` 改共享导入；补 `break;`；隔离验证 21 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=54 `city/sound.ts`）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：仍有 3 个 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符（`sound.ts`、`trade.ts`、`victory.ts` 未修；其余多数已修）；轮到各 city 文件时改为从 `city/data_private` 共享导入。`data_private.ts` 已按 ADR-009 完成，`city_data` 为共享 backing `StructView`。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
