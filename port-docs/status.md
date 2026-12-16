# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 28、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 28 / 0 |
| 未开始 | 288（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 28（RR-001～RR-028） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-028](reports/RR-028.md)：`storage.ts` 通过——11 函数控制流 27/27、调用 36→34（-2 `sizeof`）、数字 22/22；`building_storage` 68B、`data_storage` 76B 及 200 项 15200B 静态区按 ADR-009 改共享 buffer 视图；修复两处 `memset` 缺长度与稀疏数组未初始化；隔离验证 29 项全过。
- [RR-027](reports/RR-027.md)：`properties.ts` 通过——1 函数控制流 1/1、调用 1/1、数字 0/0；140 项表值逐项一致；`building_properties` 按 ADR-009 改 16B `StructView`，静态表改 2240B 共享 buffer（140 视图）；清理首行空行、末项补第 4 参；隔离验证 13 项全过。
- [RR-026](reports/RR-026.md)：`model.ts` 通过——8 函数控制流 33/33、调用 57→75（+18 指针/字符访问）、数字 32→39（+7 `charCodeAt(0)`）；两结构按 ADR-009 改 24B/68B `StructView`，静态数组改 3120B/1360B 共享 buffer；修复 `skip_non_digits`/`get_value` 指针解析；附带修复 `core/string.ts` 的 `string_to_int` 死循环（台账 id=79 仍待审）；隔离验证 21 项全过。
- [RR-025](reports/RR-025.md)：`menu.ts` 通过——23 函数体控制流 54/54、调用 148/148、数字 32/32；修复 `menu_enabled` 一维未初始化→18×30 `Ref` 矩阵、`MENU_BUILDING_TYPE` 补零 18×30、`menu_item` 指针别名；清理首行空行与双分号；`RESOURCE_MAX` 未使用 import 登记不删；隔离验证 20 项全过。
- [RR-024](reports/RR-024.md)：`market.ts` 通过——5 函数控制流 78/78、调用 18→22（仅局部数组实例化 4 处）、数字 29:29；按 ADR-009 将 `resource_data` 改为 12B `StructView` 并修复未初始化 `resources` 数组；清理双分号；`RESOURCE_MAX` 未使用 import 登记不删；隔离验证 13 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=29 `type.ts`）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
