import { building, building_create, building_is_fort } from 'building/building';
import { building_construction_place_building } from 'building/construction_building';
import { building_construction_clear_land } from 'building/construction_clear';
import { building_construction_place_aqueduct, building_construction_place_aqueduct_for_reservoir, building_construction_place_road, building_construction_place_wall } from 'building/construction_routed';
import { building_construction_warning_check_food_stocks, building_construction_warning_check_reservoir, building_construction_warning_reset } from 'building/construction_warning';
import { building_count_total } from 'building/count';
import { model_get_building } from 'building/model';
import { building_properties_for_type } from 'building/properties';
import { building_type } from 'building/type';
import { building_warehouses_remove_resource } from 'building/warehouse';
import { city_buildings_has_distribution_center, city_buildings_has_hippodrome, city_buildings_has_senate } from 'city/buildings';
import { city_finance_out_of_money, city_finance_process_construction } from 'city/finance';
import { city_resource_count } from 'city/resource';
import { city_view_orientation } from 'city/view';
import { city_warning_show, warning_type } from 'city/warning';
import { calc_maximum_distance } from 'core/calc';
import { config_get, config_key } from 'core/config';
import { image_group } from 'core/image';
import { group_terrain } from 'core/image_group';
import { time_get_millis, time_millis } from 'core/time';
import { figure, figure_get, figure_is_enemy, MAX_FIGURES } from 'figure/figure';
import { formation_get_num_legions_cached, formation_move_herds_away } from 'figure/formation';
import { figure_state } from 'figure/type';
import { resource_type } from 'game/resource';
import { game_undo_add_building, game_undo_finish_build, game_undo_restore_building_state, game_undo_restore_map, game_undo_start_build } from 'game/undo';
import { window_invalidate } from 'graphics/window';
import { map_aqueduct_set } from 'map/aqueduct';
import { map_bridge_add, map_bridge_building_length, map_bridge_reset_building_length } from 'map/bridge';
import { map_building_is_reservoir } from 'map/building';
import { map_building_tiles_add, map_building_tiles_are_clear, map_building_tiles_mark_construction } from 'map/building_tiles';
import { GRID, map_grid_offset, map_grid_start_end_to_area } from 'map/grid';
import { map_image_set } from 'map/image';
import { map_tile } from 'map/point';
import { map_property_clear_constructing_and_deleted, map_property_is_plaza_or_earthquake, map_property_mark_constructing, map_property_mark_draw_tile, map_property_mark_plaza_or_earthquake, map_property_set_multi_tile_size } from 'map/property';
import { map_routing_block, map_routing_calculate_distances_for_building, routed_building_type } from 'map/routing';
import { map_routing_update_land } from 'map/routing_terrain';
import { map_terrain_add, map_terrain_all_tiles_in_radius_are, map_terrain_exists_tile_in_area_with_type, map_terrain_exists_tile_in_radius_with_type, map_terrain_is, terrain } from 'map/terrain';
import { map_tiles_are_clear, map_tiles_update_all_aqueducts, map_tiles_update_all_gardens, map_tiles_update_all_plazas } from 'map/tiles';
import { map_water_determine_orientation_size2, map_water_determine_orientation_size3 } from 'map/water';
import { Ref, StructView, BACKING } from '../../ext/crt';
import BUILDING_NONE = building_type.BUILDING_NONE;
import BUILDING_ROAD = building_type.BUILDING_ROAD;
import BUILDING_WALL = building_type.BUILDING_WALL;
import BUILDING_DRAGGABLE_RESERVOIR = building_type.BUILDING_DRAGGABLE_RESERVOIR;
import BUILDING_AQUEDUCT = building_type.BUILDING_AQUEDUCT;
import BUILDING_CLEAR_LAND = building_type.BUILDING_CLEAR_LAND;
import BUILDING_HOUSE_VACANT_LOT = building_type.BUILDING_HOUSE_VACANT_LOT;
import BUILDING_HIPPODROME = building_type.BUILDING_HIPPODROME;
import BUILDING_PLAZA = building_type.BUILDING_PLAZA;
import BUILDING_GARDENS = building_type.BUILDING_GARDENS;
import BUILDING_DISTRIBUTION_CENTER_UNUSED = building_type.BUILDING_DISTRIBUTION_CENTER_UNUSED;
import BUILDING_TRIUMPHAL_ARCH = building_type.BUILDING_TRIUMPHAL_ARCH;
import BUILDING_GATEHOUSE = building_type.BUILDING_GATEHOUSE;
import BUILDING_TOWER = building_type.BUILDING_TOWER;
import BUILDING_SMALL_TEMPLE_CERES = building_type.BUILDING_SMALL_TEMPLE_CERES;
import BUILDING_SMALL_TEMPLE_VENUS = building_type.BUILDING_SMALL_TEMPLE_VENUS;
import BUILDING_LARGE_TEMPLE_CERES = building_type.BUILDING_LARGE_TEMPLE_CERES;
import BUILDING_LARGE_TEMPLE_VENUS = building_type.BUILDING_LARGE_TEMPLE_VENUS;
import BUILDING_WAREHOUSE = building_type.BUILDING_WAREHOUSE;
import BUILDING_SHIPYARD = building_type.BUILDING_SHIPYARD;
import BUILDING_DOCK = building_type.BUILDING_DOCK;
import BUILDING_WHARF = building_type.BUILDING_WHARF;
import BUILDING_LOW_BRIDGE = building_type.BUILDING_LOW_BRIDGE;
import BUILDING_SHIP_BRIDGE = building_type.BUILDING_SHIP_BRIDGE;
import BUILDING_SENATE = building_type.BUILDING_SENATE;
import BUILDING_RESERVOIR = building_type.BUILDING_RESERVOIR;
import BUILDING_BARRACKS = building_type.BUILDING_BARRACKS;
import BUILDING_MENU_SMALL_TEMPLES = building_type.BUILDING_MENU_SMALL_TEMPLES;
import BUILDING_MENU_LARGE_TEMPLES = building_type.BUILDING_MENU_LARGE_TEMPLES;
import BUILDING_ORACLE = building_type.BUILDING_ORACLE;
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
;
import ROUTED_BUILDING_ROAD = routed_building_type.ROUTED_BUILDING_ROAD;
import ROUTED_BUILDING_WALL = routed_building_type.ROUTED_BUILDING_WALL;
import ROUTED_BUILDING_AQUEDUCT = routed_building_type.ROUTED_BUILDING_AQUEDUCT;
import RESOURCE_MARBLE = resource_type.RESOURCE_MARBLE;
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import WARNING_CLEAR_LAND_NEEDED = warning_type.WARNING_CLEAR_LAND_NEEDED;
import WARNING_OUT_OF_MONEY = warning_type.WARNING_OUT_OF_MONEY;
import WARNING_MARBLE_NEEDED_LARGE_TEMPLE = warning_type.WARNING_MARBLE_NEEDED_LARGE_TEMPLE;
import WARNING_MARBLE_NEEDED_ORACLE = warning_type.WARNING_MARBLE_NEEDED_ORACLE;
import WARNING_MEADOW_NEEDED = warning_type.WARNING_MEADOW_NEEDED;
import WARNING_WATER_NEEDED = warning_type.WARNING_WATER_NEEDED;
import WARNING_ROCK_NEEDED = warning_type.WARNING_ROCK_NEEDED;
import WARNING_TREE_NEEDED = warning_type.WARNING_TREE_NEEDED;
import WARNING_SHORE_NEEDED = warning_type.WARNING_SHORE_NEEDED;
import WARNING_WALL_NEEDED = warning_type.WARNING_WALL_NEEDED;
import WARNING_ENEMY_NEARBY = warning_type.WARNING_ENEMY_NEARBY;
import WARNING_HOUSE_TOO_FAR_FROM_ROAD = warning_type.WARNING_HOUSE_TOO_FAR_FROM_ROAD;
import CONFIG_UI_SHOW_CONSTRUCTION_SIZE = config_key.CONFIG_UI_SHOW_CONSTRUCTION_SIZE;
import GROUP_BUILDING_RESERVOIR = group_terrain.GROUP_BUILDING_RESERVOIR;
import GROUP_BUILDING_HOUSE_VACANT_LOT = group_terrain.GROUP_BUILDING_HOUSE_VACANT_LOT;
import FIGURE_STATE_ALIVE = figure_state.FIGURE_STATE_ALIVE;
import GRID_SIZE = GRID.GRID_SIZE;
import TERRAIN_TREE = terrain.TERRAIN_TREE;
import TERRAIN_ROCK = terrain.TERRAIN_ROCK;
import TERRAIN_WATER = terrain.TERRAIN_WATER;
import TERRAIN_BUILDING = terrain.TERRAIN_BUILDING;
import TERRAIN_SHRUB = terrain.TERRAIN_SHRUB;
import TERRAIN_GARDEN = terrain.TERRAIN_GARDEN;
import TERRAIN_ROAD = terrain.TERRAIN_ROAD;
import TERRAIN_AQUEDUCT = terrain.TERRAIN_AQUEDUCT;
import TERRAIN_MEADOW = terrain.TERRAIN_MEADOW;
import TERRAIN_WALL = terrain.TERRAIN_WALL;
import TERRAIN_GATEHOUSE = terrain.TERRAIN_GATEHOUSE;
import TERRAIN_NOT_CLEAR = terrain.TERRAIN_NOT_CLEAR;
import TERRAIN_ALL = terrain.TERRAIN_ALL;
// ADR-009: struct buffer-backed。布局 packed、little-endian。
// reservoir_info: {int cost, int place_reservoir_at_start, int place_reservoir_at_end} = 12B
export class reservoir_info extends StructView {
    declare cost: number;
    declare place_reservoir_at_start: number;
    declare place_reservoir_at_end: number;
    public constructor(...args: any[]) {
        super(new ArrayBuffer(12), 0, 12);
        this.defineScalars({
            cost: { offset: 0, kind: 'i32' },
            place_reservoir_at_start: { offset: 4, kind: 'i32' },
            place_reservoir_at_end: { offset: 8, kind: 'i32' },
        });
        if (args.length >= 1) { this.cost = args[0]; }
        if (args.length >= 2) { this.place_reservoir_at_start = args[1]; }
        if (args.length >= 3) { this.place_reservoir_at_end = args[2]; }
    }
}
export const enum place_reservoir {
    PLACE_RESERVOIR_BLOCKED = -1,
    PLACE_RESERVOIR_NO = 0,
    PLACE_RESERVOIR_YES = 1,
    PLACE_RESERVOIR_EXISTS = 2,
}

