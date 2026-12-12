
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { mouse_in_dialog } from 'input/mouse';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_in_dialog } from 'graphics/graphics';
import { graphics_reset_dialog } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import { font_definition } from 'graphics/font';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_year } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
import { text_draw_number_centered } from 'graphics/text';
import { screen_dialog_offset_x } from 'graphics/screen';
import { screen_dialog_offset_y } from 'graphics/screen';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_EDITOR_WIN_CRITERIA = window_id.WINDOW_EDITOR_WIN_CRITERIA;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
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
import { scenario_criteria_time_limit_enabled } from 'scenario/criteria';
import { scenario_criteria_time_limit_years } from 'scenario/criteria';
import { scenario_criteria_survival_enabled } from 'scenario/criteria';
import { scenario_criteria_survival_years } from 'scenario/criteria';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_toggle_open_play } from 'scenario/editor';
import { scenario_editor_toggle_culture } from 'scenario/editor';
import { scenario_editor_set_culture } from 'scenario/editor';
import { scenario_editor_toggle_prosperity } from 'scenario/editor';
import { scenario_editor_set_prosperity } from 'scenario/editor';
import { scenario_editor_toggle_peace } from 'scenario/editor';
import { scenario_editor_set_peace } from 'scenario/editor';
import { scenario_editor_toggle_favor } from 'scenario/editor';
import { scenario_editor_set_favor } from 'scenario/editor';
import { scenario_editor_toggle_population } from 'scenario/editor';
import { scenario_editor_set_population } from 'scenario/editor';
import { scenario_editor_toggle_time_limit } from 'scenario/editor';
import { scenario_editor_set_time_limit } from 'scenario/editor';
import { scenario_editor_toggle_survival_time } from 'scenario/editor';
import { scenario_editor_set_survival_time } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_is_open_play } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { window_editor_attributes_show } from 'window/editor/attributes';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_numeric_input_show } from 'window/numeric_input';
export const enum rating {
    RATING_CULTURE = 0,
    RATING_PROSPERITY = 1,
    RATING_PEACE = 2,
    RATING_FAVOR = 3,
}
import RATING_CULTURE = rating.RATING_CULTURE;
import RATING_PROSPERITY = rating.RATING_PROSPERITY;
import RATING_PEACE = rating.RATING_PEACE;
import RATING_FAVOR = rating.RATING_FAVOR;
let buttons: generic_button[] = [
    new generic_button(316, 132, 80, 30, button_rating_toggle, button_none, RATING_CULTURE),
    new generic_button(416, 132, 180, 30, button_rating_value, button_none, RATING_CULTURE),
    new generic_button(316, 172, 80, 30, button_rating_toggle, button_none, RATING_PROSPERITY),
    new generic_button(416, 172, 180, 30, button_rating_value, button_none, RATING_PROSPERITY),
    new generic_button(316, 212, 80, 30, button_rating_toggle, button_none, RATING_PEACE),
    new generic_button(416, 212, 180, 30, button_rating_value, button_none, RATING_PEACE),
    new generic_button(316, 252, 80, 30, button_rating_toggle, button_none, RATING_FAVOR),
    new generic_button(416, 252, 180, 30, button_rating_value, button_none, RATING_FAVOR),
    new generic_button(316, 292, 80, 30, button_time_limit_toggle, button_none),
    new generic_button(416, 292, 180, 30, button_time_limit_years, button_none),
    new generic_button(316, 332, 80, 30, button_survival_toggle, button_none),
    new generic_button(416, 332, 180, 30, button_survival_years, button_none),
    new generic_button(316, 372, 80, 30, button_population_toggle, button_none),
    new generic_button(416, 372, 180, 30, button_population_value, button_none),
    new generic_button(316, 92, 80, 30, button_open_play_toggle, button_none),
];
let focus_button_id: number;
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(16, 32, 38, 26);
    lang_text_draw(44, 48, 26, 42, FONT_LARGE_BLACK);
    lang_text_draw_centered(13, 3, 16, 424, 608, FONT_NORMAL_BLACK);
    let is_open_play: number = scenario_is_open_play();
    lang_text_draw(44, 107, 66, 101, FONT_NORMAL_BLACK);
    button_border_draw(316, 92, 80, 30, focus_button_id == 15);
    lang_text_draw_centered(18, is_open_play, 316, 101, 80, FONT_NORMAL_BLACK);
    lang_text_draw(44, 50, 66, 141, FONT_NORMAL_BLACK);
    button_border_draw(316, 132, 80, 30, focus_button_id == 1);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_culture_enabled(),
        316, 141, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 132, 180, 30, focus_button_id == 2);
    text_draw_number_centered(scenario_criteria_culture(), 416, 141, 180, FONT_NORMAL_BLACK);
    lang_text_draw(44, 51, 66, 181, FONT_NORMAL_BLACK);
    button_border_draw(316, 172, 80, 30, focus_button_id == 3);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_prosperity_enabled(),
        316, 181, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 172, 180, 30, focus_button_id == 4);
    text_draw_number_centered(scenario_criteria_prosperity(), 416, 181, 180, FONT_NORMAL_BLACK);
    lang_text_draw(44, 52, 66, 221, FONT_NORMAL_BLACK);
    button_border_draw(316, 212, 80, 30, focus_button_id == 5);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_peace_enabled(),
        316, 221, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 212, 180, 30, focus_button_id == 6);
    text_draw_number_centered(scenario_criteria_peace(), 416, 221, 180, FONT_NORMAL_BLACK);
    lang_text_draw(44, 53, 66, 261, FONT_NORMAL_BLACK);
    button_border_draw(316, 252, 80, 30, focus_button_id == 7);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_favor_enabled(),
        316, 261, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 252, 180, 30, focus_button_id == 8);
    text_draw_number_centered(scenario_criteria_favor(), 416, 261, 180, FONT_NORMAL_BLACK);
    lang_text_draw(44, 54, 66, 301, FONT_NORMAL_BLACK);
    button_border_draw(316, 292, 80, 30, focus_button_id == 9);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_time_limit_enabled(),
        316, 301, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 292, 180, 30, focus_button_id == 10);
    let width: number = text_draw_number(scenario_criteria_time_limit_years(), '+', " ", 436, 301, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + scenario_criteria_time_limit_years(),
        446 + width, 301, FONT_NORMAL_BLACK);
    lang_text_draw(44, 55, 66, 341, FONT_NORMAL_BLACK);
    button_border_draw(316, 332, 80, 30, focus_button_id == 11);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_survival_enabled(),
        316, 341, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 332, 180, 30, focus_button_id == 12);
    width = text_draw_number(scenario_criteria_survival_years(), '+', " ", 436, 341, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + scenario_criteria_survival_years(),
        446 + width, 341, FONT_NORMAL_BLACK);
    lang_text_draw(44, 56, 66, 381, FONT_NORMAL_BLACK);
    button_border_draw(316, 372, 80, 30, focus_button_id == 13);
    lang_text_draw_centered(18, is_open_play ? 0 : scenario_criteria_population_enabled(),
        316, 381, 80, FONT_NORMAL_BLACK);
    button_border_draw(416, 372, 180, 30, focus_button_id == 14);
    text_draw_number_centered(scenario_criteria_population(), 416, 381, 180, FONT_NORMAL_BLACK);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 15, focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        window_editor_attributes_show();
    }
}
function button_rating_toggle(rating: number, param2: number) {
    switch (rating) {
        case RATING_CULTURE:
            scenario_editor_toggle_culture();
            break
        case RATING_PROSPERITY:
            scenario_editor_toggle_prosperity();
            break
        case RATING_PEACE:
            scenario_editor_toggle_peace();
            break
        case RATING_FAVOR:
            scenario_editor_toggle_favor();
            break
    }
}
function button_rating_value(rating: number, param2: number) {
    let callback: (value: number) => void = null;
    switch (rating) {
        case RATING_CULTURE:
            callback = scenario_editor_set_culture;
            break
        case RATING_PROSPERITY:
            callback = scenario_editor_set_prosperity;
            break
        case RATING_PEACE:
            callback = scenario_editor_set_peace;
            break
        case RATING_FAVOR:
            callback = scenario_editor_set_favor;
            break
        default:
            return
    }
    window_numeric_input_show(screen_dialog_offset_x() + 280, screen_dialog_offset_y() + 100,
        3, 100, callback);
}
function button_time_limit_toggle(param1: number, param2: number) {
    scenario_editor_toggle_time_limit();
}
function button_time_limit_years(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 280, screen_dialog_offset_y() + 200,
        3, 999, scenario_editor_set_time_limit);
}
function button_survival_toggle(param1: number, param2: number) {
    scenario_editor_toggle_survival_time();
}
function button_survival_years(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 280, screen_dialog_offset_y() + 200,
        3, 999, scenario_editor_set_survival_time);
}
function button_population_toggle(param1: number, param2: number) {
    scenario_editor_toggle_population();
}
function button_population_value(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 280, screen_dialog_offset_y() + 200,
        5, 99999, scenario_editor_set_population);
}
function button_open_play_toggle(param1: number, param2: number) {
    scenario_editor_toggle_open_play();
}
export function window_editor_win_criteria_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_WIN_CRITERIA,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
