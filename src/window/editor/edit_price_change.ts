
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
import { screen_dialog_offset_x } from 'graphics/screen';
import { screen_dialog_offset_y } from 'graphics/screen';
import { text_draw_number_centered } from 'graphics/text';
import { text_draw_number_centered_prefix } from 'graphics/text';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_EDITOR_EDIT_PRICE_CHANGE = window_id.WINDOW_EDITOR_EDIT_PRICE_CHANGE;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_price_change_get } from 'scenario/editor';
import { scenario_editor_price_change_delete } from 'scenario/editor';
import { scenario_editor_price_change_save } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_editor_price_changes_show } from 'window/editor/price_changes';
import { window_numeric_input_show } from 'window/numeric_input';
import { window_select_list_show } from 'window/select_list';
let buttons: generic_button[] = [
    new generic_button(30, 152, 60, 25, button_year, button_none),
    new generic_button(240, 152, 120, 25, button_resource, button_none),
    new generic_button(100, 192, 200, 25, button_toggle_rise, button_none),
    new generic_button(350, 192, 100, 25, button_amount, button_none),
    new generic_button(30, 230, 250, 25, button_delete, button_none),
    new generic_button(320, 230, 100, 25, button_save, button_none),
];
export class unnamed35_8 {
    public id: number = 0;
    public price_change: editor_price_change = null;
    public focus_button_id: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.id = args[0]);
        args.length >= 2 && (this.price_change = args[1]);
        args.length >= 3 && (this.focus_button_id = args[2]);
    }
}
let data: unnamed35_8 = new unnamed35_8();
function init(id: number) {
    data.id = id;
    scenario_editor_price_change_get(id, data.price_change);
}
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(0, 100, 38, 11);
    lang_text_draw(44, 95, 20, 114, FONT_LARGE_BLACK);
    button_border_draw(30, 152, 60, 25, data.focus_button_id == 1);
    text_draw_number_centered_prefix(data.price_change.year, '+', 30, 158, 60, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + data.price_change.year, 100, 158, FONT_NORMAL_BLACK);
    button_border_draw(240, 152, 120, 25, data.focus_button_id == 2);
    lang_text_draw_centered(23, data.price_change.resource, 240, 158, 120, FONT_NORMAL_BLACK);
    button_border_draw(100, 192, 200, 25, data.focus_button_id == 3);
    lang_text_draw_centered(44, data.price_change.is_rise ? 104 : 103, 100, 198, 200, FONT_NORMAL_BLACK);
    button_border_draw(350, 192, 100, 25, data.focus_button_id == 4);
    text_draw_number_centered(data.price_change.amount, 350, 198, 100, FONT_NORMAL_BLACK);
    button_border_draw(30, 230, 250, 25, data.focus_button_id == 5);
    lang_text_draw_centered(44, 105, 30, 236, 250, FONT_NORMAL_BLACK);
    button_border_draw(320, 230, 100, 25, data.focus_button_id == 6);
    lang_text_draw_centered(18, 3, 320, 236, 100, FONT_NORMAL_BLACK);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 6, data.focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        button_save(0, 0);
    }
}
function set_year(value: number) {
    data.price_change.year = value;
}
function button_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 100, screen_dialog_offset_y() + 50, 3, 999, set_year);
}
function set_resource(value: number) {
    data.price_change.resource = value;
}
function button_resource(param1: number, param2: number) {
    window_select_list_show(screen_dialog_offset_x() + 25, screen_dialog_offset_y() + 40, 23, 16, set_resource);
}
function button_toggle_rise(param1: number, param2: number) {
    data.price_change.is_rise = data.price_change.is_rise ? 0 : 1;
}
function set_amount(value: number) {
    data.price_change.amount = value;
}
function button_amount(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 460, screen_dialog_offset_y() + 50, 2, 99, set_amount);
}
function button_delete(param1: number, param2: number) {
    scenario_editor_price_change_delete(data.id);
    window_editor_price_changes_show();
}
function button_save(param1: number, param2: number) {
    scenario_editor_price_change_save(data.id, data.price_change);
    window_editor_price_changes_show();
}
export function window_editor_edit_price_change_show(id: number) {
    let window: window_type = new window_type(
    WINDOW_EDITOR_EDIT_PRICE_CHANGE,
    draw_background,
    draw_foreground,
    handle_input,
);
    init(id);
    window_show(window);
}
