// 修复 AST 工具生成的 C 结构体初始化语法:
// 1. let x: T[] = new Array().fill({ {a,b}, {c,d} })  =>  let x: T[] = [ new T(a,b), new T(c,d) ]
// 2. let x: T = { a, b, c }                            =>  let x: T = new T(a, b, c)
// 3. let x: number[] = new Array(N).fill({ ... })      =>  let x: any[] = [...] / any[][] = [[...],...]
// 4. let x: T[] = [ {a,b}, {c,d} ]                     =>  let x: T[] = [ new T(a,b), ... ]
// 5. C 字符串字面量拼接 "a" "b" / IDENT "a"             =>  "ab" / IDENT + "a"
// 6. translation/<lang>.ts 尾部函数体规范化(与 english.ts 一致)
// 用法: npx ts-node tool/ast/fix_brace_init.ts [file...]
//   不带参数时自动扫描 src/ 下所有匹配文件。
import * as fs from 'fs';
import * as path from 'path';

const SRC_ROOT = path.resolve(__dirname, '../../src');

function collectFiles(dir: string, out: string[] = []): string[] {
    for (const name of fs.readdirSync(dir)) {
        const full = path.join(dir, name);
        const st = fs.statSync(full);
        if (st.isDirectory()) {
            collectFiles(full, out);
        } else if (/\.ts$/.test(name)) {
            out.push(full);
        }
    }
    return out;
}

/** 按顶层逗号切分,忽略 (), [], {} 与字符串字面量内部的逗号 */
function splitTopLevel(s: string): string[] {
    const items: string[] = [];
    let depth = 0;
    let cur = '';
    let inStr: string | null = null;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (inStr) {
            cur += ch;
            if (ch === '\\') {
                cur += s[++i] ?? '';
            } else if (ch === inStr) {
                inStr = null;
            }
            continue;
        }
        if (ch === '"' || ch === "'") {
            inStr = ch;
            cur += ch;
            continue;
        }
        if (ch === '(' || ch === '[' || ch === '{') depth++;
        if (ch === ')' || ch === ']' || ch === '}') depth--;
        if (ch === ',' && depth === 0) {
            items.push(cur);
            cur = '';
            continue;
        }
        cur += ch;
    }
    items.push(cur);
    return items;
}

/** 从 open 位置(指向 '{' 或 '[')找到匹配的闭合下标 */
function matchBracket(s: string, open: number): number {
    const pairs: Record<string, string> = { '{': '}', '[': ']', '(': ')' };
    const close = pairs[s[open]];
    if (!close) return -1;
    let depth = 0;
    let inStr: string | null = null;
    for (let i = open; i < s.length; i++) {
        const ch = s[i];
        if (inStr) {
            if (ch === '\\') { i++; continue; }
            if (ch === inStr) inStr = null;
            continue;
        }
        if (ch === '"' || ch === "'") { inStr = ch; continue; }
        if (ch in pairs) {
            depth++;
        } else if (ch === '}' || ch === ']' || ch === ')') {
            depth--;
            if (depth === 0 && ch === close) return i;
        }
    }
    return -1;
}

/** 字符串感知地去除 // 与 注释 */
function stripComments(s: string): string {
    let out = '';
    let inStr: string | null = null;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (inStr) {
            out += ch;
            if (ch === '\\') { out += s[++i] ?? ''; continue; }
            if (ch === inStr) inStr = null;
            continue;
        }
        if (ch === '"' || ch === "'") { inStr = ch; out += ch; continue; }
        if (ch === '/' && s[i + 1] === '/') {
            while (i < s.length && s[i] !== '\n') i++;
            continue;
        }
        if (ch === '/' && s[i + 1] === '*') {
            i += 2;
            while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i++;
            i++;
            continue;
        }
        out += ch;
    }
    return out;
}

