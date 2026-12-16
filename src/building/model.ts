export const TMP_BUFFER_SIZE = 100000;
export const NUM_BUILDINGS = 130;
export const NUM_HOUSES = 20;
import { building_type, house_level } from 'building/type';
import { localized } from 'core/dir';
import { io_read_file_into_buffer } from 'core/io';
import { log_error, log_info } from 'core/log';
import { string_length, string_to_int } from 'core/string';
import { free, malloc, memset, PtrBuffer, StructView } from '../../ext/crt';
import NOT_LOCALIZED = localized.NOT_LOCALIZED;

// ADR-009: C struct model_building { int cost; int desirability_value; int desirability_step;
// int desirability_step_size; int desirability_range; int laborers; } = 6*4 = 24B packed。
const MODEL_BUILDING_SIZE: number = 24;
export class model_building extends StructView {
    declare public cost: number;
    declare public desirability_value: number;
    declare public desirability_step: number;
    declare public desirability_step_size: number;
    declare public desirability_range: number;
    declare public laborers: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(MODEL_BUILDING_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, MODEL_BUILDING_SIZE);
        this.defineScalars({
            cost: { offset: 0, kind: 'i32' },
            desirability_value: { offset: 4, kind: 'i32' },
            desirability_step: { offset: 8, kind: 'i32' },
            desirability_step_size: { offset: 12, kind: 'i32' },
            desirability_range: { offset: 16, kind: 'i32' },
            laborers: { offset: 20, kind: 'i32' },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.cost = args[start]; }
        if (args.length >= start + 2) { this.desirability_value = args[start + 1]; }
        if (args.length >= start + 3) { this.desirability_step = args[start + 2]; }
        if (args.length >= start + 4) { this.desirability_step_size = args[start + 3]; }
        if (args.length >= start + 5) { this.desirability_range = args[start + 4]; }
        if (args.length >= start + 6) { this.laborers = args[start + 5]; }
    }
}
// ADR-009: C struct model_house { int devolve_desirability; int evolve_desirability; int entertainment;
// int water; int religion; int education; int barber; int bathhouse; int health; int food_types;
// int pottery; int oil; int furniture; int wine; int prosperity; int max_people; int tax_multiplier; }
// = 17*4 = 68B packed。
const MODEL_HOUSE_SIZE: number = 68;
export class model_house extends StructView {
    declare public devolve_desirability: number;
    declare public evolve_desirability: number;
    declare public entertainment: number;
    declare public water: number;
    declare public religion: number;
    declare public education: number;
    declare public barber: number;
    declare public bathhouse: number;
    declare public health: number;
    declare public food_types: number;
    declare public pottery: number;
    declare public oil: number;
    declare public furniture: number;
    declare public wine: number;
    declare public prosperity: number;
    declare public max_people: number;
    declare public tax_multiplier: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(MODEL_HOUSE_SIZE);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, MODEL_HOUSE_SIZE);
        this.defineScalars({
            devolve_desirability: { offset: 0, kind: 'i32' },
            evolve_desirability: { offset: 4, kind: 'i32' },
            entertainment: { offset: 8, kind: 'i32' },
            water: { offset: 12, kind: 'i32' },
            religion: { offset: 16, kind: 'i32' },
            education: { offset: 20, kind: 'i32' },
            barber: { offset: 24, kind: 'i32' },
            bathhouse: { offset: 28, kind: 'i32' },
            health: { offset: 32, kind: 'i32' },
            food_types: { offset: 36, kind: 'i32' },
            pottery: { offset: 40, kind: 'i32' },
            oil: { offset: 44, kind: 'i32' },
            furniture: { offset: 48, kind: 'i32' },
            wine: { offset: 52, kind: 'i32' },
            prosperity: { offset: 56, kind: 'i32' },
            max_people: { offset: 60, kind: 'i32' },
            tax_multiplier: { offset: 64, kind: 'i32' },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.devolve_desirability = args[start]; }
        if (args.length >= start + 2) { this.evolve_desirability = args[start + 1]; }
        if (args.length >= start + 3) { this.entertainment = args[start + 2]; }
        if (args.length >= start + 4) { this.water = args[start + 3]; }
        if (args.length >= start + 5) { this.religion = args[start + 4]; }
        if (args.length >= start + 6) { this.education = args[start + 5]; }
        if (args.length >= start + 7) { this.barber = args[start + 6]; }
        if (args.length >= start + 8) { this.bathhouse = args[start + 7]; }
        if (args.length >= start + 9) { this.health = args[start + 8]; }
        if (args.length >= start + 10) { this.food_types = args[start + 9]; }
        if (args.length >= start + 11) { this.pottery = args[start + 10]; }
        if (args.length >= start + 12) { this.oil = args[start + 11]; }
        if (args.length >= start + 13) { this.furniture = args[start + 12]; }
        if (args.length >= start + 14) { this.wine = args[start + 13]; }
        if (args.length >= start + 15) { this.prosperity = args[start + 14]; }
        if (args.length >= start + 16) { this.max_people = args[start + 15]; }
        if (args.length >= start + 17) { this.tax_multiplier = args[start + 16]; }
    }
}

