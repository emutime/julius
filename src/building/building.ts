export const MAX_BUILDINGS = 2000;
import { building_state_load_from_buffer, building_state_save_to_buffer } from 'building/building_state';
import { building_properties, building_properties_for_type } from 'building/properties';
import { building_storage_delete } from 'building/storage';
import { building_state, building_type } from 'building/type';
import { city_buildings_remove_barracks, city_buildings_remove_distribution_center, city_buildings_remove_dock, city_buildings_remove_hippodrome, city_buildings_remove_senate, city_buildings_unknown_value } from 'city/buildings';
import { city_population_remove_home_removed } from 'city/population';
import { city_warning_show, warning_type } from 'city/warning';
import { buffer, buffer_read_i32, buffer_skip, buffer_write_i32 } from 'core/buffer';
import { formation_legion_delete_for_fort } from 'figure/formation_legion';
import { resource_type, workshop_type } from 'game/resource';
import { game_undo_contains_building } from 'game/undo';
import { map_building_tiles_remove } from 'map/building_tiles';
import { map_desirability_get_max } from 'map/desirability';
import { map_elevation_at } from 'map/elevation';
import { GRID, map_grid_offset } from 'map/grid';
import { map_random_get } from 'map/random';
import { map_routing_update_land } from 'map/routing_terrain';
import { map_terrain_is_adjacent_to_water, terrain } from 'map/terrain';
import { map_tiles_update_all_aqueducts, map_tiles_update_all_roads, map_tiles_update_all_walls } from 'map/tiles';
import { memset, memcpy, StructView } from '../../ext/crt';
import BUILDING_HOUSE_VACANT_LOT = building_type.BUILDING_HOUSE_VACANT_LOT;
import BUILDING_HOUSE_SMALL_TENT = building_type.BUILDING_HOUSE_SMALL_TENT;
import BUILDING_HOUSE_MEDIUM_INSULA = building_type.BUILDING_HOUSE_MEDIUM_INSULA;
import BUILDING_HOUSE_LARGE_INSULA = building_type.BUILDING_HOUSE_LARGE_INSULA;
import BUILDING_HOUSE_MEDIUM_VILLA = building_type.BUILDING_HOUSE_MEDIUM_VILLA;
import BUILDING_HOUSE_LARGE_VILLA = building_type.BUILDING_HOUSE_LARGE_VILLA;
import BUILDING_HOUSE_MEDIUM_PALACE = building_type.BUILDING_HOUSE_MEDIUM_PALACE;
import BUILDING_HOUSE_LARGE_PALACE = building_type.BUILDING_HOUSE_LARGE_PALACE;
import BUILDING_HOUSE_LUXURY_PALACE = building_type.BUILDING_HOUSE_LUXURY_PALACE;
import BUILDING_HIPPODROME = building_type.BUILDING_HIPPODROME;
import BUILDING_FORT_LEGIONARIES = building_type.BUILDING_FORT_LEGIONARIES;
import BUILDING_FORT_JAVELIN = building_type.BUILDING_FORT_JAVELIN;
import BUILDING_FORT_MOUNTED = building_type.BUILDING_FORT_MOUNTED;
import BUILDING_DISTRIBUTION_CENTER_UNUSED = building_type.BUILDING_DISTRIBUTION_CENTER_UNUSED;
import BUILDING_FORT = building_type.BUILDING_FORT;
import BUILDING_GATEHOUSE = building_type.BUILDING_GATEHOUSE;
import BUILDING_TOWER = building_type.BUILDING_TOWER;
import BUILDING_GRANARY = building_type.BUILDING_GRANARY;
import BUILDING_DOCK = building_type.BUILDING_DOCK;
import BUILDING_SENATE = building_type.BUILDING_SENATE;
import BUILDING_RESERVOIR = building_type.BUILDING_RESERVOIR;
import BUILDING_BARRACKS = building_type.BUILDING_BARRACKS;
import BUILDING_WHEAT_FARM = building_type.BUILDING_WHEAT_FARM;
import BUILDING_VEGETABLE_FARM = building_type.BUILDING_VEGETABLE_FARM;
import BUILDING_FRUIT_FARM = building_type.BUILDING_FRUIT_FARM;
import BUILDING_OLIVE_FARM = building_type.BUILDING_OLIVE_FARM;
import BUILDING_VINES_FARM = building_type.BUILDING_VINES_FARM;
import BUILDING_PIG_FARM = building_type.BUILDING_PIG_FARM;
import BUILDING_MARBLE_QUARRY = building_type.BUILDING_MARBLE_QUARRY;
import BUILDING_IRON_MINE = building_type.BUILDING_IRON_MINE;
import BUILDING_TIMBER_YARD = building_type.BUILDING_TIMBER_YARD;
import BUILDING_CLAY_PIT = building_type.BUILDING_CLAY_PIT;
import BUILDING_WINE_WORKSHOP = building_type.BUILDING_WINE_WORKSHOP;
import BUILDING_OIL_WORKSHOP = building_type.BUILDING_OIL_WORKSHOP;
import BUILDING_WEAPONS_WORKSHOP = building_type.BUILDING_WEAPONS_WORKSHOP;
import BUILDING_FURNITURE_WORKSHOP = building_type.BUILDING_FURNITURE_WORKSHOP;
import BUILDING_POTTERY_WORKSHOP = building_type.BUILDING_POTTERY_WORKSHOP;
import BUILDING_STATE_UNUSED = building_state.BUILDING_STATE_UNUSED;
import BUILDING_STATE_IN_USE = building_state.BUILDING_STATE_IN_USE;
import BUILDING_STATE_UNDO = building_state.BUILDING_STATE_UNDO;
import BUILDING_STATE_CREATED = building_state.BUILDING_STATE_CREATED;
import BUILDING_STATE_RUBBLE = building_state.BUILDING_STATE_RUBBLE;
import BUILDING_STATE_DELETED_BY_GAME = building_state.BUILDING_STATE_DELETED_BY_GAME;
import BUILDING_STATE_DELETED_BY_PLAYER = building_state.BUILDING_STATE_DELETED_BY_PLAYER;;
// ADR-009: struct/union 以共享 backing buffer + 类型化 get/set 表示。
// 布局: packed（不含 padding）、little-endian，偏移对照 building.h。
const BUILDING_SIZE: number = 127;
const SUBTYPE_OFFSET: number = 16;
const DATA_OFFSET: number = 72;
const DATA_SIZE: number = 43;
const SENTIMENT_OFFSET: number = 125;

