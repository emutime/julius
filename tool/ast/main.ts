import { execFile } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as tsMorph from 'ts-morph';
import "./initialize";

import { globSync } from 'glob';
import { SourceFile } from './core/CAstNode/SourceFile';
import { genDefineDeclaration } from './core/Helper';
import { SourceFileMgr } from './core/Manager/SourceFileMgr';
import { TransformerMgr } from './core/Manager/TransformerMgr';
import TransPrinter from './core/Printer/TransPrinter';
import { SynxType } from './core/SynxType';
import { traverse } from './core/Traverse';

const clangBin = process.env.CLANG_PATH || 'D:\\exe\\clang\\bin\\clang.exe';

const args = [
    '-Xclang',
    '-ast-dump=json',
    '-fsyntax-only',
    '-I./src',
    '-I./ext/png',
    '-isystem./tool/ast/sysroot',
    '-D_CRT_SECURE_NO_WARNINGS', // 禁用CRT安全警告
    '-Wno-deprecated-declarations', // 禁用弃用函数警告
];

// 只处理这些目录（为空则处理全部）
const onlyDirs: string[] = [
    './src/window/advisor',
    './src/window/editor',
    './src/translation',
    './src/widget/sidebar',
];

const except = [
    './src/graphics/screenshot.c',
    './src/graphics/screenshot.h',
].map(filePath => path.resolve(process.cwd(), filePath));

let files = onlyDirs.map(dir => path.resolve(process.cwd(), dir)).map(dir => globSync(path.join(dir, '*.{c,h}').replace(/\\/g, '/'))).flat();

files = files.filter(filePath => {
    return !except.some(except => filePath.includes(except));
}).map((filePath) => {
    return `./${path.relative(process.cwd(), filePath).replace(/\\/g, '/')}`
});

function clangParseAst(args: string[]) {
    return new Promise<string>((resolve, reject) => {
        execFile(clangBin, args, { encoding: 'utf8', maxBuffer: 1024 * 1024 * 1024 }, (error, stdout, stderr) => {
            if (error) {
                reject(error);
            } else if (stderr) {
                reject(new Error(stderr));
            } else {
                resolve(stdout);
            }
        });
    });
}

function parseAllFiles() {
    return Promise.all(files.map(async filePath => {
        const stdout = await clangParseAst([...args, filePath]);
        const ast = JSON.parse(stdout);
        return new SourceFile(ast, path.resolve(process.cwd(), filePath));
    }));
}

async function main() {
    const sourceFiles = await parseAllFiles();
    const sourceFilesPair = new Map<string, { header?: SourceFile, source?: SourceFile }>();

    sourceFiles.forEach(sourceFile => {
        SourceFileMgr.instance.addSourceFile(sourceFile.filePath, sourceFile);
        const extname = path.extname(sourceFile.filePath);
        const baseName = path.basename(sourceFile.filePath, extname);
        const dirname = path.dirname(sourceFile.filePath);
        const filePathKey = path.resolve(dirname, baseName);

        let filePathValue = sourceFilesPair.get(filePathKey);
        if (!filePathValue) {
            filePathValue = { header: undefined, source: undefined };
            sourceFilesPair.set(filePathKey, filePathValue);
        }
        if (extname === ".h") {
            filePathValue.header = sourceFile;
        } else if (extname === ".c") {
            filePathValue.source = sourceFile;
        };
    });

    const project = new tsMorph.Project();

    // 跳过已有 .ts 的文件对，避免覆盖已翻译/手工修正过的文件
    // FORCE_FILES=name1,name2 可强制重新生成指定文件对
    const forceFiles = (process.env.FORCE_FILES || '').split(',').map(s => s.trim()).filter(s => s.length > 0);
    Array.from(sourceFilesPair.keys()).forEach(key => {
        if (fs.existsSync(`${key}.ts`)) {
            const base = path.basename(key);
            if (!forceFiles.includes(base)) {
                sourceFilesPair.delete(key);
            }
        }
    });

    sourceFilesPair.forEach((pair, key) => {
        const tsFilePath = `${key}.ts`;
        const sourceFile = project.createSourceFile(tsFilePath, undefined, { overwrite: true });
        const printer = new TransPrinter();

        const defines: Map<string, string> = new Map<string, string>();

        if (pair.source) {
            traverse(pair.source,
                (node, parent) => {
                    if (node.isKind(SynxType.IntegerLiteral)) {
                        if (node.node["range"]["begin"]["spellingLoc"] !== undefined) {
                            if (defines.has(node.getText())) {
                                return;
                            }

                            const define = genDefineDeclaration(node, tsFilePath);
                            if (!define) {
                                return;
                            }
                            defines.set(node.getText(), define);
                        }
                    }
                },
                (node, parent) => { }
            );
        }


        if (pair.source) {
            TransformerMgr.instance.transformStmts(pair.source.children, pair.source, printer);
            sourceFile.replaceWithText([...defines.values()].join("\n") + "\n" + printer.getContent());
            sourceFile.formatText();
            sourceFile.organizeImports();
            sourceFile.saveSync();
            return;
        }

        if (pair.header) {
            TransformerMgr.instance.transformStmts(pair.header.children, pair.header, printer);
            sourceFile.replaceWithText([...defines.values()].join("\n") + "\n" + printer.getContent());
            sourceFile.formatText();
            sourceFile.organizeImports();
            sourceFile.saveSync();
        }
    });
}

main();