import PLACE_RESERVOIR_BLOCKED = place_reservoir.PLACE_RESERVOIR_BLOCKED;
import PLACE_RESERVOIR_NO = place_reservoir.PLACE_RESERVOIR_NO;
import PLACE_RESERVOIR_YES = place_reservoir.PLACE_RESERVOIR_YES;
import PLACE_RESERVOIR_EXISTS = place_reservoir.PLACE_RESERVOIR_EXISTS;

// required_terrain: {int meadow, rock, tree, water, wall} = 20B
// 首参为 ArrayBufferLike 时共享父 backing 子区间（供 data 内嵌）。
const RT_FIELDS = {
    meadow: { offset: 0, kind: 'i32' as const },
    rock: { offset: 4, kind: 'i32' as const },
    tree: { offset: 8, kind: 'i32' as const },
    water: { offset: 12, kind: 'i32' as const },
    wall: { offset: 16, kind: 'i32' as const },
};
class required_terrain extends StructView {
    declare meadow: number;
    declare rock: number;
    declare tree: number;
    declare water: number;
    declare wall: number;
    public constructor(buffer?: ArrayBufferLike | number, byteOffset?: number) {
        if (buffer != null && typeof buffer !== 'number') {
            super(buffer, byteOffset ?? 0, 20);
            this.defineScalars(RT_FIELDS);
            return;
        }
        super(new ArrayBuffer(20), 0, 20);
        this.defineScalars(RT_FIELDS);
    }
}