// union subtype: 6 个 short 共享 2 字节，偏移均为 0。
class subtype extends StructView {
    declare house_level: number;
    declare warehouse_resource_id: number;
    declare workshop_type: number;
    declare orientation: number;
    declare fort_figure_type: number;
    declare native_meeting_center_id: number;
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 2);
        this.defineScalars({
            house_level: { offset: 0, kind: 'i16' },
            warehouse_resource_id: { offset: 0, kind: 'i16' },
            workshop_type: { offset: 0, kind: 'i16' },
            orientation: { offset: 0, kind: 'i16' },
            fort_figure_type: { offset: 0, kind: 'i16' },
            native_meeting_center_id: { offset: 0, kind: 'i16' },
        });
    }
}

// data union member: dock（与兄弟成员共享 data backing 的 offset 0）
class dock extends StructView {
    declare queued_docker_id: number;
    declare num_ships: number;
    declare orientation: number;
    declare trade_ship_id: number;
    declare docker_ids: number[];
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 12);
        this.defineScalars({
            queued_docker_id: { offset: 0, kind: 'i16' },
            num_ships: { offset: 2, kind: 'u8' },
            orientation: { offset: 3, kind: 'i8' },
            trade_ship_id: { offset: 10, kind: 'i16' },
        });
        this.defineArrays({
            docker_ids: { offset: 4, kind: 'i16', length: 3 },
        });
    }
}

// data union member: market（与兄弟成员共享 data backing 的 offset 0）
class market extends StructView {
    declare pottery_demand: number;
    declare furniture_demand: number;
    declare oil_demand: number;
    declare wine_demand: number;
    declare fetch_inventory_id: number;
    declare inventory: number[];
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 25);
        this.defineScalars({
            pottery_demand: { offset: 16, kind: 'i16' },
            furniture_demand: { offset: 18, kind: 'i16' },
            oil_demand: { offset: 20, kind: 'i16' },
            wine_demand: { offset: 22, kind: 'i16' },
            fetch_inventory_id: { offset: 24, kind: 'u8' },
        });
        this.defineArrays({
            inventory: { offset: 0, kind: 'i16', length: 8 },
        });
    }
}

