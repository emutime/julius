import { StructView } from '../../ext/crt';
import { resource_type } from 'game/resource';
import { city_data } from './data_private';
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import RESOURCE_MAX_FOOD = resource_type.RESOURCE_MAX_FOOD;
// ADR-009: house_demands(100B) 内嵌 missing(60B)/requiring(24B) 为 packed StructView。
class missing extends StructView {
    declare public well: number;
    declare public fountain: number;
    declare public entertainment: number;
    declare public more_entertainment: number;
    declare public education: number;
    declare public more_education: number;
    declare public religion: number;
    declare public second_religion: number;
    declare public third_religion: number;
    declare public barber: number;
    declare public bathhouse: number;
    declare public clinic: number;
    declare public hospital: number;
    declare public food: number;
    declare public second_wine: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(60);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 60);
        this.defineScalars({
            well: { offset: 0, kind: 'i32' },
            fountain: { offset: 4, kind: 'i32' },
            entertainment: { offset: 8, kind: 'i32' },
            more_entertainment: { offset: 12, kind: 'i32' },
            education: { offset: 16, kind: 'i32' },
            more_education: { offset: 20, kind: 'i32' },
            religion: { offset: 24, kind: 'i32' },
            second_religion: { offset: 28, kind: 'i32' },
            third_religion: { offset: 32, kind: 'i32' },
            barber: { offset: 36, kind: 'i32' },
            bathhouse: { offset: 40, kind: 'i32' },
            clinic: { offset: 44, kind: 'i32' },
            hospital: { offset: 48, kind: 'i32' },
            food: { offset: 52, kind: 'i32' },
            second_wine: { offset: 56, kind: 'i32' },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.well = args[start]; }
        if (args.length >= start + 2) { this.fountain = args[start + 1]; }
        if (args.length >= start + 3) { this.entertainment = args[start + 2]; }
        if (args.length >= start + 4) { this.more_entertainment = args[start + 3]; }
        if (args.length >= start + 5) { this.education = args[start + 4]; }
        if (args.length >= start + 6) { this.more_education = args[start + 5]; }
        if (args.length >= start + 7) { this.religion = args[start + 6]; }
        if (args.length >= start + 8) { this.second_religion = args[start + 7]; }
        if (args.length >= start + 9) { this.third_religion = args[start + 8]; }
        if (args.length >= start + 10) { this.barber = args[start + 9]; }
        if (args.length >= start + 11) { this.bathhouse = args[start + 10]; }
        if (args.length >= start + 12) { this.clinic = args[start + 11]; }
        if (args.length >= start + 13) { this.hospital = args[start + 12]; }
        if (args.length >= start + 14) { this.food = args[start + 13]; }
        if (args.length >= start + 15) { this.second_wine = args[start + 14]; }
    }
}
class requiring extends StructView {
    declare public school: number;
    declare public library: number;
    declare public barber: number;
    declare public bathhouse: number;
    declare public clinic: number;
    declare public religion: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(24);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 24);
        this.defineScalars({
            school: { offset: 0, kind: 'i32' },
            library: { offset: 4, kind: 'i32' },
            barber: { offset: 8, kind: 'i32' },
            bathhouse: { offset: 12, kind: 'i32' },
            clinic: { offset: 16, kind: 'i32' },
            religion: { offset: 20, kind: 'i32' },
        });
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1) { this.school = args[start]; }
        if (args.length >= start + 2) { this.library = args[start + 1]; }
        if (args.length >= start + 3) { this.barber = args[start + 2]; }
        if (args.length >= start + 4) { this.bathhouse = args[start + 3]; }
        if (args.length >= start + 5) { this.clinic = args[start + 4]; }
        if (args.length >= start + 6) { this.religion = args[start + 5]; }
    }
}
export class house_demands extends StructView {
    declare public missing: missing;
    declare public requiring: requiring;
    declare public health: number;
    declare public religion: number;
    declare public education: number;
    declare public entertainment: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(100);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 100);
        this.defineScalars({
            health: { offset: 84, kind: 'i32' },
            religion: { offset: 88, kind: 'i32' },
            education: { offset: 92, kind: 'i32' },
            entertainment: { offset: 96, kind: 'i32' },
        });
        this.missing = new missing(store, base + 0);
        this.requiring = new requiring(store, base + 60);
        const start: number = shared ? 2 : 0;
        if (args.length >= start + 1 && args[start]) {
            const src: any = args[start];
            this.missing.well = src.well ?? 0;
            this.missing.fountain = src.fountain ?? 0;
            this.missing.entertainment = src.entertainment ?? 0;
            this.missing.more_entertainment = src.more_entertainment ?? 0;
            this.missing.education = src.education ?? 0;
            this.missing.more_education = src.more_education ?? 0;
            this.missing.religion = src.religion ?? 0;
            this.missing.second_religion = src.second_religion ?? 0;
            this.missing.third_religion = src.third_religion ?? 0;
            this.missing.barber = src.barber ?? 0;
            this.missing.bathhouse = src.bathhouse ?? 0;
            this.missing.clinic = src.clinic ?? 0;
            this.missing.hospital = src.hospital ?? 0;
            this.missing.food = src.food ?? 0;
            this.missing.second_wine = src.second_wine ?? 0;
        }
        if (args.length >= start + 2 && args[start + 1]) {
            const src: any = args[start + 1];
            this.requiring.school = src.school ?? 0;
            this.requiring.library = src.library ?? 0;
            this.requiring.barber = src.barber ?? 0;
            this.requiring.bathhouse = src.bathhouse ?? 0;
            this.requiring.clinic = src.clinic ?? 0;
            this.requiring.religion = src.religion ?? 0;
        }
        if (args.length >= start + 3) { this.health = args[start + 2]; }
        if (args.length >= start + 4) { this.religion = args[start + 3]; }
        if (args.length >= start + 5) { this.education = args[start + 4]; }
        if (args.length >= start + 6) { this.entertainment = args[start + 5]; }
    }
}
export function city_houses_reset_demands() {
    city_data.houses.missing.fountain = 0;
    city_data.houses.missing.well = 0;
    city_data.houses.missing.entertainment = 0;
    city_data.houses.missing.more_entertainment = 0;
    city_data.houses.missing.education = 0;
    city_data.houses.missing.more_education = 0;
    city_data.houses.missing.religion = 0;
    city_data.houses.missing.second_religion = 0;
    city_data.houses.missing.third_religion = 0;
    city_data.houses.missing.barber = 0;
    city_data.houses.missing.bathhouse = 0;
    city_data.houses.missing.clinic = 0;
    city_data.houses.missing.hospital = 0;
    city_data.houses.missing.food = 0;
    city_data.houses.requiring.school = 0;
    city_data.houses.requiring.library = 0;
    city_data.houses.requiring.barber = 0;
    city_data.houses.requiring.bathhouse = 0;
    city_data.houses.requiring.clinic = 0;
    city_data.houses.requiring.religion = 0;
}
export function city_houses_demands() {
    return city_data.houses;
}
export function city_houses_calculate_culture_demands() {
    city_data.houses.health = 0;
    let max: number = 0;
    if (city_data.houses.missing.bathhouse > max) {
        city_data.houses.health = 1;
        max = city_data.houses.missing.bathhouse;
    }
    if (city_data.houses.missing.barber > max) {
        city_data.houses.health = 2;
        max = city_data.houses.missing.barber;
    }
    if (city_data.houses.missing.clinic > max) {
        city_data.houses.health = 3;
        max = city_data.houses.missing.clinic;
    }
    if (city_data.houses.missing.hospital > max) {
        city_data.houses.health = 4;
    }
    city_data.houses.education = 0;
    if (city_data.houses.missing.more_education > city_data.houses.missing.education) {
        city_data.houses.education = 1;
    } else if (city_data.houses.missing.more_education < city_data.houses.missing.education) {
        city_data.houses.education = 2;
    } else if (city_data.houses.missing.more_education || city_data.houses.missing.education) {
        city_data.houses.education = 3;
    }
    city_data.houses.entertainment = 0;
    if (city_data.houses.missing.entertainment > city_data.houses.missing.more_entertainment) {
        city_data.houses.entertainment = 1;
    } else if (city_data.houses.missing.more_entertainment) {
        city_data.houses.entertainment = 2;
    }
    city_data.houses.religion = 0;
    max = 0;
    if (city_data.houses.missing.religion > max) {
        city_data.houses.religion = 1;
        max = city_data.houses.missing.religion;
    }
    if (city_data.houses.missing.second_religion > max) {
        city_data.houses.religion = 2;
        max = city_data.houses.missing.second_religion;
    }
    if (city_data.houses.missing.third_religion > max) {
        city_data.houses.religion = 3;
    }
}
