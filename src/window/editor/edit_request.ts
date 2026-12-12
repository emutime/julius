
import { resource_type } from 'game/resource';
import RESOURCE_DENARII = resource_type.RESOURCE_DENARII;
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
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
import { lang_text_draw_amount } from 'graphics/lang_text';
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
import WINDOW_EDITOR_EDIT_REQUEST = window_id.WINDOW_EDITOR_EDIT_REQUEST;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_request_get } from 'scenario/editor';
import { scenario_editor_request_delete } from 'scenario/editor';
import { scenario_editor_request_save } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_editor_requests_show } from 'window/editor/requests';
import { window_numeric_input_show } from 'window/numeric_input';
import { window_select_list_show } from 'window/select_list';
let buttons: generic_button[] = [
    new generic_button(30, 152, 60, 25, button_year, button_none),
    new generic_button(330, 152, 80, 25, button_amount, button_none),
    new generic_button(430, 152, 100, 25, button_resource, button_none),
    new generic_button(70, 190, 140, 25, button_deadline_years, button_none),
    new generic_button(400, 190, 80, 25, button_favor, button_none),
    new generic_button(10, 234, 250, 25, button_delete, button_none),
    new generic_button(300, 234, 100, 25, button_save, button_none),
];
export class unnamed38_8 {
    public id: number = 0;
    public request: editor_request = null;
    public focus_button_id: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.id = args[0]);
        args.length >= 2 && (this.request = args[1]);
        args.length >= 3 && (this.focus_button_id = args[2]);
    }
}
let data: unnamed38_8 = new unnamed38_8();
function init(id: number) {
    data.id = id;
    scenario_editor_request_get(id, data.request);
}
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(0, 100, 38, 11);
    lang_text_draw(44, 21, 14, 114, FONT_LARGE_BLACK);
    button_border_draw(30, 152, 60, 25, data.focus_button_id == 1);
    text_draw_number_centered_prefix(data.request.year, '+', 30, 158, 60, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + data.request.year, 110, 158, FONT_NORMAL_BLACK);
    lang_text_draw(44, 72, 250, 158, FONT_NORMAL_BLACK);
    button_border_draw(330, 152, 80, 25, data.focus_button_id == 2);
    text_draw_number_centered(data.request.amount, 330, 158, 80, FONT_NORMAL_BLACK);
    button_border_draw(430, 152, 100, 25, data.focus_button_id == 3);
    lang_text_draw_centered(23, data.request.resource, 430, 158, 100, FONT_NORMAL_BLACK);
    lang_text_draw(44, 24, 40, 196, FONT_NORMAL_BLACK);
    button_border_draw(70, 190, 140, 25, data.focus_button_id == 4);
    lang_text_draw_amount(8, 8, data.request.deadline_years, 80, 196, FONT_NORMAL_BLACK);
    lang_text_draw(44, 73, 300, 196, FONT_NORMAL_BLACK);
    button_border_draw(400, 190, 80, 25, data.focus_button_id == 5);
    text_draw_number_centered_prefix(data.request.favor, '+', 400, 196, 80, FONT_NORMAL_BLACK);
    button_border_draw(300, 234, 100, 25, data.focus_button_id == 7);
    lang_text_draw_centered(18, 3, 300, 240, 100, FONT_NORMAL_BLACK);
    button_border_draw(10, 234, 250, 25, data.focus_button_id == 6);
    lang_text_draw_centered(44, 25, 10, 240, 250, FONT_NORMAL_BLACK);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 7, data.focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        button_save(0, 0);
    }
}
function set_year(value: number) {
    data.request.year = value;
}
function button_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 100, screen_dialog_offset_y() + 50, 3, 999, set_year);
}
function set_amount(value: number) {
    data.request.amount = value;
}
function button_amount(param1: number, param2: number) {
    let max_amount: number = 999;
    let max_digits: number = 3;
    if (data.request.resource == RESOURCE_DENARII) {
        max_amount = 30000;
        max_digits = 5;
    }
    window_numeric_input_show(
        screen_dialog_offset_x() + 190, screen_dialog_offset_y() + 50,
        max_digits, max_amount, set_amount
    );
}
function set_resource(value: number) {
    data.request.resource = value;
    if (data.request.amount > 999) {
        data.request.amount = 999;
    }
}
function button_resource(param1: number, param2: number) {
    window_select_list_show(screen_dialog_offset_x() + 210, screen_dialog_offset_y() + 40, 23, 17, set_resource);
}
function set_deadline_years(value: number) {
    data.request.deadline_years = value;
}
function button_deadline_years(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 220, screen_dialog_offset_y() + 100,
        3, 999, set_deadline_years);
}
function set_favor(value: number) {
    data.request.favor = value;
}
function button_favor(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 260, screen_dialog_offset_y() + 100, 3, 100, set_favor);
}
function button_delete(param1: number, param2: number) {
    scenario_editor_request_delete(data.id);
    window_editor_requests_show();
}
function button_save(param1: number, param2: number) {
    scenario_editor_request_save(data.id, data.request);
    window_editor_requests_show();
}
export function window_editor_edit_request_show(id: number) {
    let window: window_type = new window_type(
    WINDOW_EDITOR_EDIT_REQUEST,
    draw_background,
    draw_foreground,
    handle_input,
);
    init(id);
    window_show(window);
}
