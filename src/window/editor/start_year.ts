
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
import { lang_text_draw_centered } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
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
import WINDOW_EDITOR_START_YEAR = window_id.WINDOW_EDITOR_START_YEAR;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_set_start_year } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_editor_starting_conditions_show } from 'window/editor/starting_conditions';
import { window_numeric_input_show } from 'window/numeric_input';
let buttons: generic_button[] = [
    new generic_button(158, 100, 100, 30, button_era, button_none),
    new generic_button(278, 100, 120, 30, button_year, button_none),
];
let focus_button_id: number;
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(128, 44, 20, 10);
    lang_text_draw_centered(44, 13, 138, 56, 320, FONT_LARGE_BLACK);
    lang_text_draw_centered(13, 3, 128, 178, 320, FONT_NORMAL_BLACK);
    let start_year: number = scenario_property_start_year();
    button_border_draw(158, 100, 100, 30, focus_button_id == 1);
    lang_text_draw_centered(20, start_year >= 0 ? 1 : 0, 158, 110, 100, FONT_NORMAL_BLACK);
    button_border_draw(278, 100, 120, 30, focus_button_id == 2);
    text_draw_number_centered(start_year >= 0 ? start_year : -start_year, 278, 110, 120, FONT_NORMAL_BLACK);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 2, focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        window_editor_starting_conditions_show();
    }
}
function button_era(param1: number, param2: number) {
    scenario_editor_set_start_year(-scenario_property_start_year());
}
function set_year(value: number) {
    if (scenario_property_start_year() < 0) {
        value = -value;
    }
    scenario_editor_set_start_year(value);
}
function button_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 140, screen_dialog_offset_y() + 80,
        4, 9999, set_year);
}
export function window_editor_start_year_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_START_YEAR,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
