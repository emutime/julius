export const MAX_FIGURES = 1000;
import { building, building_get } from 'building/building';
import { city_emperor_mark_soldier_killed } from 'city/emperor';
import { buffer, buffer_read_i16, buffer_read_i32, buffer_read_i8, buffer_read_u16, buffer_read_u8, buffer_write_i16, buffer_write_i32, buffer_write_i8, buffer_write_u16, buffer_write_u8 } from 'core/buffer';
import { direction_type } from 'core/direction';
import { random_byte } from 'core/random';
import { empire_city_remove_trader } from 'empire/city';
import { figure_action } from 'figure/action';
import { figure_name_get } from 'figure/name';
import { figure_route_remove } from 'figure/route';
import { trader_create } from 'figure/trader';
import { figure_state, figure_type } from 'figure/type';
import { resource_type } from 'game/resource';
import { map_figure_add, map_figure_delete } from 'map/figure';
import { GRID, map_grid_offset } from 'map/grid';
import { memset, StructView } from '../../ext/crt';
import FIGURE_ACTION_149_CORPSE = figure_action.FIGURE_ACTION_149_CORPSE;
import FIGURE_LABOR_SEEKER = figure_type.FIGURE_LABOR_SEEKER;
import FIGURE_EXPLOSION = figure_type.FIGURE_EXPLOSION;
import FIGURE_FORT_JAVELIN = figure_type.FIGURE_FORT_JAVELIN;
import FIGURE_FORT_LEGIONARY = figure_type.FIGURE_FORT_LEGIONARY;
import FIGURE_FORT_STANDARD = figure_type.FIGURE_FORT_STANDARD;
import FIGURE_TRADE_CARAVAN = figure_type.FIGURE_TRADE_CARAVAN;
import FIGURE_TRADE_SHIP = figure_type.FIGURE_TRADE_SHIP;
import FIGURE_DOCKER = figure_type.FIGURE_DOCKER;
import FIGURE_MARKET_BUYER = figure_type.FIGURE_MARKET_BUYER;
import FIGURE_PATRICIAN = figure_type.FIGURE_PATRICIAN;
import FIGURE_ENEMY43_SPEAR = figure_type.FIGURE_ENEMY43_SPEAR;
import FIGURE_ENEMY_CAESAR_LEGIONARY = figure_type.FIGURE_ENEMY_CAESAR_LEGIONARY;
import FIGURE_ARROW = figure_type.FIGURE_ARROW;
import FIGURE_JAVELIN = figure_type.FIGURE_JAVELIN;
import FIGURE_BOLT = figure_type.FIGURE_BOLT;
import FIGURE_BALLISTA = figure_type.FIGURE_BALLISTA;
import FIGURE_FISH_GULLS = figure_type.FIGURE_FISH_GULLS;
import FIGURE_DELIVERY_BOY = figure_type.FIGURE_DELIVERY_BOY;
import FIGURE_SHEEP = figure_type.FIGURE_SHEEP;
import FIGURE_WOLF = figure_type.FIGURE_WOLF;
import FIGURE_ZEBRA = figure_type.FIGURE_ZEBRA;
import FIGURE_SPEAR = figure_type.FIGURE_SPEAR;
import FIGURE_STATE_ALIVE = figure_state.FIGURE_STATE_ALIVE;
export class formation_position_x extends StructView {
    public static readonly SOLDIER_OFFSET = 0;
    public static readonly ENEMY_OFFSET = 0;
    public static readonly SIZE = 1;
    declare public soldier: number;
    declare public enemy: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(formation_position_x.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, formation_position_x.SIZE);
        this.defineScalars({
            soldier: { offset: 0, kind: 'u8' },
            enemy: { offset: 0, kind: 'i8' },
        });
        if (!shared) {
            args.length >= 1 && (this.soldier = args[0]);
            args.length >= 2 && (this.enemy = args[1]);
        }
    }
}
export class formation_position_y extends StructView {
    public static readonly SOLDIER_OFFSET = 0;
    public static readonly ENEMY_OFFSET = 0;
    public static readonly SIZE = 1;
    declare public soldier: number;
    declare public enemy: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(formation_position_y.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, formation_position_y.SIZE);
        this.defineScalars({
            soldier: { offset: 0, kind: 'u8' },
            enemy: { offset: 0, kind: 'i8' },
        });
        if (!shared) {
            args.length >= 1 && (this.soldier = args[0]);
            args.length >= 2 && (this.enemy = args[1]);
        }
    }
}
export class figure extends StructView {
    public static readonly ID_OFFSET = 0;
    public static readonly IMAGE_ID_OFFSET = 4;
    public static readonly CART_IMAGE_ID_OFFSET = 6;
    public static readonly IMAGE_OFFSET_OFFSET = 8;
    public static readonly IS_ENEMY_IMAGE_OFFSET = 9;
    public static readonly ALTERNATIVE_LOCATION_INDEX_OFFSET = 10;
    public static readonly FLOTSAM_VISIBLE_OFFSET = 11;
    public static readonly NEXT_FIGURE_ID_ON_SAME_TILE_OFFSET = 12;
    public static readonly TYPE_OFFSET = 14;
    public static readonly RESOURCE_ID_OFFSET = 15;
    public static readonly USE_CROSS_COUNTRY_OFFSET = 16;
    public static readonly IS_FRIENDLY_OFFSET = 17;
    public static readonly STATE_OFFSET = 18;
    public static readonly FACTION_ID_OFFSET = 19;
    public static readonly ACTION_STATE_BEFORE_ATTACK_OFFSET = 20;
    public static readonly DIRECTION_OFFSET = 21;
    public static readonly PREVIOUS_TILE_DIRECTION_OFFSET = 22;
    public static readonly ATTACK_DIRECTION_OFFSET = 23;
    public static readonly X_OFFSET = 24;
    public static readonly Y_OFFSET = 25;
    public static readonly PREVIOUS_TILE_X_OFFSET = 26;
    public static readonly PREVIOUS_TILE_Y_OFFSET = 27;
    public static readonly MISSILE_DAMAGE_OFFSET = 28;
    public static readonly DAMAGE_OFFSET = 29;
    public static readonly GRID_OFFSET_OFFSET = 30;
    public static readonly DESTINATION_X_OFFSET = 32;
    public static readonly DESTINATION_Y_OFFSET = 33;
    public static readonly DESTINATION_GRID_OFFSET_OFFSET = 34;
    public static readonly SOURCE_X_OFFSET = 36;
    public static readonly SOURCE_Y_OFFSET = 37;
    public static readonly FORMATION_POSITION_X_OFFSET = 38;
    public static readonly FORMATION_POSITION_Y_OFFSET = 39;
    public static readonly __UNUSED_24_OFFSET = 40;
    public static readonly WAIT_TICKS_OFFSET = 42;
    public static readonly ACTION_STATE_OFFSET = 44;
    public static readonly PROGRESS_ON_TILE_OFFSET = 45;
    public static readonly ROUTING_PATH_ID_OFFSET = 46;
    public static readonly ROUTING_PATH_CURRENT_TILE_OFFSET = 48;
    public static readonly ROUTING_PATH_LENGTH_OFFSET = 50;
    public static readonly IN_BUILDING_WAIT_TICKS_OFFSET = 52;
    public static readonly IS_ON_ROAD_OFFSET = 53;
    public static readonly MAX_ROAM_LENGTH_OFFSET = 54;
    public static readonly ROAM_LENGTH_OFFSET = 56;
    public static readonly ROAM_CHOOSE_DESTINATION_OFFSET = 58;
    public static readonly ROAM_RANDOM_COUNTER_OFFSET = 59;
    public static readonly ROAM_TURN_DIRECTION_OFFSET = 60;
    public static readonly ROAM_TICKS_UNTIL_NEXT_TURN_OFFSET = 61;
    public static readonly CROSS_COUNTRY_X_OFFSET = 62;
    public static readonly CROSS_COUNTRY_Y_OFFSET = 64;
    public static readonly CC_DESTINATION_X_OFFSET = 66;
    public static readonly CC_DESTINATION_Y_OFFSET = 68;
    public static readonly CC_DELTA_X_OFFSET = 70;
    public static readonly CC_DELTA_Y_OFFSET = 72;
    public static readonly CC_DELTA_XY_OFFSET = 74;
    public static readonly CC_DIRECTION_OFFSET = 76;
    public static readonly SPEED_MULTIPLIER_OFFSET = 77;
    public static readonly BUILDING_ID_OFFSET = 78;
    public static readonly IMMIGRANT_BUILDING_ID_OFFSET = 80;
    public static readonly DESTINATION_BUILDING_ID_OFFSET = 82;
    public static readonly FORMATION_ID_OFFSET = 84;
    public static readonly INDEX_IN_FORMATION_OFFSET = 86;
    public static readonly FORMATION_AT_REST_OFFSET = 87;
    public static readonly MIGRANT_NUM_PEOPLE_OFFSET = 88;
    public static readonly IS_GHOST_OFFSET = 89;
    public static readonly MIN_MAX_SEEN_OFFSET = 90;
    public static readonly __UNUSED_57_OFFSET = 91;
    public static readonly LEADING_FIGURE_ID_OFFSET = 92;
    public static readonly ATTACK_IMAGE_OFFSET_OFFSET = 94;
    public static readonly WAIT_TICKS_MISSILE_OFFSET = 95;
    public static readonly X_OFFSET_CART_OFFSET = 96;
    public static readonly Y_OFFSET_CART_OFFSET = 97;
    public static readonly EMPIRE_CITY_ID_OFFSET = 98;
    public static readonly TRADER_AMOUNT_BOUGHT_OFFSET = 99;
    public static readonly NAME_OFFSET = 100;
    public static readonly TERRAIN_USAGE_OFFSET = 102;
    public static readonly LOADS_SOLD_OR_CARRYING_OFFSET = 103;
    public static readonly IS_BOAT_OFFSET = 104;
    public static readonly HEIGHT_ADJUSTED_TICKS_OFFSET = 105;
    public static readonly CURRENT_HEIGHT_OFFSET = 106;
    public static readonly TARGET_HEIGHT_OFFSET = 107;
    public static readonly COLLECTING_ITEM_ID_OFFSET = 108;
    public static readonly TRADE_SHIP_FAILED_DOCK_ATTEMPTS_OFFSET = 109;
    public static readonly PHRASE_SEQUENCE_EXACT_OFFSET = 110;
    public static readonly PHRASE_ID_OFFSET = 111;
    public static readonly PHRASE_SEQUENCE_CITY_OFFSET = 112;
    public static readonly TRADER_ID_OFFSET = 113;
    public static readonly WAIT_TICKS_NEXT_TARGET_OFFSET = 114;
    public static readonly __UNUSED_6F_OFFSET = 115;
    public static readonly TARGET_FIGURE_ID_OFFSET = 116;
    public static readonly TARGETED_BY_FIGURE_ID_OFFSET = 118;
    public static readonly CREATED_SEQUENCE_OFFSET = 120;
    public static readonly TARGET_FIGURE_CREATED_SEQUENCE_OFFSET = 122;
    public static readonly FIGURES_ON_SAME_TILE_INDEX_OFFSET = 124;
    public static readonly NUM_ATTACKERS_OFFSET = 125;
    public static readonly ATTACKER_ID1_OFFSET = 126;
    public static readonly ATTACKER_ID2_OFFSET = 128;
    public static readonly OPPONENT_ID_OFFSET = 130;
    public static readonly SIZE = 132;
    declare public id: number;
    declare public image_id: number;
    declare public cart_image_id: number;
    declare public image_offset: number;
    declare public is_enemy_image: number;
    declare public alternative_location_index: number;
    declare public flotsam_visible: number;
    declare public next_figure_id_on_same_tile: number;
    declare public type: number;
    declare public resource_id: number;
    declare public use_cross_country: number;
    declare public is_friendly: number;
    declare public state: number;
    declare public faction_id: number;
    declare public action_state_before_attack: number;
    declare public direction: number;
    declare public previous_tile_direction: number;
    declare public attack_direction: number;
    declare public x: number;
    declare public y: number;
    declare public previous_tile_x: number;
    declare public previous_tile_y: number;
    declare public missile_damage: number;
    declare public damage: number;
    declare public grid_offset: number;
    declare public destination_x: number;
    declare public destination_y: number;
    declare public destination_grid_offset: number;
    declare public source_x: number;
    declare public source_y: number;
    declare public formation_position_x: formation_position_x;
    declare public formation_position_y: formation_position_y;
    declare public __unused_24: number;
    declare public wait_ticks: number;
    declare public action_state: number;
    declare public progress_on_tile: number;
    declare public routing_path_id: number;
    declare public routing_path_current_tile: number;
    declare public routing_path_length: number;
    declare public in_building_wait_ticks: number;
    declare public is_on_road: number;
    declare public max_roam_length: number;
    declare public roam_length: number;
    declare public roam_choose_destination: number;
    declare public roam_random_counter: number;
    declare public roam_turn_direction: number;
    declare public roam_ticks_until_next_turn: number;
    declare public cross_country_x: number;
    declare public cross_country_y: number;
    declare public cc_destination_x: number;
    declare public cc_destination_y: number;
    declare public cc_delta_x: number;
    declare public cc_delta_y: number;
    declare public cc_delta_xy: number;
    declare public cc_direction: number;
    declare public speed_multiplier: number;
    declare public building_id: number;
    declare public immigrant_building_id: number;
    declare public destination_building_id: number;
    declare public formation_id: number;
    declare public index_in_formation: number;
    declare public formation_at_rest: number;
    declare public migrant_num_people: number;
    declare public is_ghost: number;
    declare public min_max_seen: number;
    declare public __unused_57: number;
    declare public leading_figure_id: number;
    declare public attack_image_offset: number;
    declare public wait_ticks_missile: number;
    declare public x_offset_cart: number;
    declare public y_offset_cart: number;
    declare public empire_city_id: number;
    declare public trader_amount_bought: number;
    declare public name: number;
    declare public terrain_usage: number;
    declare public loads_sold_or_carrying: number;
    declare public is_boat: number;
    declare public height_adjusted_ticks: number;
    declare public current_height: number;
    declare public target_height: number;
    declare public collecting_item_id: number;
    declare public trade_ship_failed_dock_attempts: number;
    declare public phrase_sequence_exact: number;
    declare public phrase_id: number;
    declare public phrase_sequence_city: number;
    declare public trader_id: number;
    declare public wait_ticks_next_target: number;
    declare public __unused_6f: number;
    declare public target_figure_id: number;
    declare public targeted_by_figure_id: number;
    declare public created_sequence: number;
    declare public target_figure_created_sequence: number;
    declare public figures_on_same_tile_index: number;
    declare public num_attackers: number;
    declare public attacker_id1: number;
    declare public attacker_id2: number;
    declare public opponent_id: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(figure.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, figure.SIZE);
        this.defineScalars({
            id: { offset: figure.ID_OFFSET, kind: 'i32' },
            image_id: { offset: figure.IMAGE_ID_OFFSET, kind: 'i16' },
            cart_image_id: { offset: figure.CART_IMAGE_ID_OFFSET, kind: 'i16' },
            image_offset: { offset: figure.IMAGE_OFFSET_OFFSET, kind: 'u8' },
            is_enemy_image: { offset: figure.IS_ENEMY_IMAGE_OFFSET, kind: 'u8' },
            alternative_location_index: { offset: figure.ALTERNATIVE_LOCATION_INDEX_OFFSET, kind: 'u8' },
            flotsam_visible: { offset: figure.FLOTSAM_VISIBLE_OFFSET, kind: 'u8' },
            next_figure_id_on_same_tile: { offset: figure.NEXT_FIGURE_ID_ON_SAME_TILE_OFFSET, kind: 'i16' },
            type: { offset: figure.TYPE_OFFSET, kind: 'u8' },
            resource_id: { offset: figure.RESOURCE_ID_OFFSET, kind: 'u8' },
            use_cross_country: { offset: figure.USE_CROSS_COUNTRY_OFFSET, kind: 'u8' },
            is_friendly: { offset: figure.IS_FRIENDLY_OFFSET, kind: 'u8' },
            state: { offset: figure.STATE_OFFSET, kind: 'u8' },
            faction_id: { offset: figure.FACTION_ID_OFFSET, kind: 'u8' },
            action_state_before_attack: { offset: figure.ACTION_STATE_BEFORE_ATTACK_OFFSET, kind: 'u8' },
            direction: { offset: figure.DIRECTION_OFFSET, kind: 'i8' },
            previous_tile_direction: { offset: figure.PREVIOUS_TILE_DIRECTION_OFFSET, kind: 'i8' },
            attack_direction: { offset: figure.ATTACK_DIRECTION_OFFSET, kind: 'i8' },
            x: { offset: figure.X_OFFSET, kind: 'u8' },
            y: { offset: figure.Y_OFFSET, kind: 'u8' },
            previous_tile_x: { offset: figure.PREVIOUS_TILE_X_OFFSET, kind: 'u8' },
            previous_tile_y: { offset: figure.PREVIOUS_TILE_Y_OFFSET, kind: 'u8' },
            missile_damage: { offset: figure.MISSILE_DAMAGE_OFFSET, kind: 'u8' },
            damage: { offset: figure.DAMAGE_OFFSET, kind: 'u8' },
            grid_offset: { offset: figure.GRID_OFFSET_OFFSET, kind: 'i16' },
            destination_x: { offset: figure.DESTINATION_X_OFFSET, kind: 'u8' },
            destination_y: { offset: figure.DESTINATION_Y_OFFSET, kind: 'u8' },
            destination_grid_offset: { offset: figure.DESTINATION_GRID_OFFSET_OFFSET, kind: 'i16' },
            source_x: { offset: figure.SOURCE_X_OFFSET, kind: 'u8' },
            source_y: { offset: figure.SOURCE_Y_OFFSET, kind: 'u8' },
            __unused_24: { offset: figure.__UNUSED_24_OFFSET, kind: 'i16' },
            wait_ticks: { offset: figure.WAIT_TICKS_OFFSET, kind: 'i16' },
            action_state: { offset: figure.ACTION_STATE_OFFSET, kind: 'u8' },
            progress_on_tile: { offset: figure.PROGRESS_ON_TILE_OFFSET, kind: 'u8' },
            routing_path_id: { offset: figure.ROUTING_PATH_ID_OFFSET, kind: 'i16' },
            routing_path_current_tile: { offset: figure.ROUTING_PATH_CURRENT_TILE_OFFSET, kind: 'i16' },
            routing_path_length: { offset: figure.ROUTING_PATH_LENGTH_OFFSET, kind: 'i16' },
            in_building_wait_ticks: { offset: figure.IN_BUILDING_WAIT_TICKS_OFFSET, kind: 'u8' },
            is_on_road: { offset: figure.IS_ON_ROAD_OFFSET, kind: 'u8' },
            max_roam_length: { offset: figure.MAX_ROAM_LENGTH_OFFSET, kind: 'i16' },
            roam_length: { offset: figure.ROAM_LENGTH_OFFSET, kind: 'i16' },
            roam_choose_destination: { offset: figure.ROAM_CHOOSE_DESTINATION_OFFSET, kind: 'u8' },
            roam_random_counter: { offset: figure.ROAM_RANDOM_COUNTER_OFFSET, kind: 'u8' },
            roam_turn_direction: { offset: figure.ROAM_TURN_DIRECTION_OFFSET, kind: 'i8' },
            roam_ticks_until_next_turn: { offset: figure.ROAM_TICKS_UNTIL_NEXT_TURN_OFFSET, kind: 'i8' },
            cross_country_x: { offset: figure.CROSS_COUNTRY_X_OFFSET, kind: 'i16' },
            cross_country_y: { offset: figure.CROSS_COUNTRY_Y_OFFSET, kind: 'i16' },
            cc_destination_x: { offset: figure.CC_DESTINATION_X_OFFSET, kind: 'i16' },
            cc_destination_y: { offset: figure.CC_DESTINATION_Y_OFFSET, kind: 'i16' },
            cc_delta_x: { offset: figure.CC_DELTA_X_OFFSET, kind: 'i16' },
            cc_delta_y: { offset: figure.CC_DELTA_Y_OFFSET, kind: 'i16' },
            cc_delta_xy: { offset: figure.CC_DELTA_XY_OFFSET, kind: 'i16' },
            cc_direction: { offset: figure.CC_DIRECTION_OFFSET, kind: 'u8' },
            speed_multiplier: { offset: figure.SPEED_MULTIPLIER_OFFSET, kind: 'u8' },
            building_id: { offset: figure.BUILDING_ID_OFFSET, kind: 'i16' },
            immigrant_building_id: { offset: figure.IMMIGRANT_BUILDING_ID_OFFSET, kind: 'i16' },
            destination_building_id: { offset: figure.DESTINATION_BUILDING_ID_OFFSET, kind: 'i16' },
            formation_id: { offset: figure.FORMATION_ID_OFFSET, kind: 'i16' },
            index_in_formation: { offset: figure.INDEX_IN_FORMATION_OFFSET, kind: 'u8' },
            formation_at_rest: { offset: figure.FORMATION_AT_REST_OFFSET, kind: 'u8' },
            migrant_num_people: { offset: figure.MIGRANT_NUM_PEOPLE_OFFSET, kind: 'u8' },
            is_ghost: { offset: figure.IS_GHOST_OFFSET, kind: 'u8' },
            min_max_seen: { offset: figure.MIN_MAX_SEEN_OFFSET, kind: 'u8' },
            __unused_57: { offset: figure.__UNUSED_57_OFFSET, kind: 'u8' },
            leading_figure_id: { offset: figure.LEADING_FIGURE_ID_OFFSET, kind: 'i16' },
            attack_image_offset: { offset: figure.ATTACK_IMAGE_OFFSET_OFFSET, kind: 'u8' },
            wait_ticks_missile: { offset: figure.WAIT_TICKS_MISSILE_OFFSET, kind: 'u8' },
            x_offset_cart: { offset: figure.X_OFFSET_CART_OFFSET, kind: 'i8' },
            y_offset_cart: { offset: figure.Y_OFFSET_CART_OFFSET, kind: 'i8' },
            empire_city_id: { offset: figure.EMPIRE_CITY_ID_OFFSET, kind: 'u8' },
            trader_amount_bought: { offset: figure.TRADER_AMOUNT_BOUGHT_OFFSET, kind: 'u8' },
            name: { offset: figure.NAME_OFFSET, kind: 'i16' },
            terrain_usage: { offset: figure.TERRAIN_USAGE_OFFSET, kind: 'u8' },
            loads_sold_or_carrying: { offset: figure.LOADS_SOLD_OR_CARRYING_OFFSET, kind: 'u8' },
            is_boat: { offset: figure.IS_BOAT_OFFSET, kind: 'u8' },
            height_adjusted_ticks: { offset: figure.HEIGHT_ADJUSTED_TICKS_OFFSET, kind: 'u8' },
            current_height: { offset: figure.CURRENT_HEIGHT_OFFSET, kind: 'u8' },
            target_height: { offset: figure.TARGET_HEIGHT_OFFSET, kind: 'u8' },
            collecting_item_id: { offset: figure.COLLECTING_ITEM_ID_OFFSET, kind: 'u8' },
            trade_ship_failed_dock_attempts: { offset: figure.TRADE_SHIP_FAILED_DOCK_ATTEMPTS_OFFSET, kind: 'u8' },
            phrase_sequence_exact: { offset: figure.PHRASE_SEQUENCE_EXACT_OFFSET, kind: 'u8' },
            phrase_id: { offset: figure.PHRASE_ID_OFFSET, kind: 'i8' },
            phrase_sequence_city: { offset: figure.PHRASE_SEQUENCE_CITY_OFFSET, kind: 'u8' },
            trader_id: { offset: figure.TRADER_ID_OFFSET, kind: 'u8' },
            wait_ticks_next_target: { offset: figure.WAIT_TICKS_NEXT_TARGET_OFFSET, kind: 'u8' },
            __unused_6f: { offset: figure.__UNUSED_6F_OFFSET, kind: 'u8' },
            target_figure_id: { offset: figure.TARGET_FIGURE_ID_OFFSET, kind: 'i16' },
            targeted_by_figure_id: { offset: figure.TARGETED_BY_FIGURE_ID_OFFSET, kind: 'i16' },
            created_sequence: { offset: figure.CREATED_SEQUENCE_OFFSET, kind: 'u16' },
            target_figure_created_sequence: { offset: figure.TARGET_FIGURE_CREATED_SEQUENCE_OFFSET, kind: 'u16' },
            figures_on_same_tile_index: { offset: figure.FIGURES_ON_SAME_TILE_INDEX_OFFSET, kind: 'u8' },
            num_attackers: { offset: figure.NUM_ATTACKERS_OFFSET, kind: 'u8' },
            attacker_id1: { offset: figure.ATTACKER_ID1_OFFSET, kind: 'i16' },
            attacker_id2: { offset: figure.ATTACKER_ID2_OFFSET, kind: 'i16' },
            opponent_id: { offset: figure.OPPONENT_ID_OFFSET, kind: 'i16' },
        });
        Object.defineProperty(this, 'formation_position_x', {
            enumerable: true,
            configurable: false,
            value: new formation_position_x(store, base + figure.FORMATION_POSITION_X_OFFSET),
            writable: false,
        });
        Object.defineProperty(this, 'formation_position_y', {
            enumerable: true,
            configurable: false,
            value: new formation_position_y(store, base + figure.FORMATION_POSITION_Y_OFFSET),
            writable: false,
        });
        if (!shared) {
            args.length >= 1 && (this.id = args[0]);
            args.length >= 2 && (this.image_id = args[1]);
            args.length >= 3 && (this.cart_image_id = args[2]);
            args.length >= 4 && (this.image_offset = args[3]);
            args.length >= 5 && (this.is_enemy_image = args[4]);
            args.length >= 6 && (this.alternative_location_index = args[5]);
            args.length >= 7 && (this.flotsam_visible = args[6]);
            args.length >= 8 && (this.next_figure_id_on_same_tile = args[7]);
            args.length >= 9 && (this.type = args[8]);
            args.length >= 10 && (this.resource_id = args[9]);
            args.length >= 11 && (this.use_cross_country = args[10]);
            args.length >= 12 && (this.is_friendly = args[11]);
            args.length >= 13 && (this.state = args[12]);
            args.length >= 14 && (this.faction_id = args[13]);
            args.length >= 15 && (this.action_state_before_attack = args[14]);
            args.length >= 16 && (this.direction = args[15]);
            args.length >= 17 && (this.previous_tile_direction = args[16]);
            args.length >= 18 && (this.attack_direction = args[17]);
            args.length >= 19 && (this.x = args[18]);
            args.length >= 20 && (this.y = args[19]);
            args.length >= 21 && (this.previous_tile_x = args[20]);
            args.length >= 22 && (this.previous_tile_y = args[21]);
            args.length >= 23 && (this.missile_damage = args[22]);
            args.length >= 24 && (this.damage = args[23]);
            args.length >= 25 && (this.grid_offset = args[24]);
            args.length >= 26 && (this.destination_x = args[25]);
            args.length >= 27 && (this.destination_y = args[26]);
            args.length >= 28 && (this.destination_grid_offset = args[27]);
            args.length >= 29 && (this.source_x = args[28]);
            args.length >= 30 && (this.source_y = args[29]);
            if (args.length >= 31) {
                if (typeof args[30] === 'number') { this.formation_position_x.soldier = args[30]; }
                else if (args[30]) { this.formation_position_x.soldier = args[30].soldier; }
            }
            if (args.length >= 32) {
                if (typeof args[31] === 'number') { this.formation_position_y.soldier = args[31]; }
                else if (args[31]) { this.formation_position_y.soldier = args[31].soldier; }
            }
            args.length >= 33 && (this.__unused_24 = args[32]);
            args.length >= 34 && (this.wait_ticks = args[33]);
            args.length >= 35 && (this.action_state = args[34]);
            args.length >= 36 && (this.progress_on_tile = args[35]);
            args.length >= 37 && (this.routing_path_id = args[36]);
            args.length >= 38 && (this.routing_path_current_tile = args[37]);
            args.length >= 39 && (this.routing_path_length = args[38]);
            args.length >= 40 && (this.in_building_wait_ticks = args[39]);
            args.length >= 41 && (this.is_on_road = args[40]);
            args.length >= 42 && (this.max_roam_length = args[41]);
            args.length >= 43 && (this.roam_length = args[42]);
            args.length >= 44 && (this.roam_choose_destination = args[43]);
            args.length >= 45 && (this.roam_random_counter = args[44]);
            args.length >= 46 && (this.roam_turn_direction = args[45]);
            args.length >= 47 && (this.roam_ticks_until_next_turn = args[46]);
            args.length >= 48 && (this.cross_country_x = args[47]);
            args.length >= 49 && (this.cross_country_y = args[48]);
            args.length >= 50 && (this.cc_destination_x = args[49]);
            args.length >= 51 && (this.cc_destination_y = args[50]);
            args.length >= 52 && (this.cc_delta_x = args[51]);
            args.length >= 53 && (this.cc_delta_y = args[52]);
            args.length >= 54 && (this.cc_delta_xy = args[53]);
            args.length >= 55 && (this.cc_direction = args[54]);
            args.length >= 56 && (this.speed_multiplier = args[55]);
            args.length >= 57 && (this.building_id = args[56]);
            args.length >= 58 && (this.immigrant_building_id = args[57]);
            args.length >= 59 && (this.destination_building_id = args[58]);
            args.length >= 60 && (this.formation_id = args[59]);
            args.length >= 61 && (this.index_in_formation = args[60]);
            args.length >= 62 && (this.formation_at_rest = args[61]);
            args.length >= 63 && (this.migrant_num_people = args[62]);
            args.length >= 64 && (this.is_ghost = args[63]);
            args.length >= 65 && (this.min_max_seen = args[64]);
            args.length >= 66 && (this.__unused_57 = args[65]);
            args.length >= 67 && (this.leading_figure_id = args[66]);
            args.length >= 68 && (this.attack_image_offset = args[67]);
            args.length >= 69 && (this.wait_ticks_missile = args[68]);
            args.length >= 70 && (this.x_offset_cart = args[69]);
            args.length >= 71 && (this.y_offset_cart = args[70]);
            args.length >= 72 && (this.empire_city_id = args[71]);
            args.length >= 73 && (this.trader_amount_bought = args[72]);
            args.length >= 74 && (this.name = args[73]);
            args.length >= 75 && (this.terrain_usage = args[74]);
            args.length >= 76 && (this.loads_sold_or_carrying = args[75]);
            args.length >= 77 && (this.is_boat = args[76]);
            args.length >= 78 && (this.height_adjusted_ticks = args[77]);
            args.length >= 79 && (this.current_height = args[78]);
            args.length >= 80 && (this.target_height = args[79]);
            args.length >= 81 && (this.collecting_item_id = args[80]);
            args.length >= 82 && (this.trade_ship_failed_dock_attempts = args[81]);
            args.length >= 83 && (this.phrase_sequence_exact = args[82]);
            args.length >= 84 && (this.phrase_id = args[83]);
            args.length >= 85 && (this.phrase_sequence_city = args[84]);
            args.length >= 86 && (this.trader_id = args[85]);
            args.length >= 87 && (this.wait_ticks_next_target = args[86]);
            args.length >= 88 && (this.__unused_6f = args[87]);
            args.length >= 89 && (this.target_figure_id = args[88]);
            args.length >= 90 && (this.targeted_by_figure_id = args[89]);
            args.length >= 91 && (this.created_sequence = args[90]);
            args.length >= 92 && (this.target_figure_created_sequence = args[91]);
            args.length >= 93 && (this.figures_on_same_tile_index = args[92]);
            args.length >= 94 && (this.num_attackers = args[93]);
            args.length >= 95 && (this.attacker_id1 = args[94]);
            args.length >= 96 && (this.attacker_id2 = args[95]);
            args.length >= 97 && (this.opponent_id = args[96]);
        }
    }
}
export class unnamed15_8 extends StructView {
    public static readonly CREATED_SEQUENCE_OFFSET = 0;
    public static readonly FIGURES_OFFSET = 4;
    public static readonly SIZE = 4 + figure.SIZE * MAX_FIGURES;
    declare public created_sequence: number;
    public figures: figure[];
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(unnamed15_8.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, unnamed15_8.SIZE);
        this.defineScalars({
            created_sequence: { offset: unnamed15_8.CREATED_SEQUENCE_OFFSET, kind: 'i32' },
        });
        this.figures = [];
        for (let i: number = 0; i < MAX_FIGURES; i++) {
            this.figures[i] = new figure(store, base + unnamed15_8.FIGURES_OFFSET + i * figure.SIZE);
        }
        if (!shared) {
            args.length >= 1 && (this.created_sequence = args[0]);
            args.length >= 2 && (this.figures = args[1]);
        }
    }
}
let data: unnamed15_8 = new unnamed15_8(0);
export function figure_get(id: number) {
    return data.figures[id];
}
export function figure_create(type: figure_type, x: number, y: number, dir: direction_type) {
    let id: number = 0;
    for (let i: number = 1; i < MAX_FIGURES; i++) {
        if (!data.figures[i].state) {
            id = i;
            break
        }
    }
    if (!id) {
        return data.figures[0];
    }
    let f: figure = data.figures[id];
    f.state = FIGURE_STATE_ALIVE;
    f.faction_id = 1;
    f.type = type;
    f.use_cross_country = 0;
    f.is_friendly = 1;
    f.created_sequence = data.created_sequence++;
    f.direction = dir;
    f.source_x = f.destination_x = f.previous_tile_x = f.x = x;
    f.source_y = f.destination_y = f.previous_tile_y = f.y = y;
    f.grid_offset = map_grid_offset(x, y);
    f.cross_country_x = 15 * x;
    f.cross_country_y = 15 * y;
    f.progress_on_tile = 15;
    f.phrase_sequence_city = f.phrase_sequence_exact = random_byte() & 3;
    f.name = figure_name_get(type, 0);
    map_figure_add(f);
    if (type == FIGURE_TRADE_CARAVAN || type == FIGURE_TRADE_SHIP) {
        f.trader_id = trader_create();
    }
    return f;
}
export function figure_delete(f: figure) {
    let b: building = building_get(f.building_id);
    switch (f.type) {
        case FIGURE_LABOR_SEEKER:
        case FIGURE_MARKET_BUYER:
            if (f.building_id) {
                b.figure_id2 = 0;
            }
            break
        case FIGURE_BALLISTA:
            b.figure_id4 = 0;
            break
        case FIGURE_DOCKER:
            for (let i: number = 0; i < 3; i++) {
                if (b.data.dock.docker_ids[i] == f.id) {
                    b.data.dock.docker_ids[i] = 0;
                }
            }
            break
        case FIGURE_ENEMY_CAESAR_LEGIONARY:
            city_emperor_mark_soldier_killed();
            break
        case FIGURE_EXPLOSION:
        case FIGURE_FORT_STANDARD:
        case FIGURE_ARROW:
        case FIGURE_JAVELIN:
        case FIGURE_BOLT:
        case FIGURE_SPEAR:
        case FIGURE_FISH_GULLS:
        case FIGURE_SHEEP:
        case FIGURE_WOLF:
        case FIGURE_ZEBRA:
        case FIGURE_DELIVERY_BOY:
        case FIGURE_PATRICIAN:
            break
        default:
            if (f.building_id) {
                b.figure_id = 0;
            }
            break
    }
    if (f.empire_city_id) {
        empire_city_remove_trader(f.empire_city_id, f.id);
    }
    if (f.immigrant_building_id) {
        b.immigrant_figure_id = 0;
    }
    figure_route_remove(f);
    map_figure_delete(f);
    let figure_id: number = f.id;
    memset(f, 0);
    f.id = figure_id;
}
export function figure_is_dead(f: figure) {
    return (f.state != FIGURE_STATE_ALIVE || f.action_state == FIGURE_ACTION_149_CORPSE) ? 1 : 0;
}
export function figure_is_enemy(f: figure) {
    return (f.type >= FIGURE_ENEMY43_SPEAR && f.type <= FIGURE_ENEMY_CAESAR_LEGIONARY) ? 1 : 0;
}
export function figure_is_legion(f: figure) {
    return (f.type >= FIGURE_FORT_JAVELIN && f.type <= FIGURE_FORT_LEGIONARY) ? 1 : 0;
}
export function figure_is_herd(f: figure) {
    return (f.type >= FIGURE_SHEEP && f.type <= FIGURE_ZEBRA) ? 1 : 0;
}
export function figure_init_scenario() {
    for (let i: number = 0; i < MAX_FIGURES; i++) {
        memset(data.figures[i], 0);
        data.figures[i].id = i;
    }
    data.created_sequence = 0;
}
function figure_save(buf: buffer, f: figure) {
    buffer_write_u8(buf, f.alternative_location_index);
    buffer_write_u8(buf, f.image_offset);
    buffer_write_u8(buf, f.is_enemy_image);
    buffer_write_u8(buf, f.flotsam_visible);
    buffer_write_i16(buf, f.image_id);
    buffer_write_i16(buf, f.cart_image_id);
    buffer_write_i16(buf, f.next_figure_id_on_same_tile);
    buffer_write_u8(buf, f.type);
    buffer_write_u8(buf, f.resource_id);
    buffer_write_u8(buf, f.use_cross_country);
    buffer_write_u8(buf, f.is_friendly);
    buffer_write_u8(buf, f.state);
    buffer_write_u8(buf, f.faction_id);
    buffer_write_u8(buf, f.action_state_before_attack);
    buffer_write_i8(buf, f.direction);
    buffer_write_i8(buf, f.previous_tile_direction);
    buffer_write_i8(buf, f.attack_direction);
    buffer_write_u8(buf, f.x);
    buffer_write_u8(buf, f.y);
    buffer_write_u8(buf, f.previous_tile_x);
    buffer_write_u8(buf, f.previous_tile_y);
    buffer_write_u8(buf, f.missile_damage);
    buffer_write_u8(buf, f.damage);
    buffer_write_i16(buf, f.grid_offset);
    buffer_write_u8(buf, f.destination_x);
    buffer_write_u8(buf, f.destination_y);
    buffer_write_i16(buf, f.destination_grid_offset);
    buffer_write_u8(buf, f.source_x);
    buffer_write_u8(buf, f.source_y);
    buffer_write_u8(buf, f.formation_position_x.soldier);
    buffer_write_u8(buf, f.formation_position_y.soldier);
    buffer_write_i16(buf, f.__unused_24);
    buffer_write_i16(buf, f.wait_ticks);
    buffer_write_u8(buf, f.action_state);
    buffer_write_u8(buf, f.progress_on_tile);
    buffer_write_i16(buf, f.routing_path_id);
    buffer_write_i16(buf, f.routing_path_current_tile);
    buffer_write_i16(buf, f.routing_path_length);
    buffer_write_u8(buf, f.in_building_wait_ticks);
    buffer_write_u8(buf, f.is_on_road);
    buffer_write_i16(buf, f.max_roam_length);
    buffer_write_i16(buf, f.roam_length);
    buffer_write_u8(buf, f.roam_choose_destination);
    buffer_write_u8(buf, f.roam_random_counter);
    buffer_write_i8(buf, f.roam_turn_direction);
    buffer_write_i8(buf, f.roam_ticks_until_next_turn);
    buffer_write_i16(buf, f.cross_country_x);
    buffer_write_i16(buf, f.cross_country_y);
    buffer_write_i16(buf, f.cc_destination_x);
    buffer_write_i16(buf, f.cc_destination_y);
    buffer_write_i16(buf, f.cc_delta_x);
    buffer_write_i16(buf, f.cc_delta_y);
    buffer_write_i16(buf, f.cc_delta_xy);
    buffer_write_u8(buf, f.cc_direction);
    buffer_write_u8(buf, f.speed_multiplier);
    buffer_write_i16(buf, f.building_id);
    buffer_write_i16(buf, f.immigrant_building_id);
    buffer_write_i16(buf, f.destination_building_id);
    buffer_write_i16(buf, f.formation_id);
    buffer_write_u8(buf, f.index_in_formation);
    buffer_write_u8(buf, f.formation_at_rest);
    buffer_write_u8(buf, f.migrant_num_people);
    buffer_write_u8(buf, f.is_ghost);
    buffer_write_u8(buf, f.min_max_seen);
    buffer_write_u8(buf, f.__unused_57);
    buffer_write_i16(buf, f.leading_figure_id);
    buffer_write_u8(buf, f.attack_image_offset);
    buffer_write_u8(buf, f.wait_ticks_missile);
    buffer_write_i8(buf, f.x_offset_cart);
    buffer_write_i8(buf, f.y_offset_cart);
    buffer_write_u8(buf, f.empire_city_id);
    buffer_write_u8(buf, f.trader_amount_bought);
    buffer_write_i16(buf, f.name);
    buffer_write_u8(buf, f.terrain_usage);
    buffer_write_u8(buf, f.loads_sold_or_carrying);
    buffer_write_u8(buf, f.is_boat);
    buffer_write_u8(buf, f.height_adjusted_ticks);
    buffer_write_u8(buf, f.current_height);
    buffer_write_u8(buf, f.target_height);
    buffer_write_u8(buf, f.collecting_item_id);
    buffer_write_u8(buf, f.trade_ship_failed_dock_attempts);
    buffer_write_u8(buf, f.phrase_sequence_exact);
    buffer_write_i8(buf, f.phrase_id);
    buffer_write_u8(buf, f.phrase_sequence_city);
    buffer_write_u8(buf, f.trader_id);
    buffer_write_u8(buf, f.wait_ticks_next_target);
    buffer_write_u8(buf, f.__unused_6f);
    buffer_write_i16(buf, f.target_figure_id);
    buffer_write_i16(buf, f.targeted_by_figure_id);
    buffer_write_u16(buf, f.created_sequence);
    buffer_write_u16(buf, f.target_figure_created_sequence);
    buffer_write_u8(buf, f.figures_on_same_tile_index);
    buffer_write_u8(buf, f.num_attackers);
    buffer_write_i16(buf, f.attacker_id1);
    buffer_write_i16(buf, f.attacker_id2);
    buffer_write_i16(buf, f.opponent_id);
}
function figure_load(buf: buffer, f: figure) {
    f.alternative_location_index = buffer_read_u8(buf);
    f.image_offset = buffer_read_u8(buf);
    f.is_enemy_image = buffer_read_u8(buf);
    f.flotsam_visible = buffer_read_u8(buf);
    f.image_id = buffer_read_i16(buf);
    f.cart_image_id = buffer_read_i16(buf);
    f.next_figure_id_on_same_tile = buffer_read_i16(buf);
    f.type = buffer_read_u8(buf);
    f.resource_id = buffer_read_u8(buf);
    f.use_cross_country = buffer_read_u8(buf);
    f.is_friendly = buffer_read_u8(buf);
    f.state = buffer_read_u8(buf);
    f.faction_id = buffer_read_u8(buf);
    f.action_state_before_attack = buffer_read_u8(buf);
    f.direction = buffer_read_i8(buf);
    f.previous_tile_direction = buffer_read_i8(buf);
    f.attack_direction = buffer_read_i8(buf);
    f.x = buffer_read_u8(buf);
    f.y = buffer_read_u8(buf);
    f.previous_tile_x = buffer_read_u8(buf);
    f.previous_tile_y = buffer_read_u8(buf);
    f.missile_damage = buffer_read_u8(buf);
    f.damage = buffer_read_u8(buf);
    f.grid_offset = buffer_read_i16(buf);
    f.destination_x = buffer_read_u8(buf);
    f.destination_y = buffer_read_u8(buf);
    f.destination_grid_offset = buffer_read_i16(buf);
    f.source_x = buffer_read_u8(buf);
    f.source_y = buffer_read_u8(buf);
    f.formation_position_x.soldier = buffer_read_u8(buf);
    f.formation_position_y.soldier = buffer_read_u8(buf);
    f.__unused_24 = buffer_read_i16(buf);
    f.wait_ticks = buffer_read_i16(buf);
    f.action_state = buffer_read_u8(buf);
    f.progress_on_tile = buffer_read_u8(buf);
    f.routing_path_id = buffer_read_i16(buf);
    f.routing_path_current_tile = buffer_read_i16(buf);
    f.routing_path_length = buffer_read_i16(buf);
    f.in_building_wait_ticks = buffer_read_u8(buf);
    f.is_on_road = buffer_read_u8(buf);
    f.max_roam_length = buffer_read_i16(buf);
    f.roam_length = buffer_read_i16(buf);
    f.roam_choose_destination = buffer_read_u8(buf);
    f.roam_random_counter = buffer_read_u8(buf);
    f.roam_turn_direction = buffer_read_i8(buf);
    f.roam_ticks_until_next_turn = buffer_read_i8(buf);
    f.cross_country_x = buffer_read_i16(buf);
    f.cross_country_y = buffer_read_i16(buf);
    f.cc_destination_x = buffer_read_i16(buf);
    f.cc_destination_y = buffer_read_i16(buf);
    f.cc_delta_x = buffer_read_i16(buf);
    f.cc_delta_y = buffer_read_i16(buf);
    f.cc_delta_xy = buffer_read_i16(buf);
    f.cc_direction = buffer_read_u8(buf);
    f.speed_multiplier = buffer_read_u8(buf);
    f.building_id = buffer_read_i16(buf);
    f.immigrant_building_id = buffer_read_i16(buf);
    f.destination_building_id = buffer_read_i16(buf);
    f.formation_id = buffer_read_i16(buf);
    f.index_in_formation = buffer_read_u8(buf);
    f.formation_at_rest = buffer_read_u8(buf);
    f.migrant_num_people = buffer_read_u8(buf);
    f.is_ghost = buffer_read_u8(buf);
    f.min_max_seen = buffer_read_u8(buf);
    f.__unused_57 = buffer_read_u8(buf);
    f.leading_figure_id = buffer_read_i16(buf);
    f.attack_image_offset = buffer_read_u8(buf);
    f.wait_ticks_missile = buffer_read_u8(buf);
    f.x_offset_cart = buffer_read_i8(buf);
    f.y_offset_cart = buffer_read_i8(buf);
    f.empire_city_id = buffer_read_u8(buf);
    f.trader_amount_bought = buffer_read_u8(buf);
    f.name = buffer_read_i16(buf);
    f.terrain_usage = buffer_read_u8(buf);
    f.loads_sold_or_carrying = buffer_read_u8(buf);
    f.is_boat = buffer_read_u8(buf);
    f.height_adjusted_ticks = buffer_read_u8(buf);
    f.current_height = buffer_read_u8(buf);
    f.target_height = buffer_read_u8(buf);
    f.collecting_item_id = buffer_read_u8(buf);
    f.trade_ship_failed_dock_attempts = buffer_read_u8(buf);
    f.phrase_sequence_exact = buffer_read_u8(buf);
    f.phrase_id = buffer_read_i8(buf);
    f.phrase_sequence_city = buffer_read_u8(buf);
    f.trader_id = buffer_read_u8(buf);
    f.wait_ticks_next_target = buffer_read_u8(buf);
    f.__unused_6f = buffer_read_u8(buf);
    f.target_figure_id = buffer_read_i16(buf);
    f.targeted_by_figure_id = buffer_read_i16(buf);
    f.created_sequence = buffer_read_u16(buf);
    f.target_figure_created_sequence = buffer_read_u16(buf);
    f.figures_on_same_tile_index = buffer_read_u8(buf);
    f.num_attackers = buffer_read_u8(buf);
    f.attacker_id1 = buffer_read_i16(buf);
    f.attacker_id2 = buffer_read_i16(buf);
    f.opponent_id = buffer_read_i16(buf);
}
export function figure_save_state(list: buffer, seq: buffer) {
    buffer_write_i32(seq, data.created_sequence);
    for (let i: number = 0; i < MAX_FIGURES; i++) {
        figure_save(list, data.figures[i]);
    }
}
export function figure_load_state(list: buffer, seq: buffer) {
    data.created_sequence = buffer_read_i32(seq);
    for (let i: number = 0; i < MAX_FIGURES; i++) {
        figure_load(list, data.figures[i]);
        data.figures[i].id = i;
    }
}