// data 静态结构 packed 80B，内嵌 map_tile/required_terrain 共享本 buffer 子区间。
// 偏移: type@0 sub_type@4 in_progress@8 start@12 end@24 cost_preview@36
//       required_terrain@40 road_orientation@60 road_last_update@64
//       draw_as_constructing@68 start_offset_x_view@72 start_offset_y_view@76
const DATA_SIZE: number = 80;
export class unnamed50_8 extends StructView {
    declare type: building_type;
    declare sub_type: building_type;
    declare in_progress: number;
    declare start: map_tile;
    declare end: map_tile;
    declare cost_preview: number;
    declare required_terrain: required_terrain;
    declare road_orientation: number;
    declare road_last_update: time_millis;
    declare draw_as_constructing: number;
    declare start_offset_x_view: number;
    declare start_offset_y_view: number;
    public constructor(...args: any[]) {
        super(new ArrayBuffer(DATA_SIZE), 0, DATA_SIZE);
        this.defineScalars({
            type: { offset: 0, kind: 'i32' },
            sub_type: { offset: 4, kind: 'i32' },
            in_progress: { offset: 8, kind: 'i32' },
            cost_preview: { offset: 36, kind: 'i32' },
            road_orientation: { offset: 60, kind: 'i32' },
            road_last_update: { offset: 64, kind: 'i32' },
            draw_as_constructing: { offset: 68, kind: 'i32' },
            start_offset_x_view: { offset: 72, kind: 'i32' },
            start_offset_y_view: { offset: 76, kind: 'i32' },
        });
        // 内嵌 struct 共享父 backing 的子区间
        const backing = (this as any)[BACKING];
        const store: ArrayBufferLike = backing.view.buffer;
        const base: number = backing.view.byteOffset;
        this.start = new map_tile(store, base + 12);
        this.end = new map_tile(store, base + 24);
        this.required_terrain = new required_terrain(store, base + 40);
    }
}
let data: unnamed50_8 = new unnamed50_8();
let last_items_cleared: number;
function mark_construction(x: number, y: number, size: number, terrain: number, absolute_xy: number) {
    if (map_building_tiles_mark_construction(x, y, size, terrain, absolute_xy)) {
        data.draw_as_constructing = 1;
    }
}
function place_houses(measure_only: number, x_start: number, y_start: number, x_end: number, y_end: number) {
    let x_min: Ref<number> = new Ref(0);
    let x_max: Ref<number> = new Ref(0);
    let y_min: Ref<number> = new Ref(0);
    let y_max: Ref<number> = new Ref(0);
    map_grid_start_end_to_area(x_start, y_start, x_end, y_end, x_min, y_min, x_max, y_max);
    let needs_road_warning: number = 0;
    let items_placed: number = 0;
    game_undo_restore_building_state();
    for (let y: number = y_min.v; y <= y_max.v; y++) {
        for (let x: number = x_min.v; x <= x_max.v; x++) {
            let grid_offset: number = map_grid_offset(x, y);
            if (map_terrain_is(grid_offset, TERRAIN_NOT_CLEAR)) {
                continue
            }
            if (measure_only) {
                map_property_mark_constructing(grid_offset);
                items_placed++;
            } else {
                let b: building = building_create(BUILDING_HOUSE_VACANT_LOT, x, y);
                game_undo_add_building(b);
                if (b.id > 0) {
                    items_placed++;
                    map_building_tiles_add(b.id, x, y, 1,
                        image_group(GROUP_BUILDING_HOUSE_VACANT_LOT), TERRAIN_BUILDING);
                    if (!map_terrain_exists_tile_in_radius_with_type(x, y, 1, 2, TERRAIN_ROAD)) {
                        needs_road_warning = 1;
                    }
                }
            }
        }
    }
    if (!measure_only) {
        building_construction_warning_check_food_stocks(BUILDING_HOUSE_VACANT_LOT);
        if (needs_road_warning) {
            city_warning_show(WARNING_HOUSE_TOO_FAR_FROM_ROAD);
        }
        map_routing_update_land();
        window_invalidate();
    }
    return items_placed;
}
function place_plaza(x_start: number, y_start: number, x_end: number, y_end: number) {
    let x_min: Ref<number> = new Ref(0);
    let y_min: Ref<number> = new Ref(0);
    let x_max: Ref<number> = new Ref(0);
    let y_max: Ref<number> = new Ref(0);
    map_grid_start_end_to_area(x_start, y_start, x_end, y_end, x_min, y_min, x_max, y_max);
    game_undo_restore_map(1);
    let items_placed: number = 0;
    for (let y: number = y_min.v; y <= y_max.v; y++) {
        for (let x: number = x_min.v; x <= x_max.v; x++) {
            let grid_offset: number = map_grid_offset(x, y);
            if (map_terrain_is(grid_offset, TERRAIN_ROAD) &&
                !map_terrain_is(grid_offset, TERRAIN_WATER | TERRAIN_BUILDING | TERRAIN_AQUEDUCT)) {
                if (!map_property_is_plaza_or_earthquake(grid_offset)) {
                    items_placed++;
                }
                map_image_set(grid_offset, 0);
                map_property_mark_plaza_or_earthquake(grid_offset);
                map_property_set_multi_tile_size(grid_offset, 1);
                map_property_mark_draw_tile(grid_offset);
            }
        }
    }
    map_tiles_update_all_plazas();
    return items_placed;
}
function place_garden(x_start: number, y_start: number, x_end: number, y_end: number) {
    game_undo_restore_map(1);
    let x_min: Ref<number> = new Ref(0);
    let y_min: Ref<number> = new Ref(0);
    let x_max: Ref<number> = new Ref(0);
    let y_max: Ref<number> = new Ref(0);
    map_grid_start_end_to_area(x_start, y_start, x_end, y_end, x_min, y_min, x_max, y_max);
    let items_placed: number = 0;
    for (let y: number = y_min.v; y <= y_max.v; y++) {
        for (let x: number = x_min.v; x <= x_max.v; x++) {
            let grid_offset: number = map_grid_offset(x, y);
            if (!map_terrain_is(grid_offset, TERRAIN_NOT_CLEAR)) {
                items_placed++;
                map_terrain_add(grid_offset, TERRAIN_GARDEN);
            }
        }
    }
    map_tiles_update_all_gardens();
    return items_placed;
}
function place_reservoir_and_aqueducts(measure_only: number, x_start: number, y_start: number, x_end: number, y_end: number, info: reservoir_info) {
    info.cost = 0;
    info.place_reservoir_at_start = PLACE_RESERVOIR_NO;
    info.place_reservoir_at_end = PLACE_RESERVOIR_NO;
    game_undo_restore_map(0);
    let distance: number = calc_maximum_distance(x_start, y_start, x_end, y_end);
    if (measure_only && !data.in_progress) {
        distance = 0;
    }
    if (distance > 0) {
        if (map_building_is_reservoir(x_start - 1, y_start - 1)) {
            info.place_reservoir_at_start = PLACE_RESERVOIR_EXISTS;
        } else if (map_tiles_are_clear(x_start - 1, y_start - 1, 3, TERRAIN_ALL)) {
            info.place_reservoir_at_start = PLACE_RESERVOIR_YES;
        } else {
            info.place_reservoir_at_start = PLACE_RESERVOIR_BLOCKED;
        }
    }
    if (map_building_is_reservoir(x_end - 1, y_end - 1)) {
        info.place_reservoir_at_end = PLACE_RESERVOIR_EXISTS;
    } else if (map_tiles_are_clear(x_end - 1, y_end - 1, 3, TERRAIN_ALL)) {
        info.place_reservoir_at_end = PLACE_RESERVOIR_YES;
    } else {
        info.place_reservoir_at_end = PLACE_RESERVOIR_BLOCKED;
    }
    if (info.place_reservoir_at_start == PLACE_RESERVOIR_BLOCKED
        || info.place_reservoir_at_end == PLACE_RESERVOIR_BLOCKED) {
        return 0;
    }
    if (info.place_reservoir_at_start == PLACE_RESERVOIR_YES
        && info.place_reservoir_at_end == PLACE_RESERVOIR_YES && distance < 3) {
        return 0;
    }
    if (!distance) {
        if (info.place_reservoir_at_end == PLACE_RESERVOIR_YES) {
            info.cost = model_get_building(BUILDING_RESERVOIR).cost;
        }
        return 1;
    }
    if (!map_routing_calculate_distances_for_building(ROUTED_BUILDING_AQUEDUCT, x_start, y_start)) {
        return 0;
    }
    if (info.place_reservoir_at_start != PLACE_RESERVOIR_NO) {
        map_routing_block(x_start - 1, y_start - 1, 3);
        mark_construction(x_start - 1, y_start - 1, 3, TERRAIN_ALL, 1);
    }
    if (info.place_reservoir_at_end != PLACE_RESERVOIR_NO) {
        map_routing_block(x_end - 1, y_end - 1, 3);
        mark_construction(x_end - 1, y_end - 1, 3, TERRAIN_ALL, 1);
    }
    let aqueduct_offsets_x: number[] = [0, 2, 0, -2];
    let aqueduct_offsets_y: number[] = [- 2, 0, 2, 0];
    let min_dist: number = 10000;
    let min_dir_start: number = 0
    let min_dir_end: number = 0;
    for (let dir_start: number = 0; dir_start < 4; dir_start++) {
        let dx_start: number = aqueduct_offsets_x[dir_start];
        let dy_start: number = aqueduct_offsets_y[dir_start];
        for (let dir_end: number = 0; dir_end < 4; dir_end++) {
            let dx_end: number = aqueduct_offsets_x[dir_end];
            let dy_end: number = aqueduct_offsets_y[dir_end];
            let dist: number;
            let dist_ref = new Ref(dist);
            if (building_construction_place_aqueduct_for_reservoir(1,
                x_start + dx_start, y_start + dy_start, x_end + dx_end, y_end + dy_end, dist_ref)) {
                dist = dist_ref.v;
                if (dist && dist < min_dist) {
                    min_dist = dist;
                    min_dir_start = dir_start;
                    min_dir_end = dir_end;
                }
            }
        }
    }
    if (min_dist == 10000) {
        return 0;
    }
    let x_aq_start: number = aqueduct_offsets_x[min_dir_start];
    let y_aq_start: number = aqueduct_offsets_y[min_dir_start];
    let x_aq_end: number = aqueduct_offsets_x[min_dir_end];
    let y_aq_end: number = aqueduct_offsets_y[min_dir_end];
    let aq_items: number;
    let aq_items_ref = new Ref(aq_items);
    building_construction_place_aqueduct_for_reservoir(0, x_start + x_aq_start, y_start + y_aq_start, x_end + x_aq_end, y_end + y_aq_end, aq_items_ref);
    aq_items = aq_items_ref.v;
    if (info.place_reservoir_at_start == PLACE_RESERVOIR_YES) {
        info.cost += model_get_building(BUILDING_RESERVOIR).cost
    }
    if (info.place_reservoir_at_end == PLACE_RESERVOIR_YES) {
        info.cost += model_get_building(BUILDING_RESERVOIR).cost
    }
    if (aq_items) {
        info.cost += aq_items * model_get_building(BUILDING_AQUEDUCT).cost
    }
    return 1;
}
export function building_construction_set_cost(cost: number) {
    data.cost_preview = cost;
}
export function building_construction_set_type(type: building_type) {
    data.type = type;
    data.sub_type = BUILDING_NONE;
    data.in_progress = 0;
    data.start.x = 0;
    data.start.y = 0;
    data.end.x = 0;
    data.end.y = 0;
    data.cost_preview = 0;
    if (type != BUILDING_NONE) {
        data.required_terrain.wall = 0;
        data.required_terrain.water = 0;
        data.required_terrain.tree = 0;
        data.required_terrain.rock = 0;
        data.required_terrain.meadow = 0;
        data.road_orientation = 0;
        data.road_last_update = time_get_millis();
        data.start.grid_offset = 0;
        switch (type) {
            case BUILDING_WHEAT_FARM:
            case BUILDING_VEGETABLE_FARM:
            case BUILDING_FRUIT_FARM:
            case BUILDING_OLIVE_FARM:
            case BUILDING_VINES_FARM:
            case BUILDING_PIG_FARM:
                data.required_terrain.meadow = 1;
                break
            case BUILDING_MARBLE_QUARRY:
            case BUILDING_IRON_MINE:
                data.required_terrain.rock = 1;
                break
            case BUILDING_TIMBER_YARD:
                data.required_terrain.tree = 1;
                break
            case BUILDING_CLAY_PIT:
                data.required_terrain.water = 1;
                break
            case BUILDING_GATEHOUSE:
            case BUILDING_TRIUMPHAL_ARCH:
                data.road_orientation = 1;
                break
            case BUILDING_TOWER:
                data.required_terrain.wall = 1;
                break
            case BUILDING_MENU_SMALL_TEMPLES:
                data.sub_type = BUILDING_SMALL_TEMPLE_CERES;
                break
            case BUILDING_MENU_LARGE_TEMPLES:
                data.sub_type = BUILDING_LARGE_TEMPLE_CERES;
                break
            default:
                break
        }
    }
}
export function building_construction_clear_type() {
    data.cost_preview = 0;
    data.sub_type = BUILDING_NONE;
    data.type = BUILDING_NONE;
}
export function building_construction_type() {
    return data.sub_type ? data.sub_type : data.type;
}
export function building_construction_cost() {
    return data.cost_preview;
}
export function building_construction_size(x: Ref<number>, y: Ref<number>) {
    if (!config_get(CONFIG_UI_SHOW_CONSTRUCTION_SIZE) ||
        !building_construction_is_updatable() || !data.in_progress ||
        (data.type != BUILDING_CLEAR_LAND && !data.cost_preview)) {
        return 0;
    }
    let size_x: number = data.end.x - data.start.x;
    let size_y: number = data.end.y - data.start.y;
    if (size_x < 0) {
        size_x = -size_x;
    }
    if (size_y < 0) {
        size_y = -size_y;
    }
    size_x++;
    size_y++;
    x.v = size_x;
    y.v = size_y;
    return 1;
}
export function building_construction_in_progress() {
    return data.in_progress;
}
export function building_construction_start(x: number, y: number, grid_offset: number) {
    data.start.grid_offset = grid_offset;
    data.start.x = data.end.x = x;
    data.start.y = data.end.y = y;
    if (game_undo_start_build(data.type)) {
        data.in_progress = 1;
        let can_start: number = 1;
        switch (data.type) {
            case BUILDING_ROAD:
                can_start = map_routing_calculate_distances_for_building(
                    ROUTED_BUILDING_ROAD, data.start.x, data.start.y);
                break
            case BUILDING_AQUEDUCT:
            case BUILDING_DRAGGABLE_RESERVOIR:
                can_start = map_routing_calculate_distances_for_building(
                    ROUTED_BUILDING_AQUEDUCT, data.start.x, data.start.y);
                break
            case BUILDING_WALL:
                can_start = map_routing_calculate_distances_for_building(
                    ROUTED_BUILDING_WALL, data.start.x, data.start.y);
                break
            default:
                break
        }
        if (!can_start) {
            building_construction_cancel();
        }
    }
}
export function building_construction_is_updatable() {
    switch (data.type) {
        case BUILDING_CLEAR_LAND:
        case BUILDING_ROAD:
        case BUILDING_AQUEDUCT:
        case BUILDING_DRAGGABLE_RESERVOIR:
        case BUILDING_WALL:
        case BUILDING_PLAZA:
        case BUILDING_GARDENS:
        case BUILDING_HOUSE_VACANT_LOT:
            return 1;
        default:
            return 0
    }
}
export function building_construction_cancel() {
    map_property_clear_constructing_and_deleted();
    if (data.in_progress && building_construction_is_updatable()) {
        game_undo_restore_building_state();
        game_undo_restore_map(1);
        data.in_progress = 0;
        data.cost_preview = 0;
    } else {
        building_construction_clear_type();
    }
}
export function building_construction_update(x: number, y: number, grid_offset: number) {
    let type: building_type = data.sub_type ? data.sub_type : data.type;
    if (grid_offset) {
        data.end.x = x;
        data.end.y = y;
        data.end.grid_offset = grid_offset;
    } else {
        x = data.end.x;
        y = data.end.y;
        grid_offset = data.end.grid_offset;
    }
    if (!type || city_finance_out_of_money()) {
        data.cost_preview = 0;
        return;
    }
    map_property_clear_constructing_and_deleted();
    let current_cost: number = model_get_building(type).cost;
    if (type == BUILDING_CLEAR_LAND) {
        let items_placed: number = last_items_cleared = building_construction_clear_land(1, data.start.x, data.start.y, x, y);
        if (items_placed >= 0) {
            current_cost *= items_placed
        }
    } else if (type == BUILDING_WALL) {
        let items_placed: number = building_construction_place_wall(1, data.start.x, data.start.y, x, y);
        if (items_placed >= 0) {
            current_cost *= items_placed
        }
    } else if (type == BUILDING_ROAD) {
        let items_placed: number = building_construction_place_road(1, data.start.x, data.start.y, x, y);
        if (items_placed >= 0) {
            current_cost *= items_placed
        }
    } else if (type == BUILDING_PLAZA) {
        let items_placed: number = place_plaza(data.start.x, data.start.y, x, y);
        if (items_placed >= 0) {
            current_cost *= items_placed
        }
    } else if (type == BUILDING_GARDENS) {
        let items_placed: number = place_garden(data.start.x, data.start.y, x, y);
        if (items_placed >= 0) {
            current_cost *= items_placed
        }
    } else if (type == BUILDING_LOW_BRIDGE || type == BUILDING_SHIP_BRIDGE) {
        let length: number = map_bridge_building_length();
        if (length > 1) {
            current_cost *= length
        }
    } else if (type == BUILDING_AQUEDUCT) {
        let current_cost_ref = new Ref(current_cost);
        building_construction_place_aqueduct(data.start.x, data.start.y, x, y, current_cost_ref);
        current_cost = current_cost_ref.v;
        map_tiles_update_all_aqueducts(0);
    } else if (type == BUILDING_DRAGGABLE_RESERVOIR) {
        let info: reservoir_info = new reservoir_info();
        place_reservoir_and_aqueducts(1, data.start.x, data.start.y, x, y, info);
        current_cost = info.cost;
        map_tiles_update_all_aqueducts(1);
        data.draw_as_constructing = 0;
    } else if (type == BUILDING_HOUSE_VACANT_LOT) {
        let items_placed: number = place_houses(1, data.start.x, data.start.y, x, y);
        if (items_placed >= 0) {
            current_cost *= items_placed
        }
    } else if (type == BUILDING_GATEHOUSE) {
        mark_construction(x, y, 2, ~TERRAIN_ROAD, 0);
    } else if (type == BUILDING_TRIUMPHAL_ARCH) {
        mark_construction(x, y, 3, ~TERRAIN_ROAD, 0);
    } else if (type == BUILDING_WAREHOUSE) {
        mark_construction(x, y, 3, TERRAIN_ALL, 0);
    } else if (building_is_fort(type)) {
        if (formation_get_num_legions_cached() < 6) {
            let offsets_x: number[] = [3, 4, 4, 3];
            let offsets_y: number[] = [- 1, -1, 0, 0];
            let orient_index: number = Math.trunc(city_view_orientation() / 2);
            let x_offset: number = offsets_x[orient_index];
            let y_offset: number = offsets_y[orient_index];
            if (map_building_tiles_are_clear(x, y, 3, TERRAIN_ALL) &&
                map_building_tiles_are_clear(x + x_offset, y + y_offset, 4, TERRAIN_ALL)) {
                mark_construction(x, y, 3, TERRAIN_ALL, 0);
                mark_construction(x + x_offset, y + y_offset, 4, TERRAIN_ALL, 0);
            }
        }
    } else if (type == BUILDING_HIPPODROME) {
        if (map_building_tiles_are_clear(x, y, 5, TERRAIN_ALL) &&
            map_building_tiles_are_clear(x + 5, y, 5, TERRAIN_ALL) &&
            map_building_tiles_are_clear(x + 10, y, 5, TERRAIN_ALL) &&
            !city_buildings_has_hippodrome()) {
            mark_construction(x, y, 5, TERRAIN_ALL, 0);
            mark_construction(x + 5, y, 5, TERRAIN_ALL, 0);
            mark_construction(x + 10, y, 5, TERRAIN_ALL, 0);
        }
    } else if (type == BUILDING_SHIPYARD || type == BUILDING_WHARF) {
        let orientation_abs: Ref<number> = new Ref(0);
        let orientation_rel: Ref<number> = new Ref(0);
        if (!map_water_determine_orientation_size2(x, y, 1, orientation_abs, orientation_rel)) {
            data.draw_as_constructing = 1;
        }
    } else if (type == BUILDING_DOCK) {
        let orientation_abs: Ref<number> = new Ref(0);
        let orientation_rel: Ref<number> = new Ref(0);
        if (!map_water_determine_orientation_size3(x, y, 1, orientation_abs, orientation_rel)) {
            data.draw_as_constructing = 1;
        }
    } else if (data.required_terrain.meadow || data.required_terrain.rock || data.required_terrain.tree ||
        data.required_terrain.water || data.required_terrain.wall) {
    } else {
        if (!(type == BUILDING_SENATE && city_buildings_has_senate()) &&
            !(type == BUILDING_BARRACKS && building_count_total(BUILDING_BARRACKS) > 0) &&
            !(type == BUILDING_DISTRIBUTION_CENTER_UNUSED && city_buildings_has_distribution_center())) {
            let size: number = building_properties_for_type(type).size;
            mark_construction(x, y, size, TERRAIN_ALL, 0);
        }
    }
    data.cost_preview = current_cost;
}
function has_nearby_enemy(x_start: number, y_start: number, x_end: number, y_end: number) {
    for (let i: number = 1; i < MAX_FIGURES; i++) {
        let f: figure = figure_get(i);
        if (f.state != FIGURE_STATE_ALIVE || !figure_is_enemy(f)) {
            continue
        }
        let dx: number = (f.x > x_start) ? (f.x - x_start) : (x_start - f.x);
        let dy: number = (f.y > y_start) ? (f.y - y_start) : (y_start - f.y);
        if (dx <= 12 && dy <= 12) {
            return 1;
        }
        dx = (f.x > x_end) ? (f.x - x_end) : (x_end - f.x);
        dy = (f.y > y_end) ? (f.y - y_end) : (y_end - f.y);
        if (dx <= 12 && dy <= 12) {
            return 1;
        }
    }
    return 0;
}
export function building_construction_place() {
    data.cost_preview = 0;
    data.in_progress = 0;
    let x_start: number = data.start.x;
    let y_start: number = data.start.y;
    let x_end: number = data.end.x;
    let y_end: number = data.end.y;
    let type: building_type = data.sub_type ? data.sub_type : data.type;
    building_construction_warning_reset();
    if (!type) {
        return;
    }
    if (city_finance_out_of_money()) {
        map_property_clear_constructing_and_deleted();
        city_warning_show(WARNING_OUT_OF_MONEY);
        return;
    }
    if (type >= BUILDING_LARGE_TEMPLE_CERES && type <= BUILDING_LARGE_TEMPLE_VENUS
        && city_resource_count(RESOURCE_MARBLE) < 2) {
        map_property_clear_constructing_and_deleted();
        city_warning_show(WARNING_MARBLE_NEEDED_LARGE_TEMPLE);
        return;
    }
    if (type == BUILDING_ORACLE && city_resource_count(RESOURCE_MARBLE) < 2) {
        map_property_clear_constructing_and_deleted();
        city_warning_show(WARNING_MARBLE_NEEDED_ORACLE);
        return;
    }
    if (type != BUILDING_CLEAR_LAND && has_nearby_enemy(x_start, y_start, x_end, y_end)) {
        if (type == BUILDING_WALL || type == BUILDING_ROAD || type == BUILDING_AQUEDUCT) {
            game_undo_restore_map(0);
        } else if (type == BUILDING_PLAZA || type == BUILDING_GARDENS) {
            game_undo_restore_map(1);
        } else if (type == BUILDING_LOW_BRIDGE || type == BUILDING_SHIP_BRIDGE) {
            map_bridge_reset_building_length();
        } else {
            map_property_clear_constructing_and_deleted();
        }
        city_warning_show(WARNING_ENEMY_NEARBY);
        return;
    }
    let placement_cost: number = model_get_building(type).cost;
    if (type == BUILDING_CLEAR_LAND) {
        let items_placed: number = building_construction_clear_land(0, x_start, y_start, x_end, y_end);
        if (items_placed < 0) {
            items_placed = last_items_cleared;
        }
        placement_cost *= items_placed
        map_property_clear_constructing_and_deleted();
    } else if (type == BUILDING_WALL) {
        placement_cost *= building_construction_place_wall(0, x_start, y_start, x_end, y_end)
    } else if (type == BUILDING_ROAD) {
        placement_cost *= building_construction_place_road(0, x_start, y_start, x_end, y_end)
    } else if (type == BUILDING_PLAZA) {
        placement_cost *= place_plaza(x_start, y_start, x_end, y_end)
    } else if (type == BUILDING_GARDENS) {
        placement_cost *= place_garden(x_start, y_start, x_end, y_end)
        map_routing_update_land();
    } else if (type == BUILDING_LOW_BRIDGE) {
        let length: number = map_bridge_add(x_end, y_end, false);
        if (length <= 1) {
            city_warning_show(WARNING_SHORE_NEEDED);
            return;
        }
        placement_cost *= length
    } else if (type == BUILDING_SHIP_BRIDGE) {
        let length: number = map_bridge_add(x_end, y_end, true);
        if (length <= 1) {
            city_warning_show(WARNING_SHORE_NEEDED);
            return;
        }
        placement_cost *= length
    } else if (type == BUILDING_AQUEDUCT) {
        let cost_ref = new Ref(0);
        if (!building_construction_place_aqueduct(x_start, y_start, x_end, y_end, cost_ref)) {
            city_warning_show(WARNING_CLEAR_LAND_NEEDED);
            return;
        }
        placement_cost = cost_ref.v;
        map_tiles_update_all_aqueducts(0);
        map_routing_update_land();
    } else if (type == BUILDING_DRAGGABLE_RESERVOIR) {
        let info: reservoir_info = new reservoir_info();
        if (!place_reservoir_and_aqueducts(0, x_start, y_start, x_end, y_end, info)) {
            map_property_clear_constructing_and_deleted();
            city_warning_show(WARNING_CLEAR_LAND_NEEDED);
            return;
        }
        if (info.place_reservoir_at_start == PLACE_RESERVOIR_YES) {
            let reservoir: building = building_create(BUILDING_RESERVOIR, x_start - 1, y_start - 1);
            game_undo_add_building(reservoir);
            map_building_tiles_add(reservoir.id, x_start - 1, y_start - 1, 3,
                image_group(GROUP_BUILDING_RESERVOIR), TERRAIN_BUILDING);
            map_aqueduct_set(map_grid_offset(x_start - 1, y_start - 1), 0);
        }
        if (info.place_reservoir_at_end == PLACE_RESERVOIR_YES) {
            let reservoir: building = building_create(BUILDING_RESERVOIR, x_end - 1, y_end - 1);
            game_undo_add_building(reservoir);
            map_building_tiles_add(reservoir.id, x_end - 1, y_end - 1, 3,
                image_group(GROUP_BUILDING_RESERVOIR), TERRAIN_BUILDING);
            map_aqueduct_set(map_grid_offset(x_end - 1, y_end - 1), 0);
            if (!map_terrain_exists_tile_in_area_with_type(x_start - 2, y_start - 2, 5, TERRAIN_WATER)
                && info.place_reservoir_at_start == PLACE_RESERVOIR_NO) {
                building_construction_warning_check_reservoir(BUILDING_RESERVOIR);
            }
        }
        placement_cost = info.cost;
        map_tiles_update_all_aqueducts(0);
        map_routing_update_land();
    } else if (type == BUILDING_HOUSE_VACANT_LOT) {
        placement_cost *= place_houses(0, x_start, y_start, x_end, y_end)
    } else if (!building_construction_place_building(type, x_end, y_end)) {
        return;
    }
    if ((type >= BUILDING_LARGE_TEMPLE_CERES && type <= BUILDING_LARGE_TEMPLE_VENUS) || type == BUILDING_ORACLE) {
        building_warehouses_remove_resource(RESOURCE_MARBLE, 2);
    }
    if (data.type == BUILDING_MENU_SMALL_TEMPLES) {
        data.sub_type++;
        if (data.sub_type > BUILDING_SMALL_TEMPLE_VENUS) {
            data.sub_type = BUILDING_SMALL_TEMPLE_CERES;
        }
    }
    if (data.type == BUILDING_MENU_LARGE_TEMPLES) {
        data.sub_type++;
        if (data.sub_type > BUILDING_LARGE_TEMPLE_VENUS) {
            data.sub_type = BUILDING_LARGE_TEMPLE_CERES;
        }
    }
    formation_move_herds_away(x_end, y_end);
    city_finance_process_construction(placement_cost);
    if (type != BUILDING_TRIUMPHAL_ARCH) {
        game_undo_finish_build(placement_cost);
    }
}
function set_warning(warning_id: Ref<number>, warning: number) {
    if (warning_id) {
        warning_id.v = warning;
    }
}
export function building_construction_can_place_on_terrain(x: number, y: number, warning_id: Ref<number>) {
    if (data.required_terrain.meadow) {
        if (!map_terrain_exists_tile_in_radius_with_type(x, y, 3, 1, TERRAIN_MEADOW)) {
            set_warning(warning_id, WARNING_MEADOW_NEEDED);
            return 0;
        }
    } else if (data.required_terrain.rock) {
        if (!map_terrain_exists_tile_in_radius_with_type(x, y, 2, 1, TERRAIN_ROCK)) {
            set_warning(warning_id, WARNING_ROCK_NEEDED);
            return 0;
        }
    } else if (data.required_terrain.tree) {
        if (!map_terrain_exists_tile_in_radius_with_type(x, y, 2, 1, TERRAIN_SHRUB | TERRAIN_TREE)) {
            set_warning(warning_id, WARNING_TREE_NEEDED);
            return 0;
        }
    } else if (data.required_terrain.water) {
        if (!map_terrain_exists_tile_in_radius_with_type(x, y, 2, 3, TERRAIN_WATER)) {
            set_warning(warning_id, WARNING_WATER_NEEDED);
            return 0;
        }
    } else if (data.required_terrain.wall) {
        if (!map_terrain_all_tiles_in_radius_are(x, y, 2, 0, TERRAIN_WALL)) {
            set_warning(warning_id, WARNING_WALL_NEEDED);
            return 0;
        }
    }
    return 1;
}
export function building_construction_update_road_orientation() {
    if (data.road_orientation > 0) {
        if (time_get_millis() - data.road_last_update > 1500) {
            data.road_last_update = time_get_millis();
            data.road_orientation = data.road_orientation == 1 ? 2 : 1;
        }
    }
}
export function building_construction_road_orientation() {
    return data.road_orientation;
}
export function building_construction_record_view_position(view_x: number, view_y: number, grid_offset: number) {
    if (grid_offset == data.start.grid_offset) {
        data.start_offset_x_view = view_x;
        data.start_offset_y_view = view_y;
    }
}
export function building_construction_get_view_position(view_x: Ref<number>, view_y: Ref<number>) {
    view_x.v = data.start_offset_x_view;
    view_y.v = data.start_offset_y_view;
}
export function building_construction_get_start_grid_offset() {
    return data.start.grid_offset;
}
export function building_construction_reset_draw_as_constructing() {
    data.draw_as_constructing = 0;
}
export function building_construction_draw_as_constructing() {
    return data.draw_as_constructing;
}
