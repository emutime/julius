export const HEADER_SIZE = 104;
export const MAX_TRACKS = 7;
export const AUDIO_FLAG_HAS_TRACK = 1073741824;
export const FLAG_Y_INTERLACE = 2;
export const FLAG_Y_DOUBLE = 4;
export const AUDIO_FLAG_STEREO = 268435456;
export const AUDIO_FLAG_16BIT = 536870912;
export const AUDIO_MASK_RATE = 16777215;
export const AUDIO_FLAG_COMPRESSED = 2147483648;
export const MAX_PALETTE = 256;
export const BLOCK_MONO = 0;
export const BLOCK_FULL = 1;
export const BLOCK_SOLID = 3;
export enum smacker_y_scale {
    SMACKER_Y_SCALE_NONE = 0,
    SMACKER_Y_SCALE_INTERLACE = 1,
    SMACKER_Y_SCALE_DOUBLE = 2
}
export enum smacker_frame_status {
    SMACKER_FRAME_ERROR = 0,
    SMACKER_FRAME_OK = 1,
    SMACKER_FRAME_DONE = 2
}
import { Ref, StructView, free, malloc, memcpy, memset } from '../../ext/crt';
import { file_close } from 'core/file';
import { fread, fseek, ftell, SEEK_SET } from 'core/io';
import { log_error, log_info } from 'core/log';

// C 的 typedef struct smacker_t *smacker：句柄类型占位，实际结构见下方 smacker 类。
export class smacker_t {
}

export class bitstream extends StructView {
    public static readonly SIZE = 12;
    public data: Uint8Array = null;
    declare public length: number;
    declare public index: number;
    declare public bit_index: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(bitstream.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, bitstream.SIZE);
        this.defineScalars({
            length: { offset: 0, kind: 'i32' },
            index: { offset: 4, kind: 'i32' },
            bit_index: { offset: 8, kind: 'i32' },
        });
        if (!shared) {
            args.length >= 1 && (this.data = args[0]);
            args.length >= 2 && (this.length = args[1]);
            args.length >= 3 && (this.index = args[2]);
            args.length >= 4 && (this.bit_index = args[3]);
        }
    }
}

export class huffnode8 extends StructView {
    public static readonly SIZE = 5;
    public b: huffnode8[] = [null, null];
    declare public is_leaf: number;
    declare public value: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(huffnode8.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, huffnode8.SIZE);
        this.defineScalars({ is_leaf: { offset: 0, kind: 'i32' }, value: { offset: 4, kind: 'u8' } });
        if (!shared) {
            if (args.length >= 1 && args[0]) { this.b[0] = args[0][0]; this.b[1] = args[0][1]; }
            args.length >= 2 && (this.is_leaf = args[1]);
            args.length >= 3 && (this.value = args[2]);
        }
    }
}

export class hufftree8 extends StructView {
    public static readonly NODES_OFFSET = 0;
    public static readonly SIZE_OFFSET = 512 * huffnode8.SIZE;
    public static readonly SIZE = hufftree8.SIZE_OFFSET + 4;
    public nodes: huffnode8[];
    declare public size: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(hufftree8.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, hufftree8.SIZE);
        this.nodes = [];
        for (let i = 0; i < 512; i++) {
            this.nodes.push(new huffnode8(store, base + hufftree8.NODES_OFFSET + i * huffnode8.SIZE));
        }
        this.defineScalars({ size: { offset: hufftree8.SIZE_OFFSET, kind: 'i32' } });
        if (!shared) {
            if (args.length >= 1 && args[0]) {
                for (let i = 0; i < 512 && i < args[0].length; i++) {
                    this.nodes[i].is_leaf = args[0][i].is_leaf;
                    this.nodes[i].value = args[0][i].value;
                }
            }
            args.length >= 2 && (this.size = args[1]);
        }
    }
}

export class huffnode16 extends StructView {
    public static readonly SIZE = 6;
    public b: huffnode16[] = [null, null];
    declare public is_leaf: number;
    declare public value: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(huffnode16.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, huffnode16.SIZE);
        this.defineScalars({ is_leaf: { offset: 0, kind: 'i32' }, value: { offset: 4, kind: 'u16' } });
        if (!shared) {
            if (args.length >= 1 && args[0]) { this.b[0] = args[0][0]; this.b[1] = args[0][1]; }
            args.length >= 2 && (this.is_leaf = args[1]);
            args.length >= 3 && (this.value = args[2]);
        }
    }
}

