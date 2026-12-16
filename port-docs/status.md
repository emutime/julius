# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-17 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 60、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 60 / 0 |
| 未开始 | 256（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 60（RR-001～RR-060） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-060](reports/RR-060.md)：`core/buffer.ts` 通过——20 函数控制流 37/37、调用 35/37（+2 `Uint8Array` 视图包装）、数字 54/61；修复 raw 读写 `memcpy` 无操作与 `buffer_read_i8` 符号扩展；`buffer` 按 ADR-009 排除项保留辅助类；隔离验证 45 项全过。
- [RR-059](reports/RR-059.md)：`core/backtrace.ts` 通过——1 函数控制流 0/0、调用 0/0、数字 0/0；对应 C 条件编译 `#else` 空实现分支（JS 运行时无 `execinfo`）；删首行空行；隔离验证 2 项全过。
- [RR-058](reports/RR-058.md)：`city/warning.ts` 通过——7 函数控制流 16/16、调用 18/18、数字 12/11；`warning` 改 `StructView`（108B，5 槽共享 540B）并修复稀疏数组；隔离验证 22 项全过。
- [RR-057](reports/RR-057.md)：`city/view.ts` 通过——44 函数控制流 104/104、调用 139/171（+32 `Math.trunc`）、数字 180/192（+12 `Ref`）；5 个 struct 改 `StructView` 并修复嵌套 null；修复稀疏 lookup 数组；隔离验证 81 项全过。
- [RR-056](reports/RR-056.md)：`city/victory.ts` 通过——9 函数控制流 38/38、调用 57/58（+1 `Math.trunc`）、数字 27/26（-1 `true`）；`unnamed16_8` 改 `StructView`；`city_data` 改共享导入（`city` 本地实例归零）；隔离验证 49 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=61 `core/calc.ts`）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：曾有 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符；现已全部改为从 `city/data_private` 共享导入（本轮后本地实例归零）。`data_private.ts` 已按 ADR-009 完成，`city_data` 为共享 backing `StructView`。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