let ALL_BUILDINGS = new Uint8Array(['A'.charCodeAt(0), 'L'.charCodeAt(0), 'L'.charCodeAt(0), ' '.charCodeAt(0), 'B'.charCodeAt(0), 'U'.charCodeAt(0), 'I'.charCodeAt(0), 'L'.charCodeAt(0), 'D'.charCodeAt(0), 'I'.charCodeAt(0), 'N'.charCodeAt(0), 'G'.charCodeAt(0), 'S'.charCodeAt(0), 0]);
let ALL_HOUSES = new Uint8Array(['A'.charCodeAt(0), 'L'.charCodeAt(0), 'L'.charCodeAt(0), ' '.charCodeAt(0), 'H'.charCodeAt(0), 'O'.charCodeAt(0), 'U'.charCodeAt(0), 'S'.charCodeAt(0), 'E'.charCodeAt(0), 'S'.charCodeAt(0), 0]);
// ADR-009: 静态结构数组单一连续 backing store，各元素为共享视图，天然零初始化。
const BUILDINGS_STORE: ArrayBuffer = new ArrayBuffer(NUM_BUILDINGS * MODEL_BUILDING_SIZE);
let buildings: model_building[] = new Array(NUM_BUILDINGS).fill(null).map((_: any, i: number) => new model_building(BUILDINGS_STORE, i * MODEL_BUILDING_SIZE));
const HOUSES_STORE: ArrayBuffer = new ArrayBuffer(NUM_HOUSES * MODEL_HOUSE_SIZE);
let houses: model_house[] = new Array(NUM_HOUSES).fill(null).map((_: any, i: number) => new model_house(HOUSES_STORE, i * MODEL_HOUSE_SIZE));
function strings_equal(a: Uint8Array, b: Uint8Array, len: number) {
    for (let i: number = 0; i < len; i++) {
        if (a[i] != b[i]) {
            return 0;
        }
    }
    return 1;
}
function index_of_string(haystack: Uint8Array, needle: Uint8Array, haystack_length: number) {
    let needle_length: number = string_length(needle);
    for (let i: number = 0; i < haystack_length; i++) {
        if (haystack[i] == needle[0] && strings_equal(haystack.subarray(i), needle, needle_length)) {
            return i + 1;
        }
    }
    return 0;
}
function index_of(haystack: PtrBuffer, needle: number, haystack_length: number) {
    const buffer = new Uint8Array(haystack.buffer.buffer, haystack.offset)
    for (let i: number = 0; i < haystack_length; i++) {
        if (buffer[i] == needle) {
            return i + 1;
        }
    }
    return 0;
}
function skip_non_digits(str: PtrBuffer) {
    let safeguard: number = 0;
    const charCode0 = '0'.charCodeAt(0);
    const charCode9 = '9'.charCodeAt(0);
    const charCodeHyphen = '-'.charCodeAt(0);
    while (1) {
        safeguard++;
        if (safeguard >= 1000) {
            break;
        }
        const charCodeStr = str.get();
        if ((charCodeStr >= charCode0 && charCodeStr <= charCode9) || charCodeStr == charCodeHyphen) {
            break;
        }
        str.inc();
    }
    return str;
}
function get_value(ptrBuffer: PtrBuffer, end_ptr: number) {
    skip_non_digits(ptrBuffer);
    const value = string_to_int(ptrBuffer);
    const offset = index_of(ptrBuffer, ','.charCodeAt(0), end_ptr - ptrBuffer.offset);
    ptrBuffer.inc(offset);
    return value;
}
export function model_load() {
    let buffer = malloc(TMP_BUFFER_SIZE);
    if (!buffer) {
        log_error("No memory for model", 0, 0);
        return 0;
    }
    memset(buffer, 0, TMP_BUFFER_SIZE);
    let filesize: number = io_read_file_into_buffer("c3_model.txt", NOT_LOCALIZED, buffer, TMP_BUFFER_SIZE);
    if (filesize == 0) {
        log_error("No c3_model.txt file", 0, 0);
        free(buffer);
        return 0;
    }
    let num_lines: number = 0;
    let guard: number = 200;
    let brace_index: number;
    let ptr = new PtrBuffer(buffer, index_of_string(buffer, ALL_BUILDINGS, filesize));
    do {
        guard--;
        brace_index = index_of(ptr, '{'.charCodeAt(0), filesize);
        if (brace_index) {
            ptr.inc(brace_index);
            num_lines++;
        }
    } while (brace_index && guard > 0)
    if (num_lines != NUM_BUILDINGS + NUM_HOUSES) {
        log_error("Model has incorrect no of lines ", 0, num_lines + 1);
        free(buffer);
        return 0;
    }
    let dummy: number;
    ptr = new PtrBuffer(buffer, index_of_string(buffer, ALL_BUILDINGS, filesize));
    let end_ptr: number = filesize;
    for (let i: number = 0; i < NUM_BUILDINGS; i++) {
        ptr.inc(index_of(ptr, '{'.charCodeAt(0), filesize));
        buildings[i].cost = get_value(ptr, end_ptr);
        buildings[i].desirability_value = get_value(ptr, end_ptr);
        buildings[i].desirability_step = get_value(ptr, end_ptr);
        buildings[i].desirability_step_size = get_value(ptr, end_ptr);
        buildings[i].desirability_range = get_value(ptr, end_ptr);
        buildings[i].laborers = get_value(ptr, end_ptr);
        dummy = get_value(ptr, end_ptr);
        dummy = get_value(ptr, end_ptr);
    }
    ptr = new PtrBuffer(buffer, index_of_string(buffer, ALL_HOUSES, filesize));
    for (let i: number = 0; i < NUM_HOUSES; i++) {
        ptr.inc(index_of(ptr, '{'.charCodeAt(0), filesize));
        houses[i].devolve_desirability = get_value(ptr, end_ptr);
        houses[i].evolve_desirability = get_value(ptr, end_ptr);
        houses[i].entertainment = get_value(ptr, end_ptr);
        houses[i].water = get_value(ptr, end_ptr);
        houses[i].religion = get_value(ptr, end_ptr);
        houses[i].education = get_value(ptr, end_ptr);
        dummy = get_value(ptr, end_ptr);
        houses[i].barber = get_value(ptr, end_ptr);
        houses[i].bathhouse = get_value(ptr, end_ptr);
        houses[i].health = get_value(ptr, end_ptr);
        houses[i].food_types = get_value(ptr, end_ptr);
        houses[i].pottery = get_value(ptr, end_ptr);
        houses[i].oil = get_value(ptr, end_ptr);
        houses[i].furniture = get_value(ptr, end_ptr);
        houses[i].wine = get_value(ptr, end_ptr);
        dummy = get_value(ptr, end_ptr);
        dummy = get_value(ptr, end_ptr);
        houses[i].prosperity = get_value(ptr, end_ptr);
        houses[i].max_people = get_value(ptr, end_ptr);
        houses[i].tax_multiplier = get_value(ptr, end_ptr);
    }
    log_info("Model loaded", 0, 0);
    free(buffer);
    return 1;
}
export function model_get_building(type: building_type) {
    return buildings[type];
}
export function model_get_house(level: house_level) {
    return houses[level];
}