/** 字符串感知地把注释内容替换为空格(保持下标不变,供括号匹配使用) */
function maskComments(s: string): string {
    let out = '';
    let inStr: string | null = null;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (inStr) {
            out += ch;
            if (ch === '\\') { out += s[++i] ?? ''; continue; }
            if (ch === inStr) inStr = null;
            continue;
        }
        if (ch === '"' || ch === "'") { inStr = ch; out += ch; continue; }
        if (ch === '/' && s[i + 1] === '/') {
            while (i < s.length && s[i] !== '\n') { out += ' '; i++; }
            continue;
        }
        if (ch === '/' && s[i + 1] === '*') {
            out += '  '; i += 2;
            while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) { out += s[i] === '\n' ? '\n' : ' '; i++; }
            out += '  '; i++;
            continue;
        }
        out += ch;
    }
    return out;
}

/** matchBracket 的掩码版本(注释不影响括号匹配) */
function matchBracketMasked(s: string, open: number): number {
    return matchBracket(maskComments(s), open);
}

const STR = '"(?:[^"\\\\\\n]|\\\\.)*"';

/** 修复 C 隐式字符串拼接: "a" "b" => "ab"; IDENT "a" / "a" IDENT => + 连接 */
function fixStringConcat(s: string): string {
    let prev: string;
    do {
        prev = s;
        s = s.replace(new RegExp(`(${STR})\\s*(${STR})`, 'g'),
            (_m, a: string, b: string) => a.slice(0, -1) + b.slice(1));
    } while (s !== prev);
    s = s.replace(new RegExp(`\\b([A-Za-z_]\\w*)\\b(\\s*)(${STR})`, 'g'), '$1 +$3');
    s = s.replace(new RegExp(`(${STR})(\\s*)\\b([A-Za-z_]\\w*)\\b`, 'g'), '$1 + $3');
    return s;
}

/** 判断 item 是否为 {a,b,c} 位置初始化(非 TS 对象字面量) */
function isPositionalBrace(item: string): boolean {
    const t = item.trim();
    if (!t.startsWith('{') || !t.endsWith('}')) return false;
    const inner = t.slice(1, -1);
    const parts = splitTopLevel(stripComments(inner)).map(p => p.trim()).filter(p => p.length > 0);
    if (parts.length === 0) return false;
    return !parts.some(p => /^[A-Za-z_]\w*\s*:/.test(p) || /^\.\.\./.test(p));
}

function partsOf(item: string): string[] {
    const inner = item.trim().slice(1, -1);
    return splitTopLevel(stripComments(inner))
        .map(p => fixStringConcat(p.trim()))
        .filter(p => p.length > 0);
}

