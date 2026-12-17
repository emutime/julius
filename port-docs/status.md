# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-17 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 321 文件，已对齐 80、需返工 0；另有 2 项不适用；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 321 |
| 已对齐 / 需返工 | 80 / 0 |
| 未开始 | 239（另 2 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 80（RR-001～RR-081，缺 RR-078 为 `stdio.ts` 不适用） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-081](reports/RR-081.md)：`core/zip.ts` 通过——21 函数控制流 188/197、调用 175/171、数字 235/250；4 个结构 ADR-009 化，修复 `output_length` 出参、`copy` 未实例化与 `analyze_index` 指针二次解引用三处实质缺陷；隔离验证 48 项全过。
- [RR-080](reports/RR-080.md)：`core/time.ts` 通过——2 函数控制流 1/1、调用 0/0、数字 0/1；`current_time` 显式零初始化并按 `unsigned int` 做 `>>> 0` 回绕；隔离验证 7 项全过。
- [RR-079](reports/RR-079.md)：`core/string.ts` 通过——6 函数控制流 44/50、调用 26/62、数字 52/65；修复 `string_copy` 对 JS string 隐含 NUL 的长度夹取，登记双表示/4 参目的偏移/`PtrBuffer` 差异；隔离验证 62 项全过。
- [RR-077](reports/RR-077.md)：`core/speed.ts` 通过——9 函数控制流 22/22、调用 24/27、数字 22/24；`speed_type` 按 ADR-009 改 64B 共享 `StructView`，3 处 `(int)` 改 `Math.trunc` 修复负数截断，`speed_is_changing` 返回 `1`/`0`；隔离验证 167 项全过。
- [RR-076](reports/RR-076.md)：`core/smacker.ts` 通过——39 函数控制流 186/186、调用 280/292、数字 257/280；7 个结构按 ADR-009 改为共享 `StructView`，三个 info 出参按 ADR-004 改 `Ref<number>`，修复 `clear_malloc` 桩与 typed-array 索引；隔离验证 59 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=82 `editor/editor.ts`；台账末尾 id=318–321 为 RR-065 补行的 4 个 CJK 编码占位模块，按顺序排在其后）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：曾有 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符；现已全部改为从 `city/data_private` 共享导入（本轮后本地实例归零）。`data_private.ts` 已按 ADR-009 完成，`city_data` 为共享 backing `StructView`。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
