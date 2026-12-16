# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 2、需返工 1（阻塞于 ADR-004/005） |
| M1 H5 + Canvas 主循环 | 未开始 | 可与 M0 并行 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 2 / 1 |
| 未开始 | 313（另 1 项不适用） |
| 审核报告 | 3（RR-001、RR-002、RR-003） |
| 已定 / 待决议 | 6 / 3（待决议 ADR-004、005、008） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-003](reports/RR-003.md)：`building/building.ts` 算法逻辑等价，但发现 3 类结构性不等价（稀疏数组/memset 无效/内嵌 struct 为 null，运行时崩溃），判需返工，阻塞于 ADR-004/005 定案。
- [RR-002](reports/RR-002.md)：`building/barracks.ts` 初审出 2 处 `map_point` 出参未 `new`，已修复复审通过；台账 id=2 已对齐。
- 清理 `animation.ts` 两处格式噪音（首行空行、孤立分号），同步 RR-001 行号引用。
- 完成首份审核 [RR-001](reports/RR-001.md)：`building/animation.ts` 行为等价通过，台账 id=1 已对齐。
- 明确对照范围：只审同名 `.c`/`.h`，import 不算对照源；台账补齐 286 行的 `.h`。

## 下一步

1. **阻塞：待 ADR-004（引用/指针）与 ADR-005（CRT API）定案。** RR-003 暴露"静态数组 + 内联 struct + memset"的系统性不等价（building/building.ts 运行时崩溃，construction.ts 等同类文件已见 `struct = null`），命中两条 ADR 的复评触发条件。定案前按行顺序继续审只会堆积同类「需返工」报告，故暂停批量审核。见 [RR-003](reports/RR-003.md)。
2. 定案后：按决议批量修同类文件，再按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序恢复审核（当前下一个未开始为 id=4 `building/building_state.ts`）。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。
3. 与 M0 并行启动 M1 构建选型（不得引入依赖 `document`/`window` 的库）。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
