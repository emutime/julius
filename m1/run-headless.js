// Headless 加载 M1 bundle：用最小 DOM/Canvas/RAF shim 在 Node 中执行浏览器产物，
// 验证帧推进与运行期无异常。等价于浏览器 <script> 执行 smoke.js。
const fs = require('fs');
const vm = require('vm');

let rafQueue = [];
let frameCount = 0;
const stat = { textContent: '' };
const ctx = {
    fillStyle: '',
    fillRect() {},
    fillText() {},
};
const canvas = { width: 480, height: 120, getContext: () => ctx };
const document = {
    getElementById(id) {
        if (id === 'screen') return canvas;
        if (id === 'stat') return stat;
        return null;
    },
};
const sandbox = {
    document,
    console,
    performance: { now: () => Date.now() },
    requestAnimationFrame(cb) { rafQueue.push(cb); },
    // 常见浏览器全局兜底
    window: {}, self: {}, globalThis: {},
    setTimeout, clearTimeout, Math, Date, TextEncoder, TextDecoder, Uint8Array, ArrayBuffer,
    Symbol, Proxy, Reflect, Map, Set,
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;

const code = fs.readFileSync(require('path').join(__dirname, 'smoke.js'), 'utf8');
const t0 = Date.now();
try {
    vm.runInNewContext(code, sandbox, { filename: 'smoke.js' });
} catch (e) {
    console.error('LOAD ERROR:', e && e.stack ? e.stack : e);
    process.exit(1);
}

// 驱动 120 帧
const FRAMES = 120;
try {
    for (let i = 0; i < FRAMES; i++) {
        const next = rafQueue.shift();
        if (!next) { console.error('NO RAF SCHEDULED at frame', i); process.exit(1); }
        next(performance.now ? Date.now() : Date.now());
        frameCount++;
    }
} catch (e) {
    console.error('FRAME ERROR at', frameCount, ':', e && e.stack ? e.stack : e);
    process.exit(1);
}

const elapsed = Date.now() - t0;
console.log('HELMET: frames driven =', frameCount);
console.log('STAT:', stat.textContent);
console.log('ELAPSED(ms):', elapsed);
console.log('=== M1 SMOKE PASS ===');
