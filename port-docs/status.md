# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-16 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 317 文件，已对齐 5、需返工 0；首个 ADR-009 批量修复已完成 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 317 |
| 已对齐 / 需返工 | 5 / 0 |
| 未开始 | 310（另 1 项不适用；id=6 审核中） |
| 审核报告 | 5（RR-001～RR-005） |
| 已定 / 待决议 | 9 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-003](reports/RR-003.md) 复审改 `已对齐`：`building.ts` 按 ADR-009 完成 buffer-backed 改造；tsc 0 错误，隔离运行时验证全过。
- 首个 ADR-009 批量修复落地：`ext/crt/struct.ts` 基础设施 + CRT memset/memcpy backing 支持 + undo 值拷贝；M1 构建链路（esbuild）已搭。
- [ADR-009](decisions/ADR-009-buffer-backed-struct-union.md) 定案：struct/union 统一用 backing buffer + 类型化 get/set 表示，作为 ADR-004/005 的批量修复手法。
- [RR-005](reports/RR-005.md)：`building/clone.ts` 通过——12 项逻辑分支一致；未使用 import 登记不删，格式噪音已清理。
- [RR-004](reports/RR-004.md)：`building/building_state.ts` 通过——存档格式 252 个 buffer 调用机械比对 0 差异，字节级兼容。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（id=6 `construction.ts` 审核进行中，报告草稿见 RR-006）。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
