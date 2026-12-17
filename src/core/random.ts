export const MAX_RANDOM = 100;
import { buffer, buffer_read_u32, buffer_write_u32 } from 'core/buffer';
import { StructView, memset } from '../../ext/crt';
export class unnamed7_8 extends StructView {
    public static readonly IV1_OFFSET = 0;
    public static readonly IV2_OFFSET = 4;
    public static readonly RANDOM1_7BIT_OFFSET = 8;
    public static readonly RANDOM1_15BIT_OFFSET = 9;
    public static readonly RANDOM2_7BIT_OFFSET = 11;
    public static readonly RANDOM2_15BIT_OFFSET = 12;
    public static readonly POOL_INDEX_OFFSET = 14;
    public static readonly POOL_OFFSET = 18;
    public static readonly SIZE = 18 + MAX_RANDOM * 4;
    declare public iv1: number;
    declare public iv2: number;
    declare public random1_7bit: number;
    declare public random1_15bit: number;
    declare public random2_7bit: number;
    declare public random2_15bit: number;
    declare public pool_index: number;
    public pool: number[];
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(unnamed7_8.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, unnamed7_8.SIZE);
        this.defineScalars({
            iv1: { offset: 0, kind: 'u32' },
            iv2: { offset: 4, kind: 'u32' },
            random1_7bit: { offset: 8, kind: 'i8' },
            random1_15bit: { offset: 9, kind: 'i16' },
            random2_7bit: { offset: 11, kind: 'i8' },
            random2_15bit: { offset: 12, kind: 'i16' },
            pool_index: { offset: 14, kind: 'i32' },
        });
        this.defineArrays({ pool: { offset: 18, kind: 'i32', length: MAX_RANDOM } });
        if (!shared) {
            args.length >= 1 && (this.iv1 = args[0]);
            args.length >= 2 && (this.iv2 = args[1]);
            args.length >= 3 && (this.random1_7bit = args[2]);
            args.length >= 4 && (this.random1_15bit = args[3]);
            args.length >= 5 && (this.random2_7bit = args[4]);
            args.length >= 6 && (this.random2_15bit = args[5]);
            args.length >= 7 && (this.pool_index = args[6]);
            if (args.length >= 8 && args[7]) {
                for (let i = 0; i < MAX_RANDOM && i < args[7].length; i++) {
                    this.pool[i] = args[7][i];
                }
            }
        }
    }
}
let data: unnamed7_8 = new unnamed7_8();
export function random_init() {
    memset(data, 0);
    data.iv1 = 0x54657687;
    data.iv2 = 0x72641663;
}
export function random_generate_next() {
    data.pool[data.pool_index++] = data.random1_7bit;
    if (data.pool_index >= MAX_RANDOM) {
        data.pool_index = 0;
    }
    for (let i: number = 0; i < 31; i++) {
        let r1: number = (((data.iv1 & 0x10) >> 4) ^ data.iv1) & 1;
        let r2: number = (((data.iv2 & 0x10) >> 4) ^ data.iv2) & 1;
        data.iv1 = data.iv1 >> 1;
        data.iv2 = data.iv2 >> 1;
        if (r1) {
            data.iv1 |= 0x40000000
        }
        if (r2) {
            data.iv2 |= 0x40000000
        }
    }
    data.random1_7bit = data.iv1 & 0x7f;
    data.random1_15bit = data.iv1 & 0x7fff;
    data.random2_7bit = data.iv2 & 0x7f;
    data.random2_15bit = data.iv2 & 0x7fff;
}
export function random_generate_pool() {
    data.pool_index = 0;
    for (let i: number = 0; i < MAX_RANDOM; i++) {
        random_generate_next();
    }
}
export function random_byte() {
    return data.random1_7bit;
}
export function random_byte_alt() {
    return data.random2_7bit;
}
export function random_short() {
    return data.random1_15bit;
}
export function random_from_pool(index: number) {
    return data.pool[(data.pool_index + index) % MAX_RANDOM];
}
export function random_load_state(buf: buffer) {
    data.iv1 = buffer_read_u32(buf);
    data.iv2 = buffer_read_u32(buf);
}
export function random_save_state(buf: buffer) {
    buffer_write_u32(buf, data.iv1);
    buffer_write_u32(buf, data.iv2);
}