// data union member: granary（与兄弟成员共享 data backing 的 offset 0）
class granary extends StructView {
    declare resource_stored: number[];
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 32);
        this.defineArrays({
            resource_stored: { offset: 0, kind: 'i16', length: 16 },
        });
    }
}

// data union member: industry（与兄弟成员共享 data backing 的 offset 0）
class industry extends StructView {
    declare progress: number;
    declare blessing_days_left: number;
    declare curse_days_left: number;
    declare has_raw_materials: number;
    declare has_fish: number;
    declare orientation: number;
    declare fishing_boat_id: number;
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 9);
        this.defineScalars({
            progress: { offset: 0, kind: 'i16' },
            blessing_days_left: { offset: 2, kind: 'u8' },
            curse_days_left: { offset: 3, kind: 'u8' },
            has_raw_materials: { offset: 4, kind: 'u8' },
            has_fish: { offset: 5, kind: 'u8' },
            orientation: { offset: 6, kind: 'u8' },
            fishing_boat_id: { offset: 7, kind: 'i16' },
        });
    }
}

// data union member: entertainment（与兄弟成员共享 data backing 的 offset 0）
class entertainment extends StructView {
    declare num_shows: number;
    declare days1: number;
    declare days2: number;
    declare play: number;
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 4);
        this.defineScalars({
            num_shows: { offset: 0, kind: 'u8' },
            days1: { offset: 1, kind: 'u8' },
            days2: { offset: 2, kind: 'u8' },
            play: { offset: 3, kind: 'u8' },
        });
    }
}

// data union member: house（与兄弟成员共享 data backing 的 offset 0）
class house extends StructView {
    declare inventory: number[];
    declare theater: number;
    declare amphitheater_actor: number;
    declare amphitheater_gladiator: number;
    declare colosseum_gladiator: number;
    declare colosseum_lion: number;
    declare hippodrome: number;
    declare school: number;
    declare library: number;
    declare academy: number;
    declare barber: number;
    declare clinic: number;
    declare bathhouse: number;
    declare hospital: number;
    declare temple_ceres: number;
    declare temple_neptune: number;
    declare temple_mercury: number;
    declare temple_mars: number;
    declare temple_venus: number;
    declare no_space_to_expand: number;
    declare num_foods: number;
    declare entertainment: number;
    declare education: number;
    declare health: number;
    declare num_gods: number;
    declare devolve_delay: number;
    declare evolve_text_id: number;
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 43);
        this.defineScalars({
            theater: { offset: 16, kind: 'u8' },
            amphitheater_actor: { offset: 17, kind: 'u8' },
            amphitheater_gladiator: { offset: 18, kind: 'u8' },
            colosseum_gladiator: { offset: 19, kind: 'u8' },
            colosseum_lion: { offset: 20, kind: 'u8' },
            hippodrome: { offset: 21, kind: 'u8' },
            school: { offset: 22, kind: 'u8' },
            library: { offset: 23, kind: 'u8' },
            academy: { offset: 24, kind: 'u8' },
            barber: { offset: 25, kind: 'u8' },
            clinic: { offset: 26, kind: 'u8' },
            bathhouse: { offset: 27, kind: 'u8' },
            hospital: { offset: 28, kind: 'u8' },
            temple_ceres: { offset: 29, kind: 'u8' },
            temple_neptune: { offset: 30, kind: 'u8' },
            temple_mercury: { offset: 31, kind: 'u8' },
            temple_mars: { offset: 32, kind: 'u8' },
            temple_venus: { offset: 33, kind: 'u8' },
            no_space_to_expand: { offset: 34, kind: 'u8' },
            num_foods: { offset: 35, kind: 'u8' },
            entertainment: { offset: 36, kind: 'u8' },
            education: { offset: 37, kind: 'u8' },
            health: { offset: 38, kind: 'u8' },
            num_gods: { offset: 39, kind: 'u8' },
            devolve_delay: { offset: 40, kind: 'u8' },
            evolve_text_id: { offset: 41, kind: 'i16' },
        });
        this.defineArrays({
            inventory: { offset: 0, kind: 'i16', length: 8 },
        });
    }
}

// union data: 6 个成员结构体共享同一 43 字节区间，各自从 offset 0 解释。
class data extends StructView {
    declare dock: dock;
    declare market: market;
    declare granary: granary;
    declare industry: industry;
    declare entertainment: entertainment;
    declare house: house;
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, DATA_SIZE);
        this.dock = new dock(buffer, byteOffset);
        this.market = new market(buffer, byteOffset);
        this.granary = new granary(buffer, byteOffset);
        this.industry = new industry(buffer, byteOffset);
        this.entertainment = new entertainment(buffer, byteOffset);
        this.house = new house(buffer, byteOffset);
    }
}

