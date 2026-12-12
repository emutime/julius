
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
import FONT_SMALL_PLAIN = font_t.FONT_SMALL_PLAIN;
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
import WINDOW_EDITOR_STARTING_CONDITIONS = window_id.WINDOW_EDITOR_STARTING_CONDITIONS;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_set_player_rank } from 'scenario/editor';
import { scenario_editor_set_initial_funds } from 'scenario/editor';
import { scenario_editor_set_rescue_loan } from 'scenario/editor';
import { scenario_editor_toggle_rome_supplies_wheat } from 'scenario/editor';
import { scenario_editor_toggle_flotsam } from 'scenario/editor';
import { scenario_editor_milestone_year } from 'scenario/editor';
import { scenario_editor_set_milestone_year } from 'scenario/editor';
import { map_point } from 'map/point';
import { scenario_map_has_flotsam } from 'scenario/map';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { scenario_property_rome_supplies_wheat } from 'scenario/property';
import { scenario_property_player_rank } from 'scenario/property';
import { scenario_initial_funds } from 'scenario/property';
import { scenario_rescue_loan } from 'scenario/property';
import { window_editor_attributes_show } from 'window/editor/attributes';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_editor_start_year_show } from 'window/editor/start_year';
import { window_numeric_input_show } from 'window/numeric_input';
import { window_select_list_show } from 'window/select_list';
let buttons: generic_button[] = [
    new generic_button(262, 76, 200, 30, button_rank, button_none),
    new generic_button(262, 116, 200, 30, button_start_year, button_none),
    new generic_button(262, 156, 200, 30, button_initial_funds, button_none),
    new generic_button(262, 196, 200, 30, button_rescue_loan, button_none),
    new generic_button(262, 236, 200, 30, button_wheat, button_none),
    new generic_button(262, 276, 200, 30, button_flotsam, button_none, 0),
    new generic_button(262, 316, 200, 30, button_milestone, button_none, 25),
    new generic_button(262, 356, 200, 30, button_milestone, button_none, 50),
    new generic_button(262, 396, 200, 30, button_milestone, button_none, 75),
];
let focus_button_id: number;
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(0, 28, 30, 28);
    lang_text_draw(44, 88, 32, 45, FONT_LARGE_BLACK);
    lang_text_draw_centered(13, 3, 12, 448, 480, FONT_NORMAL_BLACK);
    lang_text_draw(44, 108, 32, 85, FONT_NORMAL_BLACK);
    button_border_draw(262, 76, 200, 30, focus_button_id == 1);
    lang_text_draw_centered(32, scenario_property_player_rank(), 262, 85, 200, FONT_NORMAL_BLACK);
    lang_text_draw(44, 89, 32, 125, FONT_NORMAL_BLACK);
    button_border_draw(262, 116, 200, 30, focus_button_id == 2);
    lang_text_draw_year(scenario_property_start_year(), 330, 125, FONT_NORMAL_BLACK);
    lang_text_draw(44, 39, 32, 165, FONT_NORMAL_BLACK);
    button_border_draw(262, 156, 200, 30, focus_button_id == 3);
    text_draw_number_centered(scenario_initial_funds(), 262, 165, 200, FONT_NORMAL_BLACK);
    lang_text_draw(44, 68, 32, 205, FONT_NORMAL_BLACK);
    button_border_draw(262, 196, 200, 30, focus_button_id == 4);
    text_draw_number_centered(scenario_rescue_loan(), 262, 205, 200, FONT_NORMAL_BLACK);
    lang_text_draw(44, 43, 32, 245, FONT_NORMAL_BLACK);
    button_border_draw(262, 236, 200, 30, focus_button_id == 5);
    lang_text_draw_centered(18, scenario_property_rome_supplies_wheat(), 262, 245, 200, FONT_NORMAL_BLACK);
    lang_text_draw(44, 80, 32, 285, FONT_NORMAL_BLACK);
    button_border_draw(262, 276, 200, 30, focus_button_id == 6);
    lang_text_draw_centered(18, scenario_map_has_flotsam(), 262, 285, 200, FONT_NORMAL_BLACK);
    lang_text_draw(44, 91, 32, 325, FONT_NORMAL_BLACK);
    button_border_draw(262, 316, 200, 30, focus_button_id == 7);
    let width: number = text_draw_number(scenario_editor_milestone_year(25), '+', " ", 297, 327, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + scenario_editor_milestone_year(25),
        307 + width, 327, FONT_SMALL_PLAIN);
    lang_text_draw(44, 92, 32, 365, FONT_NORMAL_BLACK);
    button_border_draw(262, 356, 200, 30, focus_button_id == 8);
    width = text_draw_number(scenario_editor_milestone_year(50), '+', " ", 297, 367, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + scenario_editor_milestone_year(50),
        307 + width, 367, FONT_SMALL_PLAIN);
    lang_text_draw(44, 93, 32, 405, FONT_NORMAL_BLACK);
    button_border_draw(262, 396, 200, 30, focus_button_id == 9);
    width = text_draw_number(scenario_editor_milestone_year(75), '+', " ", 297, 407, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + scenario_editor_milestone_year(75),
        307 + width, 407, FONT_SMALL_PLAIN);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 9, focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        window_editor_attributes_show();
    }
}
function button_rank(param1: number, param2: number) {
    window_select_list_show(screen_dialog_offset_x() + 40, screen_dialog_offset_y() + 56,
        32, 11, scenario_editor_set_player_rank);
}
function button_start_year(param1: number, param2: number) {
    window_editor_start_year_show();
}
function button_initial_funds(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 120, screen_dialog_offset_y() + 56,
        5, 99999, scenario_editor_set_initial_funds);
}
function button_rescue_loan(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 120, screen_dialog_offset_y() + 56,
        5, 99999, scenario_editor_set_rescue_loan);
}
function button_wheat(param1: number, param2: number) {
    scenario_editor_toggle_rome_supplies_wheat();
}
function button_flotsam(param1: number, param2: number) {
    scenario_editor_toggle_flotsam();
}
let dialog_milestone_pct: number;
function set_milestone_year(value: number) {
    scenario_editor_set_milestone_year(dialog_milestone_pct, value);
}
function button_milestone(milestone_pct: number, param2: number) {
    dialog_milestone_pct = milestone_pct;
    window_numeric_input_show(screen_dialog_offset_x() + 120, screen_dialog_offset_y() + 210,
        3, 999, set_milestone_year);
}
export function window_editor_starting_conditions_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_STARTING_CONDITIONS,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
