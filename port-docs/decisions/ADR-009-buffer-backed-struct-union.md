# ADR-009 结构体与联合体的内存表示（buffer-backed struct/union）

- 状态：已定
- 日期：2026-12-16
- 决策人：用户

## 背景

ADR-004（引用与指针）、ADR-005（CRT API）都把「审核判定标准」与「修复手法」分开：判定标准已定，修复手法留到批量修复阶段再定。RR-003、RR-006 连续暴露同类系统性缺陷，根源相同——C 的值语义与内存模型在 TS 里没有对应物：

- 静态数组 `new Array(N)` 是稀疏数组，槽为 `undefined`；
- 内嵌 struct 字段初值为 `null`；
- `memset(obj, 0, size)` 对普通对象无效；
- C 的 union（`building` 的 `subtype`/`data`/`sentiment`）被拆成彼此独立的 class，丢失了「同一块内存的不同解释」这一别名语义。

用户提出：为每个由 C struct/union 翻译来的 class 内部新增一个长度与 C 声明体一致的 `ArrayBuffer`/`DataView`，把字段改为 get/set 操作这块 backing store，使 `memset`/`memcpy` 能像 C 一样直接操作对象。本决议采纳该方案，并定死落地边界。

## 候选方案

| 方案 | 优点 | 代价 | 风险 |
|---|---|---|---|
| 逐字段重置 / 重建实例 | 改动小，局部可控 | 每处 memset/memcpy 都要人工维护字段清单，易漏易漂移；union 别名语义无法恢复 | 伪等价 |
| 增强垫片：反射遍历对象置 0 | 改动最小 | 只覆盖浅层，嵌套/union 无效；无法区分 char/int 宽度 | 假等价 |
| **backing buffer + 类型化 get/set** | 一次性恢复 C 内存模型；memset/memcpy 天然等价；union、静态数组、嵌套一并解决 | 需改造全部 struct class；字段访问有运行时开销 | 布局与指针字段边界须定死，性能须实测 |

## 结论

**所有由 C `struct`/`union`（含匿名 struct）翻译而来的 TS class 统一改为 buffer-backed：内部持有 backing buffer，字段通过 get/set 对其读写。** 具体规则：

1. **适用范围**：对应 C struct/union 的 TS class。TS 自有辅助类（`Ref<T>`、`PtrBuffer`、`core/buffer.buffer`）与平台适配层不适用。
2. **backing store**：每个实例持有一个私有 `ArrayBuffer`，长度 = C 声明中所有定长字段按声明顺序与宽度累加（packed，不含编译器插入的 padding）；配 `DataView` 做类型化读写、`Uint8Array` 视图供 CRT 批量操作。
3. **字节序**：统一 little-endian（C3 原生平台为小端）。
4. **字段映射**：标量/定长数组字段改为 get/set，按固定 offset 与字段的 C 类型调用对应 `DataView` 方法；字段名与 TS 对外类型保持不变（`char`→i8/u8、`short`→i16、`int`→i32、`uint`→u32、浮点→f32 等，逐字段登记类型宽度）。
5. **union**：同一 union 的所有成员 view 共享父 backing buffer 的**同一起始 offset**，各自按自身字段布局解释；写任一成员即改同一块内存。union 成员 class 不再各自持有独立 buffer，由父对象构造时传入共享 buffer 与 offset。
6. **嵌套 struct**：子 struct 由父对象构造时传入父 buffer 的子区间 offset，与父共享 backing store；`memset` 父对象连带清零子对象。禁止子对象各自持有独立 buffer。
7. **指针/引用字段**：C 指针字段无法存入 `DataView`，保留为普通 TS 属性，`null` 表示 NULL；不进 backing buffer。`memset`/`memcpy` 对这类字段按「置 null / 引用复制」另行处理，逐例登记。
8. **静态/全局 struct 数组**：使用单个连续 `ArrayBuffer`（N × 单实例长度）及其上的 N 个 view，天然零初始化；禁止 `new Array(N)` 稀疏数组。
9. **CRT 垫片**：`memset`/`memcpy` 识别 buffer-backed 对象（统一暴露的 backing 视图标记）后直接操作其 `Uint8Array` 视图；非 buffer-backed 对象保留现有逻辑，保证改造期间新旧对象混存可用。
10. **与 ADR-004/005 的关系**：本决议只定义**修复手法**，不改动判定标准。buffer-backed 对象天然满足 ADR-004「已实例化」要求；审核期仍按 ADR-004/005 判「需返工」、不改源码，本方案在批量修复阶段执行。

## 后果

- 全部 struct class 需改造，属一次性大批量改动；按文件批次推进，每批复审并回填台账。
- 字段访问由直接属性读写变为 get/set + `DataView`，存在运行时开销；M1 主循环必须实测帧耗时。
- 存档格式不变：RR-004 已确认存档是逐字段序列化、未使用 sizeof/raw dump，故 packed 布局不含 padding 不影响兼容。
- CRT 垫片需同步改造并保持向后兼容；改造期内新旧对象混存，识别标记必须明确。
- 含指针字段或位域的 struct 需逐例设计，不能机械套用。

## 复评触发条件

1. M1 主循环实测字段访问成为性能瓶颈，需评估是否仅对涉及 memset/union/静态数组的 struct 采用本方案；
2. 出现需与原版存档字节级兼容的 raw dump 需求，需复刻 C 的 padding 与对齐规则；
3. 发现无法用 backing buffer 表达的字段类型（位域、函数指针、指向变长数据的指针等）；
4. 改造工作量阻塞 M0 推进，需按 struct 类别分优先级实施。