// union sentiment: 2 个 signed char 共享 1 字节。
class sentiment extends StructView {
    declare house_happiness: number;
    declare native_anger: number;
    public constructor(buffer: ArrayBufferLike, byteOffset: number) {
        super(buffer, byteOffset, 1);
        this.defineScalars({
            house_happiness: { offset: 0, kind: 'i8' },
            native_anger: { offset: 0, kind: 'i8' },
        });
    }
}

export class building extends StructView {
    declare id: number;
    declare state: number;
    declare faction_id: number;
    declare unknown_value: number;
    declare size: number;
    declare house_is_merged: number;
    declare house_size: number;
    declare x: number;
    declare y: number;
    declare grid_offset: number;
    declare type: number;
    declare road_network_id: number;
    declare created_sequence: number;
    declare houses_covered: number;
    declare percentage_houses_covered: number;
    declare house_population: number;
    declare house_population_room: number;
    declare distance_from_entry: number;
    declare house_highest_population: number;
    declare house_unreachable_ticks: number;
    declare road_access_x: number;
    declare road_access_y: number;
    declare figure_id: number;
    declare figure_id2: number;
    declare immigrant_figure_id: number;
    declare figure_id4: number;
    declare figure_spawn_delay: number;
    declare figure_roam_direction: number;
    declare has_water_access: number;
    declare prev_part_building_id: number;
    declare next_part_building_id: number;
    declare loads_stored: number;
    declare has_well_access: number;
    declare num_workers: number;
    declare labor_category: number;
    declare output_resource_id: number;
    declare has_road_access: number;
    declare house_criminal_active: number;
    declare damage_risk: number;
    declare fire_risk: number;
    declare fire_duration: number;
    declare fire_proof: number;
    declare house_figure_generation_delay: number;
    declare house_tax_coverage: number;
    declare formation_id: number;
    declare tax_income_or_storage: number;
    declare house_days_without_food: number;
    declare ruin_has_plague: number;
    declare desirability: number;
    declare is_deleted: number;
    declare is_adjacent_to_water: number;
    declare storage_id: number;
    declare show_on_problem_overlay: number;
    public subtype: subtype;
    public data: data;
    public sentiment: sentiment;
    public constructor(buffer?: ArrayBufferLike, byteOffset?: number) {
        const store: ArrayBufferLike = buffer ?? new ArrayBuffer(BUILDING_SIZE);
        const base: number = byteOffset ?? 0;
        super(store, base, BUILDING_SIZE);
        this.defineScalars({
            id: { offset: 0, kind: 'i32' },
            state: { offset: 4, kind: 'u8' },
            faction_id: { offset: 5, kind: 'u8' },
            unknown_value: { offset: 6, kind: 'u8' },
            size: { offset: 7, kind: 'u8' },
            house_is_merged: { offset: 8, kind: 'u8' },
            house_size: { offset: 9, kind: 'u8' },
            x: { offset: 10, kind: 'u8' },
            y: { offset: 11, kind: 'u8' },
            grid_offset: { offset: 12, kind: 'i16' },
            type: { offset: 14, kind: 'i16' },
            road_network_id: { offset: 18, kind: 'u8' },
            created_sequence: { offset: 19, kind: 'u16' },
            houses_covered: { offset: 21, kind: 'i16' },
            percentage_houses_covered: { offset: 23, kind: 'i16' },
            house_population: { offset: 25, kind: 'i16' },
            house_population_room: { offset: 27, kind: 'i16' },
            distance_from_entry: { offset: 29, kind: 'i16' },
            house_highest_population: { offset: 31, kind: 'i16' },
            house_unreachable_ticks: { offset: 33, kind: 'i16' },
            road_access_x: { offset: 35, kind: 'u8' },
            road_access_y: { offset: 36, kind: 'u8' },
            figure_id: { offset: 37, kind: 'i16' },
            figure_id2: { offset: 39, kind: 'i16' },
            immigrant_figure_id: { offset: 41, kind: 'i16' },
            figure_id4: { offset: 43, kind: 'i16' },
            figure_spawn_delay: { offset: 45, kind: 'u8' },
            figure_roam_direction: { offset: 46, kind: 'u8' },
            has_water_access: { offset: 47, kind: 'u8' },
            prev_part_building_id: { offset: 48, kind: 'i16' },
            next_part_building_id: { offset: 50, kind: 'i16' },
            loads_stored: { offset: 52, kind: 'i16' },
            has_well_access: { offset: 54, kind: 'u8' },
            num_workers: { offset: 55, kind: 'i16' },
            labor_category: { offset: 57, kind: 'u8' },
            output_resource_id: { offset: 58, kind: 'u8' },
            has_road_access: { offset: 59, kind: 'u8' },
            house_criminal_active: { offset: 60, kind: 'u8' },
            damage_risk: { offset: 61, kind: 'i16' },
            fire_risk: { offset: 63, kind: 'i16' },
            fire_duration: { offset: 65, kind: 'i16' },
            fire_proof: { offset: 67, kind: 'u8' },
            house_figure_generation_delay: { offset: 68, kind: 'u8' },
            house_tax_coverage: { offset: 69, kind: 'u8' },
            formation_id: { offset: 70, kind: 'i16' },
            tax_income_or_storage: { offset: 115, kind: 'i32' },
            house_days_without_food: { offset: 119, kind: 'u8' },
            ruin_has_plague: { offset: 120, kind: 'u8' },
            desirability: { offset: 121, kind: 'i8' },
            is_deleted: { offset: 122, kind: 'u8' },
            is_adjacent_to_water: { offset: 123, kind: 'u8' },
            storage_id: { offset: 124, kind: 'u8' },
            show_on_problem_overlay: { offset: 126, kind: 'u8' },
        });
        this.subtype = new subtype(store, base + SUBTYPE_OFFSET);
        this.data = new data(store, base + DATA_OFFSET);
        this.sentiment = new sentiment(store, base + SENTIMENT_OFFSET);
    }
}

