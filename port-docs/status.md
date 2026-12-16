# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 11、需返工 0；ADR-009 按文件批次推进 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 11 / 0 |
| 未开始 | 305（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 11（RR-001～RR-011） |
| 已定 / 待决议 | 9 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-011](reports/RR-011.md)：`count.ts` 通过——`record`(8B)/`unnamed15_8`(1048B) 按 ADR-009 改 buffer-backed（115+16 共享视图），`memset(data,0)` 恢复整块清零；函数体零差异，tsc 0 错误，隔离运行时验证 14 项全过。
- [RR-010](reports/RR-010.md)：`construction_warning.ts` 通过——控制流 87/87、调用序列 130/130、常量使用计数全一致；3 处空指针出参 `null` 符合 ADR-004；无 struct/union；清理首行空行与孤立分号，4 个未使用 import 登记不删，tsc 0 错误。
- [RR-009](reports/RR-009.md)：`construction_routed.ts` 通过——5 个函数控制流序列一致、调用序列仅多 3 处出参 `Ref`（ADR-004）、常量值核对一致；无 struct/union 无需 ADR-009 改造；清理首行空行，tsc 0 错误。
- [RR-008](reports/RR-008.md)：`construction_clear.ts` 通过——`unnamed20_8` 按 ADR-009 改 24B packed buffer-backed（6×i32），函数体 token 零差异；tsc 0 错误，隔离运行时验证 8 项全过；清理首行空行/双分号，3 个未使用 import 登记不删。
- [RR-007](reports/RR-007.md)：`construction_building.ts` 通过——逐函数 token 一致（唯一差异 3 个出参 Ref）；94 处 image_group、109 个 case 标签、192 处实参一致；无 struct 定义无需 ADR-009 改造；清理孤立分号，RESOURCE_MAX 登记不删。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=12 `destruction.ts`）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