/** Pass 1: let x: T[] = new Array().fill({ ... }) */
function fixFillPattern(text: string): { text: string, count: number } {
    let count = 0;
    const re = /let\s+(\w+)\s*:\s*(\w+)\s*\[\s*\]\s*=\s*new Array\(\s*\)\s*\.\s*fill\s*\(\s*\{/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
        const openBrace = m.index + m[0].length - 1;
        const closeBrace = matchBracketMasked(text, openBrace);
        if (closeBrace < 0) break;
        let after = closeBrace + 1;
        const rest = text.slice(after);
        const parenEnd = rest.indexOf(')');
        if (parenEnd >= 0) after += parenEnd + 1;
        const restAfter = text.slice(after);
        const semi = restAfter.match(/^\s*;/);
        if (semi) after += semi[0].length;
        const typeName = m[2];
        const body = text.slice(openBrace + 1, closeBrace);
        const items = splitTopLevel(stripComments(body)).map(i => i.trim()).filter(i => i.length > 0);
        const allBraced = items.length > 0 && items.every(isPositionalBrace);
        const elems = allBraced
            ? items.map(item => `new ${typeName}(${partsOf(item).join(', ')})`)
            : items.map(i => fixStringConcat(i));
        const decl = `let ${m[1]}: ${typeName}[] = [\n    ${elems.join(',\n    ')},\n]`;
        text = text.slice(0, m.index) + decl + text.slice(after);
        re.lastIndex = 0;
        count++;
    }
    return { text, count };
}

/** Pass 2: let x: T = { a, b, c } => new T(a, b, c) (仅位置初始化) */
function fixStructAssign(text: string): { text: string, count: number } {
    let count = 0;
    const re = /let\s+(\w+)\s*:\s*(\w+)\s*=\s*\{/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
        const openBrace = m.index + m[0].length - 1;
        const closeBrace = matchBracketMasked(text, openBrace);
        if (closeBrace < 0) break;
        const typeName = m[2];
        const body = text.slice(openBrace + 1, closeBrace);
        const parts = splitTopLevel(stripComments(body)).map(p => p.trim()).filter(p => p.length > 0);
        if (parts.length === 0 || parts.some(p => /^[A-Za-z_]\w*\s*:/.test(p) || /^\.\.\./.test(p))) {
            re.lastIndex = closeBrace + 1;
            continue;
        }
        const fixed = parts.map(p => fixStringConcat(p));
        const replacement = `new ${typeName}(\n    ${fixed.join(',\n    ')},\n)`;
        text = text.slice(0, openBrace) + replacement + text.slice(closeBrace + 1);
        re.lastIndex = 0;
        count++;
    }
    return { text, count };
}

/** Pass 3: let x: T[] = new Array(N).fill({ ... }) => 数组字面量(元素花括号则变二维) */
function fixArrayFillN(text: string): { text: string, count: number } {
    let count = 0;
    const re = /let\s+(\w+)\s*:\s*(\w+)\s*\[\s*\]\s*=\s*new Array\(([^()]*)\)\s*\.\s*fill\s*\(\s*\{/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
        const openBrace = m.index + m[0].length - 1;
        const closeBrace = matchBracketMasked(text, openBrace);
        if (closeBrace < 0) break;
        let after = closeBrace + 1;
        const rest = text.slice(after);
        const parenEnd = rest.indexOf(')');
        if (parenEnd >= 0) after += parenEnd + 1;
        const restAfter = text.slice(after);
        const semi = restAfter.match(/^\s*;/);
        if (semi) after += semi[0].length;
        const body = text.slice(openBrace + 1, closeBrace);
        const items = splitTopLevel(stripComments(body)).map(i => i.trim()).filter(i => i.length > 0);
        const allBraced = items.length > 0 && items.every(isPositionalBrace);
        let decl: string;
        if (allBraced) {
            const rows = items.map(item => `[${partsOf(item).join(', ')}]`);
            decl = `let ${m[1]}: any[][] = [\n    ${rows.join(',\n    ')},\n]`;
        } else {
            const elems = items.map(i => fixStringConcat(i));
            decl = `let ${m[1]}: any[] = [\n    ${elems.join(',\n    ')},\n]`;
        }
        text = text.slice(0, m.index) + decl + text.slice(after);
        re.lastIndex = 0;
        count++;
    }
    return { text, count };
}

/** Pass 4: let x: T[] = [ {a,b}, ... ] => [ new T(a,b), ... ] (全部元素为位置花括号时) */
function fixBracedArrayItems(text: string): { text: string, count: number } {
    let count = 0;
    const re = /let\s+(\w+)\s*:\s*(\w+)\s*\[\s*\]\s*=\s*\[/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
        const openBracket = m.index + m[0].length - 1;
        const closeBracket = matchBracketMasked(text, openBracket);
        if (closeBracket < 0) break;
        const body = text.slice(openBracket + 1, closeBracket);
        const items = splitTopLevel(stripComments(body)).map(i => i.trim()).filter(i => i.length > 0);
        if (items.length === 0 || !items.every(isPositionalBrace)) {
            re.lastIndex = closeBracket + 1;
            continue;
        }
        const typeName = m[2];
        const elems = items.map(item => `new ${typeName}(${partsOf(item).join(', ')})`);
        const decl = `let ${m[1]}: ${typeName}[] = [\n    ${elems.join(',\n    ')},\n]`;
        text = text.slice(0, m.index) + decl + text.slice(closeBracket + 1);
        re.lastIndex = 0;
        count++;
    }
    return { text, count };
}

/** Pass 5: translation/<lang>.ts 尾部规范化 */
export function fixTranslationTail(text: string, baseName: string): { text: string, count: number } {
    const declMatch = text.match(/let all_strings\s*:\s*\w+\s*\[\s*\]\s*=\s*\[/);
    if (!declMatch) return { text, count: 0 };
    const declIdx = declMatch.index;
    const openBracket = declIdx + declMatch[0].length - 1;
    const closeBracket = matchBracketMasked(text, openBracket);
    if (closeBracket < 0) return { text, count: 0 };
    const rest = text.slice(closeBracket + 1);
    if (/export function translation_\w+\(strings: Ref<translation_string\[\]>/.test(rest)) {
        // 已规范化;但需修正历史版本产生的 "]];" 双括号(tail 重复了数组的 ']')
        const dupRe = new RegExp(`\\]\\];(\\nexport function translation_${baseName}\\(strings: Ref<)`);
        if (dupRe.test(text)) {
            text = text.replace(dupRe, `];$1`);
            return { text, count: 1 };
        }
        return { text, count: 0 };
    }
    let importLine = '';
    if (!/import\s*\{[^}]*Ref[^}]*\}\s*from\s*'/.test(text)) {
        importLine = "import { Ref } from '../../ext/crt';\n";
    }
    const tail = `;
export function translation_${baseName}(strings: Ref<translation_string[]>, num_strings: Ref<number>) {
    strings.v = all_strings;
    num_strings.v = strings.v.length;
}
`;
    text = text.slice(0, declIdx) + importLine + text.slice(declIdx, closeBracket + 1) + tail;
    return { text, count: 1 };
}

/** Pass 6: 去除完全重复的 import 语句(保留首个) */
function dedupeImports(text: string): { text: string, count: number } {
    const seen = new Set<string>();
    let count = 0;
    text = text.split('\n').filter(line => {
        const m = line.match(/^import\s*\{[^}]*\}\s*from\s*['"][^'"]+['"];?\s*$/);
        if (m) {
            if (seen.has(line)) { count++; return false; }
            seen.add(line);
        }
        return true;
    }).join('\n');
    return { text, count };
}

/** Pass 7: translation 文件补充缺失的 URL_PATCHES / URL_EDITOR 导入 */
function fixCommonImports(text: string): { text: string, count: number } {
    const needs: string[] = [];
    if (/\bURL_PATCHES\b/.test(text) && !/import[^;]*URL_PATCHES/.test(text)) needs.push('URL_PATCHES');
    if (/\bURL_EDITOR\b/.test(text) && !/import[^;]*URL_EDITOR/.test(text)) needs.push('URL_EDITOR');
    if (needs.length === 0) return { text, count: 0 };
    const importLine = `import { ${needs.join(', ')} } from './common';\n`;
    // 插入到首个 import 之前
    const firstImport = text.match(/^import /m);
    const idx = firstImport ? firstImport.index : 0;
    text = text.slice(0, idx) + importLine + text.slice(idx);
    return { text, count: 1 };
}

function main() {
    const args = process.argv.slice(2);
    const files = args.length
        ? args.map(f => path.resolve(f))
        : collectFiles(SRC_ROOT);
    let counts = [0, 0, 0, 0, 0, 0, 0];
    let changedFiles = 0;
    for (const file of files) {
        const before = fs.readFileSync(file, 'utf8');
        let text = before;
        const r1 = fixFillPattern(text); text = r1.text;
        const r2 = fixStructAssign(text); text = r2.text;
        const r3 = fixArrayFillN(text); text = r3.text;
        const r4 = fixBracedArrayItems(text); text = r4.text;
        let r5 = { text, count: 0 };
        const m = file.replace(/\\/g, '/').match(/\/src\/translation\/([a-z_]+)\.ts$/);
        if (m && !['english', 'simplified_chinese', 'translation', 'common'].includes(m[1])) {
            r5 = fixTranslationTail(text, m[1]);
            text = r5.text;
        }
        const r6 = dedupeImports(text); text = r6.text;
        let r7 = { text, count: 0 };
        if (m && !['english', 'simplified_chinese', 'translation', 'common'].includes(m[1])) {
            r7 = fixCommonImports(text);
            text = r7.text;
        }
        counts = [counts[0] + r1.count, counts[1] + r2.count, counts[2] + r3.count, counts[3] + r4.count, counts[4] + r5.count, counts[5] + r6.count, counts[6] + r7.count];
        if (text !== before) {
            fs.writeFileSync(file, text, 'utf8');
            changedFiles++;
        }
    }
    console.log(`fixed: fill=${counts[0]}, struct-assign=${counts[1]}, arrayFillN=${counts[2]}, bracedItems=${counts[3]}, translationTail=${counts[4]}, dupImports=${counts[5]}, commonImports=${counts[6]}, files changed=${changedFiles}`);
}

main();
