
import { city_figures_add_soldier } from 'city/figures';
import { city_map_exit_point } from 'city/map';
import { calc_missile_shooter_direction } from 'core/calc';
import { direction_type } from 'core/direction';
import { image_group } from 'core/image';
import { group_terrain } from 'core/image_group';
import { figure_action } from 'figure/action';
import { figure_combat_attack_figure_at, figure_combat_get_missile_target_for_soldier, figure_combat_get_target_for_soldier, figure_combat_handle_attack, figure_combat_handle_corpse } from 'figure/combat';
import { figure, figure_get, figure_is_dead } from 'figure/figure';
import { formation, formation_get, formation_record_missile_fired, formation_type } from 'figure/formation';
import { formation_layout_position_x, formation_layout_position_y } from 'figure/formation_layout';
import { figure_image_corpse_offset, figure_image_increase_offset, figure_image_missile_launcher_offset, figure_image_normalize_direction } from 'figure/image';
import { figure_movement_move_ticks } from 'figure/movement';
import { figure_properties_for_type } from 'figure/properties';
import { figure_route_remove } from 'figure/route';
import { figure_state, figure_type, terrain_usage } from 'figure/type';
import { figure_create_missile } from 'figuretype/missile';
import { map_figure_add, map_figure_delete, map_figure_update } from 'map/figure';
import { map_grid_direction_delta, map_grid_offset } from 'map/grid';
import { map_point, map_point_get_last_result, map_tile } from 'map/point';
import DIR_FIGURE_AT_DESTINATION = direction_type.DIR_FIGURE_AT_DESTINATION;
import DIR_FIGURE_REROUTE = direction_type.DIR_FIGURE_REROUTE;
import DIR_FIGURE_LOST = direction_type.DIR_FIGURE_LOST;
import FIGURE_ACTION_80_SOLDIER_AT_REST = figure_action.FIGURE_ACTION_80_SOLDIER_AT_REST;
import FIGURE_ACTION_81_SOLDIER_GOING_TO_FORT = figure_action.FIGURE_ACTION_81_SOLDIER_GOING_TO_FORT;
import FIGURE_ACTION_82_SOLDIER_RETURNING_TO_BARRACKS = figure_action.FIGURE_ACTION_82_SOLDIER_RETURNING_TO_BARRACKS;
import FIGURE_ACTION_83_SOLDIER_GOING_TO_STANDARD = figure_action.FIGURE_ACTION_83_SOLDIER_GOING_TO_STANDARD;
import FIGURE_ACTION_84_SOLDIER_AT_STANDARD = figure_action.FIGURE_ACTION_84_SOLDIER_AT_STANDARD;
import FIGURE_ACTION_85_SOLDIER_GOING_TO_MILITARY_ACADEMY = figure_action.FIGURE_ACTION_85_SOLDIER_GOING_TO_MILITARY_ACADEMY;
import FIGURE_ACTION_86_SOLDIER_MOPPING_UP = figure_action.FIGURE_ACTION_86_SOLDIER_MOPPING_UP;
import FIGURE_ACTION_87_SOLDIER_GOING_TO_DISTANT_BATTLE = figure_action.FIGURE_ACTION_87_SOLDIER_GOING_TO_DISTANT_BATTLE;
import FIGURE_ACTION_88_SOLDIER_RETURNING_FROM_DISTANT_BATTLE = figure_action.FIGURE_ACTION_88_SOLDIER_RETURNING_FROM_DISTANT_BATTLE;
import FIGURE_ACTION_89_SOLDIER_AT_DISTANT_BATTLE = figure_action.FIGURE_ACTION_89_SOLDIER_AT_DISTANT_BATTLE;
import FIGURE_ACTION_148_FLEEING = figure_action.FIGURE_ACTION_148_FLEEING;
import FIGURE_ACTION_149_CORPSE = figure_action.FIGURE_ACTION_149_CORPSE;
import FIGURE_ACTION_150_ATTACK = figure_action.FIGURE_ACTION_150_ATTACK;
import FIGURE_FORT_JAVELIN = figure_type.FIGURE_FORT_JAVELIN;
import FIGURE_FORT_MOUNTED = figure_type.FIGURE_FORT_MOUNTED;
import FIGURE_FORT_LEGIONARY = figure_type.FIGURE_FORT_LEGIONARY;
import FIGURE_JAVELIN = figure_type.FIGURE_JAVELIN;
import FIGURE_STATE_DEAD = figure_state.FIGURE_STATE_DEAD;
import TERRAIN_USAGE_ANY = terrain_usage.TERRAIN_USAGE_ANY;
import GROUP_FIGURE_FORT_FLAGS = group_terrain.GROUP_FIGURE_FORT_FLAGS;
import GROUP_BUILDING_FORT_JAVELIN = group_terrain.GROUP_BUILDING_FORT_JAVELIN;
import GROUP_BUILDING_FORT_LEGIONARY = group_terrain.GROUP_BUILDING_FORT_LEGIONARY;
import GROUP_FIGURE_FORT_MOUNTED = group_terrain.GROUP_FIGURE_FORT_MOUNTED;
import GROUP_FIGURE_FORT_STANDARD_POLE = group_terrain.GROUP_FIGURE_FORT_STANDARD_POLE;
import FORMATION_COLUMN = formation_type.FORMATION_COLUMN;
import FORMATION_AT_REST = formation_type.FORMATION_AT_REST;
let ALTERNATIVE_POINTS: map_point[] = [
    new map_point(-1, -6),
    new map_point(0, -1), new map_point(1, -1), new map_point(1, 0), new map_point(1, 1), new map_point(0, 1), new map_point(-1, 1), new map_point(-1, 0), new map_point(-1, -1),
    new map_point(0, -2), new map_point(1, -2), new map_point(2, -2), new map_point(2, -1), new map_point(2, 0), new map_point(2, 1), new map_point(2, 2), new map_point(1, 2),
    new map_point(0, 2), new map_point(-1, 2), new map_point(-2, 2), new map_point(-2, 1), new map_point(-2, 0), new map_point(-2, -1), new map_point(-2, -2), new map_point(-1, -2),
    new map_point(0, -3), new map_point(1, -3), new map_point(2, -3), new map_point(3, -3), new map_point(3, -2), new map_point(3, -1), new map_point(3, 0), new map_point(3, 1),
    new map_point(3, 2), new map_point(3, 3), new map_point(2, 3), new map_point(1, 3), new map_point(0, 3), new map_point(-1, 3), new map_point(-2, 3), new map_point(-3, 3),
    new map_point(-3, 2), new map_point(-3, 1), new map_point(-3, 0), new map_point(-3, -1), new map_point(-3, -2), new map_point(-3, -3), new map_point(-2, -3), new map_point(-1, -3),
    new map_point(0, -4), new map_point(1, -4), new map_point(2, -4), new map_point(3, -4), new map_point(4, -4), new map_point(4, -3), new map_point(4, -2), new map_point(4, -1),
    new map_point(4, 0), new map_point(4, 1), new map_point(4, 2), new map_point(4, 3), new map_point(4, 4), new map_point(3, 4), new map_point(2, 4), new map_point(1, 4),
    new map_point(0, 4), new map_point(-1, 4), new map_point(-2, 4), new map_point(-3, 4), new map_point(-4, 4), new map_point(-4, 3), new map_point(-4, 2), new map_point(-4, 1),
    new map_point(-4, 0), new map_point(-4, -1), new map_point(-4, -2), new map_point(-4, -3), new map_point(-4, -4), new map_point(-3, -4), new map_point(-2, -4), new map_point(-1, -4),
    new map_point(0, -5), new map_point(1, -5), new map_point(2, -5), new map_point(3, -5), new map_point(4, -5), new map_point(5, -5), new map_point(5, -4), new map_point(5, -3),
    new map_point(5, -2), new map_point(5, -1), new map_point(5, 0), new map_point(5, 1), new map_point(5, 2), new map_point(5, 3), new map_point(5, 4), new map_point(5, 5),
    new map_point(4, 5), new map_point(3, 5), new map_point(2, 5), new map_point(1, 5), new map_point(0, 5), new map_point(-1, 5), new map_point(-2, 5), new map_point(-3, 5),
    new map_point(-4, 5), new map_point(-5, 5), new map_point(-5, 4), new map_point(-5, 3), new map_point(-5, 2), new map_point(-5, 1), new map_point(-5, 0), new map_point(-5, -1),
    new map_point(-5, -2), new map_point(-5, -3), new map_point(-5, -4), new map_point(-5, -5), new map_point(-4, -5), new map_point(-3, -5), new map_point(-2, -5), new map_point(-1, -5),
    new map_point(0, -6), new map_point(1, -6), new map_point(2, -6), new map_point(3, -6), new map_point(4, -6), new map_point(5, -6), new map_point(6, -6), new map_point(6, -5),
    new map_point(6, -4), new map_point(6, -3), new map_point(6, -2), new map_point(6, -1), new map_point(6, 0), new map_point(6, 1), new map_point(6, 2), new map_point(6, 3),
    new map_point(6, 4), new map_point(6, 5), new map_point(6, 6), new map_point(5, 6), new map_point(4, 6), new map_point(3, 6), new map_point(2, 6), new map_point(1, 6),
    new map_point(0, 6), new map_point(-1, 6), new map_point(-2, 6), new map_point(-3, 6), new map_point(-4, 6), new map_point(-5, 6), new map_point(-6, 6), new map_point(-6, 5),
    new map_point(-6, 4), new map_point(-6, 3), new map_point(-6, 2), new map_point(-6, 1), new map_point(-6, 0), new map_point(-6, -1), new map_point(-6, -2), new map_point(-6, -3),
    new map_point(-6, -4), new map_point(-6, -5), new map_point(-6, -6), new map_point(-5, -6), new map_point(-4, -6), new map_point(-3, -6), new map_point(-2, -6), new map_point(-1, -6),
];
export function figure_military_standard_action(f: figure) {
    let m: formation = formation_get(f.formation_id);
    f.terrain_usage = TERRAIN_USAGE_ANY;
    figure_image_increase_offset(f, 16);
    map_figure_delete(f);
    if (m.is_at_fort) {
        f.x = m.x;
        f.y = m.y;
    } else {
        f.x = m.standard_x;
        f.y = m.standard_y;
    }
    f.grid_offset = map_grid_offset(f.x, f.y);
    f.cross_country_x = 15 * f.x + 7;
    f.cross_country_y = 15 * f.y + 7;
    map_figure_add(f);
    f.image_id = image_group(GROUP_FIGURE_FORT_STANDARD_POLE) + 20 - Math.trunc(m.morale / 5);
    if (m.figure_type == FIGURE_FORT_LEGIONARY) {
        if (m.is_halted) {
            f.cart_image_id = image_group(GROUP_FIGURE_FORT_FLAGS) + 8;
        } else {
            f.cart_image_id = image_group(GROUP_FIGURE_FORT_FLAGS) + Math.trunc(f.image_offset / 2);
        }
    } else if (m.figure_type == FIGURE_FORT_MOUNTED) {
        if (m.is_halted) {
            f.cart_image_id = image_group(GROUP_FIGURE_FORT_FLAGS) + 26;
        } else {
            f.cart_image_id = image_group(GROUP_FIGURE_FORT_FLAGS) + 18 + Math.trunc(f.image_offset / 2);
        }
    } else {
        if (m.is_halted) {
            f.cart_image_id = image_group(GROUP_FIGURE_FORT_FLAGS) + 17;
        } else {
            f.cart_image_id = image_group(GROUP_FIGURE_FORT_FLAGS) + 9 + Math.trunc(f.image_offset / 2);
        }
    }
}
function javelin_launch_missile(f: figure) {
    let tile: map_point = new map_point(-1, -1);
    f.wait_ticks_missile++;
    if (f.wait_ticks_missile > figure_properties_for_type(f.type).missile_delay) {
        f.wait_ticks_missile = 0;
        if (figure_combat_get_missile_target_for_soldier(f, 10, tile)) {
            f.attack_image_offset = 1;
            f.direction = calc_missile_shooter_direction(f.x, f.y, tile.x, tile.y);
        } else {
            f.attack_image_offset = 0;
        }
    }
    if (f.attack_image_offset) {
        if (f.attack_image_offset == 1) {
            if (tile.x == -1 || tile.y == -1) {
                map_point_get_last_result(tile);
            }
            figure_create_missile(f.id, f.x, f.y, tile.x, tile.y, FIGURE_JAVELIN);
            formation_record_missile_fired(formation_get(f.formation_id));
        }
        f.attack_image_offset++;
        if (f.attack_image_offset > 100) {
            f.attack_image_offset = 0;
        }
    }
}
function legionary_attack_adjacent_enemy(f: figure) {
    for (let i: number = 0; i < 8 && f.action_state != FIGURE_ACTION_150_ATTACK; i++) {
        figure_combat_attack_figure_at(f, f.grid_offset + map_grid_direction_delta(i));
    }
}
function find_mop_up_target(f: figure) {
    let target_id: number = f.target_figure_id;
    if (figure_is_dead(figure_get(target_id))) {
        f.target_figure_id = 0;
        target_id = 0;
    }
    if (target_id <= 0) {
        target_id = figure_combat_get_target_for_soldier(f.x, f.y, 20);
        if (target_id) {
            let target: figure = figure_get(target_id);
            f.destination_x = target.x;
            f.destination_y = target.y;
            f.target_figure_id = target_id;
            target.targeted_by_figure_id = f.id;
            f.target_figure_created_sequence = target.created_sequence;
        } else {
            f.action_state = FIGURE_ACTION_84_SOLDIER_AT_STANDARD;
            f.image_offset = 0;
        }
        figure_route_remove(f);
    }
    return target_id;
}
function update_image_javelin(f: figure, dir: number) {
    let image_id: number = image_group(GROUP_BUILDING_FORT_JAVELIN);
    if (f.action_state == FIGURE_ACTION_150_ATTACK) {
        if (f.attack_image_offset < 12) {
            f.image_id = image_id + 96 + dir;
        } else {
            f.image_id = image_id + 96 + dir + 8 * (Math.trunc((f.attack_image_offset - 12) / 2));
        }
    } else if (f.action_state == FIGURE_ACTION_149_CORPSE) {
        f.image_id = image_id + 144 + figure_image_corpse_offset(f);
    } else if (f.action_state == FIGURE_ACTION_84_SOLDIER_AT_STANDARD) {
        f.image_id = image_id + 96 + dir +
            8 * figure_image_missile_launcher_offset(f);
    } else {
        f.image_id = image_id + dir + 8 * f.image_offset;
    }
}
function update_image_mounted(f: figure, dir: number) {
    let image_id: number = image_group(GROUP_FIGURE_FORT_MOUNTED);
    if (f.action_state == FIGURE_ACTION_150_ATTACK) {
        if (f.attack_image_offset < 12) {
            f.image_id = image_id + 96 + dir;
        } else {
            f.image_id = image_id + 96 + dir + 8 * (Math.trunc((f.attack_image_offset - 12) / 2));
        }
    } else if (f.action_state == FIGURE_ACTION_149_CORPSE) {
        f.image_id = image_id + 144 + figure_image_corpse_offset(f);
    } else {
        f.image_id = image_id + dir + 8 * f.image_offset;
    }
}
function update_image_legionary(f: figure, m: formation, dir: number) {
    let image_id: number = image_group(GROUP_BUILDING_FORT_LEGIONARY);
    if (f.action_state == FIGURE_ACTION_150_ATTACK) {
        if (f.attack_image_offset < 12) {
            f.image_id = image_id + 96 + dir;
        } else {
            f.image_id = image_id + 96 + dir + 8 * (Math.trunc((f.attack_image_offset - 12) / 2));
        }
    } else if (f.action_state == FIGURE_ACTION_149_CORPSE) {
        f.image_id = image_id + 152 + figure_image_corpse_offset(f);
    } else if (f.action_state == FIGURE_ACTION_84_SOLDIER_AT_STANDARD) {
        if (m.is_halted && m.layout == FORMATION_COLUMN && m.missile_attack_timeout) {
            f.image_id = image_id + dir + 144;
        } else {
            f.image_id = image_id + dir;
        }
    } else {
        f.image_id = image_id + dir + 8 * f.image_offset;
    }
}
function update_image(f: figure, m: formation) {
    let dir: number;
    if (f.action_state == FIGURE_ACTION_150_ATTACK) {
        dir = f.attack_direction;
    } else if (m.missile_fired) {
        dir = f.direction;
    } else if (f.action_state == FIGURE_ACTION_84_SOLDIER_AT_STANDARD) {
        dir = m.direction;
    } else if (f.direction < 8) {
        dir = f.direction;
    } else {
        dir = f.previous_tile_direction;
    }
    dir = figure_image_normalize_direction(dir);
    if (f.type == FIGURE_FORT_JAVELIN) {
        update_image_javelin(f, dir);
    } else if (f.type == FIGURE_FORT_MOUNTED) {
        update_image_mounted(f, dir);
    } else if (f.type == FIGURE_FORT_LEGIONARY) {
        update_image_legionary(f, m, dir);
    }
}
export function figure_soldier_action(f: figure) {
    let m: formation = formation_get(f.formation_id);
    city_figures_add_soldier();
    f.terrain_usage = TERRAIN_USAGE_ANY;
    figure_image_increase_offset(f, 12);
    f.cart_image_id = 0;
    if (m.in_use != 1) {
        f.action_state = FIGURE_ACTION_149_CORPSE;
    }
    let speed_factor: number;
    if (f.type == FIGURE_FORT_MOUNTED) {
        speed_factor = 3;
    } else if (f.type == FIGURE_FORT_JAVELIN) {
        speed_factor = 2;
    } else {
        speed_factor = 1;
    }
    let layout: number = m.layout;
    if (f.formation_at_rest || f.action_state == FIGURE_ACTION_81_SOLDIER_GOING_TO_FORT) {
        layout = FORMATION_AT_REST;
    }
    f.formation_position_x.soldier = m.x + formation_layout_position_x(layout, f.index_in_formation);
    f.formation_position_y.soldier = m.y + formation_layout_position_y(layout, f.index_in_formation);
    switch (f.action_state) {
        case FIGURE_ACTION_150_ATTACK:
            figure_combat_handle_attack(f);
            break
        case FIGURE_ACTION_149_CORPSE:
            figure_combat_handle_corpse(f);
            break
        case FIGURE_ACTION_80_SOLDIER_AT_REST:
            map_figure_update(f);
            f.wait_ticks = 0;
            f.formation_at_rest = 1;
            f.image_offset = 0;
            if (f.x != f.formation_position_x.soldier || f.y != f.formation_position_y.soldier) {
                f.action_state = FIGURE_ACTION_81_SOLDIER_GOING_TO_FORT;
            }
            break
        case FIGURE_ACTION_81_SOLDIER_GOING_TO_FORT:
        case FIGURE_ACTION_148_FLEEING:
            f.wait_ticks = 0;
            f.formation_at_rest = 1;
            f.destination_x = f.formation_position_x.soldier;
            f.destination_y = f.formation_position_y.soldier;
            f.destination_grid_offset = map_grid_offset(f.destination_x, f.destination_y);
            figure_movement_move_ticks(f, speed_factor);
            if (f.direction == DIR_FIGURE_AT_DESTINATION) {
                f.action_state = FIGURE_ACTION_80_SOLDIER_AT_REST;
            } else if (f.direction == DIR_FIGURE_REROUTE) {
                figure_route_remove(f);
            } else if (f.direction == DIR_FIGURE_LOST) {
                f.state = FIGURE_STATE_DEAD;
            }
            break
        case FIGURE_ACTION_82_SOLDIER_RETURNING_TO_BARRACKS:
            f.formation_at_rest = 1;
            f.destination_x = f.source_x;
            f.destination_y = f.source_y;
            figure_movement_move_ticks(f, speed_factor);
            if (f.direction == DIR_FIGURE_AT_DESTINATION || f.direction == DIR_FIGURE_LOST) {
                f.state = FIGURE_STATE_DEAD;
            } else if (f.direction == DIR_FIGURE_REROUTE) {
                figure_route_remove(f);
            }
            break
        case FIGURE_ACTION_83_SOLDIER_GOING_TO_STANDARD:
            f.formation_at_rest = 0;
            f.destination_x = m.standard_x + formation_layout_position_x(m.layout, f.index_in_formation);
            f.destination_y = m.standard_y + formation_layout_position_y(m.layout, f.index_in_formation);
            if (f.alternative_location_index) {
                f.destination_x += ALTERNATIVE_POINTS[f.alternative_location_index].x
                f.destination_y += ALTERNATIVE_POINTS[f.alternative_location_index].y
            }
            f.destination_grid_offset = map_grid_offset(f.destination_x, f.destination_y);
            figure_movement_move_ticks(f, speed_factor);
            if (f.direction == DIR_FIGURE_AT_DESTINATION) {
                f.action_state = FIGURE_ACTION_84_SOLDIER_AT_STANDARD;
                f.image_offset = 0;
            } else if (f.direction == DIR_FIGURE_REROUTE) {
                figure_route_remove(f);
            } else if (f.direction == DIR_FIGURE_LOST) {
                f.alternative_location_index++;
                if (f.alternative_location_index > 168) {
                    f.state = FIGURE_STATE_DEAD;
                }
                f.image_offset = 0;
            }
            break
        case FIGURE_ACTION_84_SOLDIER_AT_STANDARD:
            f.formation_at_rest = 0;
            f.image_offset = 0;
            map_figure_update(f);
            f.destination_x = m.standard_x + formation_layout_position_x(m.layout, f.index_in_formation);
            f.destination_y = m.standard_y + formation_layout_position_y(m.layout, f.index_in_formation);
            if (f.alternative_location_index) {
                f.destination_x += ALTERNATIVE_POINTS[f.alternative_location_index].x
                f.destination_y += ALTERNATIVE_POINTS[f.alternative_location_index].y
            }
            if (f.x != f.destination_x || f.y != f.destination_y) {
                if (m.missile_fired <= 0 && m.recent_fight <= 0 && m.missile_attack_timeout <= 0) {
                    f.action_state = FIGURE_ACTION_83_SOLDIER_GOING_TO_STANDARD;
                    f.alternative_location_index = 0;
                }
            }
            if (f.action_state != FIGURE_ACTION_83_SOLDIER_GOING_TO_STANDARD) {
                if (f.type == FIGURE_FORT_JAVELIN) {
                    javelin_launch_missile(f);
                } else if (f.type == FIGURE_FORT_LEGIONARY) {
                    legionary_attack_adjacent_enemy(f);
                }
            }
            break
        case FIGURE_ACTION_85_SOLDIER_GOING_TO_MILITARY_ACADEMY:
            m.has_military_training = 1;
            f.formation_at_rest = 1;
            figure_movement_move_ticks(f, speed_factor);
            if (f.direction == DIR_FIGURE_AT_DESTINATION) {
                f.action_state = FIGURE_ACTION_81_SOLDIER_GOING_TO_FORT;
            } else if (f.direction == DIR_FIGURE_REROUTE) {
                figure_route_remove(f);
            } else if (f.direction == DIR_FIGURE_LOST) {
                f.state = FIGURE_STATE_DEAD;
            }
            break
        case FIGURE_ACTION_86_SOLDIER_MOPPING_UP:
            f.formation_at_rest = 0;
            if (find_mop_up_target(f)) {
                figure_movement_move_ticks(f, speed_factor);
                if (f.direction == DIR_FIGURE_AT_DESTINATION) {
                    let target: figure = figure_get(f.target_figure_id);
                    f.destination_x = target.x;
                    f.destination_y = target.y;
                    figure_route_remove(f);
                } else if (f.direction == DIR_FIGURE_REROUTE || f.direction == DIR_FIGURE_LOST) {
                    f.action_state = FIGURE_ACTION_84_SOLDIER_AT_STANDARD;
                    f.target_figure_id = 0;
                    f.image_offset = 0;
                }
            }
            break
        case FIGURE_ACTION_87_SOLDIER_GOING_TO_DISTANT_BATTLE:
            {
                let exit: map_tile = city_map_exit_point();
                f.formation_at_rest = 0;
                f.destination_x = exit.x;
                f.destination_y = exit.y;
                figure_movement_move_ticks(f, speed_factor);
                if (f.direction == DIR_FIGURE_AT_DESTINATION) {
                    f.action_state = FIGURE_ACTION_89_SOLDIER_AT_DISTANT_BATTLE;
                    figure_route_remove(f);
                } else if (f.direction == DIR_FIGURE_REROUTE) {
                    figure_route_remove(f);
                } else if (f.direction == DIR_FIGURE_LOST) {
                    f.state = FIGURE_STATE_DEAD;
                }
                break
            }
        case FIGURE_ACTION_88_SOLDIER_RETURNING_FROM_DISTANT_BATTLE:
            f.is_ghost = 0;
            f.wait_ticks = 0;
            f.formation_at_rest = 1;
            f.destination_x = f.formation_position_x.soldier;
            f.destination_y = f.formation_position_y.soldier;
            f.destination_grid_offset = map_grid_offset(f.destination_x, f.destination_y);
            figure_movement_move_ticks(f, speed_factor);
            if (f.direction == DIR_FIGURE_AT_DESTINATION) {
                f.action_state = FIGURE_ACTION_80_SOLDIER_AT_REST;
            } else if (f.direction == DIR_FIGURE_REROUTE) {
                figure_route_remove(f);
            } else if (f.direction == DIR_FIGURE_LOST) {
                f.state = FIGURE_STATE_DEAD;
            }
            break
        case FIGURE_ACTION_89_SOLDIER_AT_DISTANT_BATTLE:
            f.is_ghost = 1;
            f.formation_at_rest = 1;
            break
    }
    update_image(f, m);
}