export class hufftree16 extends StructView {
    public static readonly SIZE = 6;
    public root: huffnode16 = null;
    public low: hufftree8 = null;
    public high: hufftree8 = null;
    public escape_nodes: huffnode16[] = [null, null, null];
    public escape_codes: number[];
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(hufftree16.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, hufftree16.SIZE);
        this.defineArrays({ escape_codes: { offset: 0, kind: 'u16', length: 3 } });
        if (!shared) {
            args.length >= 1 && (this.root = args[0]);
            args.length >= 2 && (this.low = args[1]);
            args.length >= 3 && (this.high = args[2]);
            if (args.length >= 4 && args[3]) {
                for (let i = 0; i < 3; i++) {
                    this.escape_codes[i] = args[3][i] ?? 0;
                }
            }
            args.length >= 5 && args[4] && (this.escape_nodes = args[4].slice(0, 3));
        }
    }
}

export class frame_data_t extends StructView {
    public static readonly PALETTE_OFFSET = 0;
    public static readonly AUDIO_LEN_OFFSET = MAX_PALETTE * 4;
    public static readonly SIZE = frame_data_t.AUDIO_LEN_OFFSET + MAX_TRACKS * 4;
    public palette: Uint32Array;
    public video: Uint8Array = null;
    public audio: Uint8Array[] = new Array(MAX_TRACKS).fill(null);
    public audio_len: number[];
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(frame_data_t.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, frame_data_t.SIZE);
        this.palette = new Uint32Array(store, base + frame_data_t.PALETTE_OFFSET, MAX_PALETTE);
        this.defineArrays({ audio_len: { offset: frame_data_t.AUDIO_LEN_OFFSET, kind: 'i32', length: MAX_TRACKS } });
        if (!shared) {
            if (args.length >= 1 && args[0]) {
                for (let i = 0; i < MAX_PALETTE; i++) {
                    this.palette[i] = args[0][i] ?? 0;
                }
            }
            args.length >= 2 && (this.video = args[1]);
            args.length >= 3 && args[2] && (this.audio = args[2].slice(0, MAX_TRACKS));
            if (args.length >= 4 && args[3]) {
                for (let i = 0; i < MAX_TRACKS; i++) {
                    this.audio_len[i] = args[3][i] ?? 0;
                }
            }
        }
    }
}

export class smacker extends StructView {
    public static readonly WIDTH_OFFSET = 0;
    public static readonly HEIGHT_OFFSET = 4;
    public static readonly FRAMES_OFFSET = 8;
    public static readonly US_PER_FRAME_OFFSET = 12;
    public static readonly FLAGS_OFFSET = 16;
    public static readonly TREES_SIZE_OFFSET = 20;
    public static readonly AUDIO_SIZE_OFFSET = 24;
    public static readonly AUDIO_RATE_OFFSET = 52;
    public static readonly DATA_OFFSET_OFFSET = 80;
    public static readonly FRAME_DATA_OFFSET = 84;
    public static readonly CURRENT_FRAME_OFFSET = frame_data_t.SIZE + 84;
    public static readonly SIZE = frame_data_t.SIZE + 88;
    public fp: FILE = null;
    public frame_offsets: Int32Array = null;
    public frame_sizes: Int32Array = null;
    public frame_types: Uint8Array = null;
    public mmap_tree: hufftree16 = null;
    public mclr_tree: hufftree16 = null;
    public full_tree: hufftree16 = null;
    public type_tree: hufftree16 = null;
    public frame_data: frame_data_t;
    declare public width: number;
    declare public height: number;
    declare public frames: number;
    declare public us_per_frame: number;
    declare public flags: number;
    declare public trees_size: number;
    declare public audio_size: number[];
    declare public audio_rate: number[];
    declare public frame_data_offset_in_file: number;
    declare public current_frame: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(smacker.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, smacker.SIZE);
        this.defineScalars({
            width: { offset: 0, kind: 'i32' },
            height: { offset: 4, kind: 'i32' },
            frames: { offset: 8, kind: 'i32' },
            us_per_frame: { offset: 12, kind: 'i32' },
            flags: { offset: 16, kind: 'i32' },
            trees_size: { offset: 20, kind: 'i32' },
            frame_data_offset_in_file: { offset: 80, kind: 'i32' },
            current_frame: { offset: smacker.CURRENT_FRAME_OFFSET, kind: 'i32' },
        });
        this.defineArrays({
            audio_size: { offset: 24, kind: 'i32', length: 7 },
            audio_rate: { offset: 52, kind: 'i32', length: 7 },
        });
        this.frame_data = new frame_data_t(store, base + smacker.FRAME_DATA_OFFSET);
        if (!shared) {
            args.length >= 1 && (this.fp = args[0]);
            args.length >= 2 && (this.width = args[1]);
            args.length >= 3 && (this.height = args[2]);
            args.length >= 4 && (this.frames = args[3]);
            args.length >= 5 && (this.us_per_frame = args[4]);
            args.length >= 6 && (this.flags = args[5]);
            args.length >= 7 && (this.trees_size = args[6]);
            if (args.length >= 8 && args[7]) {
                for (let i = 0; i < 7; i++) {
                    this.audio_size[i] = args[7][i] ?? 0;
                }
            }
            if (args.length >= 9 && args[8]) {
                for (let i = 0; i < 7; i++) {
                    this.audio_rate[i] = args[8][i] ?? 0;
                }
            }
            args.length >= 10 && (this.frame_data_offset_in_file = args[9]);
            args.length >= 11 && (this.frame_offsets = args[10]);
            args.length >= 12 && (this.frame_sizes = args[11]);
            args.length >= 13 && (this.frame_types = args[12]);
            args.length >= 14 && (this.mmap_tree = args[13]);
            args.length >= 15 && (this.mclr_tree = args[14]);
            args.length >= 16 && (this.full_tree = args[15]);
            args.length >= 17 && (this.type_tree = args[16]);
            args.length >= 18 && args[17] && this.frame_data.palette.set(args[17].palette);
            args.length >= 19 && (this.current_frame = args[18]);
        }
    }
}

