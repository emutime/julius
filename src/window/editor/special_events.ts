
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
import { screen_dialog_offset_x } from 'graphics/screen';
import { screen_dialog_offset_y } from 'graphics/screen';
import { text_draw_number } from 'graphics/text';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_EDITOR_SPECIAL_EVENTS = window_id.WINDOW_EDITOR_SPECIAL_EVENTS;
import { window_type } from 'graphics/window';
import { window_request_refresh } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { scenario_editor_earthquake_severity } from 'scenario/editor_events';
import { scenario_editor_earthquake_cycle_severity } from 'scenario/editor_events';
import { scenario_editor_earthquake_year } from 'scenario/editor_events';
import { scenario_editor_earthquake_set_year } from 'scenario/editor_events';
import { scenario_editor_gladiator_revolt_enabled } from 'scenario/editor_events';
import { scenario_editor_gladiator_revolt_year } from 'scenario/editor_events';
import { scenario_editor_gladiator_revolt_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_gladiator_revolt_set_year } from 'scenario/editor_events';
import { scenario_editor_emperor_change_enabled } from 'scenario/editor_events';
import { scenario_editor_emperor_change_year } from 'scenario/editor_events';
import { scenario_editor_emperor_change_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_emperor_change_set_year } from 'scenario/editor_events';
import { scenario_editor_sea_trade_problem_enabled } from 'scenario/editor_events';
import { scenario_editor_sea_trade_problem_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_land_trade_problem_enabled } from 'scenario/editor_events';
import { scenario_editor_land_trade_problem_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_raise_wages_enabled } from 'scenario/editor_events';
import { scenario_editor_raise_wages_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_lower_wages_enabled } from 'scenario/editor_events';
import { scenario_editor_lower_wages_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_contaminated_water_enabled } from 'scenario/editor_events';
import { scenario_editor_contaminated_water_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_iron_mine_collapse_enabled } from 'scenario/editor_events';
import { scenario_editor_iron_mine_collapse_toggle_enabled } from 'scenario/editor_events';
import { scenario_editor_clay_pit_flooded_enabled } from 'scenario/editor_events';
import { scenario_editor_clay_pit_flooded_toggle_enabled } from 'scenario/editor_events';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { window_editor_attributes_show } from 'window/editor/attributes';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_numeric_input_show } from 'window/numeric_input';
let buttons: generic_button[] = [
    new generic_button(216, 106, 100, 24, button_earthquake_severity, button_none),
    new generic_button(326, 106, 150, 24, button_earthquake_year, button_none),
    new generic_button(216, 136, 100, 24, button_gladiator_toggle, button_none),
    new generic_button(326, 136, 150, 24, button_gladiator_year, button_none),
    new generic_button(216, 166, 100, 24, button_emperor_toggle, button_none),
    new generic_button(326, 166, 150, 24, button_emperor_year, button_none),
    new generic_button(216, 196, 100, 24, button_sea_trade_toggle, button_none),
    new generic_button(216, 226, 100, 24, button_land_trade_toggle, button_none),
    new generic_button(216, 256, 100, 24, button_raise_wages_toggle, button_none),
    new generic_button(216, 286, 100, 24, button_lower_wages_toggle, button_none),
    new generic_button(216, 316, 100, 24, button_contamination_toggle, button_none),
    new generic_button(216, 346, 100, 24, button_iron_mine_toggle, button_none),
    new generic_button(216, 376, 100, 24, button_clay_pit_toggle, button_none),
];
let focus_button_id: number;
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(16, 32, 30, 26);
    lang_text_draw(38, 0, 32, 48, FONT_LARGE_BLACK);
    lang_text_draw_centered(13, 3, 16, 424, 480, FONT_NORMAL_BLACK);
    lang_text_draw(38, 11, 236, 92, FONT_SMALL_PLAIN);
    lang_text_draw(38, 12, 346, 92, FONT_SMALL_PLAIN);
    lang_text_draw(38, 1, 36, 112, FONT_NORMAL_BLACK);
    button_border_draw(216, 106, 100, 24, focus_button_id == 1);
    lang_text_draw_centered(40, scenario_editor_earthquake_severity(), 216, 112, 100, FONT_NORMAL_BLACK);
    button_border_draw(326, 106, 150, 24, focus_button_id == 2);
    let width: number = text_draw_number(scenario_editor_earthquake_year(), '+', " ", 346, 112, FONT_NORMAL_BLACK);
    lang_text_draw_year(
        scenario_property_start_year() + scenario_editor_earthquake_year(),
        356 + width, 112, FONT_NORMAL_BLACK);
    lang_text_draw(38, 2, 36, 142, FONT_NORMAL_BLACK);
    button_border_draw(216, 136, 100, 24, focus_button_id == 3);
    lang_text_draw_centered(18, scenario_editor_gladiator_revolt_enabled(), 216, 142, 100, FONT_NORMAL_BLACK);
    button_border_draw(326, 136, 150, 24, focus_button_id == 4);
    width = text_draw_number(scenario_editor_gladiator_revolt_year(), '+', " ", 346, 142, FONT_NORMAL_BLACK);
    lang_text_draw_year(
        scenario_property_start_year() + scenario_editor_gladiator_revolt_year(),
        356 + width, 142, FONT_NORMAL_BLACK);
    lang_text_draw(38, 3, 36, 172, FONT_NORMAL_BLACK);
    button_border_draw(216, 166, 100, 24, focus_button_id == 5);
    lang_text_draw_centered(18, scenario_editor_emperor_change_enabled(), 216, 172, 100, FONT_NORMAL_BLACK);
    button_border_draw(326, 166, 150, 24, focus_button_id == 6);
    width = text_draw_number(scenario_editor_emperor_change_year(), '+', " ", 346, 172, FONT_NORMAL_BLACK);
    lang_text_draw_year(
        scenario_property_start_year() + scenario_editor_emperor_change_year(),
        356 + width, 172, FONT_NORMAL_BLACK);
    lang_text_draw(38, 4, 36, 202, FONT_NORMAL_BLACK);
    button_border_draw(216, 196, 100, 24, focus_button_id == 7);
    lang_text_draw_centered(18, scenario_editor_sea_trade_problem_enabled(), 216, 202, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 204, FONT_SMALL_PLAIN);
    lang_text_draw(38, 5, 36, 232, FONT_NORMAL_BLACK);
    button_border_draw(216, 226, 100, 24, focus_button_id == 8);
    lang_text_draw_centered(18, scenario_editor_land_trade_problem_enabled(), 216, 232, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 234, FONT_SMALL_PLAIN);
    lang_text_draw(38, 6, 36, 262, FONT_NORMAL_BLACK);
    button_border_draw(216, 256, 100, 24, focus_button_id == 9);
    lang_text_draw_centered(18, scenario_editor_raise_wages_enabled(), 216, 262, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 264, FONT_SMALL_PLAIN);
    lang_text_draw(38, 7, 36, 292, FONT_NORMAL_BLACK);
    button_border_draw(216, 286, 100, 24, focus_button_id == 10);
    lang_text_draw_centered(18, scenario_editor_lower_wages_enabled(), 216, 292, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 294, FONT_SMALL_PLAIN);
    lang_text_draw(38, 8, 36, 322, FONT_NORMAL_BLACK);
    button_border_draw(216, 316, 100, 24, focus_button_id == 11);
    lang_text_draw_centered(18, scenario_editor_contaminated_water_enabled(), 216, 322, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 324, FONT_SMALL_PLAIN);
    lang_text_draw(38, 9, 36, 352, FONT_NORMAL_BLACK);
    button_border_draw(216, 346, 100, 24, focus_button_id == 12);
    lang_text_draw_centered(18, scenario_editor_iron_mine_collapse_enabled(), 216, 352, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 354, FONT_SMALL_PLAIN);
    lang_text_draw(38, 10, 36, 382, FONT_NORMAL_BLACK);
    button_border_draw(216, 376, 100, 24, focus_button_id == 13);
    lang_text_draw_centered(18, scenario_editor_clay_pit_flooded_enabled(), 216, 382, 100, FONT_NORMAL_BLACK);
    lang_text_draw(38, 13, 346, 384, FONT_SMALL_PLAIN);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 13, focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        window_editor_attributes_show();
    }
}
function button_earthquake_severity(param1: number, param2: number) {
    scenario_editor_earthquake_cycle_severity();
    window_request_refresh();
}
function button_earthquake_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 190, screen_dialog_offset_y() + 100,
        3, 999, scenario_editor_earthquake_set_year);
}
function button_gladiator_toggle(param1: number, param2: number) {
    scenario_editor_gladiator_revolt_toggle_enabled();
    window_request_refresh();
}
function button_gladiator_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 190, screen_dialog_offset_y() + 100,
        3, 999, scenario_editor_gladiator_revolt_set_year);
}
function button_emperor_toggle(param1: number, param2: number) {
    scenario_editor_emperor_change_toggle_enabled();
    window_request_refresh();
}
function button_emperor_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 190, screen_dialog_offset_y() + 100,
        3, 999, scenario_editor_emperor_change_set_year);
}
function button_sea_trade_toggle(param1: number, param2: number) {
    scenario_editor_sea_trade_problem_toggle_enabled();
    window_request_refresh();
}
function button_land_trade_toggle(param1: number, param2: number) {
    scenario_editor_land_trade_problem_toggle_enabled();
    window_request_refresh();
}
function button_raise_wages_toggle(param1: number, param2: number) {
    scenario_editor_raise_wages_toggle_enabled();
    window_request_refresh();
}
function button_lower_wages_toggle(param1: number, param2: number) {
    scenario_editor_lower_wages_toggle_enabled();
    window_request_refresh();
}
function button_contamination_toggle(param1: number, param2: number) {
    scenario_editor_contaminated_water_toggle_enabled();
    window_request_refresh();
}
function button_iron_mine_toggle(param1: number, param2: number) {
    scenario_editor_iron_mine_collapse_toggle_enabled();
    window_request_refresh();
}
function button_clay_pit_toggle(param1: number, param2: number) {
    scenario_editor_clay_pit_flooded_toggle_enabled();
    window_request_refresh();
}
export function window_editor_special_events_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_SPECIAL_EVENTS,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
