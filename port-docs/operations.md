# 操作手册

本手册覆盖 M0 的对齐与审核操作，以及 M1 的构建约定。**不使用翻译工具**（ADR-002）。

## 1. 环境

- 仓库：`D:/git/julius_ts`，分支 `ts`。
- TypeScript 5.9 / Node（见 `package.json`）。
- 当前 `tsconfig.json` 为 `noEmit: true`，只做类型检查，不产出运行包。
- 微信小游戏开发者工具后续在 M3 使用。

## 2. 源码对齐（M0）

### 2.1 取任务

1. 打开 [alignment-tracker.csv](alignment-tracker.csv)，按 `wave` 筛选，从 `未开始` 里取一个。
2. 把该行 `status` 改为 `审核中`，填入 `reviewer`。
3. 先审 `PRIOR-SAMPLE`（已有人工修正）/ `BASELINE`（工具产物基线）标记的文件——它们已归档但未审核，最容易发现偏差。

### 2.2 审核

1. 同时打开两列：`src/<ts_file>` 与 `src/<c_source>`。
2. 按 [ADR-003](decisions/ADR-003-alignment-scope.md) 核对**游戏逻辑行为**：
   - 状态转移是否一致；
   - 数值/公式是否一致；
   - 事件与调用顺序是否一致；
   - 边界条件（空值、0、越界）是否一致；
   - 存档读写语义是否一致（若涉及）。
3. **不要**要求变量名、初始化写法、类名、union 表示一致。但要把差异登记下来。
4. 遇到引用/指针写法，按 [ADR-004](decisions/ADR-004-reference-and-pointer.md) 的临时方案判定并登记。
5. 遇到 CRT API，按 [ADR-005](decisions/ADR-005-crt-api.md) 登记依赖与语义风险，不默认通过。
6. 平台相关调用只登记依赖点，不在 M0 适配。
7. 原项目内容与目录结构为只读（见 [charter.md](charter.md)「只读边界」）：对照的 `.c` / `.h` 只读不改，发现问题写入审核报告，不改上游文件。

### 2.3 写报告与回填

1. 复制 [review-report-template.md](review-report-template.md) 到 `port-docs/reports/RR-<三位序号>.md`。
2. 填写核对表、差异登记、Ref/CRT/平台依赖、结论。
3. 回填 CSV：
   - `status`：`已对齐` / `需返工`；
   - `report`：`RR-xxx`；
   - `date`：YYYY-MM-DD；
   - `notes`：问题摘要。
4. 不通过时标 `需返工`，写明问题；修改后重审，报告编号沿用并追加修订记录。

### 2.4 规则性问题

同一类问题在多个文件出现（例如 union 表示、Ref 出参）时，**暂停逐文件审核**，先形成 ADR，再按新规则继续。不要每个文件各自决定。

## 3. 提交约定

- 文档变更**只含 `port-docs/` 下的文件**，与源码改动分开提交。
- 审核通过的 `.ts` 文件按审核报告逐批提交，提交信息注明对应的 `RR-xxx`。
- `tool/ast/` 下的改动不进入移植流程（ADR-002）。

## 4. H5 构建（M1）

M1 开始前需先确定构建工具与入口，写入 ADR 或本节：

- 入口文件：`game.js`（H5）/ `game.js` + `game.json`（微信）。
- `package.json` 增加 scripts：类型检查、构建、本地预览。
- `tsconfig.json` 需要调整 `noEmit` / 模块产出方式，具体方案在 M1 决议。
- 平台接口放在独立目录，签名文档化，供 M3 微信实现替换。

**注意**：M1 不得引入只能在浏览器运行、无法在微信小游戏运行的依赖（无 `document`/`window`）。

## 5. 常用命令

```bash
# 类型检查
npx tsc --noEmit

# 查看台账统计（PowerShell）
Import-Csv port-docs/alignment-tracker.csv | Group-Object status | Select-Object Name, Count

# 查看当前仓库状态
git status --short
```

## 6. 定义完成

M0 完成的唯一标准是台账与审核报告全部就位且无未解决的 `需返工`。代码「能编译」不算完成。
