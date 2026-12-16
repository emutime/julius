# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 4、需返工 1（待批量修） |
| M1 H5 + Canvas 主循环 | 未开始 | 可与 M0 并行 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 4 / 1 |
| 未开始 | 311（另 1 项不适用） |
| 审核报告 | 5（RR-001～RR-005） |
| 已定 / 待决议 | 9 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [ADR-009](decisions/ADR-009-buffer-backed-struct-union.md) 定案：struct/union 统一用 backing buffer + 类型化 get/set 表示，作为 ADR-004/005 的批量修复手法。
- [RR-005](reports/RR-005.md)：`building/clone.ts` 通过——12 项逻辑分支一致；未使用 import 登记不删，格式噪音已清理。
- [RR-004](reports/RR-004.md)：`building/building_state.ts` 通过——存档格式 252 个 buffer 调用机械比对 0 差异，字节级兼容。
- [RR-003](reports/RR-003.md)：`building/building.ts` 发现 3 类结构性不等价（稀疏数组/memset 无效/内嵌 struct 为 null），判需返工；据此定案 ADR-004/005（只定规则、暂不修）。
- [RR-002](reports/RR-002.md)：`building/barracks.ts` 2 处 `map_point` 出参未 `new`，已修复复审通过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（id=6 `construction.ts` 审核进行中）。遇 ADR-004/005 已定义的结构性不等价，判 `需返工`、登记清单、**不改源码**，留批量修阶段按 ADR-009 处理。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。
2. 需返工清单积累到一定量后，立批量修复任务：按 ADR-009 的 buffer-backed 手法统一修 struct/union、改造 CRT 垫片、复审、回填台账。
3. 与 M0 并行启动 M1 构建选型（不得引入依赖 `document`/`window` 的库）。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
