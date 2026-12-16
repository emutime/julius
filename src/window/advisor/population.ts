import { COLOR_RED } from 'graphics/color';
import { Ref } from '../../../ext/crt';
export const ADVISOR_HEIGHT = 27;
import { advisor_type } from 'city/constants';
import { no_immigration_cause } from 'city/constants';
import NO_IMMIGRATION_LOW_WAGES = no_immigration_cause.NO_IMMIGRATION_LOW_WAGES;
import NO_IMMIGRATION_NO_JOBS = no_immigration_cause.NO_IMMIGRATION_NO_JOBS;
import NO_IMMIGRATION_NO_FOOD = no_immigration_cause.NO_IMMIGRATION_NO_FOOD;
import NO_IMMIGRATION_HIGH_TAXES = no_immigration_cause.NO_IMMIGRATION_HIGH_TAXES;
import NO_IMMIGRATION_MANY_TENTS = no_immigration_cause.NO_IMMIGRATION_MANY_TENTS;
import NO_IMMIGRATION_LOW_MOOD = no_immigration_cause.NO_IMMIGRATION_LOW_MOOD;
import { resource_trade_status } from 'city/constants';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { city_migration_no_immigration_cause } from 'city/migration';
import { city_migration_no_room_for_immigrants } from 'city/migration';
import { city_migration_percentage } from 'city/migration';
import { city_migration_newcomers } from 'city/migration';
import { city_population_monthly_count } from 'city/population';
import { city_population_at_month } from 'city/population';
import { city_population_at_age } from 'city/population';
import { city_population_at_level } from 'city/population';
import { city_population_graph_order } from 'city/population';
import { city_population_set_graph_order } from 'city/population';
import { resource_type } from 'game/resource';
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import { resource_list } from 'city/resource';
import { city_resource_food_types_available } from 'city/resource';
import { city_resource_food_stored } from 'city/resource';
import { city_resource_food_needed } from 'city/resource';
import { city_resource_food_supply_months } from 'city/resource';
import { city_resource_operating_granaries } from 'city/resource';
import { buffer } from 'core/buffer';
import { game_time_year } from 'game/time';
import { game_time_month } from 'game/time';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_set_clip_rectangle } from 'graphics/graphics';
import { graphics_reset_clip_rectangle } from 'graphics/graphics';
import { graphics_draw_vertical_line } from 'graphics/graphics';
import { graphics_fill_rect } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_PANEL_WINDOWS = group_terrain.GROUP_PANEL_WINDOWS;
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import GROUP_POPULATION_GRAPH_BAR = group_terrain.GROUP_POPULATION_GRAPH_BAR;
import GROUP_BULLET = group_terrain.GROUP_BULLET;
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import FONT_SMALL_PLAIN = font_t.FONT_SMALL_PLAIN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_amount } from 'graphics/lang_text';
import { lang_text_draw_year } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
import { text_draw_number_centered } from 'graphics/text';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import { window_type } from 'graphics/window';
import { window_invalidate } from 'graphics/window';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { scenario_property_rome_supplies_wheat } from 'scenario/property';
let graph_buttons: generic_button[] = [
    new generic_button(509, 61, 104, 55, button_graph, button_none, 0, 0),
    new generic_button(509, 161, 104, 55, button_graph, button_none, 1, 0),
];
let focus_button_id: number;
function get_y_axis(max_value: number, y_max: Ref<number>, y_shift: Ref<number>) {
    let max: number = 1;
    let shift: number = -1;
    let value: number = max_value > 0 ? Math.trunc((max_value - 1) / 100) : 0;
    while (value) {
        max <<= 1;
        shift++;
        value >>= 1;
    }
    y_max.v = max * 100;
    y_shift.v = shift;
}
function get_min_max_month_year(max_months: number, start_month: Ref<number>, start_year: Ref<number>, end_month: Ref<number>, end_year: Ref<number>) {
    if (city_population_monthly_count() > max_months) {
        end_month.v = game_time_month() - 1;
        end_year.v = game_time_year();
        if (end_month.v < 0) {
            end_year.v -= 1
        }
        start_month.v = 11 - (max_months % 12);
        start_year.v = end_year.v - Math.trunc(max_months / 12);
    } else {
        start_month.v = 0;
        start_year.v = scenario_property_start_year();
        end_month.v = (max_months + start_month.v) % 12;
        end_year.v = Math.trunc((max_months + start_month.v) / 12) + start_year.v;
    }
}
function draw_history_graph(full_size: number, x: number, y: number) {
    let max_months: number;
    let month_count: number = city_population_monthly_count();
    if (month_count <= 20) {
        max_months = 20;
    } else if (month_count <= 40) {
        max_months = 40;
    } else if (month_count <= 100) {
        max_months = 100;
    } else if (month_count <= 200) {
        max_months = 200;
    } else {
        max_months = 400;
    }
    if (!full_size) {
        if (max_months <= 40) {
            max_months = 20;
        } else {
            max_months = 100;
        }
    }
    let max_value: number = 0;
    for (let m: number = 0; m < max_months; m++) {
        let value: number = city_population_at_month(max_months, m);
        if (value > max_value) {
            max_value = value;
        }
    }
    let y_max: Ref<number> = new Ref(0);
    let y_shift: Ref<number> = new Ref(0);
    get_y_axis(max_value, y_max, y_shift);
    if (full_size) {
        text_draw_number_centered(y_max.v, x - 66, y - 3, 60, FONT_SMALL_PLAIN);
        text_draw_number_centered(Math.trunc(y_max.v / 2), x - 66, y + 96, 60, FONT_SMALL_PLAIN);
        text_draw_number_centered(0, x - 66, y + 196, 60, FONT_SMALL_PLAIN);
        let start_month: Ref<number> = new Ref(0);
        let start_year: Ref<number> = new Ref(0);
        let end_month: Ref<number> = new Ref(0);
        let end_year: Ref<number> = new Ref(0);
        get_min_max_month_year(max_months, start_month, start_year, end_month, end_year);
        let width: number = lang_text_draw(25, start_month.v, x - 20, y + 210, FONT_SMALL_PLAIN);
        lang_text_draw_year(start_year.v, x + width - 20, y + 210, FONT_SMALL_PLAIN);
        width = lang_text_draw(25, end_month.v, x + 380, y + 210, FONT_SMALL_PLAIN);
        lang_text_draw_year(end_year.v, x + width + 380, y + 210, FONT_SMALL_PLAIN);
    }
    if (full_size) {
        graphics_set_clip_rectangle(0, 0, 640, y + 200);
        for (let m: number = 0; m < max_months; m++) {
            let pop: number = city_population_at_month(max_months, m);
            let val: number;
            if (y_shift.v == -1) {
                val = 2 * pop;
            } else {
                val = pop >> y_shift.v;
            }
            if (val > 0) {
                switch (max_months) {
                    case 20:
                        image_draw(image_group(GROUP_POPULATION_GRAPH_BAR), x + 20 * m, y + 200 - val);
                        break
                    case 40:
                        image_draw(image_group(GROUP_POPULATION_GRAPH_BAR) + 1, x + 10 * m, y + 200 - val);
                        break
                    case 100:
                        image_draw(image_group(GROUP_POPULATION_GRAPH_BAR) + 2, x + 4 * m, y + 200 - val);
                        break
                    case 200:
                        image_draw(image_group(GROUP_POPULATION_GRAPH_BAR) + 3, x + 2 * m, y + 200 - val);
                        break
                    default:
                        graphics_draw_vertical_line(x + m, y + 200 - val, y + 199, COLOR_RED)
                        break
                }
            }
        }
        graphics_reset_clip_rectangle();
    } else {
        y_shift.v += 2
        for (let m: number = 0; m < max_months; m++) {
            let val: number = city_population_at_month(max_months, m) >> y_shift.v;
            if (val > 0) {
                if (max_months == 20) {
                    graphics_fill_rect(x + m, y + 50 - val, 4, val + 1, COLOR_RED);
                } else {
                    graphics_draw_vertical_line(x + m, y + 50 - val, y + 50, COLOR_RED);
                }
            }
        }
    }
}
function draw_census_graph(full_size: number, x: number, y: number) {
    let max_value: number = 0;
    for (let i: number = 0; i < 100; i++) {
        let value: number = city_population_at_age(i);
        if (value > max_value) {
            max_value = value;
        }
    }
    let y_max: Ref<number> = new Ref(0);
    let y_shift: Ref<number> = new Ref(0);
    get_y_axis(max_value, y_max, y_shift);
    if (full_size) {
        text_draw_number_centered(y_max.v, x - 66, y - 3, 60, FONT_SMALL_PLAIN);
        text_draw_number_centered(Math.trunc(y_max.v / 2), x - 66, y + 96, 60, FONT_SMALL_PLAIN);
        text_draw_number_centered(0, x - 66, y + 196, 60, FONT_SMALL_PLAIN);
        for (let i: number = 0; i <= 10; i++) {
            text_draw_number_centered(i * 10, x + 40 * i - 22, y + 210, 40, FONT_SMALL_PLAIN);
        }
    }
    if (full_size) {
        graphics_set_clip_rectangle(0, 0, 640, y + 200);
        for (let i: number = 0; i < 100; i++) {
            let pop: number = city_population_at_age(i);
            let val: number;
            if (y_shift.v == -1) {
                val = 2 * pop;
            } else {
                val = pop >> y_shift.v;
            }
            if (val > 0) {
                image_draw(image_group(GROUP_POPULATION_GRAPH_BAR) + 2, x + 4 * i, y + 200 - val);
            }
        }
        graphics_reset_clip_rectangle();
    } else {
        y_shift.v += 2
        for (let i: number = 0; i < 100; i++) {
            let val: number = city_population_at_age(i) >> y_shift.v;
            if (val > 0) {
                graphics_draw_vertical_line(x + i, y + 50 - val, y + 50, COLOR_RED);
            }
        }
    }
}
function draw_society_graph(full_size: number, x: number, y: number) {
    let max_value: number = 0;
    for (let i: number = 0; i < 20; i++) {
        let value: number = city_population_at_level(i);
        if (value > max_value) {
            max_value = value;
        }
    }
    let y_max: Ref<number> = new Ref(0);
    let y_shift: Ref<number> = new Ref(0);
    get_y_axis(max_value, y_max, y_shift);
    if (full_size) {
        text_draw_number_centered(y_max.v, x - 66, y - 3, 60, FONT_SMALL_PLAIN);
        text_draw_number_centered(Math.trunc(y_max.v / 2), x - 66, y + 96, 60, FONT_SMALL_PLAIN);
        text_draw_number_centered(0, x - 66, y + 196, 60, FONT_SMALL_PLAIN);
        lang_text_draw_centered(55, 9, x - 80, y + 210, 200, FONT_SMALL_PLAIN);
        lang_text_draw_centered(55, 10, x + 280, y + 210, 200, FONT_SMALL_PLAIN);
    }
    if (full_size) {
        graphics_set_clip_rectangle(0, 0, 640, y + 200);
        for (let i: number = 0; i < 20; i++) {
            let pop: number = city_population_at_level(i);
            let val: number;
            if (y_shift.v == -1) {
                val = 2 * pop;
            } else {
                val = pop >> y_shift.v;
            }
            if (val > 0) {
                image_draw(image_group(GROUP_POPULATION_GRAPH_BAR), x + 20 * i, y + 200 - val);
            }
        }
        graphics_reset_clip_rectangle();
    } else {
        y_shift.v += 2
        for (let i: number = 0; i < 20; i++) {
            let val: number = city_population_at_level(i) >> y_shift.v;
            if (val > 0) {
                graphics_fill_rect(x + 5 * i, y + 50 - val, 4, val + 1, COLOR_RED);
            }
        }
    }
}
function draw_background() {
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 5, 10, 10);
    let graph_order: number = city_population_graph_order();
    if (graph_order < 2) {
        lang_text_draw(55, 0, 60, 12, FONT_LARGE_BLACK);
    } else if (graph_order < 4) {
        lang_text_draw(55, 1, 60, 12, FONT_LARGE_BLACK);
    } else {
        lang_text_draw(55, 2, 60, 12, FONT_LARGE_BLACK);
    }
    image_draw(image_group(GROUP_PANEL_WINDOWS) + 14, 62, 60);
    let big_text: number
    let top_text: number
    let bot_text: number;
    let big_graph: (full_size: number, x: number, y: number) => void = null;
    let top_graph: (full_size: number, x: number, y: number) => void = null;
    let bot_graph: (full_size: number, x: number, y: number) => void = null;
    switch (graph_order) {
        default:
        case 0:
            big_text = 6
            top_text = 4;
            bot_text = 5;
            big_graph = draw_history_graph;
            top_graph = draw_census_graph;
            bot_graph = draw_society_graph;
            break
        case 1:
            big_text = 6;
            top_text = 5;
            bot_text = 4;
            big_graph = draw_history_graph;
            top_graph = draw_society_graph;
            bot_graph = draw_census_graph;
            break
        case 2:
            big_text = 7;
            top_text = 3;
            bot_text = 5;
            big_graph = draw_census_graph;
            top_graph = draw_history_graph;
            bot_graph = draw_society_graph;
            break
        case 3:
            big_text = 7;
            top_text = 5;
            bot_text = 3;
            big_graph = draw_census_graph;
            top_graph = draw_society_graph;
            bot_graph = draw_history_graph;
            break
        case 4:
            big_text = 8;
            top_text = 3;
            bot_text = 4;
            big_graph = draw_society_graph;
            top_graph = draw_history_graph;
            bot_graph = draw_census_graph;
            break
        case 5:
            big_text = 8;
            top_text = 4;
            bot_text = 3;
            big_graph = draw_society_graph;
            top_graph = draw_census_graph;
            bot_graph = draw_history_graph;
            break
    }
    lang_text_draw_centered(55, big_text, 60, 295, 400, FONT_NORMAL_BLACK);
    lang_text_draw_centered(55, top_text, 504, 120, 100, FONT_NORMAL_BLACK);
    lang_text_draw_centered(55, bot_text, 504, 220, 100, FONT_NORMAL_BLACK);
    big_graph(1, 70, 64);
    top_graph(0, 511, 63);
    bot_graph(0, 511, 163);
    inner_panel_draw(48, 336, 34, 5);
    let image_id: number = image_group(GROUP_BULLET);
    let width: number;
    image_draw(image_id, 56, 344);
    image_draw(image_id, 56, 362);
    image_draw(image_id, 56, 380);
    image_draw(image_id, 56, 398);
    if (scenario_property_rome_supplies_wheat()) {
        lang_text_draw(55, 11, 75, 342, FONT_NORMAL_WHITE);
    } else {
        width = lang_text_draw_amount(8, 6, city_resource_operating_granaries(), 75, 342, FONT_NORMAL_WHITE);
        if (city_resource_food_supply_months() > 0) {
            width += lang_text_draw(55, 12, 75 + width, 342, FONT_NORMAL_WHITE)
            lang_text_draw_amount(8, 4, city_resource_food_supply_months(), 75 + width, 342, FONT_NORMAL_WHITE);
        } else if (city_resource_food_stored() > Math.trunc(city_resource_food_needed() / 2)) {
            lang_text_draw(55, 13, 75 + width, 342, FONT_NORMAL_WHITE);
        } else if (city_resource_food_stored() > 0) {
            lang_text_draw(55, 15, 75 + width, 342, FONT_NORMAL_WHITE);
        } else {
            lang_text_draw(55, 14, 75 + width, 342, FONT_NORMAL_WHITE);
        }
    }
    width = lang_text_draw(55, 16, 75, 360, FONT_NORMAL_WHITE);
    text_draw_number(city_resource_food_types_available(), '@', " ", 75 + width, 360, FONT_NORMAL_WHITE);
    let newcomers: number = city_migration_newcomers();
    if (newcomers >= 5) {
        lang_text_draw(55, 24, 75, 378, FONT_NORMAL_WHITE);
        width = text_draw_number(newcomers, '@', " ", 75, 396, FONT_NORMAL_WHITE);
        lang_text_draw(55, 17, 75 + width, 396, FONT_NORMAL_WHITE);
    } else if (city_migration_no_room_for_immigrants()) {
        lang_text_draw(55, 24, 75, 378, FONT_NORMAL_WHITE);
        lang_text_draw(55, 19, 75, 396, FONT_NORMAL_WHITE);
    } else if (city_migration_percentage() < 80) {
        lang_text_draw(55, 25, 75, 378, FONT_NORMAL_WHITE);
        let text_id: number;
        switch (city_migration_no_immigration_cause()) {
            case NO_IMMIGRATION_LOW_WAGES:
                text_id = 20;
                break
            case NO_IMMIGRATION_NO_JOBS:
                text_id = 21;
                break
            case NO_IMMIGRATION_NO_FOOD:
                text_id = 22;
                break
            case NO_IMMIGRATION_HIGH_TAXES:
                text_id = 23;
                break
            case NO_IMMIGRATION_MANY_TENTS:
                text_id = 31;
                break
            case NO_IMMIGRATION_LOW_MOOD:
                text_id = 32;
                break
            default: text_id = 0
                break
        }
        if (text_id) {
            lang_text_draw(55, text_id, 75, 396, FONT_NORMAL_WHITE);
        }
    } else {
        lang_text_draw(55, 24, 75, 378, FONT_NORMAL_WHITE);
        width = text_draw_number(newcomers, '@', " ", 75, 396, FONT_NORMAL_WHITE);
        if (newcomers == 1) {
            lang_text_draw(55, 18, 75 + width, 396, FONT_NORMAL_WHITE);
        } else {
            lang_text_draw(55, 17, 75 + width, 396, FONT_NORMAL_WHITE);
        }
    }
    return ADVISOR_HEIGHT;
}
function draw_foreground() {
    if (focus_button_id == 0) {
        button_border_draw(507, 60, 106, 57, 0);
        button_border_draw(507, 160, 106, 57, 0);
    } else if (focus_button_id == 1) {
        button_border_draw(507, 60, 106, 57, 1);
        button_border_draw(507, 160, 106, 57, 0);
    } else if (focus_button_id == 2) {
        button_border_draw(507, 60, 106, 57, 0);
        button_border_draw(507, 160, 106, 57, 1);
    }
}
function handle_mouse(m: mouse) {
    return generic_buttons_handle_mouse(m, 0, 0, graph_buttons, 2, focus_button_id);
}
function button_graph(param1: number, param2: number) {
    let new_order: number;
    switch (city_population_graph_order()) {
        default:
        case 0:
            new_order = param1 ? 5 : 2
            break
        case 1:
            new_order = param1 ? 3 : 4;
            break
        case 2:
            new_order = param1 ? 4 : 0;
            break
        case 3:
            new_order = param1 ? 1 : 5;
            break
        case 4:
            new_order = param1 ? 2 : 1;
            break
        case 5:
            new_order = param1 ? 0 : 3;
            break
    }
    city_population_set_graph_order(new_order);
    window_invalidate();
}
function get_tooltip_text() {
    if (focus_button_id) {
        return 111;
    } else {
        return 0;
    }
}
export function window_advisor_population() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    get_tooltip_text,
);
    return window;
}
