import { memcpy } from "../../ext/crt";

export class buffer {
    public data: ArrayBufferView = null;
    public size: number = 0;
    public index: number = 0;
    public overflow: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.data = args[0]);
        args.length >= 2 && (this.size = args[1]);
        args.length >= 3 && (this.index = args[2]);
        args.length >= 4 && (this.overflow = args[3]);
    }
}

export function buffer_init(buf: buffer, data: ArrayBufferView, size: number) {
    buf.data = data;
    buf.size = size;
    buf.index = 0;
    buf.overflow = 0;
}
export function buffer_reset(buf: buffer) {
    buf.index = 0;
    buf.overflow = 0;
}
export function buffer_set(buf: buffer, offset: number) {
    buf.index = offset;
}
function check_size(buf: buffer, size: number) {
    if (buf.index + size > buf.size) {
        buf.overflow = 1;
        return 0;
    }
    return 1;
}
export function buffer_write_u8(buf: buffer, value: number) {
    if (check_size(buf, 1)) {
        buf.data[buf.index++] = value;
    }
}
export function buffer_write_u16(buf: buffer, value: number) {
    if (check_size(buf, 2)) {
        buf.data[buf.index++] = value & 0xff;
        buf.data[buf.index++] = (value >> 8) & 0xff;
    }
}
export function buffer_write_u32(buf: buffer, value: number) {
    if (check_size(buf, 4)) {
        buf.data[buf.index++] = value & 0xff;
        buf.data[buf.index++] = (value >> 8) & 0xff;
        buf.data[buf.index++] = (value >> 16) & 0xff;
        buf.data[buf.index++] = (value >> 24) & 0xff;
    }
}
export function buffer_write_i8(buf: buffer, value: number) {
    if (check_size(buf, 1)) {
        buf.data[buf.index++] = value & 0xff;
    }
}
export function buffer_write_i16(buf: buffer, value: number) {
    if (check_size(buf, 2)) {
        buf.data[buf.index++] = value & 0xff;
        buf.data[buf.index++] = (value >> 8) & 0xff;
    }
}
export function buffer_write_i32(buf: buffer, value: number) {
    if (check_size(buf, 4)) {
        buf.data[buf.index++] = value & 0xff;
        buf.data[buf.index++] = (value >> 8) & 0xff;
        buf.data[buf.index++] = (value >> 16) & 0xff;
        buf.data[buf.index++] = (value >> 24) & 0xff;
    }
}
export function buffer_write_raw(buf: buffer, value: ArrayBufferView, size: number) {
    if (check_size(buf, size)) {
        memcpy(new Uint8Array(buf.data.buffer, buf.data.byteOffset + buf.index, size), value, size);
        buf.index += size;
    }
}
export function buffer_read_u8(buf: buffer) {
    if (check_size(buf, 1)) {
        return buf.data[buf.index++];
    } else {
        return 0;
    }
}
export function buffer_read_u16(buf: buffer) {
    if (check_size(buf, 2)) {
        let b0: number = buf.data[buf.index++];
        let b1: number = buf.data[buf.index++];
        return (b0 | (b1 << 8)) & 0xffff;
    } else {
        return 0;
    }
}
export function buffer_read_u32(buf: buffer) {
    if (check_size(buf, 4)) {
        let b0: number = buf.data[buf.index++];
        let b1: number = buf.data[buf.index++];
        let b2: number = buf.data[buf.index++];
        let b3: number = buf.data[buf.index++];
        return (b0 | (b1 << 8) | (b2 << 16) | (b3 << 24)) >>> 0;
    } else {
        return 0;
    }
}
export function buffer_read_i8(buf: buffer) {
    if (check_size(buf, 1)) {
        return ((buf.data[buf.index++] as number) << 24) >> 24;
    } else {
        return 0;
    }
}
export function buffer_read_i16(buf: buffer) {
    if (check_size(buf, 2)) {
        let b0: number = buf.data[buf.index++];
        let b1: number = buf.data[buf.index++];
        return ((b0 | (b1 << 8)) << 16) >> 16;
    } else {
        return 0;
    }
}
export function buffer_read_i32(buf: buffer) {
    if (check_size(buf, 4)) {
        let b0: number = buf.data[buf.index++];
        let b1: number = buf.data[buf.index++];
        let b2: number = buf.data[buf.index++];
        let b3: number = buf.data[buf.index++];
        return (b0 | (b1 << 8) | (b2 << 16) | (b3 << 24)) | 0;
    } else {
        return 0;
    }
}
export function buffer_read_raw(buf: buffer, value: ArrayBufferView, max_size: number) {
    let size: number = buf.size - buf.index;
    if (size > max_size) {
        size = max_size;
    }
    memcpy(value, new Uint8Array(buf.data.buffer, buf.data.byteOffset + buf.index, size), size);
    buf.index += size;
    return size;
}
export function buffer_skip(buf: buffer, size: number) {
    buf.index += size;
}
export function buffer_at_end(buf: buffer) {
    return buf.index >= buf.size;
}
