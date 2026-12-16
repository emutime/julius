// M1 主循环 smoke test：验证 building.ts(buffer-backed) 在真实依赖链下可加载并持续帧推进。
// 不加载 C3 素材（ADR-008 待决议），只驱动 building 逻辑 + Canvas 最小绘制。
import { building, building_create, building_get, MAX_BUILDINGS } from '../src/building/building';
import { building_clear_all } from '../src/building/building';
import { building_type } from '../src/building/type';

const BUILDING_HOUSE_VACANT_LOT = building_type.BUILDING_HOUSE_VACANT_LOT;

const canvas = document.getElementById('screen') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const stat = document.getElementById('stat')!;

building_clear_all();

let frame = 0;
let created = 0;
const t0 = performance.now();

function frameStep(): void {
    const t = performance.now();
    // 每帧创建/删除若干建筑，驱动 union 与 memset 路径
    for (let k = 0; k < 5; k++) {
        const b = building_create(BUILDING_HOUSE_VACANT_LOT, (frame + k) % 50, (frame * 2 + k) % 50);
        if (b) { created++; b.state = 1; }
    }
    frame++;

    // 最小 Canvas 绘制：用建筑数调制一条进度条
    const ratio = (created % 200) / 200;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#3c8';
    ctx.fillRect(10, 10, (canvas.width - 20) * ratio, 20);
    ctx.fillStyle = '#fff';
    ctx.fillText(`frame=${frame} created=${created}`, 10, 50);

    const fps = frame / ((performance.now() - t0) / 1000);
    stat.textContent = `帧推进 ${frame} · 建筑创建 ${created} · FPS ${fps.toFixed(1)}`;

    requestAnimationFrame(frameStep);
}
requestAnimationFrame(frameStep);
