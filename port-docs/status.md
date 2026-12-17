# 项目状态

> 唯一状态快照；git 是唯一真相来源，未提交的进度不算数。
> 最后更新：2026-12-17 · 分支 `ts` · 最新提交见 `git log -1`。
>
> **本文件只记当前状态，不累积历史流水账。** 提交明细与更早的记录一律查 `git log`；内容规则见 [operations.md](operations.md)「文档维护」。

## 当前里程碑

定义与退出条件见 [roadmap.md](roadmap.md)，此处只记状态。

| 里程碑 | 状态 | 当前要点 |
|---|---|---|
| M0 游戏逻辑源码级对齐 | 进行中 | 台账 321 文件，已对齐 69、需返工 0；ADR-010 已批量回改 85 个台账文件（另 16 个非台账文件）待复核 |
| M1 H5 + Canvas 主循环 | 阻塞 | 构建链路已搭（esbuild）；完整主循环被既有翻译缺陷阻塞，见「下一步」 |
| M2 H5 完整玩法闭环 | 未开始 | — |
| M3 微信小游戏移植 | 未开始 | — |
| M4 发布准备 | 未开始 | — |

## 进度快照

| 项 | 数值 |
|---|---|
| 台账总数 | 321 |
| 已对齐 / 需返工 | 69 / 0 |
| 未开始 | 251（另 1 项不适用；其中 7 项已被连带改造、待正式审核） |
| 审核报告 | 69（RR-001～RR-069） |
| 已定 / 待决议 | 10 / 1（待决议 ADR-008 素材合规） |

批次分布：W1 41 · W2 154 · W3 104 · W4 18。逐文件明细见 [alignment-tracker.csv](alignment-tracker.csv)。

## 最近完成

> 滚动窗口，最多 5 条；新条目进来删最旧的，历史查 `git log`。

- [RR-069](reports/RR-069.md)：`core/image_group.ts` 通过——0 函数；237 个枚举项名称与数值与 `image_group.h` 逐项一致；删首行空行；隔离验证 241 项全过。
- [RR-068](reports/RR-068.md)：`core/image.ts` 通过——31 函数控制流 173/174、调用 238/266、数字 218/217；修正 10 处常量错误，`draw`/`image`/`unnamed125_8` 按 ADR-009 改 `StructView`（32B/60B/668676B），补齐 `image_init`/`convert_*`/`load_external_data`、`image_data*` 改共享 `subarray` 像素视图；隔离验证 169 项全过。
- [RR-067](reports/RR-067.md)：`core/hotkey_config.ts` 通过——11 函数控制流 30/32、调用 111/114、数字 26/29；`hotkey_mapping`/`unnamed83_8` 按 ADR-009 改 `StructView` 并修正 `MAX_MAPPINGS` 126、`default_mappings` 2D 形状；补齐 `load_file`/`save`；`keys` 出参改 `Ref`；隔离验证 57 项全过。
- [RR-066](reports/RR-066.md)：`core/file.ts` 通过——8 函数控制流 18/25、调用 13/36、数字 20/43；修复首点扩展名语义、`change_extension` 数组写回偏移与 `remove_extension` 前导点、扩展名截 3 字符；隔离验证 68 项全过。
- [RR-065](reports/RR-065.md)：`core/encoding.ts` 通过——21 函数控制流 146/153、调用 101/115、数字 190/199；补齐 10 个缺失函数并改为表驱动转换；3 个 struct 改 `StructView`；5 张表 640 项 0 差异；CJK 子模块改占位并补台账 318–321；隔离验证 143 项全过。

## 下一步

1. 按 [alignment-tracker.csv](alignment-tracker.csv) 行顺序取第一个 `未开始` 文件继续审核（当前 id=70 `core/image_group_editor.ts`；台账末尾 id=318–321 为 RR-065 补行的 4 个 CJK 编码占位模块，按顺序排在其后）。注意：有 7 项虽标 `未开始` 但已被 RR-006 连带改造（台账 notes 标注），正式审核时需先确认其现状。遇 ADR-004/009 已定义的结构性问题，按 ADR-009 手法就地修复并复审。顺序规则见 [source-alignment-checklist.md](source-alignment-checklist.md)。已发现系统性缺陷：曾有 `src/city/*.ts` 各自 `export let city_data = new city_data_t()`，与 C extern 单例不符；现已全部改为从 `city/data_private` 共享导入（本轮后本地实例归零）。`data_private.ts` 已按 ADR-009 完成，`city_data` 为共享 backing `StructView`。
2. 推广 ADR-009 批量修复：后续 struct/union 文件按 building.ts 的范式改造（基础设施在 `ext/crt/struct.ts`）。ADR-010 整数除法已批量回改 85 个台账文件（notes 标注）及 16 个非台账 `graphics/input/sound` 文件；`tsc` 0 错误，正式审核时按同名 C 复核。
3. M1 完整主循环的阻塞项（需决议）：翻译产物存在循环依赖导致的运行时错误（`new translation_string` 时类尚未定义）、`export type` 被当值导入；缺 C3 素材（ADR-008）与平台层实现。M1 构建链路（esbuild + type-only 剥离插件）已在 `m1/` 搭好，但 smoke 无法加载完整依赖图。

## 恢复上下文

本文件即恢复入口，读到这里已接上。需要文档清单与规则细节时查 [readme.md](readme.md)，更早的记录查 `git log`。
