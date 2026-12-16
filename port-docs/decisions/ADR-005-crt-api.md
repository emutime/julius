# ADR-005 依赖的 CRT API 如何适配

- 状态：已定
- 日期：2026-12-16
- 最后修改：2026-12-16（修复手法指向 ADR-009）
- 决策人：用户

## 背景

C 源码依赖 CRT/标准库：`memset/memcpy`、`malloc/free`、`stdio`（`fopen/fread/fprintf`）、`string`、`ctype`、`time`、`assert` 等。现有 `ext/crt/index.ts` 提供部分垫片。微信小游戏环境没有 CRT，文件 API 是 `wx.getFileSystemManager()`；H5 是 File API / IndexedDB。

RR-003 审核发现 `ext/crt` 的 `memset` 对普通对象无效（实测 `memset({id:5}, 0)` 后对象不变）——它只对有 `length` 的数组按索引写 0。C 里 `memset(b, 0, sizeof(building))` 是把整个 struct 清零，语义不等价，命中本 ADR 的复评触发条件。

## 结论

**审核阶段按"行为等价"判定 CRT 调用，不默认通过垫片；修复手法留待批量修复阶段确定。** 判定规则如下：

| CRT API | C 语义 | 当前垫片 | 判定规则 |
|---|---|---|---|
| `memset(obj, 0, size)` 作用于 struct 对象 | 整块内存清零 | 对普通对象无效（仅数组按索引写 0） | **不等价，判需返工** |
| `memset(arr, 0, n)` 作用于数组/类数组 | 数组元素清零 | 按索引写 0，等价 | 通过 |
| `memcpy` | 字节拷贝 | 按索引拷贝，需逐例确认类型 | 逐例判定 |
| `malloc/free` 等内存 API | 内存分配释放 | 垫片存在 | 逐例判定行为等价 |
| `fopen/fread/fprintf` 等 I/O | 文件读写 | 无 / 散落各处 | 属平台适配层，不在 M0 判定，留 H5/微信实现 |

补充说明：

- `memset` 的对象清零（如 `building_delete` 的"清对象保留 id"、`building_clear_all` 的逐槽清零）当前一律判需返工并登记，不在审核期改写。
- CRT I/O 类 API 的适配留给 H5 与微信平台层分别实现，见移植里程碑。
- 本 ADR 不规定 `memset` 对象语义的修复手法。**手法已定案于 ADR-009**：struct/union 以 backing buffer + 类型化 get/set 表示，`memset`/`memcpy` 直接操作 `Uint8Array` 视图；批量修复阶段按该决议执行。

## 处理流程（审核期）

- 审核中遇到上表「需返工」项：状态设 `需返工`，在审核报告「CRT 依赖」与台账登记具体问题与调用位置，**不改源码**。
- 修复推迟到批量修复阶段统一进行，修复后复审，报告编号沿用并追加修订记录。

## 后果

- 批量修复前，`memset` 对象调用会持续判 `需返工`，属预期。
- 未定案前不改写 CRT 垫片，避免与后续统一方案冲突。

## 复评触发条件

出现以下任一情况时重新审视本决议：

1. ADR-009 的 buffer-backed 手法在 M1 主循环实测出现性能问题，需改用手写字段名逐字段重置；
2. 开始实现 H5 文件/存档（必须先定 I/O 接口）；
3. 微信小游戏分包方案确定后（`USER_DATA_PATH` 与包内路径映射需接口支持）。
