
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
import WINDOW_EDITOR_EDIT_INVASION = window_id.WINDOW_EDITOR_EDIT_INVASION;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_invasion_get } from 'scenario/editor';
import { scenario_editor_invasion_delete } from 'scenario/editor';
import { scenario_editor_invasion_save } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { invasion_type } from 'scenario/types';
import INVASION_TYPE_DISTANT_BATTLE = invasion_type.INVASION_TYPE_DISTANT_BATTLE;
import { window_editor_invasions_show } from 'window/editor/invasions';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_numeric_input_show } from 'window/numeric_input';
import { window_select_list_show } from 'window/select_list';
let buttons: generic_button[] = [
    new generic_button(30, 152, 60, 25, button_year, button_none),
    new generic_button(200, 152, 80, 25, button_amount, button_none),
    new generic_button(320, 152, 200, 25, button_type, button_none),
    new generic_button(130, 190, 190, 25, button_from, button_none),
    new generic_button(340, 190, 220, 25, button_attack, button_none),
    new generic_button(20, 230, 250, 25, button_delete, button_none),
    new generic_button(310, 230, 100, 25, button_save, button_none),
];
export class unnamed38_8 {
    public id: number = 0;
    public invasion: editor_invasion = null;
    public focus_button_id: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.id = args[0]);
        args.length >= 2 && (this.invasion = args[1]);
        args.length >= 3 && (this.focus_button_id = args[2]);
    }
}
let data: unnamed38_8 = new unnamed38_8();
function init(id: number) {
    data.id = id;
    scenario_editor_invasion_get(id, data.invasion);
}
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(0, 100, 38, 11);
    lang_text_draw(44, 22, 14, 114, FONT_LARGE_BLACK);
    button_border_draw(30, 152, 60, 25, data.focus_button_id == 1);
    text_draw_number_centered_prefix(data.invasion.year, '+', 30, 158, 60, FONT_NORMAL_BLACK);
    lang_text_draw_year(scenario_property_start_year() + data.invasion.year, 100, 158, FONT_NORMAL_BLACK);
    button_border_draw(200, 152, 80, 25, data.focus_button_id == 2);
    text_draw_number_centered(data.invasion.amount, 200, 158, 80, FONT_NORMAL_BLACK);
    button_border_draw(320, 152, 200, 25, data.focus_button_id == 3);
    lang_text_draw_centered(34, data.invasion.type, 320, 158, 200, FONT_NORMAL_BLACK);
    if (data.invasion.type != INVASION_TYPE_DISTANT_BATTLE) {
        lang_text_draw(44, 27, 40, 196, FONT_NORMAL_BLACK);
        button_border_draw(130, 190, 190, 25, data.focus_button_id == 4);
        lang_text_draw_centered(35, data.invasion.from, 130, 196, 190, FONT_NORMAL_BLACK);
        button_border_draw(340, 190, 220, 25, data.focus_button_id == 5);
        lang_text_draw_centered(36, data.invasion.attack_type, 340, 196, 220, FONT_NORMAL_BLACK);
    }
    button_border_draw(310, 230, 100, 25, data.focus_button_id == 7);
    lang_text_draw_centered(18, 3, 310, 236, 100, FONT_NORMAL_BLACK);
    button_border_draw(20, 230, 250, 25, data.focus_button_id == 6);
    lang_text_draw_centered(44, 26, 20, 236, 250, FONT_NORMAL_BLACK);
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
    data.invasion.year = value;
}
function button_year(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 100, screen_dialog_offset_y() + 50, 3, 999, set_year);
}
function set_amount(value: number) {
    data.invasion.amount = value;
}
function button_amount(param1: number, param2: number) {
    window_numeric_input_show(screen_dialog_offset_x() + 60, screen_dialog_offset_y() + 50, 3, 200, set_amount);
}
function set_type(value: number) {
    data.invasion.type = value == 3 ? 4 : value;
}
function button_type(param1: number, param2: number) {
    window_select_list_show(screen_dialog_offset_x() + 100, screen_dialog_offset_y() + 120, 34, 4, set_type);
}
function set_from(value: number) {
    data.invasion.from = value;
}
function button_from(param1: number, param2: number) {
    if (data.invasion.type != INVASION_TYPE_DISTANT_BATTLE) {
        window_select_list_show(screen_dialog_offset_x() + 330, screen_dialog_offset_y() + 50, 35, 9, set_from);
    }
}
function set_attack(value: number) {
    data.invasion.attack_type = value;
}
function button_attack(param1: number, param2: number) {
    if (data.invasion.type != INVASION_TYPE_DISTANT_BATTLE) {
        window_select_list_show(screen_dialog_offset_x() + 120, screen_dialog_offset_y() + 120, 36, 5, set_attack);
    }
}
function button_delete(param1: number, param2: number) {
    scenario_editor_invasion_delete(data.id);
    window_editor_invasions_show();
}
function button_save(param1: number, param2: number) {
    scenario_editor_invasion_save(data.id, data.invasion);
    window_editor_invasions_show();
}
export function window_editor_edit_invasion_show(id: number) {
    let window: window_type = new window_type(
    WINDOW_EDITOR_EDIT_INVASION,
    draw_background,
    draw_foreground,
    handle_input,
);
    init(id);
    window_show(window);
}
