import { COLOR_FONT_RED } from 'graphics/color';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { color_t } from 'graphics/color';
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
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_in_dialog } from 'graphics/graphics';
import { graphics_reset_dialog } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { font_t } from 'graphics/font';
import FONT_NORMAL_PLAIN = font_t.FONT_NORMAL_PLAIN;
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import { font_definition } from 'graphics/font';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_centered_colored } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_EDITOR_ALLOWED_BUILDINGS = window_id.WINDOW_EDITOR_ALLOWED_BUILDINGS;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_is_building_allowed } from 'scenario/editor';
import { scenario_editor_toggle_building_allowed } from 'scenario/editor';
import { window_editor_attributes_show } from 'window/editor/attributes';
import { window_editor_map_draw_all } from 'window/editor/map';
let buttons: generic_button[] = [
    new generic_button(25, 82, 190, 18, toggle_building, button_none, 1, 0),
    new generic_button(25, 102, 190, 18, toggle_building, button_none, 2, 0),
    new generic_button(25, 122, 190, 18, toggle_building, button_none, 3, 0),
    new generic_button(25, 142, 190, 18, toggle_building, button_none, 4, 0),
    new generic_button(25, 162, 190, 18, toggle_building, button_none, 5, 0),
    new generic_button(25, 182, 190, 18, toggle_building, button_none, 6, 0),
    new generic_button(25, 202, 190, 18, toggle_building, button_none, 7, 0),
    new generic_button(25, 222, 190, 18, toggle_building, button_none, 8, 0),
    new generic_button(25, 242, 190, 18, toggle_building, button_none, 9, 0),
    new generic_button(25, 262, 190, 18, toggle_building, button_none, 10, 0),
    new generic_button(25, 282, 190, 18, toggle_building, button_none, 11, 0),
    new generic_button(25, 302, 190, 18, toggle_building, button_none, 12, 0),
    new generic_button(25, 322, 190, 18, toggle_building, button_none, 13, 0),
    new generic_button(25, 342, 190, 18, toggle_building, button_none, 14, 0),
    new generic_button(25, 362, 190, 18, toggle_building, button_none, 15, 0),
    new generic_button(25, 382, 190, 18, toggle_building, button_none, 16, 0),
    new generic_button(224, 82, 190, 18, toggle_building, button_none, 17, 0),
    new generic_button(224, 102, 190, 18, toggle_building, button_none, 18, 0),
    new generic_button(224, 122, 190, 18, toggle_building, button_none, 19, 0),
    new generic_button(224, 142, 190, 18, toggle_building, button_none, 20, 0),
    new generic_button(224, 162, 190, 18, toggle_building, button_none, 21, 0),
    new generic_button(224, 182, 190, 18, toggle_building, button_none, 22, 0),
    new generic_button(224, 202, 190, 18, toggle_building, button_none, 23, 0),
    new generic_button(224, 222, 190, 18, toggle_building, button_none, 24, 0),
    new generic_button(224, 242, 190, 18, toggle_building, button_none, 25, 0),
    new generic_button(224, 262, 190, 18, toggle_building, button_none, 26, 0),
    new generic_button(224, 282, 190, 18, toggle_building, button_none, 27, 0),
    new generic_button(224, 302, 190, 18, toggle_building, button_none, 28, 0),
    new generic_button(224, 322, 190, 18, toggle_building, button_none, 29, 0),
    new generic_button(224, 342, 190, 18, toggle_building, button_none, 30, 0),
    new generic_button(224, 362, 190, 18, toggle_building, button_none, 31, 0),
    new generic_button(224, 382, 190, 18, toggle_building, button_none, 32, 0),
    new generic_button(423, 82, 190, 18, toggle_building, button_none, 33, 0),
    new generic_button(423, 102, 190, 18, toggle_building, button_none, 34, 0),
    new generic_button(423, 122, 190, 18, toggle_building, button_none, 35, 0),
    new generic_button(423, 142, 190, 18, toggle_building, button_none, 36, 0),
    new generic_button(423, 162, 190, 18, toggle_building, button_none, 37, 0),
    new generic_button(423, 182, 190, 18, toggle_building, button_none, 38, 0),
    new generic_button(423, 202, 190, 18, toggle_building, button_none, 39, 0),
    new generic_button(423, 222, 190, 18, toggle_building, button_none, 40, 0),
    new generic_button(423, 242, 190, 18, toggle_building, button_none, 41, 0),
    new generic_button(423, 262, 190, 18, toggle_building, button_none, 42, 0),
    new generic_button(423, 282, 190, 18, toggle_building, button_none, 43, 0),
    new generic_button(423, 302, 190, 18, toggle_building, button_none, 44, 0),
    new generic_button(423, 322, 190, 18, toggle_building, button_none, 45, 0),
    new generic_button(423, 342, 190, 18, toggle_building, button_none, 46, 0),
    new generic_button(423, 362, 190, 18, toggle_building, button_none, 47, 0),
    new generic_button(423, 382, 190, 18, toggle_building, button_none, 48, 0),
];
let focus_button_id: number;
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(16, 32, 38, 26);
    lang_text_draw(44, 47, 26, 42, FONT_LARGE_BLACK);
    lang_text_draw_centered(13, 3, 16, 424, 608, FONT_NORMAL_BLACK);
    for (let i: number = 1; i <= 47; i++) {
        let x: number
        let y: number;
        if (i <= 16) {
            x = 25;
            y = 82 + 20 * (i - 1);
        } else if (i <= 32) {
            x = 224;
            y = 82 + 20 * (i - 17);
        } else {
            x = 423;
            y = 82 + 20 * (i - 33);
        }
        button_border_draw(x, y, 190, 18, focus_button_id == i);
        if (scenario_editor_is_building_allowed(i)) {
            lang_text_draw_centered(67, i, x, y + 4, 190, FONT_NORMAL_BLACK);
        } else {
            lang_text_draw_centered_colored(67, i, x, y + 4, 190, FONT_NORMAL_PLAIN, COLOR_FONT_RED);
        }
    }
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 47, focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        window_editor_attributes_show();
    }
}
export function toggle_building(id: number, param2: number) {
    scenario_editor_toggle_building_allowed(id);
}
export function window_editor_allowed_buildings_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_ALLOWED_BUILDINGS,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
