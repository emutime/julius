import { StructView } from '../../ext/crt';

// ADR-009: map_point/map_tile 由 C struct 翻译而来，改为 buffer-backed。
// 布局 packed、little-endian：map_point {int x, int y} = 8B；map_tile {int x, int y, int grid_offset} = 12B。
// 构造签名保持兼容：
//   new map_point(x, y) / new map_tile(x, y, grid_offset)  —— 独立实例
//   new map_point(buffer, byteOffset) / new map_tile(buffer, byteOffset) —— 共享父 backing 子区间
// 判别方式：首参为 ArrayBufferLike 即共享构造。

const POINT_FIELDS = { x: { offset: 0, kind: 'i32' as const }, y: { offset: 4, kind: 'i32' as const } };
const TILE_FIELDS = {
    x: { offset: 0, kind: 'i32' as const },
    y: { offset: 4, kind: 'i32' as const },
    grid_offset: { offset: 8, kind: 'i32' as const },
};

export class map_point extends StructView {
    declare x: number;
    declare y: number;

    public constructor(x: number | ArrayBufferLike, y: number) {
        if (typeof x !== 'number') {
            // 共享构造：(buffer, byteOffset)，访问器指向父 backing，不写初值
            super(x, y, 8);
            this.defineScalars(POINT_FIELDS);
            return;
        }
        super(new ArrayBuffer(8), 0, 8);
        this.defineScalars(POINT_FIELDS);
        this.x = x;
        this.y = y;
    }
}
export class map_tile extends StructView {
    declare x: number;
    declare y: number;
    declare grid_offset: number;

    public constructor(x: number | ArrayBufferLike, y: number, gridOffset?: number) {
        if (typeof x !== 'number') {
            // 共享构造：(buffer, byteOffset)
            super(x, y, 12);
            this.defineScalars(TILE_FIELDS);
            return;
        }
        super(new ArrayBuffer(12), 0, 12);
        this.defineScalars(TILE_FIELDS);
        this.x = x;
        this.y = y;
        this.grid_offset = gridOffset ?? 0;
    }
}
let last: map_point = new map_point(0, 0);
export function map_point_store_result(x: number, y: number, point: map_point) {
    point.x = last.x = x;
    point.y = last.y = y;
}
export function map_point_get_last_result(point: map_point) {
    point.x = last.x;
    point.y = last.y;
}
