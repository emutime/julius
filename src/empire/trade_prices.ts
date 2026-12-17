import { buffer, buffer_read_i32, buffer_write_i32 } from 'core/buffer';
import { resource_type } from 'game/resource';
import { StructView } from '../../ext/crt';
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
export class trade_price extends StructView {
    public static readonly BUY_OFFSET = 0;
    public static readonly SELL_OFFSET = 4;
    public static readonly SIZE = 8;
    declare public buy: number;
    declare public sell: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(trade_price.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, trade_price.SIZE);
        this.defineScalars({
            buy: { offset: trade_price.BUY_OFFSET, kind: 'i32' },
            sell: { offset: trade_price.SELL_OFFSET, kind: 'i32' },
        });
        if (!shared) {
            args.length >= 1 && (this.buy = args[0]);
            args.length >= 2 && (this.sell = args[1]);
        }
    }
}
const DEFAULT_PRICES: trade_price[] = [
    new trade_price(0, 0), new trade_price(28, 22), new trade_price(38, 30), new trade_price(38, 30), // wheat, vegetables, fruit
    new trade_price(42, 34), new trade_price(44, 36), new trade_price(44, 36), new trade_price(215, 160), // olives, vines, meat, wine
    new trade_price(180, 140), new trade_price(60, 40), new trade_price(50, 35), new trade_price(40, 30), // oil, iron, timber, clay
    new trade_price(200, 140), new trade_price(250, 180), new trade_price(200, 150), new trade_price(180, 140) // marble, weapons, furniture, pottery
];
const pricesStore = new ArrayBuffer(trade_price.SIZE * RESOURCE_MAX);
let prices: trade_price[] = [];
for (let i: number = 0; i < RESOURCE_MAX; i++) {
    prices[i] = new trade_price(pricesStore, i * trade_price.SIZE);
}
export function trade_prices_reset() {
    for (let i: number = 0; i < RESOURCE_MAX; i++) {
        prices[i].buy = DEFAULT_PRICES[i].buy;
        prices[i].sell = DEFAULT_PRICES[i].sell;
    }
}
export function trade_price_buy(resource: resource_type) {
    return prices[resource].buy;
}
export function trade_price_sell(resource: resource_type) {
    return prices[resource].sell;
}
export function trade_price_change(resource: resource_type, amount: number) {
    if (amount < 0 && prices[resource].sell <= 0) {
        return 0;
    }
    if (amount < 0 && prices[resource].sell <= -amount) {
        prices[resource].buy = 2;
        prices[resource].sell = 0;
    } else {
        prices[resource].buy += amount
        prices[resource].sell += amount
    }
    return 1;
}
export function trade_prices_save_state(buf: buffer) {
    for (let i: number = 0; i < RESOURCE_MAX; i++) {
        buffer_write_i32(buf, prices[i].buy);
        buffer_write_i32(buf, prices[i].sell);
    }
}
export function trade_prices_load_state(buf: buffer) {
    for (let i: number = 0; i < RESOURCE_MAX; i++) {
        prices[i].buy = buffer_read_i32(buf);
        prices[i].sell = buffer_read_i32(buf);
    }
}
