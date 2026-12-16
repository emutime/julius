export const MAX_SMALL = 500;
export const MAX_LARGE = 2000;
export const MAX_BURNING = 500;
import { buffer, buffer_read_i16, buffer_read_i32, buffer_write_i16, buffer_write_i32 } from 'core/buffer';
import { memset, StructView } from '../../ext/crt';

// ADR-009: static struct { struct { int size; int items[MAX_SMALL]; } small;
//   struct { int size; int items[MAX_LARGE]; } large;
//   struct { int size; int items[MAX_BURNING]; int total; } burning; } data;
// packed 布局：small 4+500*4=2004B，large 4+2000*4=8004B，burning 4+500*4+4=2008B，合计 12016B。
const SMALL_SIZE: number = 4 + MAX_SMALL * 4;
const LARGE_SIZE: number = 4 + MAX_LARGE * 4;
const BURNING_SIZE: number = 4 + MAX_BURNING * 4 + 4;
const SMALL_OFFSET: number = 0;
const LARGE_OFFSET: number = SMALL_OFFSET + SMALL_SIZE;
const BURNING_OFFSET: number = LARGE_OFFSET + LARGE_SIZE;
const DATA_SIZE: number = BURNING_OFFSET + BURNING_SIZE;

class small extends StructView {
    declare size: number;
    declare items: number[];
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(SMALL_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, SMALL_SIZE);
        this.defineScalars({
            size: { offset: 0, kind: 'i32' },
        });
        this.defineArrays({
            items: { offset: 4, kind: 'i32', length: MAX_SMALL },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.size = args[start]; }
        if (args.length >= start + 2 && Array.isArray(args[start + 1])) {
            for (let i: number = 0; i < MAX_SMALL; i++) {
                this.items[i] = args[start + 1][i] ?? 0;
            }
        }
    }
}
class large extends StructView {
    declare size: number;
    declare items: number[];
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(LARGE_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, LARGE_SIZE);
        this.defineScalars({
            size: { offset: 0, kind: 'i32' },
        });
        this.defineArrays({
            items: { offset: 4, kind: 'i32', length: MAX_LARGE },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.size = args[start]; }
        if (args.length >= start + 2 && Array.isArray(args[start + 1])) {
            for (let i: number = 0; i < MAX_LARGE; i++) {
                this.items[i] = args[start + 1][i] ?? 0;
            }
        }
    }
}
class burning extends StructView {
    declare size: number;
    declare items: number[];
    declare total: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(BURNING_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, BURNING_SIZE);
        this.defineScalars({
            size: { offset: 0, kind: 'i32' },
            total: { offset: 4 + MAX_BURNING * 4, kind: 'i32' },
        });
        this.defineArrays({
            items: { offset: 4, kind: 'i32', length: MAX_BURNING },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.size = args[start]; }
        if (args.length >= start + 2 && Array.isArray(args[start + 1])) {
            for (let i: number = 0; i < MAX_BURNING; i++) {
                this.items[i] = args[start + 1][i] ?? 0;
            }
        }
        if (args.length >= start + 3) { this.total = args[start + 2]; }
    }
}
export class unnamed9_8 extends StructView {
    declare small: small;
    declare large: large;
    declare burning: burning;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(DATA_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, DATA_SIZE);
        // ADR-009 规则 6：嵌套 struct 与父对象共享同一 backing store，按子区间 offset 视图化。
        this.small = new small(store, base + SMALL_OFFSET);
        this.large = new large(store, base + LARGE_OFFSET);
        this.burning = new burning(store, base + BURNING_OFFSET);
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1 && args[start]) {
            this.small.size = args[start].size ?? 0;
            const items = args[start].items;
            if (items) {
                for (let i: number = 0; i < MAX_SMALL; i++) {
                    this.small.items[i] = items[i] ?? 0;
                }
            }
        }
        if (args.length >= start + 2 && args[start + 1]) {
            this.large.size = args[start + 1].size ?? 0;
            const items = args[start + 1].items;
            if (items) {
                for (let i: number = 0; i < MAX_LARGE; i++) {
                    this.large.items[i] = items[i] ?? 0;
                }
            }
        }
        if (args.length >= start + 3 && args[start + 2]) {
            this.burning.size = args[start + 2].size ?? 0;
            this.burning.total = args[start + 2].total ?? 0;
            const items = args[start + 2].items;
            if (items) {
                for (let i: number = 0; i < MAX_BURNING; i++) {
                    this.burning.items[i] = items[i] ?? 0;
                }
            }
        }
    }
}
let data: unnamed9_8 = new unnamed9_8();
export function building_list_small_clear() {
    data.small.size = 0;
}
export function building_list_small_add(building_id: number) {
    data.small.items[data.small.size++] = building_id;
    if (data.small.size >= MAX_SMALL) {
        data.small.size = MAX_SMALL - 1;
    }
}
export function building_list_small_size() {
    return data.small.size;
}
export function building_list_small_items() {
    return data.small.items;
}
export function building_list_large_clear(clear_entries: number) {
    data.large.size = 0;
    if (clear_entries) {
        memset(data.large.items, 0);
    }
}
export function building_list_large_add(building_id: number) {
    if (data.large.size < MAX_LARGE) {
        data.large.items[data.large.size++] = building_id;
    }
}
export function building_list_large_size() {
    return data.large.size;
}
export function building_list_large_items() {
    return data.large.items;
}
export function building_list_burning_clear() {
    data.burning.size = 0;
    data.burning.total = 0;
}
export function building_list_burning_add(building_id: number) {
    data.burning.total++;
    data.burning.items[data.burning.size++] = building_id;
    if (data.burning.size >= MAX_BURNING) {
        data.burning.size = MAX_BURNING - 1;
    }
}
export function building_list_burning_size() {
    return data.burning.size;
}
export function building_list_burning_items() {
    return data.burning.items;
}
export function building_list_save_state(small: buffer, large: buffer, burning: buffer, burning_totals: buffer) {
    for (let i: number = 0; i < MAX_SMALL; i++) {
        buffer_write_i16(small, data.small.items[i]);
    }
    for (let i: number = 0; i < MAX_LARGE; i++) {
        buffer_write_i16(large, data.large.items[i]);
    }
    for (let i: number = 0; i < MAX_BURNING; i++) {
        buffer_write_i16(burning, data.burning.items[i]);
    }
    buffer_write_i32(burning_totals, data.burning.total);
    buffer_write_i32(burning_totals, data.burning.size);
}
export function building_list_load_state(small: buffer, large: buffer, burning: buffer, burning_totals: buffer) {
    for (let i: number = 0; i < MAX_SMALL; i++) {
        data.small.items[i] = buffer_read_i16(small);
    }
    for (let i: number = 0; i < MAX_LARGE; i++) {
        data.large.items[i] = buffer_read_i16(large);
    }
    for (let i: number = 0; i < MAX_BURNING; i++) {
        data.burning.items[i] = buffer_read_i16(burning);
    }
    data.burning.total = buffer_read_i32(burning_totals);
    data.burning.size = buffer_read_i32(burning_totals);
}
