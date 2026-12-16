# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 36、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 36 / 0 |
| 未开始 | 280（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 36（RR-001～RR-036） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-036](reports/RR-036.md)：`city/emperor.ts` 通过——24 函数控制流 96/96、调用 107/110（+3 `Math.trunc`）、数字 120/109（-11 `1→true`）；`city_data` 改共享导入；`emperor_gift` 按 ADR-009 改 8B `StructView`，`get_gift` 与 `data_private` 嵌入视图同址；`SALARY_FOR_RANK` 改模块内 `const`；ADR-010 复核 3 处整数除法；隔离验证 75 项全过。
- [RR-035](reports/RR-035.md)：`city/data_private.ts` 通过——无函数仅全局 `city_data` 定义；42 个 StructView class、418 字段按 ADR-009 全部改共享 backing packed 布局（根 36190B，`god_status` 12B）；修复嵌套对象全 `null`、稀疏数组、`other_player` 脱离父内存；隔离验证 33 项 + 与 `data.ts` 集成验证 12 项全过。
- [RR-034](reports/RR-034.md)：`city/data.ts` 通过——9 函数控制流 80/80、数字 155/155、调用 C898/TS897（-1 `sizeof`）；393 条存档读写条目顺序逐条一致（保留 a6/a7 读取交换）；`city_data` 改共享 `city/data_private`，`other_player` 直接传共享 `Uint8Array` 视图；`memset` 清零由 RR-035 收口；隔离验证 19 项 + 集成 12 项全过。
- [RR-033](reports/RR-033.md)：`city/culture.ts` 通过——18 函数控制流 21/21、数字 36/36，6 处整数除法按 ADR-010 复核；`city_data` 改为共享 `city/data_private`；`coverage` 按 ADR-009 改 56B packed `StructView`；隔离验证 31 项全过。
- [RR-032](reports/RR-032.md)：`city/constants.ts` 通过——纯枚举头文件无函数；`advisor_type` 13、`low_mood_cause` 6、`no_immigration_cause` 6、`festival_size` 4、`god_type` 5、`resource_trade_status` 3 共 37 项值与顺序逐项一致；清理首行空行。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=37 `city/entertainment.ts`）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：仍有 19 个 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符（`buildings.ts`、`culture.ts`、`data.ts`、`emperor.ts` 已修）；轮到各 city 文件时改为从 `city/data_private` 共享导入。`data_private.ts` 已按 ADR-009 完成，`city_data` 为共享 backing `StructView`。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
