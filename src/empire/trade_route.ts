export const MAX_ROUTES = 20;
import { buffer, buffer_read_i32, buffer_write_i32 } from 'core/buffer';
import { resource_type } from 'game/resource';
import { StructView } from '../../ext/crt';
import RESOURCE_MIN = resource_type.RESOURCE_MIN;
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
export class route_resource extends StructView {
    public static readonly LIMIT_OFFSET = 0;
    public static readonly TRADED_OFFSET = 4;
    public static readonly SIZE = 8;
    declare public limit: number;
    declare public traded: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(route_resource.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, route_resource.SIZE);
        this.defineScalars({
            limit: { offset: route_resource.LIMIT_OFFSET, kind: 'i32' },
            traded: { offset: route_resource.TRADED_OFFSET, kind: 'i32' },
        });
        if (!shared) {
            args.length >= 1 && (this.limit = args[0]);
            args.length >= 2 && (this.traded = args[1]);
        }
    }
}
const dataStore = new ArrayBuffer(MAX_ROUTES * RESOURCE_MAX * route_resource.SIZE);
let data: route_resource[][] = [];
for (let route_id: number = 0; route_id < MAX_ROUTES; route_id++) {
    data[route_id] = [];
    for (let resource: number = 0; resource < RESOURCE_MAX; resource++) {
        data[route_id][resource] = new route_resource(
            dataStore,
            (route_id * RESOURCE_MAX + resource) * route_resource.SIZE
        );
    }
}
export function trade_route_init(route_id: number, resource: resource_type, limit: number) {
    data[route_id][resource].limit = limit;
    data[route_id][resource].traded = 0;
}
export function trade_route_limit(route_id: number, resource: resource_type) {
    return data[route_id][resource].limit;
}
export function trade_route_traded(route_id: number, resource: resource_type) {
    return data[route_id][resource].traded;
}
export function trade_route_increase_limit(route_id: number, resource: resource_type) {
    switch (data[route_id][resource].limit) {
        case 0:
            data[route_id][resource].limit = 15;
            break
        case 15:
            data[route_id][resource].limit = 25;
            break
        case 25:
            data[route_id][resource].limit = 40;
            break
        default: return 0
    }
    return 1;
}
export function trade_route_decrease_limit(route_id: number, resource: resource_type) {
    switch (data[route_id][resource].limit) {
        case 40:
            data[route_id][resource].limit = 25;
            break
        case 25:
            data[route_id][resource].limit = 15;
            break
        case 15:
            data[route_id][resource].limit = 0;
            break
        default: return 0
    }
    return 1;
}
export function trade_route_increase_traded(route_id: number, resource: resource_type) {
    data[route_id][resource].traded++;
}
export function trade_route_reset_traded(route_id: number) {
    for (let r: number = RESOURCE_MIN; r < RESOURCE_MAX; r++) {
        data[route_id][r].traded = 0;
    }
}
export function trade_route_limit_reached(route_id: number, resource: resource_type) {
    return data[route_id][resource].traded >= data[route_id][resource].limit ? 1 : 0;
}
export function trade_routes_save_state(limit: buffer, traded: buffer) {
    for (let route_id: number = 0; route_id < MAX_ROUTES; route_id++) {
        for (let r: number = 0; r < RESOURCE_MAX; r++) {
            buffer_write_i32(limit, data[route_id][r].limit);
            buffer_write_i32(traded, data[route_id][r].traded);
        }
    }
}
export function trade_routes_load_state(limit: buffer, traded: buffer) {
    for (let route_id: number = 0; route_id < MAX_ROUTES; route_id++) {
        for (let r: number = 0; r < RESOURCE_MAX; r++) {
            data[route_id][r].limit = buffer_read_i32(limit);
            data[route_id][r].traded = buffer_read_i32(traded);
        }
    }
}
