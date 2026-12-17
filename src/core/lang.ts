export const enum lang_message_type {
    MESSAGE_TYPE_GENERAL = 0,
    MESSAGE_TYPE_DISASTER = 1,
    MESSAGE_TYPE_IMPERIAL = 2,
    MESSAGE_TYPE_EMIGRATION = 3,
    MESSAGE_TYPE_TUTORIAL = 4,
    MESSAGE_TYPE_TRADE_CHANGE = 5,
    MESSAGE_TYPE_PRICE_CHANGE = 6,
    MESSAGE_TYPE_INVASION = 7
};
export const enum lang_type {
    TYPE_MANUAL = 0,
    TYPE_ABOUT = 1,
    TYPE_MESSAGE = 2,
    TYPE_MISSION = 3
};
import { StructView, free, malloc } from '../../ext/crt';
import { buffer, buffer_init, buffer_read_i16, buffer_read_i32, buffer_read_raw, buffer_skip } from 'core/buffer';
import { localized } from 'core/dir';
import { file_exists, FILE_NAME_MAX } from 'core/file';
import { io_read_file_into_buffer } from 'core/io';
import { textDecodeUTF8 } from '../../ext/crt';
export const MAX_TEXT_ENTRIES = 1000;
export const MAX_TEXT_DATA = 200000;
export const MIN_TEXT_SIZE = 28 + MAX_TEXT_ENTRIES * 8;
export const MAX_TEXT_SIZE = MIN_TEXT_SIZE + MAX_TEXT_DATA;
export const MAX_MESSAGE_ENTRIES = 400;
export const MAX_MESSAGE_DATA = 460000;
export const MIN_MESSAGE_SIZE = 32024;
export const MAX_MESSAGE_SIZE = MIN_MESSAGE_SIZE + MAX_MESSAGE_DATA;
export const BUFFER_SIZE = 400000;
export const FILE_TEXT_ENG = "c3.eng";
export const FILE_MM_ENG = "c3_mm.eng";
export const FILE_TEXT_RUS = "c3.rus";
export const FILE_MM_RUS = "c3_mm.rus";
export const FILE_EDITOR_TEXT_ENG = "c3_map.eng";
export const FILE_EDITOR_MM_ENG = "c3_map_mm.eng";
export const FILE_EDITOR_TEXT_RUS = "c3_map.rus";
export const FILE_EDITOR_MM_RUS = "c3_map_mm.rus";
class text_entries extends StructView {
    public static readonly SIZE = 8;
    declare public offset: number;
    declare public in_use: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(text_entries.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, text_entries.SIZE);
        this.defineScalars({ offset: { offset: 0, kind: 'i32' }, in_use: { offset: 4, kind: 'i32' } });
        if (!shared) {
            args.length >= 1 && (this.offset = args[0]);
            args.length >= 2 && (this.in_use = args[1]);
        }
    }
}
export class lang_message_image extends StructView {
    public static readonly SIZE = 12;
    declare public id: number;
    declare public x: number;
    declare public y: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(lang_message_image.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, lang_message_image.SIZE);
        this.defineScalars({
            id: { offset: 0, kind: 'i32' },
            x: { offset: 4, kind: 'i32' },
            y: { offset: 8, kind: 'i32' },
        });
        if (!shared) {
            args.length >= 1 && (this.id = args[0]);
            args.length >= 2 && (this.x = args[1]);
            args.length >= 3 && (this.y = args[2]);
        }
    }
}
export class lang_message_string extends StructView {
    public static readonly SIZE = 8;
    declare public text: Uint8Array;
    declare public x: number;
    declare public y: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(lang_message_string.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, lang_message_string.SIZE);
        this.defineScalars({ x: { offset: 0, kind: 'i32' }, y: { offset: 4, kind: 'i32' } });
        if (!shared) {
            args.length >= 1 && (this.text = args[0]);
            args.length >= 2 && (this.x = args[1]);
            args.length >= 3 && (this.y = args[2]);
        }
    }
}
export class lang_message extends StructView {
    public static readonly SIZE = 72;
    declare public type: lang_type;
    declare public message_type: lang_message_type;
    declare public x: number;
    declare public y: number;
    declare public width_blocks: number;
    declare public height_blocks: number;
    declare public urgent: number;
    declare public image: lang_message_image;
    declare public title: lang_message_string;
    declare public subtitle: lang_message_string;
    declare public video: lang_message_string;
    declare public content: lang_message_string;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(lang_message.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, lang_message.SIZE);
        this.defineScalars({
            type: { offset: 0, kind: 'i32' },
            message_type: { offset: 4, kind: 'i32' },
            x: { offset: 8, kind: 'i32' },
            y: { offset: 12, kind: 'i32' },
            width_blocks: { offset: 16, kind: 'i32' },
            height_blocks: { offset: 20, kind: 'i32' },
            urgent: { offset: 24, kind: 'i32' },
        });
        this.image = new lang_message_image(store, base + 28);
        this.title = new lang_message_string(store, base + 40);
        this.subtitle = new lang_message_string(store, base + 48);
        this.video = new lang_message_string(store, base + 56);
        this.content = new lang_message_string(store, base + 64);
        if (!shared) {
            args.length >= 1 && (this.type = args[0]);
            args.length >= 2 && (this.message_type = args[1]);
            args.length >= 3 && (this.x = args[2]);
            args.length >= 4 && (this.y = args[3]);
            args.length >= 5 && (this.width_blocks = args[4]);
            args.length >= 6 && (this.height_blocks = args[5]);
            args.length >= 7 && (this.urgent = args[6]);
            if (args.length >= 8 && args[7]) {
                this.image.id = args[7].id;
                this.image.x = args[7].x;
                this.image.y = args[7].y;
            }
            for (const [i, key] of ['title', 'subtitle', 'video', 'content'].entries()) {
                const src = args[8 + i];
                if (src) {
                    this[key].text = src.text;
                    this[key].x = src.x;
                    this[key].y = src.y;
                }
            }
        }
    }
}
import NOT_LOCALIZED = localized.NOT_LOCALIZED;
import MAY_BE_LOCALIZED = localized.MAY_BE_LOCALIZED;
import MUST_BE_LOCALIZED = localized.MUST_BE_LOCALIZED;
export class Data extends StructView {
    public static readonly TEXT_ENTRIES_OFFSET = 0;
    public static readonly TEXT_DATA_OFFSET = MAX_TEXT_ENTRIES * text_entries.SIZE;
    public static readonly MESSAGE_ENTRIES_OFFSET = Data.TEXT_DATA_OFFSET + MAX_TEXT_DATA;
    public static readonly MESSAGE_DATA_OFFSET = Data.MESSAGE_ENTRIES_OFFSET + MAX_MESSAGE_ENTRIES * lang_message.SIZE;
    public static readonly SIZE = Data.MESSAGE_DATA_OFFSET + MAX_MESSAGE_DATA;
    public text_entries: text_entries[];
    public text_data: Uint8Array;
    public message_entries: lang_message[];
    public message_data: Uint8Array;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(Data.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, Data.SIZE);
        this.text_entries = [];
        for (let i = 0; i < MAX_TEXT_ENTRIES; i++) {
            this.text_entries.push(new text_entries(store, base + Data.TEXT_ENTRIES_OFFSET + i * text_entries.SIZE));
        }
        this.text_data = new Uint8Array(store, base + Data.TEXT_DATA_OFFSET, MAX_TEXT_DATA);
        this.message_entries = [];
        for (let i = 0; i < MAX_MESSAGE_ENTRIES; i++) {
            this.message_entries.push(new lang_message(store, base + Data.MESSAGE_ENTRIES_OFFSET + i * lang_message.SIZE));
        }
        this.message_data = new Uint8Array(store, base + Data.MESSAGE_DATA_OFFSET, MAX_MESSAGE_DATA);
        if (!shared) {
            if (args.length >= 1 && args[0] && !(args[0] instanceof ArrayBuffer)) {
                for (let i = 0; i < MAX_TEXT_ENTRIES && i < args[0].length; i++) {
                    this.text_entries[i].offset = args[0][i].offset;
                    this.text_entries[i].in_use = args[0][i].in_use;
                }
            }
            args.length >= 2 && args[1] && this.text_data.set(args[1].subarray(0, Math.min(args[1].length, MAX_TEXT_DATA)));
            if (args.length >= 3 && args[2]) {
                for (let i = 0; i < MAX_MESSAGE_ENTRIES && i < args[2].length; i++) {
                    const src = args[2][i];
                    const dst = this.message_entries[i];
                    if (!src) continue;
                    dst.type = src.type;
                    dst.message_type = src.message_type;
                    dst.x = src.x;
                    dst.y = src.y;
                    dst.width_blocks = src.width_blocks;
                    dst.height_blocks = src.height_blocks;
                    dst.urgent = src.urgent;
                    if (src.image) { dst.image.id = src.image.id; dst.image.x = src.image.x; dst.image.y = src.image.y; }
                    for (const key of ['title', 'subtitle', 'video', 'content']) {
                        if (src[key]) { dst[key].text = src[key].text; dst[key].x = src[key].x; dst[key].y = src[key].y; }
                    }
                }
            }
            args.length >= 4 && args[3] && this.message_data.set(args[3].subarray(0, Math.min(args[3].length, MAX_MESSAGE_DATA)));
        }
    }
}
let data: Data = new Data();
function file_exists_in_dir(dir: string, file: string) {
    return file_exists(dir + "/" + file, NOT_LOCALIZED);
}
export function lang_dir_is_valid(dir: string) {
    if (file_exists_in_dir(dir, FILE_TEXT_ENG) && file_exists_in_dir(dir, FILE_MM_ENG)) {
        return 1;
    }
    if (file_exists_in_dir(dir, FILE_TEXT_RUS) && file_exists_in_dir(dir, FILE_MM_RUS)) {
        return 1;
    }
    return 0;
}
function parse_text(buf: buffer) {
    buffer_skip(buf, 28);
    for (let i: number = 0; i < MAX_TEXT_ENTRIES; i++) {
        data.text_entries[i].offset = buffer_read_i32(buf);
        data.text_entries[i].in_use = buffer_read_i32(buf);
    }
    buffer_read_raw(buf, data.text_data, MAX_TEXT_DATA);
}
function load_text(filename: string, localizable: number, buf_data: Uint8Array) {
    let buf: buffer = new buffer();
    let filesize: number = io_read_file_into_buffer(filename, localizable, buf_data, BUFFER_SIZE);
    if (filesize < MIN_TEXT_SIZE || filesize > MAX_TEXT_SIZE) {
        return 0;
    }
    buffer_init(buf, buf_data, filesize);
    parse_text(buf);
    return 1;
}
function get_message_text(offset: number): Uint8Array {
    if (!offset) {
        return null;
    }
    return data.message_data.subarray(offset);
}
function parse_message(buf: buffer) {
    buffer_skip(buf, 24);
    for (let i: number = 0; i < MAX_MESSAGE_ENTRIES; i++) {
        let m: lang_message = data.message_entries[i];
        m.type = buffer_read_i16(buf);
        m.message_type = buffer_read_i16(buf);
        buffer_skip(buf, 2);
        m.x = buffer_read_i16(buf);
        m.y = buffer_read_i16(buf);
        m.width_blocks = buffer_read_i16(buf);
        m.height_blocks = buffer_read_i16(buf);
        m.image.id = buffer_read_i16(buf);
        m.image.x = buffer_read_i16(buf);
        m.image.y = buffer_read_i16(buf);
        buffer_skip(buf, 6);
        m.title.x = buffer_read_i16(buf);
        m.title.y = buffer_read_i16(buf);
        m.subtitle.x = buffer_read_i16(buf);
        m.subtitle.y = buffer_read_i16(buf);
        buffer_skip(buf, 4);
        m.video.x = buffer_read_i16(buf);
        m.video.y = buffer_read_i16(buf);
        buffer_skip(buf, 14);
        m.urgent = buffer_read_i32(buf);
        m.video.text = get_message_text(buffer_read_i32(buf));
        buffer_skip(buf, 4);
        m.title.text = get_message_text(buffer_read_i32(buf));
        m.subtitle.text = get_message_text(buffer_read_i32(buf));
        m.content.text = get_message_text(buffer_read_i32(buf));
    }
    buffer_read_raw(buf, data.message_data, MAX_MESSAGE_DATA);
}
function load_message(filename: string, localizable: number, data_buffer: Uint8Array) {
    let buf: buffer = new buffer();
    let filesize: number = io_read_file_into_buffer(filename, localizable, data_buffer, BUFFER_SIZE);
    if (filesize < MIN_MESSAGE_SIZE || filesize > MAX_MESSAGE_SIZE) {
        return 0;
    }
    buffer_init(buf, data_buffer, filesize);
    parse_message(buf);
    return 1;
}
function load_files(text_filename: string, message_filename: string, localizable: number) {
    let buf: Uint8Array = malloc(BUFFER_SIZE);
    if (!buf) {
        return 0;
    }
    let success: number = load_text(text_filename, localizable, buf) && load_message(message_filename, localizable, buf);
    free(buf);
    return success;
}
export function lang_load(is_editor: number) {
    if (is_editor) {
        return load_files(FILE_EDITOR_TEXT_RUS, FILE_EDITOR_MM_RUS, MAY_BE_LOCALIZED) ||
            load_files(FILE_EDITOR_TEXT_ENG, FILE_EDITOR_MM_ENG, MAY_BE_LOCALIZED);
    }
    return load_files(FILE_TEXT_ENG, FILE_MM_ENG, MUST_BE_LOCALIZED) ||
        load_files(FILE_TEXT_RUS, FILE_MM_RUS, MUST_BE_LOCALIZED) ||
        load_files(FILE_TEXT_ENG, FILE_MM_ENG, NOT_LOCALIZED) ||
        load_files(FILE_TEXT_RUS, FILE_MM_RUS, NOT_LOCALIZED);
}
export function lang_get_string(group: number, index: number) {
    let str: number = data.text_entries[group].offset;
    let prev: number = 0;
    const SPACE = 0x20;
    while (index > 0 && str < data.text_data.length) {
        const c = data.text_data[str];
        if (!c && (prev >= SPACE || prev == 0)) {
            --index;
        }
        prev = c;
        ++str;
    }
    while (str < data.text_data.length && data.text_data[str] < SPACE) {
        ++str;
    }
    let end: number = str;
    while (end < data.text_data.length && data.text_data[end]) {
        ++end;
    }
    return textDecodeUTF8(new Uint8Array<ArrayBuffer>(data.text_data.buffer as ArrayBuffer,
        data.text_data.byteOffset + str, end - str));
}
export function lang_get_message(id: number) {
    return data.message_entries[id];
}