// static struct extra: 5 个 int，独立 backing store。
export class unnamed25_8 extends StructView {
    declare highest_id_in_use: number;
    declare highest_id_ever: number;
    declare created_sequence: number;
    declare incorrect_houses: number;
    declare unfixable_houses: number;
    public constructor(...args: any[]) {
        super(new ArrayBuffer(20), 0, 20);
        this.defineScalars({
            highest_id_in_use: { offset: 0, kind: 'i32' },
            highest_id_ever: { offset: 4, kind: 'i32' },
            created_sequence: { offset: 8, kind: 'i32' },
            incorrect_houses: { offset: 12, kind: 'i32' },
            unfixable_houses: { offset: 16, kind: 'i32' },
        });
        if (args.length >= 1) { this.highest_id_in_use = args[0]; }
        if (args.length >= 2) { this.highest_id_ever = args[1]; }
        if (args.length >= 3) { this.created_sequence = args[2]; }
        if (args.length >= 4) { this.incorrect_houses = args[3]; }
        if (args.length >= 5) { this.unfixable_houses = args[4]; }
    }
}
import RESOURCE_NONE = resource_type.RESOURCE_NONE;
import RESOURCE_WHEAT = resource_type.RESOURCE_WHEAT;
import RESOURCE_VEGETABLES = resource_type.RESOURCE_VEGETABLES;
import RESOURCE_FRUIT = resource_type.RESOURCE_FRUIT;
import RESOURCE_OLIVES = resource_type.RESOURCE_OLIVES;
import RESOURCE_VINES = resource_type.RESOURCE_VINES;
import RESOURCE_MEAT = resource_type.RESOURCE_MEAT;
import RESOURCE_WINE = resource_type.RESOURCE_WINE;
import RESOURCE_OIL = resource_type.RESOURCE_OIL;
import RESOURCE_IRON = resource_type.RESOURCE_IRON;
import RESOURCE_TIMBER = resource_type.RESOURCE_TIMBER;
import RESOURCE_CLAY = resource_type.RESOURCE_CLAY;
import RESOURCE_MARBLE = resource_type.RESOURCE_MARBLE;
import RESOURCE_WEAPONS = resource_type.RESOURCE_WEAPONS;
import RESOURCE_FURNITURE = resource_type.RESOURCE_FURNITURE;
import RESOURCE_POTTERY = resource_type.RESOURCE_POTTERY;
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import WORKSHOP_OLIVES_TO_OIL = workshop_type.WORKSHOP_OLIVES_TO_OIL;
import WORKSHOP_VINES_TO_WINE = workshop_type.WORKSHOP_VINES_TO_WINE;
import WORKSHOP_IRON_TO_WEAPONS = workshop_type.WORKSHOP_IRON_TO_WEAPONS;
import WORKSHOP_TIMBER_TO_FURNITURE = workshop_type.WORKSHOP_TIMBER_TO_FURNITURE;
import WORKSHOP_CLAY_TO_POTTERY = workshop_type.WORKSHOP_CLAY_TO_POTTERY;
import WARNING_DATA_LIMIT_REACHED = warning_type.WARNING_DATA_LIMIT_REACHED;
import GRID_SIZE = GRID.GRID_SIZE;
import TERRAIN_WALL = terrain.TERRAIN_WALL;
import TERRAIN_GATEHOUSE = terrain.TERRAIN_GATEHOUSE;
// ADR-009: 连续 backing store，2000 个 building 视图，天然零初始化（替代稀疏数组）。
const ALL_BUILDINGS_STORE: ArrayBuffer = new ArrayBuffer(MAX_BUILDINGS * BUILDING_SIZE);
let all_buildings: building[] = [];
for (let i: number = 0; i < MAX_BUILDINGS; i++) {
    all_buildings.push(new building(ALL_BUILDINGS_STORE, i * BUILDING_SIZE));
}
let extra: unnamed25_8 = new unnamed25_8(0, 0, 0, 0);
export function building_get(id: number) {
    return all_buildings[id];
}
// ADR-009: 值拷贝到既有视图，保持连续 backing store 不被替换。
export function building_set(id: number, b: building) {
    memcpy(all_buildings[id], b, BUILDING_SIZE);
}
// ADR-009: undo 需要独立 backing 的深拷贝，等价于 C 的 memcpy(&dst, src, sizeof(building))。
export function building_clone(src: building): building {
    const dst: building = new building();
    memcpy(dst, src, BUILDING_SIZE);
    return dst;
}
export function building_main(b: building) {
    for (let guard: number = 0; guard < 9; guard++) {
        if (b.prev_part_building_id <= 0) {
            return b;
        }
        b = all_buildings[b.prev_part_building_id];
    }
    return all_buildings[0];
}
export function building_next(b: building) {
    return all_buildings[b.next_part_building_id];
}
export function building_create(type: building_type, x: number, y: number) {
    let b: building = null;
    for (let i: number = 1; i < MAX_BUILDINGS; i++) {
        if (all_buildings[i].state == BUILDING_STATE_UNUSED && !game_undo_contains_building(i)) {
            b = all_buildings[i];
            break
        }
    }
    if (!b) {
        city_warning_show(WARNING_DATA_LIMIT_REACHED);
        return all_buildings[0];
    }
    let props: building_properties = building_properties_for_type(type);
    memset(b.data, 0);
    b.state = BUILDING_STATE_CREATED;
    b.faction_id = 1;
    b.unknown_value = city_buildings_unknown_value();
    b.type = type;
    b.size = props.size;
    b.created_sequence = extra.created_sequence++;
    b.sentiment.house_happiness = 50;
    b.distance_from_entry = 0;
    b.house_size = 0;
    if (type >= BUILDING_HOUSE_SMALL_TENT && type <= BUILDING_HOUSE_MEDIUM_INSULA) {
        b.house_size = 1;
    } else if (type >= BUILDING_HOUSE_LARGE_INSULA && type <= BUILDING_HOUSE_MEDIUM_VILLA) {
        b.house_size = 2;
    } else if (type >= BUILDING_HOUSE_LARGE_VILLA && type <= BUILDING_HOUSE_MEDIUM_PALACE) {
        b.house_size = 3;
    } else if (type >= BUILDING_HOUSE_LARGE_PALACE && type <= BUILDING_HOUSE_LUXURY_PALACE) {
        b.house_size = 4;
    }
    if (building_is_house(type)) {
        b.subtype.house_level = type - BUILDING_HOUSE_VACANT_LOT;
    } else {
        b.subtype.house_level = 0;
    }
    switch (type) {
        case BUILDING_WHEAT_FARM:
            b.output_resource_id = RESOURCE_WHEAT;
            break
        case BUILDING_VEGETABLE_FARM:
            b.output_resource_id = RESOURCE_VEGETABLES;
            break
        case BUILDING_FRUIT_FARM:
            b.output_resource_id = RESOURCE_FRUIT;
            break
        case BUILDING_OLIVE_FARM:
            b.output_resource_id = RESOURCE_OLIVES;
            break
        case BUILDING_VINES_FARM:
            b.output_resource_id = RESOURCE_VINES;
            break
        case BUILDING_PIG_FARM:
            b.output_resource_id = RESOURCE_MEAT;
            break
        case BUILDING_MARBLE_QUARRY:
            b.output_resource_id = RESOURCE_MARBLE;
            break
        case BUILDING_IRON_MINE:
            b.output_resource_id = RESOURCE_IRON;
            break
        case BUILDING_TIMBER_YARD:
            b.output_resource_id = RESOURCE_TIMBER;
            break
        case BUILDING_CLAY_PIT:
            b.output_resource_id = RESOURCE_CLAY;
            break
        case BUILDING_WINE_WORKSHOP:
            b.output_resource_id = RESOURCE_WINE;
            b.subtype.workshop_type = WORKSHOP_VINES_TO_WINE;
            break
        case BUILDING_OIL_WORKSHOP:
            b.output_resource_id = RESOURCE_OIL;
            b.subtype.workshop_type = WORKSHOP_OLIVES_TO_OIL;
            break
        case BUILDING_WEAPONS_WORKSHOP:
            b.output_resource_id = RESOURCE_WEAPONS;
            b.subtype.workshop_type = WORKSHOP_IRON_TO_WEAPONS;
            break
        case BUILDING_FURNITURE_WORKSHOP:
            b.output_resource_id = RESOURCE_FURNITURE;
            b.subtype.workshop_type = WORKSHOP_TIMBER_TO_FURNITURE;
            break
        case BUILDING_POTTERY_WORKSHOP:
            b.output_resource_id = RESOURCE_POTTERY;
            b.subtype.workshop_type = WORKSHOP_CLAY_TO_POTTERY;
            break
        default:
            b.output_resource_id = RESOURCE_NONE
            break
    }
    if (type == BUILDING_GRANARY) {
        b.data.granary.resource_stored[RESOURCE_NONE] = 2400;
    }
    b.x = x;
    b.y = y;
    b.grid_offset = map_grid_offset(x, y);
    b.house_figure_generation_delay = map_random_get(b.grid_offset) & 0x7f;
    b.figure_roam_direction = b.house_figure_generation_delay & 6;
    b.fire_proof = props.fire_proof;
    b.is_adjacent_to_water = map_terrain_is_adjacent_to_water(x, y, b.size);
    return b;
}
function building_delete(b: building) {
    building_clear_related_data(b);
    let id: number = b.id;
    memset(b, 0);
    b.id = id;
}
export function building_clear_related_data(b: building) {
    if (b.storage_id) {
        building_storage_delete(b.storage_id);
        b.storage_id = 0;
    }
    if (b.type == BUILDING_SENATE) {
        city_buildings_remove_senate(b);
    }
    if (b.type == BUILDING_DOCK) {
        city_buildings_remove_dock();
    }
    if (b.type == BUILDING_BARRACKS) {
        city_buildings_remove_barracks(b);
    }
    if (b.type == BUILDING_DISTRIBUTION_CENTER_UNUSED) {
        city_buildings_remove_distribution_center(b);
    }
    if (b.type == BUILDING_FORT) {
        formation_legion_delete_for_fort(b);
    }
    if (b.type == BUILDING_HIPPODROME) {
        city_buildings_remove_hippodrome();
    }
}
export function building_update_state() {
    let land_recalc: number = 0;
    let wall_recalc: number = 0;
    let road_recalc: number = 0;
    let aqueduct_recalc: number = 0;
    for (let i: number = 1; i < MAX_BUILDINGS; i++) {
        let b: building = all_buildings[i];
        if (b.state == BUILDING_STATE_CREATED) {
            b.state = BUILDING_STATE_IN_USE;
        }
        if (b.state != BUILDING_STATE_IN_USE || !b.house_size) {
            if (b.state == BUILDING_STATE_UNDO || b.state == BUILDING_STATE_DELETED_BY_PLAYER) {
                if (b.type == BUILDING_TOWER || b.type == BUILDING_GATEHOUSE) {
                    wall_recalc = 1;
                    road_recalc = 1;
                } else if (b.type == BUILDING_RESERVOIR) {
                    aqueduct_recalc = 1;
                } else if (b.type == BUILDING_GRANARY) {
                    road_recalc = 1;
                }
                map_building_tiles_remove(i, b.x, b.y);
                land_recalc = 1;
                building_delete(b);
            } else if (b.state == BUILDING_STATE_RUBBLE) {
                if (b.house_size) {
                    city_population_remove_home_removed(b.house_population);
                }
                building_delete(b);
            } else if (b.state == BUILDING_STATE_DELETED_BY_GAME) {
                building_delete(b);
            }
        }
    }
    if (wall_recalc) {
        map_tiles_update_all_walls();
    }
    if (aqueduct_recalc) {
        map_tiles_update_all_aqueducts(0);
    }
    if (land_recalc) {
        map_routing_update_land();
    }
    if (road_recalc) {
        map_tiles_update_all_roads();
    }
}
export function building_update_desirability() {
    for (let i: number = 1; i < MAX_BUILDINGS; i++) {
        let b: building = all_buildings[i];
        if (b.state != BUILDING_STATE_IN_USE) {
            continue
        }
        b.desirability = map_desirability_get_max(b.x, b.y, b.size);
        if (b.is_adjacent_to_water) {
            b.desirability += 10
        }
        switch (map_elevation_at(b.grid_offset)) {
            case 0:
                break
            case 1:
                b.desirability += 10
                break
            case 2:
                b.desirability += 12
                break
            case 3:
                b.desirability += 14
                break
            case 4:
                b.desirability += 16
                break
            default: b.desirability += 18
                break
        }
    }
}
export function building_is_house(type: building_type) {
    return type >= BUILDING_HOUSE_VACANT_LOT && type <= BUILDING_HOUSE_LUXURY_PALACE;
}
export function building_is_fort(type: building_type) {
    return type == BUILDING_FORT_LEGIONARIES ||
        type == BUILDING_FORT_JAVELIN ||
        type == BUILDING_FORT_MOUNTED;
}
export function building_get_highest_id() {
    return extra.highest_id_in_use;
}
export function building_update_highest_id() {
    extra.highest_id_in_use = 0;
    for (let i: number = 1; i < MAX_BUILDINGS; i++) {
        if (all_buildings[i].state != BUILDING_STATE_UNUSED) {
            extra.highest_id_in_use = i;
        }
    }
    if (extra.highest_id_in_use > extra.highest_id_ever) {
        extra.highest_id_ever = extra.highest_id_in_use;
    }
}
export function building_totals_add_corrupted_house(unfixable: number) {
    extra.incorrect_houses++;
    if (unfixable) {
        extra.unfixable_houses++;
    }
}
export function building_clear_all() {
    for (let i: number = 0; i < MAX_BUILDINGS; i++) {
        memset(all_buildings[i], 0);
        all_buildings[i].id = i;
    }
    extra.highest_id_in_use = 0;
    extra.highest_id_ever = 0;
    extra.created_sequence = 0;
    extra.incorrect_houses = 0;
    extra.unfixable_houses = 0;
}
export function building_save_state(buf: buffer, highest_id: buffer, highest_id_ever: buffer, sequence: buffer, corrupt_houses: buffer) {
    for (let i: number = 0; i < MAX_BUILDINGS; i++) {
        building_state_save_to_buffer(buf, all_buildings[i]);
    }
    buffer_write_i32(highest_id, extra.highest_id_in_use);
    buffer_write_i32(highest_id_ever, extra.highest_id_ever);
    buffer_skip(highest_id_ever, 4);
    buffer_write_i32(sequence, extra.created_sequence);
    buffer_write_i32(corrupt_houses, extra.incorrect_houses);
    buffer_write_i32(corrupt_houses, extra.unfixable_houses);
}
export function building_load_state(buf: buffer, highest_id: buffer, highest_id_ever: buffer, sequence: buffer, corrupt_houses: buffer) {
    for (let i: number = 0; i < MAX_BUILDINGS; i++) {
        building_state_load_from_buffer(buf, all_buildings[i]);
        all_buildings[i].id = i;
    }
    extra.highest_id_in_use = buffer_read_i32(highest_id);
    extra.highest_id_ever = buffer_read_i32(highest_id_ever);
    buffer_skip(highest_id_ever, 4);
    extra.created_sequence = buffer_read_i32(sequence);
    extra.incorrect_houses = buffer_read_i32(corrupt_houses);
    extra.unfixable_houses = buffer_read_i32(corrupt_houses);
}
