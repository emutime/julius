export const EXTRA_INFO_HEIGHT_GAME_SPEED = 64;
export const EXTRA_INFO_HEIGHT_UNEMPLOYMENT = 48;
export const EXTRA_INFO_HEIGHT_RATINGS = 176;
export const EXTRA_INFO_LINE_SPACE = 16;
import { BLOCK_SIZE } from 'graphics/panel';
import { Ref } from '../../../ext/crt';
import { COLOR_WHITE } from 'graphics/color';
import { COLOR_SIDEBAR } from 'graphics/color';
export const EXTRA_INFO_VERTICAL_PADDING = 8;
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
export const enum sidebar_extra_display {
    SIDEBAR_EXTRA_DISPLAY_NONE = 0,
    SIDEBAR_EXTRA_DISPLAY_GAME_SPEED = 1,
    SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT = 2,
    SIDEBAR_EXTRA_DISPLAY_RATINGS = 4,
    SIDEBAR_EXTRA_DISPLAY_ALL = 7,
}
import SIDEBAR_EXTRA_DISPLAY_NONE = sidebar_extra_display.SIDEBAR_EXTRA_DISPLAY_NONE;
import SIDEBAR_EXTRA_DISPLAY_GAME_SPEED = sidebar_extra_display.SIDEBAR_EXTRA_DISPLAY_GAME_SPEED;
import SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT = sidebar_extra_display.SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT;
import SIDEBAR_EXTRA_DISPLAY_RATINGS = sidebar_extra_display.SIDEBAR_EXTRA_DISPLAY_RATINGS;
import { labor_category_data } from 'city/labor';
import { city_labor_unemployment_percentage } from 'city/labor';
import { city_labor_workers_needed } from 'city/labor';
import { city_labor_workers_unemployed } from 'city/labor';
import { city_population } from 'city/population';
import { building_type } from 'building/type';
import { selected_rating } from 'city/ratings';
import { city_rating_culture } from 'city/ratings';
import { city_rating_prosperity } from 'city/ratings';
import { city_rating_peace } from 'city/ratings';
import { city_rating_favor } from 'city/ratings';
import { config_key } from 'core/config';
import CONFIG_UI_SIDEBAR_INFO = config_key.CONFIG_UI_SIDEBAR_INFO;
import { config_string_key } from 'core/config';
import { config_get } from 'core/config';
import { lang_type } from 'core/lang';
import { lang_message_type } from 'core/lang';
import { lang_message } from 'core/lang';
import { lang_get_string } from 'core/lang';
import { string_copy } from 'core/string';
import { set_tooltips } from 'game/settings';
import { set_difficulty } from 'game/settings';
import { set_sound_type } from 'game/settings';
import { set_sound } from 'game/settings';
import { setting_game_speed } from 'game/settings';
import { setting_increase_game_speed } from 'game/settings';
import { setting_decrease_game_speed } from 'game/settings';
import { arrow_button } from 'graphics/arrow_button';
import { arrow_buttons_draw } from 'graphics/arrow_button';
import { arrow_buttons_handle_mouse } from 'graphics/arrow_button';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_draw_vertical_line } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { font_t } from 'graphics/font';
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_NORMAL_RED = font_t.FONT_NORMAL_RED;
import FONT_NORMAL_GREEN = font_t.FONT_NORMAL_GREEN;
import { font_definition } from 'graphics/font';
import { lang_text_draw } from 'graphics/lang_text';
import { menu_item } from 'graphics/menu';
import { menu_bar_item } from 'graphics/menu';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw } from 'graphics/text';
import { text_draw_number } from 'graphics/text';
import { text_draw_percentage } from 'graphics/text';
import { buffer } from 'core/buffer';
import { scenario_criteria_population_enabled } from 'scenario/criteria';
import { scenario_criteria_population } from 'scenario/criteria';
import { scenario_criteria_culture_enabled } from 'scenario/criteria';
import { scenario_criteria_culture } from 'scenario/criteria';
import { scenario_criteria_prosperity_enabled } from 'scenario/criteria';
import { scenario_criteria_prosperity } from 'scenario/criteria';
import { scenario_criteria_peace_enabled } from 'scenario/criteria';
import { scenario_criteria_peace } from 'scenario/criteria';
import { scenario_criteria_favor_enabled } from 'scenario/criteria';
import { scenario_criteria_favor } from 'scenario/criteria';
import { scenario_climate } from 'scenario/property';
import { scenario_is_open_play } from 'scenario/property';
let arrow_buttons_speed: arrow_button[] = [
    new arrow_button(11, 30, 17, 24, button_game_speed, 1, 0),
    new arrow_button(35, 30, 15, 24, button_game_speed, 0, 0),
]
export class objective {
    public value: number = 0;
    public target: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.value = args[0]);
        args.length >= 2 && (this.target = args[1]);
    }
}
export class unnamed37_8 {
    public x_offset: number = 0;
    public y_offset: number = 0;
    public width: number = 0;
    public height: number = 0;
    public is_collapsed: number = 0;
    public info_to_display: sidebar_extra_display = null;
    public game_speed: number = 0;
    public unemployment_percentage: number = 0;
    public unemployment_amount: number = 0;
    public culture: objective = null;
    public prosperity: objective = null;
    public peace: objective = null;
    public favor: objective = null;
    public population: objective = null;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.x_offset = args[0]);
        args.length >= 2 && (this.y_offset = args[1]);
        args.length >= 3 && (this.width = args[2]);
        args.length >= 4 && (this.height = args[3]);
        args.length >= 5 && (this.is_collapsed = args[4]);
        args.length >= 6 && (this.info_to_display = args[5]);
        args.length >= 7 && (this.game_speed = args[6]);
        args.length >= 8 && (this.unemployment_percentage = args[7]);
        args.length >= 9 && (this.unemployment_amount = args[8]);
        args.length >= 10 && (this.culture = args[9]);
        args.length >= 11 && (this.prosperity = args[10]);
        args.length >= 12 && (this.peace = args[11]);
        args.length >= 13 && (this.favor = args[12]);
        args.length >= 14 && (this.population = args[13]);
    }
}
let data: unnamed37_8 = new unnamed37_8();
function calculate_displayable_info(info_to_display: sidebar_extra_display, available_height: number) {
    if (data.is_collapsed || !config_get(CONFIG_UI_SIDEBAR_INFO) || info_to_display == SIDEBAR_EXTRA_DISPLAY_NONE) {
        return SIDEBAR_EXTRA_DISPLAY_NONE;
    }
    let result: sidebar_extra_display = SIDEBAR_EXTRA_DISPLAY_NONE;
    if (available_height >= EXTRA_INFO_HEIGHT_GAME_SPEED) {
        if (info_to_display & SIDEBAR_EXTRA_DISPLAY_GAME_SPEED) {
            available_height -= EXTRA_INFO_HEIGHT_GAME_SPEED
            result |= SIDEBAR_EXTRA_DISPLAY_GAME_SPEED
        }
    } else {
        return result;
    }
    if (available_height >= EXTRA_INFO_HEIGHT_UNEMPLOYMENT) {
        if (info_to_display & SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT) {
            available_height -= EXTRA_INFO_HEIGHT_UNEMPLOYMENT
            result |= SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT
        }
    } else {
        return result;
    }
    if (available_height >= EXTRA_INFO_HEIGHT_RATINGS) {
        if (info_to_display & SIDEBAR_EXTRA_DISPLAY_RATINGS) {
            available_height -= EXTRA_INFO_HEIGHT_RATINGS
            result |= SIDEBAR_EXTRA_DISPLAY_RATINGS
        }
    }
    return result;
}
function calculate_extra_info_height() {
    if (data.info_to_display == SIDEBAR_EXTRA_DISPLAY_NONE) {
        return 0;
    }
    let height: number = 0;
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_GAME_SPEED) {
        height += EXTRA_INFO_HEIGHT_GAME_SPEED
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT) {
        height += EXTRA_INFO_HEIGHT_UNEMPLOYMENT
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_RATINGS) {
        height += EXTRA_INFO_HEIGHT_RATINGS
    }
    return height;
}
function set_extra_info_objectives() {
    data.culture.target = 0;
    data.prosperity.target = 0;
    data.peace.target = 0;
    data.favor.target = 0;
    data.population.target = 0;
    if (scenario_is_open_play()) {
        return;
    }
    if (scenario_criteria_culture_enabled()) {
        data.culture.target = scenario_criteria_culture();
    }
    if (scenario_criteria_prosperity_enabled()) {
        data.prosperity.target = scenario_criteria_prosperity();
    }
    if (scenario_criteria_peace_enabled()) {
        data.peace.target = scenario_criteria_peace();
    }
    if (scenario_criteria_favor_enabled()) {
        data.favor.target = scenario_criteria_favor();
    }
    if (scenario_criteria_population_enabled()) {
        data.population.target = scenario_criteria_population();
    }
}
function update_extra_info_value(value: number, field: Ref<number>) {
    if (value == field.v) {
        return 0;
    } else {
        field.v = value;
        return 1;
    }
}
function update_extra_info(is_background: number) {
    let changed: number = 0;
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_GAME_SPEED) {
        let field: Ref<number> = new Ref(data.game_speed);
        changed |= update_extra_info_value(setting_game_speed(), field)
        data.game_speed = field.v;
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT) {
        let field: Ref<number> = new Ref(data.unemployment_percentage);
        changed |= update_extra_info_value(city_labor_unemployment_percentage(), field)
        data.unemployment_percentage = field.v;
        field = new Ref(data.unemployment_amount);
        changed |= update_extra_info_value(
            city_labor_workers_unemployed() - city_labor_workers_needed(),
            field
        )
        data.unemployment_amount = field.v;
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_RATINGS) {
        if (is_background) {
            set_extra_info_objectives();
        }
        let field: Ref<number> = new Ref(data.culture.value);
        changed |= update_extra_info_value(city_rating_culture(), field)
        data.culture.value = field.v;
        field = new Ref(data.prosperity.value);
        changed |= update_extra_info_value(city_rating_prosperity(), field)
        data.prosperity.value = field.v;
        field = new Ref(data.peace.value);
        changed |= update_extra_info_value(city_rating_peace(), field)
        data.peace.value = field.v;
        field = new Ref(data.favor.value);
        changed |= update_extra_info_value(city_rating_favor(), field)
        data.favor.value = field.v;
        field = new Ref(data.population.value);
        changed |= update_extra_info_value(city_population(), field)
        data.population.value = field.v;
    }
    return changed;
}
function draw_extra_info_objective(x_offset: number, y_offset: number, text_group: number, text_id: number, obj: objective, cut_off_at_parenthesis: number) {
    if (cut_off_at_parenthesis) {
        let tmp: number[] = new Array(100).fill(0);
        string_copy(lang_get_string(text_group, text_id), tmp, 100);
        for (let i: number = 0; i < 100 && tmp[i]; i++) {
            if (tmp[i] == '('.charCodeAt(0)) {
                tmp[i] = 0;
                break
            }
        }
        text_draw(tmp, x_offset + 11, y_offset, FONT_NORMAL_WHITE, 0);
    } else {
        lang_text_draw(text_group, text_id, x_offset + 11, y_offset, FONT_NORMAL_WHITE);
    }
    let font: font_t = obj.value >= obj.target ? FONT_NORMAL_GREEN : FONT_NORMAL_RED;
    let width: number = text_draw_number(obj.value, '@', "", x_offset + 11, y_offset + EXTRA_INFO_LINE_SPACE, font);
    text_draw_number(obj.target, '(', ")", x_offset + 11 + width, y_offset + EXTRA_INFO_LINE_SPACE, font);
    return EXTRA_INFO_LINE_SPACE * 2;
}
function draw_extra_info_panel() {
    let panel_blocks: number = Math.trunc(data.height / BLOCK_SIZE);
    graphics_draw_vertical_line(data.x_offset, data.y_offset, data.y_offset + data.height, COLOR_WHITE);
    graphics_draw_vertical_line(data.x_offset + data.width - 1, data.y_offset,
        data.y_offset + data.height, COLOR_SIDEBAR);
    inner_panel_draw(data.x_offset + 1, data.y_offset, Math.trunc(data.width / BLOCK_SIZE), panel_blocks);
    let y_current_line: number = data.y_offset + EXTRA_INFO_VERTICAL_PADDING;
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_GAME_SPEED) {
        y_current_line += EXTRA_INFO_VERTICAL_PADDING
        lang_text_draw(45, 2, data.x_offset + 10, y_current_line, FONT_NORMAL_WHITE);
        y_current_line += EXTRA_INFO_LINE_SPACE + EXTRA_INFO_VERTICAL_PADDING
        text_draw_percentage(data.game_speed, data.x_offset + 60, y_current_line - 2, FONT_NORMAL_GREEN);
        y_current_line += EXTRA_INFO_VERTICAL_PADDING * 3
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_UNEMPLOYMENT) {
        y_current_line += EXTRA_INFO_VERTICAL_PADDING
        lang_text_draw(68, 148, data.x_offset + 10, y_current_line, FONT_NORMAL_WHITE);
        y_current_line += EXTRA_INFO_LINE_SPACE
        let text_width: number = text_draw_percentage(data.unemployment_percentage,
            data.x_offset + 10, y_current_line, FONT_NORMAL_GREEN);
        text_draw_number(data.unemployment_amount, '(', ")",
            data.x_offset + 10 + text_width, y_current_line, FONT_NORMAL_GREEN);
        y_current_line += EXTRA_INFO_VERTICAL_PADDING * 3
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_RATINGS) {
        y_current_line += EXTRA_INFO_VERTICAL_PADDING
        y_current_line += draw_extra_info_objective(data.x_offset, y_current_line, 53, 1, data.culture, 0)
        y_current_line += draw_extra_info_objective(data.x_offset, y_current_line, 53, 2, data.prosperity, 0)
        y_current_line += draw_extra_info_objective(data.x_offset, y_current_line, 53, 3, data.peace, 0)
        y_current_line += draw_extra_info_objective(data.x_offset, y_current_line, 53, 4, data.favor, 0)
        y_current_line += draw_extra_info_objective(data.x_offset, y_current_line, 4, 6, data.population, 1)
    }
}
export function sidebar_extra_draw_background(x_offset: number, y_offset: number, width: number, available_height: number, is_collapsed: number, info_to_display: sidebar_extra_display) {
    data.is_collapsed = is_collapsed;
    data.x_offset = x_offset;
    data.y_offset = y_offset;
    data.width = width;
    data.info_to_display = calculate_displayable_info(info_to_display, available_height);
    data.height = calculate_extra_info_height();
    if (data.info_to_display != SIDEBAR_EXTRA_DISPLAY_NONE) {
        update_extra_info(1);
        draw_extra_info_panel();
    }
    return data.height;
}
function draw_extra_info_buttons() {
    if (update_extra_info(0)) {
        draw_extra_info_panel();
    }
    if (data.info_to_display & SIDEBAR_EXTRA_DISPLAY_GAME_SPEED) {
        arrow_buttons_draw(data.x_offset, data.y_offset, arrow_buttons_speed, 2);
    }
}
export function sidebar_extra_draw_foreground() {
    draw_extra_info_buttons();
}
export function sidebar_extra_handle_mouse(m: mouse) {
    if (!(data.info_to_display & SIDEBAR_EXTRA_DISPLAY_GAME_SPEED)) {
        return 0;
    }
    return arrow_buttons_handle_mouse(m, data.x_offset, data.y_offset, arrow_buttons_speed, 2, 0);
}
function button_game_speed(is_down: number, param2: number) {
    if (is_down) {
        setting_decrease_game_speed();
    } else {
        setting_increase_game_speed();
    }
}
