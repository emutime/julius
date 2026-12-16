// ADR-009: buffer-backed struct/union 基础设施。
// 每个 struct 实例持有一个指向共享 backing store 的 DataView，字段以类型化 get/set 访问。
// 布局约定：packed（不含 C padding）、little-endian，见 ADR-009。

/** 字段的底层类型，决定 DataView 的读写方法与字节宽度。 */
export type FieldKind = 'i8' | 'u8' | 'i16' | 'u16' | 'i32' | 'u32' | 'f32' | 'f64';

const WIDTH: { [K in FieldKind]: number } = {
    i8: 1, u8: 1, i16: 2, u16: 2, i32: 4, u32: 4, f32: 4, f64: 8,
};

function readField(view: DataView, kind: FieldKind, offset: number): number {
    switch (kind) {
        case 'i8': return view.getInt8(offset);
        case 'u8': return view.getUint8(offset);
        case 'i16': return view.getInt16(offset, true);
        case 'u16': return view.getUint16(offset, true);
        case 'i32': return view.getInt32(offset, true);
        case 'u32': return view.getUint32(offset, true);
        case 'f32': return view.getFloat32(offset, true);
        case 'f64': return view.getFloat64(offset, true);
    }
}

function writeField(view: DataView, kind: FieldKind, offset: number, value: number): void {
    switch (kind) {
        case 'i8': view.setInt8(offset, value); break;
        case 'u8': view.setUint8(offset, value); break;
        case 'i16': view.setInt16(offset, value, true); break;
        case 'u16': view.setUint16(offset, value, true); break;
        case 'i32': view.setInt32(offset, value, true); break;
        case 'u32': view.setUint32(offset, value, true); break;
        case 'f32': view.setFloat32(offset, value, true); break;
        case 'f64': view.setFloat64(offset, value, true); break;
    }
}

/** 单个标量字段的声明：偏移 + 类型。 */
export interface ScalarField {
    offset: number;
    kind: FieldKind;
}

/** 定长数组字段的声明：起始偏移 + 元素类型 + 元素个数。 */
export interface ArrayField {
    offset: number;
    kind: FieldKind;
    length: number;
}

/** 供 CRT memset/memcpy 识别的标记与字节视图。 */
export const BACKING = Symbol('backing');

export interface BackingInfo {
    view: Uint8Array;
    byteOffset: number;
    byteLength: number;
}

/**
 * buffer-backed struct 基类。
 * - buffer: 共享的 backing store
 * - byteOffset: 本实例在 store 中的起始偏移
 * - byteLength: 本实例占用字节数（含 union 取最大成员）
 * 子类通过 defineScalars/defineArrays 声明字段，字段名与 C 声明一致。
 */
export class StructView {
    public readonly [BACKING]: BackingInfo;

    public constructor(buffer: ArrayBufferLike, byteOffset: number, byteLength: number) {
        this[BACKING] = {
            view: new Uint8Array(buffer as ArrayBuffer, byteOffset, byteLength),
            byteOffset,
            byteLength,
        };
    }

    /** 本实例底层的 DataView（供类型化字段读写）。 */
    protected dataView(): DataView {
        const b = this[BACKING];
        return new DataView(b.view.buffer, b.view.byteOffset, b.byteLength);
    }

    /** 批量声明标量字段。 */
    protected defineScalars(defs: { [name: string]: ScalarField }): void {
        const dv = this.dataView();
        for (const name of Object.keys(defs)) {
            const def = defs[name];
            Object.defineProperty(this, name, {
                enumerable: true,
                configurable: false,
                get: () => readField(dv, def.kind, def.offset),
                set: (value: number) => writeField(dv, def.kind, def.offset, value),
            });
        }
    }

    /**
     * 批量声明定长数组字段。
     * 返回的对象支持 arr[i] 读写，直接落到 backing store；对外表现为 number[]。
     */
    protected defineArrays(defs: { [name: string]: ArrayField }): void {
        const dv = this.dataView();
        for (const name of Object.keys(defs)) {
            const def = defs[name];
            const width = WIDTH[def.kind];
            const arr: number[] = [];
            for (let i = 0; i < def.length; i++) {
                Object.defineProperty(arr, i, {
                    enumerable: true,
                    get: () => readField(dv, def.kind, def.offset + i * width),
                    set: (value: number) => writeField(dv, def.kind, def.offset + i * width, value),
                });
            }
            Object.defineProperty(this, name, {
                enumerable: true,
                configurable: false,
                value: arr,
                writable: false,
            });
        }
    }
}

/** 判断对象是否由 StructView 支撑（供 CRT 垫片识别）。 */
export function isBacked(obj: any): boolean {
    return obj != null && (obj as any)[BACKING] != null;
}

/** 取出对象的字节视图；非 buffer-backed 对象返回 null。 */
export function backingView(obj: any): Uint8Array | null {
    if (!isBacked(obj)) {
        return null;
    }
    return (obj as any)[BACKING].view;
}
