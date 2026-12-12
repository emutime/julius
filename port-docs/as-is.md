# 现状盘点

盘点时间：2026-12-12。事实来源：当前工作区 `D:/git/julius_ts`，分支 `ts`，`origin = https://github.com/emutime/julius.git`。

## 代码规模

| 类型 | 数量 | 说明 |
|---|---|---|
| `.c` | 357 | 上游 C 源码，参照物 |
| `.h` | 357 | 上游 C 头文件 |
| `.ts` | 354 | 现有 TypeScript（转译产物总数）；其中纳入源码对齐的为 317 个，见 ADR-009 |
| `src/platform/*.ts` | 1 | 平台层仅转了 1 个（`file_manager.ts`），C 侧有 19 个 |

## 工具与配置现状

- `tool/ast/main.ts`：基于 clang `-ast-dump=json` + `ts-morph` 的自动转译器。当前 `onlyDirs` 只开了 4 个目录，靠 `FORCE_FILES` 强制重生成、默认跳过已有 `.ts`。**结论：半残品，生成的 TS 大部分只调通编译，已决定停用**（ADR-002）。
- `ext/crt/index.ts`：C 运行时垫片，提供 `Ref<T>`、`PtrBuffer`、`malloc`、`free`、`memset`、`memcpy`、字符串辅助等。
- `tsconfig.json`：`noEmit: true`、`strict: false`、`strictNullChecks: false`、`baseUrl: ./src`。说明现有 TS 只做过类型检查，不产出运行包。
- `package.json`：仅有 devDependencies（`@types/node`、`glob`、`ts-morph`、`ts-node`）与 `typescript`，**无任何 scripts**，H5 构建方式尚未确定。

## 生成代码的典型 C 残留

- `Ref<T>` 出参、`import X = enum.Y`、`export const enum`、自动编号类（如 `unnamed91_8`）。
- `type joystick_axis = number` 之类的弱类型别名。
- 数组初始化 `new Array(n).fill({})` 等与 C 语义不等价或可疑的写法。

## 盘点时的工作区改动（已归档）

> 本节记录盘点当时的状态。这些改动已在后续提交中归档，当前工作区无未提交源码改动；详见 [status.md](status.md) 的「基线归档记录」。

盘点时有 8 个已修改文件：`src/input/joystick.ts`、`src/translation/common.ts`、`src/widget/minimap.ts`、`src/widget/sidebar/city.ts`、`src/window/editor/map.ts`、`src/window/hotkey_config.ts`、`src/window/hotkey_editor.ts`、`tool/ast/main.ts`。

未跟踪：`.codebuddy/`、`tool/ast/debug_tail.ts`、`tool/ast/fix_brace_init.ts`、`tool/ast/sysroot/`、多个 `src/translation/*.ts` 与 `src/widget/sidebar/*.ts`、`src/window/advisor/*.ts`、`src/window/editor/*.ts`。

归档结果：游戏逻辑文件（`7128b0e1`）与工具文件（`02517e27`）分组提交；`.codebuddy/` 为空模板，加入 `.gitignore`。它们作为 M0 审核的**首批样本**，台账标记 `PRIOR-SAMPLE` / `BASELINE`，状态仍为 `未开始`。

## 结论

现有 354 个 TS 文件是**基线快照**，不是可运行产物。后续以人工源码对齐推进，工具链只作为参考，不再产出新代码。