const BIT_MASKS: number[] = [0x00, 0x01, 0x03, 0x07, 0x0f, 0x1f, 0x3f, 0x7f, 0xff];
const PALETTE_MAP: number[] = [
    0x00, 0x04, 0x08, 0x0C, 0x10, 0x14, 0x18, 0x1C,
    0x20, 0x24, 0x28, 0x2C, 0x30, 0x34, 0x38, 0x3C,
    0x41, 0x45, 0x49, 0x4D, 0x51, 0x55, 0x59, 0x5D,
    0x61, 0x65, 0x69, 0x6D, 0x71, 0x75, 0x79, 0x7D,
    0x82, 0x86, 0x8A, 0x8E, 0x92, 0x96, 0x9A, 0x9E,
    0xA2, 0xA6, 0xAA, 0xAE, 0xB2, 0xB6, 0xBA, 0xBE,
    0xC3, 0xC7, 0xCB, 0xCF, 0xD3, 0xD7, 0xDB, 0xDF,
    0xE3, 0xE7, 0xEB, 0xEF, 0xF3, 0xF7, 0xFB, 0xFF
];
const CHAIN_SIZE: number[] = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
    17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
    33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48,
    49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 128, 256, 512, 1024, 2048
];

function clear_malloc(size: number): Uint8Array {
    const buf = malloc(size);
    if (buf) {
        memset(buf, 0, size);
    }
    return buf;
}
function alloc_view<T extends StructView>(size: number, ctor: new (...args: any[]) => T): T {
    const buf = clear_malloc(size);
    if (!buf) {
        return null;
    }
    return new ctor(buf.buffer, buf.byteOffset);
}
function read_i32(data: Uint8Array, offset: number = 0): number {
    return (data[offset] | (data[offset + 1] << 8) | (data[offset + 2] << 16) | (data[offset + 3] << 24)) | 0;
}
function bitstream_init(bs: bitstream, data: Uint8Array, len: number) {
    bs.data = data;
    bs.length = len;
    bs.index = 0;
    bs.bit_index = 0;
    return bs;
}
function read_bit(bs: bitstream) {
    if (bs.index >= bs.length) {
        return 0;
    }
    let result: number = bs.data[bs.index] & (1 << bs.bit_index);
    if (++bs.bit_index >= 8) {
        bs.index++;
        bs.bit_index = 0;
    }
    return result ? 1 : 0;
}
function read_byte(bs: bitstream) {
    if (bs.bit_index == 0) {
        if (bs.index < bs.length) {
            return bs.data[bs.index++];
        } else {
            return 0;
        }
    }
    if (bs.index + 1 >= bs.length) {
        return 0;
    }
    let value: number = bs.data[bs.index] >> bs.bit_index;
    bs.index++;
    value |= (bs.data[bs.index] & BIT_MASKS[bs.bit_index]) << (8 - bs.bit_index);
    return value;
}
function build_tree8_nodes(bs: bitstream, tree: hufftree8) {
    let node: huffnode8 = tree.nodes[tree.size++];
    if (read_bit(bs)) {
        node.is_leaf = 0;
        node.b[0] = build_tree8_nodes(bs, tree);
        node.b[1] = build_tree8_nodes(bs, tree);
    } else {
        node.is_leaf = 1;
        node.value = read_byte(bs);
    }
    return node;
}
function create_tree8(bs: bitstream) {
    if (read_bit(bs)) {
        let tree: hufftree8 = alloc_view(hufftree8.SIZE, hufftree8);
        if (!tree) {
            log_error("SMK: no memory for 8-bit tree", 0, 0);
            return null;
        }
        build_tree8_nodes(bs, tree);
        if (read_bit(bs) != 0) {
            log_error("SMK: 8-bit tree not closed", 0, 0);
            free(tree);
            return null;
        }
        return tree;
    } else {
        log_info("SMK: WARN: no 8-bit tree found", 0, 0);
        return null;
    }
}
function free_tree8(tree: hufftree8) {
    free(tree);
}
function lookup_tree8(bs: bitstream, tree: hufftree8) {
    let node: huffnode8 = tree.nodes[0];
    while (!node.is_leaf) {
        node = node.b[read_bit(bs)];
    }
    return node.value;
}
function free_node16(node: huffnode16) {
    if (!node) {
        return;
    }
    if (!node.is_leaf) {
        free_node16(node.b[0]);
        free_node16(node.b[1]);
    }
    free(node);
}
function free_tree16(tree: hufftree16) {
    if (!tree) {
        return;
    }
    for (let i: number = 0; i < 3; i++) {
        if (!tree.escape_nodes[i].is_leaf) {
            free(tree.escape_nodes[i]);
        }
    }
    free_node16(tree.root);
    free_tree8(tree.low);
    free_tree8(tree.high);
    free(tree);
}
function build_tree16_nodes(bs: bitstream, tree: hufftree16) {
    let node: huffnode16 = alloc_view(huffnode16.SIZE, huffnode16);
    if (!node) {
        log_error("SMK: no memory for 16-bit tree node", 0, 0);
        return null;
    }
    if (read_bit(bs)) {
        node.is_leaf = 0;
        node.b[0] = build_tree16_nodes(bs, tree);
        if (!node.b[0]) {
            free(node);
            return null;
        }
        node.b[1] = build_tree16_nodes(bs, tree);
        if (!node.b[1]) {
            free_node16(node.b[0]);
            free(node);
            return null;
        }
    } else {
        node.is_leaf = 1;
        let lo_val: number = lookup_tree8(bs, tree.low);
        let hi_val: number = lookup_tree8(bs, tree.high);
        let leaf_value: number = lo_val | (hi_val << 8);
        node.value = leaf_value;
        for (let i: number = 0; i < 3; i++) {
            if (leaf_value == tree.escape_codes[i]) {
                tree.escape_nodes[i] = node;
            }
        }
    }
    return node;
}
function create_tree16(bs: bitstream, low: hufftree8, high: hufftree8) {
    let tree: hufftree16 = alloc_view(hufftree16.SIZE, hufftree16);
    if (!tree) {
        log_error("SMK: no memory for 16-bit tree", 0, 0);
        return null;
    }
    tree.low = low;
    tree.high = high;
    for (let i: number = 0; i < 3; i++) {
        tree.escape_codes[i] = read_byte(bs);
        tree.escape_codes[i] |= read_byte(bs) << 8;
    }
    tree.root = build_tree16_nodes(bs, tree);
    if (!tree.root) {
        free(tree);
        return null;
    }
    if (read_bit(bs) != 0) {
        log_error("SMK: 16-bit tree not closed", 0, 0);
        free_tree16(tree);
        return null;
    }
    for (let i: number = 0; i < 3; i++) {
        if (!tree.escape_nodes[i]) {
            tree.escape_nodes[i] = alloc_view(huffnode16.SIZE, huffnode16);
            tree.escape_nodes[i].is_leaf = 0;
            tree.escape_nodes[i].value = 0;
        }
    }
    return tree;
}
function reset_escape16(tree: hufftree16) {
    if (tree) {
        for (let i: number = 0; i < 3; i++) {
            tree.escape_nodes[i].value = 0;
        }
    }
}
function lookup_tree16(bs: bitstream, tree: hufftree16) {
    if (!tree) {
        return 0;
    }
    let node: huffnode16 = tree.root;
    while (!node.is_leaf) {
        node = node.b[read_bit(bs)];
    }
    let value: number = node.value;
    if (value != tree.escape_nodes[0].value) {
        tree.escape_nodes[2].value = tree.escape_nodes[1].value;
        tree.escape_nodes[1].value = tree.escape_nodes[0].value;
        tree.escape_nodes[0].value = value;
    }
    return value;
}
function read_header_tree(bs: bitstream) {
    if (read_bit(bs)) {
        let low: hufftree8 = create_tree8(bs);
        let high: hufftree8 = create_tree8(bs);
        if (!low || !high) {
            free_tree8(low);
            free_tree8(high);
            return null;
        }
        return create_tree16(bs, low, high);
    } else {
        return null;
    }
}
function read_header_trees(s: smacker, data: Uint8Array) {
    let bstream: bitstream = new bitstream();
    let bs: bitstream = bitstream_init(bstream, data, s.trees_size);
    s.mmap_tree = read_header_tree(bs);
    s.mclr_tree = read_header_tree(bs);
    s.full_tree = read_header_tree(bs);
    s.type_tree = read_header_tree(bs);
}
function read_header(s: smacker) {
    let header: Uint8Array = new Uint8Array(HEADER_SIZE);
    if (fread(header, 1, HEADER_SIZE, s.fp) != HEADER_SIZE) {
        log_error("SMK: unable to read header", 0, 0);
        return 0;
    }
    if (header[0] != 0x53 || header[1] != 0x4d || header[2] != 0x4b || header[3] != 0x32) {
        log_error("SMK: file is not an SMK2 video", 0, 0);
        return 0;
    }
    s.width = read_i32(header, 4);
    s.height = read_i32(header, 8);
    s.frames = read_i32(header, 12);
    let frame_rate: number = read_i32(header, 16);
    if (frame_rate > 0) {
        s.us_per_frame = frame_rate * 1000;
    } else if (frame_rate < 0) {
        s.us_per_frame = -10 * frame_rate;
    } else {
        s.us_per_frame = 100000;
    }
    s.flags = read_i32(header, 20);
    for (let i: number = 0; i < MAX_TRACKS; i++) {
        s.audio_size[i] = read_i32(header, 24 + 4 * i);
    }
    s.trees_size = read_i32(header, 52);
    for (let i: number = 0; i < MAX_TRACKS; i++) {
        s.audio_rate[i] = read_i32(header, 72 + 4 * i);
    }
    return 1;
}
function read_frame_info(s: smacker) {
    let sizes_length: number = 4 * s.frames;
    let types_length: number = s.frames;
    let sizes_buf: Uint8Array = clear_malloc(sizes_length);
    let offsets_buf: Uint8Array = clear_malloc(8 * s.frames);
    let types_buf: Uint8Array = clear_malloc(types_length);
    if (!sizes_buf || !offsets_buf || !types_buf) {
        log_error("SMK: no memory for frame info", 0, 0);
        free(sizes_buf);
        free(offsets_buf);
        free(types_buf);
        return 0;
    }
    s.frame_sizes = new Int32Array(sizes_buf.buffer, sizes_buf.byteOffset, s.frames);
    s.frame_offsets = new Int32Array(offsets_buf.buffer, offsets_buf.byteOffset, s.frames);
    s.frame_types = types_buf;
    if (fread(s.frame_sizes, 1, sizes_length, s.fp) != sizes_length ||
        fread(s.frame_types, 1, types_length, s.fp) != types_length) {
        log_error("SMK: unable to read frame info from file", 0, 0);
        free(s.frame_sizes);
        free(s.frame_offsets);
        free(s.frame_types);
        return 0;
    }
    let data: Uint8Array = new Uint8Array(s.frame_sizes.buffer, s.frame_sizes.byteOffset, sizes_length);
    let offset: number = 0;
    for (let i: number = 0; i < s.frames; i++) {
        s.frame_sizes[i] = read_i32(data, 4 * i) & 0xfffffffc;
        s.frame_offsets[i] = offset;
        offset += s.frame_sizes[i];
    }
    return 1;
}
function read_trees_data(s: smacker) {
    let trees_data: Uint8Array = clear_malloc(s.trees_size);
    if (!trees_data) {
        log_error("SMK: no memory for tree input data", 0, 0);
        return 0;
    }
    if (fread(trees_data, 1, s.trees_size, s.fp) != s.trees_size) {
        log_error("SMK: unable to read tree data from file", 0, 0);
        free(trees_data);
        return 0;
    }
    read_header_trees(s, trees_data);
    free(trees_data);
    return 1;
}
function allocate_frame_memory(s: smacker) {
    s.frame_data.video = clear_malloc(s.width * s.height);
    if (!s.frame_data.video) {
        log_error("SMK: no memory for video frame", 0, 0);
        return 0;
    }
    for (let i: number = 0; i < MAX_TRACKS; i++) {
        if ((s.audio_rate[i] & AUDIO_FLAG_HAS_TRACK) !== 0) {
            s.frame_data.audio[i] = clear_malloc(s.audio_size[i]);
            if (!s.frame_data.audio[i]) {
                log_error("SMK: no memory for audio track", 0, i);
                return 0;
            }
        }
    }
    return 1;
}
export function smacker_open(fp: FILE) {
    if (!fp) {
        log_error("SMK: file does not exist", 0, 0);
        return null;
    }
    let s: smacker = alloc_view(smacker.SIZE, smacker);
    memset(s, 0, smacker.SIZE);
    s.fp = fp;
    if (!read_header(s)) {
        smacker_close(s);
        return null;
    }
    if (!read_frame_info(s)) {
        smacker_close(s);
        return null;
    }
    if (!read_trees_data(s)) {
        smacker_close(s);
        return null;
    }
    if (!allocate_frame_memory(s)) {
        smacker_close(s);
        return null;
    }
    s.frame_data_offset_in_file = ftell(s.fp);
    return s;
}
export function smacker_close(s: smacker) {
    file_close(s.fp);
    free(s.frame_offsets);
    free(s.frame_sizes);
    free(s.frame_types);
    free_tree16(s.mclr_tree);
    free_tree16(s.mmap_tree);
    free_tree16(s.full_tree);
    free_tree16(s.type_tree);
    for (let i: number = 0; i < MAX_TRACKS; i++) {
        free(s.frame_data.audio[i]);
    }
    free(s.frame_data.video);
    free(s);
}
export function smacker_get_frames_info(s: smacker, frame_count: Ref<number>, usf: Ref<number>) {
    if (frame_count) {
        frame_count.v = s.frames;
    }
    if (usf) {
        usf.v = s.us_per_frame;
    }
}
export function smacker_get_video_info(s: smacker, width: Ref<number>, height: Ref<number>, y_scale_mode: Ref<number>) {
    if (width) {
        width.v = s.width;
    }
    if (height) {
        height.v = s.height;
    }
    if (y_scale_mode) {
        if (s.flags & FLAG_Y_INTERLACE) {
            y_scale_mode.v = smacker_y_scale.SMACKER_Y_SCALE_INTERLACE;
        } else if (s.flags & FLAG_Y_DOUBLE) {
            y_scale_mode.v = smacker_y_scale.SMACKER_Y_SCALE_DOUBLE;
        } else {
            y_scale_mode.v = smacker_y_scale.SMACKER_Y_SCALE_NONE;
        }
    }
}
export function smacker_get_audio_info(s: smacker, track: number, enabled: Ref<number>, channels: Ref<number>,
                                       bitdepth: Ref<number>, audio_rate: Ref<number>) {
    let has_track: number = (s.audio_rate[track] & AUDIO_FLAG_HAS_TRACK) ? 1 : 0;
    if (enabled) {
        enabled.v = has_track;
    }
    if (channels) {
        if (has_track) {
            channels.v = (s.audio_rate[track] & AUDIO_FLAG_STEREO) ? 2 : 1;
        } else {
            channels.v = 0;
        }
    }
    if (bitdepth) {
        if (has_track) {
            bitdepth.v = (s.audio_rate[track] & AUDIO_FLAG_16BIT) ? 16 : 8;
        } else {
            bitdepth.v = 0;
        }
    }
    if (audio_rate) {
        audio_rate.v = s.audio_rate[track] & AUDIO_MASK_RATE;
    }
}
function read_audio_frame_trees(bs: bitstream, trees: hufftree8[], num_trees: number) {
    for (let i: number = 0; i < num_trees; i++) {
        trees[i] = create_tree8(bs);
        if (!trees[i]) {
            for (let j: number = 0; j < i; j++) {
                free_tree8(trees[j]);
            }
            return 0;
        }
    }
    return 1;
}
function decode_audio_track(s: smacker, track: number, data: Uint8Array, length: number) {
    if ((s.audio_rate[track] & AUDIO_FLAG_COMPRESSED) == 0) {
        memcpy(s.frame_data.audio[track].subarray(0, length), data.subarray(0, length), length);
        s.frame_data.audio_len[track] = length;
        return 0;
    }
    let uncompressed_length: number = read_i32(data);
    let bstream: bitstream = new bitstream();
    let bs: bitstream = bitstream_init(bstream, data.subarray(4), length - 4);
    if (!read_bit(bs)) {
        s.frame_data.audio_len[track] = 0;
        return 0;
    }
    let is_stereo: number = read_bit(bs);
    let is_16bit: number = read_bit(bs);
    let header_is_stereo: number = (s.audio_rate[track] & AUDIO_FLAG_STEREO) ? 1 : 0;
    let header_is_16bit: number = (s.audio_rate[track] & AUDIO_FLAG_16BIT) ? 1 : 0;
    if (is_stereo != header_is_stereo) {
        log_error("SMK: stereo flag in frame does not match header", 0, 0);
        return 0;
    }
    if (is_16bit != header_is_16bit) {
        log_error("SMK: 16-bit flag in frame does not match header", 0, 0);
        return 0;
    }
    let channels: number = is_stereo ? 2 : 1;
    let rate_bytes: number = is_16bit ? 2 : 1;
    let num_trees: number = channels * rate_bytes;
    let trees: hufftree8[] = new Array(4).fill(null);
    if (!read_audio_frame_trees(bs, trees, num_trees)) {
        log_error("SMK: unable to read audio huffman trees", 0, 0);
        return 0;
    }
    if (is_16bit) {
        let audio_bytes: Uint8Array = s.frame_data.audio[track];
        let audio_data: Uint16Array = new Uint16Array(audio_bytes.buffer, audio_bytes.byteOffset,
            Math.trunc(audio_bytes.byteLength / 2));
        let index: number = 0;
        for (let c: number = 0; c < channels; c++) {
            audio_data[channels - c - 1] = read_byte(bs) << 8 | read_byte(bs);
        }
        index = channels;
        while (index < Math.trunc(uncompressed_length / 2)) {
            for (let c: number = 0; c < channels; c++) {
                let value: number = lookup_tree8(bs, trees[c * 2]);
                value |= lookup_tree8(bs, trees[c * 2 + 1]) << 8;
                audio_data[index] = value + audio_data[index - channels];
                index++;
            }
        }
        s.frame_data.audio_len[track] = index * 2;
    } else {
        let audio_data: Uint8Array = s.frame_data.audio[track];
        let index: number = 0;
        for (let c: number = 0; c < channels; c++) {
            audio_data[channels - c - 1] = read_byte(bs);
        }
        index = channels;
        while (index < uncompressed_length) {
            for (let c: number = 0; c < channels; c++) {
                audio_data[index] = lookup_tree8(bs, trees[c]) + audio_data[index - channels];
                index++;
            }
        }
        s.frame_data.audio_len[track] = index;
    }
    return 1;
}
function decode_palette(s: smacker, data: Uint8Array, length: number) {
    let new_palette: Uint32Array = new Uint32Array(MAX_PALETTE);
    let index: number = 0;
    let color_index: number = 0;
    while (index < length && color_index < MAX_PALETTE) {
        if (data[index] & 0x80) {
            let num_entries: number = 1 + (data[index] & 0x7f);
            if (num_entries + color_index > MAX_PALETTE) {
                log_error("SMK: invalid palette data", 0, 0);
                return 0;
            }
            memcpy(new Uint8Array(new_palette.buffer, new_palette.byteOffset + color_index * 4, num_entries * 4),
                new Uint8Array(s.frame_data.palette.buffer, s.frame_data.palette.byteOffset + color_index * 4, num_entries * 4),
                num_entries * 4);
            color_index += num_entries;
            index++;
        } else if (data[index] & 0x40) {
            let num_entries: number = 1 + (data[index] & 0x3f);
            let offset: number = data[index + 1];
            if (num_entries + color_index > MAX_PALETTE || num_entries + offset > MAX_PALETTE) {
                log_error("SMK: invalid palette data", 0, 0);
                return 0;
            }
            memcpy(new Uint8Array(new_palette.buffer, new_palette.byteOffset + color_index * 4, num_entries * 4),
                new Uint8Array(s.frame_data.palette.buffer, s.frame_data.palette.byteOffset + offset * 4, num_entries * 4),
                num_entries * 4);
            color_index += num_entries;
            index += 2;
        } else {
            new_palette[color_index] =
                (PALETTE_MAP[data[index] & 0x3f] << 16) |
                (PALETTE_MAP[data[index + 1] & 0x3f] << 8) |
                PALETTE_MAP[data[index + 2] & 0x3f];
            color_index++;
            index += 3;
        }
    }
    memcpy(new Uint8Array(s.frame_data.palette.buffer, s.frame_data.palette.byteOffset, MAX_PALETTE * 4),
        new Uint8Array(new_palette.buffer, new_palette.byteOffset, MAX_PALETTE * 4), MAX_PALETTE * 4);
    return 1;
}
function decode_video(s: smacker, frame_data: Uint8Array, length: number) {
    reset_escape16(s.mclr_tree);
    reset_escape16(s.mmap_tree);
    reset_escape16(s.full_tree);
    reset_escape16(s.type_tree);
    let bstream: bitstream = new bitstream();
    let bs: bitstream = bitstream_init(bstream, frame_data, length);
    let video: Uint8Array = s.frame_data.video;
    let block_type: number = 0;
    let chain: number = 0;
    let solid_color: number = 0;
    for (let row: number = 0; row < s.height; row += 4) {
        for (let col: number = 0; col < s.width; col += 4) {
            if (chain <= 0) {
                let type: number = lookup_tree16(bs, s.type_tree);
                block_type = type & 0x03;
                chain = CHAIN_SIZE[(type >> 2) & 0x3f];
                solid_color = type >> 8;
            }
            if (block_type == BLOCK_MONO) {
                let colors: number = lookup_tree16(bs, s.mclr_tree);
                let color1: number = colors & 0xff;
                let color2: number = colors >> 8;
                let map: number = lookup_tree16(bs, s.mmap_tree);
                for (let y: number = 0; y < 4; y++) {
                    let pixel: number = (row + y) * s.width + col;
                    video[pixel + 0] = (map & 1) ? color2 : color1;
                    video[pixel + 1] = (map & 2) ? color2 : color1;
                    video[pixel + 2] = (map & 4) ? color2 : color1;
                    video[pixel + 3] = (map & 8) ? color2 : color1;
                    map >>= 4;
                }
            } else if (block_type == BLOCK_FULL) {
                for (let y: number = 0; y < 4; y++) {
                    let pixel: number = (row + y) * s.width + col;
                    let colors: number = lookup_tree16(bs, s.full_tree);
                    video[pixel + 2] = colors & 0xff;
                    video[pixel + 3] = colors >> 8;
                    colors = lookup_tree16(bs, s.full_tree);
                    video[pixel + 0] = colors & 0xff;
                    video[pixel + 1] = colors >> 8;
                }
            } else if (block_type == BLOCK_SOLID) {
                for (let y: number = 0; y < 4; y++) {
                    let pixel: number = (row + y) * s.width + col;
                    video[pixel + 0] = video[pixel + 1] = video[pixel + 2] = video[pixel + 3] = solid_color;
                }
            }
            chain--;
        }
    }
    return 1;
}
function read_frame_data(s: smacker, frame_id: number) {
    if (fseek(s.fp, s.frame_data_offset_in_file + s.frame_offsets[frame_id], SEEK_SET) != 0) {
        log_error("SMK: unable to seek to frame data", 0, frame_id);
        return null;
    }
    let frame_size: number = s.frame_sizes[frame_id];
    let frame_data: Uint8Array = clear_malloc(frame_size);
    if (!frame_data) {
        log_error("SMK: no memory for frame data", 0, frame_id);
        return null;
    }
    if (fread(frame_data, 1, frame_size, s.fp) != frame_size) {
        log_error("SMK: unable to read data for frame", 0, frame_id);
        free(frame_data);
        return null;
    }
    return frame_data;
}
function free_frame_data(s: smacker, frame_data: Uint8Array) {
    free(frame_data);
}
function decode_frame(s: smacker) {
    let frame_id: number = s.current_frame;
    if (frame_id >= s.frames) {
        return smacker_frame_status.SMACKER_FRAME_DONE;
    }
    let frame_data: Uint8Array = read_frame_data(s, frame_id);
    if (!frame_data) {
        return smacker_frame_status.SMACKER_FRAME_ERROR;
    }
    let frame_type: number = s.frame_types[frame_id];
    let data_index: number = 0;
    if (frame_type & 0x01) {
        let palette_size: number = frame_data[0] * 4;
        if (!decode_palette(s, frame_data.subarray(1), palette_size - 1)) {
            free_frame_data(s, frame_data);
            return smacker_frame_status.SMACKER_FRAME_ERROR;
        }
        data_index += palette_size;
    }
    for (let i: number = 0; i < MAX_TRACKS; i++) {
        if (frame_type & (1 << (i + 1))) {
            let track_length: number = read_i32(frame_data, data_index);
            decode_audio_track(s, i, frame_data.subarray(data_index + 4), track_length - 4);
            data_index += track_length;
        } else {
            s.frame_data.audio_len[i] = 0;
        }
    }
    if (!decode_video(s, frame_data.subarray(data_index), s.frame_sizes[frame_id] - data_index)) {
        free_frame_data(s, frame_data);
        return smacker_frame_status.SMACKER_FRAME_ERROR;
    }
    free_frame_data(s, frame_data);
    return smacker_frame_status.SMACKER_FRAME_OK;
}
export function smacker_first_frame(s: smacker) {
    s.current_frame = 0;
    return decode_frame(s);
}
export function smacker_next_frame(s: smacker) {
    s.current_frame++;
    return decode_frame(s);
}
export function smacker_get_frame_palette(s: smacker) {
    return s.frame_data.palette;
}
export function smacker_get_frame_video(s: smacker) {
    return s.frame_data.video;
}
export function smacker_get_frame_audio_size(s: smacker, track: number) {
    return s.frame_data.audio_len[track];
}
export function smacker_get_frame_audio(s: smacker, track: number) {
    return s.frame_data.audio[track];
}
