export const MAX_STORAGES = 200;
import { building, building_get, MAX_BUILDINGS } from 'building/building';
import { building_state, building_type } from 'building/type';
import { buffer, buffer_read_i32, buffer_read_u8, buffer_skip, buffer_write_i32, buffer_write_u8 } from 'core/buffer';
import { resource_type } from 'game/resource';
import { BACKING, memset, StructView } from '../../ext/crt';
export const enum building_storage_state {
    BUILDING_STORAGE_STATE_ACCEPTING = 0,
    BUILDING_STORAGE_STATE_NOT_ACCEPTING = 1,
    BUILDING_STORAGE_STATE_GETTING = 2
};
// storage.h L12–L14: enum { BUILDING_STORAGE_DATA };
export const BUILDING_STORAGE_DATA = 0;

import RESOURCE_MIN = resource_type.RESOURCE_MIN;
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import BUILDING_STORAGE_STATE_ACCEPTING = building_storage_state.BUILDING_STORAGE_STATE_ACCEPTING;
import BUILDING_STORAGE_STATE_NOT_ACCEPTING = building_storage_state.BUILDING_STORAGE_STATE_NOT_ACCEPTING;
import BUILDING_STORAGE_STATE_GETTING = building_storage_state.BUILDING_STORAGE_STATE_GETTING;
// ADR-009: C struct building_storage { int empty_all; building_storage_state resource_state[RESOURCE_MAX]; }
// packed = 4 + 16*4 = 68B。
const BUILDING_STORAGE_SIZE: number = 68;
export class building_storage extends StructView {
    declare public empty_all: number;
    declare public resource_state: building_storage_state[];
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(BUILDING_STORAGE_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, BUILDING_STORAGE_SIZE);
        this.defineScalars({
            empty_all: { offset: 0, kind: 'i32' },
        });
        this.defineArrays({
            resource_state: { offset: 4, kind: 'i32', length: RESOURCE_MAX },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.empty_all = args[start]; }
        if (args.length >= start + 2) {
            const states: building_storage_state[] = args[start + 1];
            if (states) {
                for (let r: number = 0; r < RESOURCE_MAX; r++) {
                    this.resource_state[r] = states[r] ?? 0;
                }
            }
        }
    }
}
import BUILDING_GRANARY = building_type.BUILDING_GRANARY;
import BUILDING_WAREHOUSE = building_type.BUILDING_WAREHOUSE;
import BUILDING_STATE_UNUSED = building_state.BUILDING_STATE_UNUSED;
// ADR-009: C struct data_storage { int in_use; int building_id; building_storage storage; }
// packed = 4 + 4 + 68 = 76B，storage 为共享 backing 上 offset 8 的嵌套视图。
const DATA_STORAGE_SIZE: number = 76;
export class data_storage extends StructView {
    declare public in_use: number;
    declare public building_id: number;
    public storage: building_storage;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(DATA_STORAGE_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, DATA_STORAGE_SIZE);
        this.defineScalars({
            in_use: { offset: 0, kind: 'i32' },
            building_id: { offset: 4, kind: 'i32' },
        });
        this.storage = new building_storage(store, base + 8);
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.in_use = args[start]; }
        if (args.length >= start + 2) { this.building_id = args[start + 1]; }
        if (args.length >= start + 3) {
            const src: building_storage = args[start + 2];
            if (src) {
                this.storage.empty_all = src.empty_all;
                for (let r: number = 0; r < RESOURCE_MAX; r++) {
                    this.storage.resource_state[r] = src.resource_state[r] ?? 0;
                }
            }
        }
    }
}
// ADR-009: static struct { struct data_storage storages[MAX_STORAGES]; } data;
// 单一连续 backing store：200 * 76 = 15200B，storages 为共享视图。
const STORAGES_DATA_SIZE: number = MAX_STORAGES * DATA_STORAGE_SIZE;
export class unnamed15_8 extends StructView {
    public storages: data_storage[];
    public constructor(...args: any[]) {
        super(new ArrayBuffer(STORAGES_DATA_SIZE), 0, STORAGES_DATA_SIZE);
        const backing = (this as any)[BACKING];
        const store: ArrayBuffer = backing.view.buffer as ArrayBuffer;
        const base: number = backing.view.byteOffset;
        const storages: data_storage[] = [];
        for (let i: number = 0; i < MAX_STORAGES; i++) {
            storages.push(new data_storage(store, base + i * DATA_STORAGE_SIZE));
        }
        this.storages = storages;
        if (args.length >= 1) { this.storages = args[0]; }
    }
}
let data: unnamed15_8 = new unnamed15_8();
export function building_storage_clear_all() {
    memset(data, 0, STORAGES_DATA_SIZE);
}
export function building_storage_reset_building_ids() {
    for (let i: number = 1; i < MAX_STORAGES; i++) {
        data.storages[i].building_id = 0;
    }
    for (let i: number = 1; i < MAX_BUILDINGS; i++) {
        let b: building = building_get(i);
        if (b.state == BUILDING_STATE_UNUSED) {
            continue
        }
        if (b.type == BUILDING_GRANARY || b.type == BUILDING_WAREHOUSE) {
            if (b.storage_id) {
                if (data.storages[b.storage_id].building_id) {
                    b.storage_id = building_storage_create();
                } else {
                    data.storages[b.storage_id].building_id = i;
                }
            }
        }
    }
}
export function building_storage_create() {
    for (let i: number = 1; i < MAX_STORAGES; i++) {
        if (!data.storages[i].in_use) {
            memset(data.storages[i], 0, DATA_STORAGE_SIZE);
            data.storages[i].in_use = 1;
            return i;
        }
    }
    return 0;
}
export function building_storage_restore(storage_id: number) {
    if (data.storages[storage_id].in_use) {
        return 0;
    }
    data.storages[storage_id].in_use = 1;
    return storage_id;
}
export function building_storage_delete(storage_id: number) {
    data.storages[storage_id].in_use = 0;
}
export function building_storage_get(storage_id: number) {
    return data.storages[storage_id].storage;
}
export function building_storage_toggle_empty_all(storage_id: number) {
    data.storages[storage_id].storage.empty_all = 1 - data.storages[storage_id].storage.empty_all;
}
export function building_storage_cycle_resource_state(storage_id: number, resource_id: resource_type) {
    let state: number = data.storages[storage_id].storage.resource_state[resource_id];
    if (state == BUILDING_STORAGE_STATE_ACCEPTING) {
        state = BUILDING_STORAGE_STATE_NOT_ACCEPTING;
    } else if (state == BUILDING_STORAGE_STATE_NOT_ACCEPTING) {
        state = BUILDING_STORAGE_STATE_GETTING;
    } else if (state == BUILDING_STORAGE_STATE_GETTING) {
        state = BUILDING_STORAGE_STATE_ACCEPTING;
    }
    data.storages[storage_id].storage.resource_state[resource_id] = state;
}
export function building_storage_accept_none(storage_id: number) {
    for (let r: number = RESOURCE_MIN; r < RESOURCE_MAX; r++) {
        data.storages[storage_id].storage.resource_state[r] = BUILDING_STORAGE_STATE_NOT_ACCEPTING;
    }
}
export function building_storage_save_state(buf: buffer) {
    for (let i: number = 0; i < MAX_STORAGES; i++) {
        buffer_write_i32(buf, 0);
        buffer_write_i32(buf, data.storages[i].building_id);
        buffer_write_u8(buf, data.storages[i].in_use);
        buffer_write_u8(buf, data.storages[i].storage.empty_all);
        for (let r: number = 0; r < RESOURCE_MAX; r++) {
            buffer_write_u8(buf, data.storages[i].storage.resource_state[r]);
        }
        for (let r: number = 0; r < 6; r++) {
            buffer_write_u8(buf, 0);
        }
    }
}
export function building_storage_load_state(buf: buffer) {
    for (let i: number = 0; i < MAX_STORAGES; i++) {
        buffer_skip(buf, 4);
        data.storages[i].building_id = buffer_read_i32(buf);
        data.storages[i].in_use = buffer_read_u8(buf);
        data.storages[i].storage.empty_all = buffer_read_u8(buf);
        for (let r: number = 0; r < RESOURCE_MAX; r++) {
            data.storages[i].storage.resource_state[r] = buffer_read_u8(buf);
        }
        buffer_skip(buf, 6);
    }
}
