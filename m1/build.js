// M1 H5 构建脚本：esbuild 打包 smoke 入口。
// 兼容处理：翻译产物中 type-only 名字（export type）被写成普通 import，
// esbuild 无类型信息会误当值导入报错；此处在加载时把纯类型导入项剥离，不改上游源码。
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const TYPE_ONLY = new Set([
    'FILE', 'building_info_context', 'color_t',
    'map_callback', 'time_millis', 'view_tile',
]);

const stripTypeImports = {
    name: 'strip-type-only-imports',
    setup(build) {
        build.onLoad({ filter: /\.ts$/ }, (args) => {
            let src = fs.readFileSync(args.path, 'utf8');
            src = src.replace(/import\s*\{([^}]*)\}\s*from\s*(['"][^'"]+['"])\s*;?/g, (m, names, mod) => {
                const parts = names.split(',').map(s => s.trim()).filter(Boolean);
                const kept = parts.filter(n => !TYPE_ONLY.has(n));
                if (kept.length === 0) return '';
                if (kept.length === parts.length) return m;
                return `import { ${kept.join(', ')} } from ${mod};`;
            });
            return { contents: src, loader: 'ts' };
        });
    },
};

esbuild.build({
    entryPoints: [path.join(__dirname, 'smoke.ts')],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    outfile: path.join(__dirname, 'smoke.js'),
    plugins: [stripTypeImports],
    logLevel: 'warning',
}).catch(() => process.exit(1));
