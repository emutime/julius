
import { group_editor } from 'core/image_group_editor';
import GROUP_EDITOR_RESOURCE_ICONS = group_editor.GROUP_EDITOR_RESOURCE_ICONS;
import { resource_type } from 'game/resource';
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import RESOURCE_IMAGE_ICON = resource_image_type.RESOURCE_IMAGE_ICON;
import { resource_image_offset } from 'game/resource';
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
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_year } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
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
import WINDOW_EDITOR_DEMAND_CHANGES = window_id.WINDOW_EDITOR_DEMAND_CHANGES;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_demand_change_get } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { window_editor_attributes_show } from 'window/editor/attributes';
import { window_editor_edit_demand_change_show } from 'window/editor/edit_demand_change';
import { window_editor_map_draw_all } from 'window/editor/map';
let buttons: generic_button[] = [
    new generic_button(20, 42, 290, 25, button_demand_change, button_none, 0, 0),
    new generic_button(20, 72, 290, 25, button_demand_change, button_none, 1, 0),
    new generic_button(20, 102, 290, 25, button_demand_change, button_none, 2, 0),
    new generic_button(20, 132, 290, 25, button_demand_change, button_none, 3, 0),
    new generic_button(20, 162, 290, 25, button_demand_change, button_none, 4, 0),
    new generic_button(20, 192, 290, 25, button_demand_change, button_none, 5, 0),
    new generic_button(20, 222, 290, 25, button_demand_change, button_none, 6, 0),
    new generic_button(20, 252, 290, 25, button_demand_change, button_none, 7, 0),
    new generic_button(20, 282, 290, 25, button_demand_change, button_none, 8, 0),
    new generic_button(20, 312, 290, 25, button_demand_change, button_none, 9, 0),
    new generic_button(320, 42, 290, 25, button_demand_change, button_none, 10, 0),
    new generic_button(320, 72, 290, 25, button_demand_change, button_none, 11, 0),
    new generic_button(320, 102, 290, 25, button_demand_change, button_none, 12, 0),
    new generic_button(320, 132, 290, 25, button_demand_change, button_none, 13, 0),
    new generic_button(320, 162, 290, 25, button_demand_change, button_none, 14, 0),
    new generic_button(320, 192, 290, 25, button_demand_change, button_none, 15, 0),
    new generic_button(320, 222, 290, 25, button_demand_change, button_none, 16, 0),
    new generic_button(320, 252, 290, 25, button_demand_change, button_none, 17, 0),
    new generic_button(320, 282, 290, 25, button_demand_change, button_none, 18, 0),
    new generic_button(320, 312, 290, 25, button_demand_change, button_none, 19, 0),
];
let focus_button_id: number;
function draw_background() {
    window_editor_map_draw_all();
}
function draw_foreground() {
    graphics_in_dialog();
    outer_panel_draw(0, 0, 40, 23);
    lang_text_draw(44, 94, 20, 14, FONT_LARGE_BLACK);
    lang_text_draw_centered(13, 3, 0, 342, 640, FONT_NORMAL_BLACK);
    for (let i: number = 0; i < 20; i++) {
        let x: number
        let y: number;
        if (i < 10) {
            x = 20;
            y = 42 + 30 * i;
        } else {
            x = 320;
            y = 42 + 30 * (i - 10);
        }
        button_border_draw(x, y, 290, 25, focus_button_id == i + 1);
        let demand_change: editor_demand_change;
        scenario_editor_demand_change_get(i, demand_change);
        if (demand_change.year) {
            text_draw_number(demand_change.year, '+', " ", x + 10, y + 6, FONT_NORMAL_BLACK);
            lang_text_draw_year(scenario_property_start_year() + demand_change.year, x + 35, y + 6, FONT_NORMAL_BLACK);
            let offset: number = demand_change.resource + resource_image_offset(demand_change.resource, RESOURCE_IMAGE_ICON);
            image_draw(image_group(GROUP_EDITOR_RESOURCE_ICONS) + offset, x + 115, y + 3);
            let width: number = lang_text_draw(44, 97, x + 140, y + 6, FONT_NORMAL_BLACK);
            width += text_draw_number(demand_change.route_id, '@', " ", x + 140 + width, y + 6, FONT_NORMAL_BLACK)
            lang_text_draw(44, demand_change.is_rise ? 99 : 98, x + 140 + width, y + 6, FONT_NORMAL_BLACK);
        } else {
            lang_text_draw_centered(44, 96, x, y + 6, 290, FONT_NORMAL_BLACK);
        }
    }
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    if (generic_buttons_handle_mouse(mouse_in_dialog(m), 0, 0, buttons, 20, focus_button_id)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        window_editor_attributes_show();
    }
}
function button_demand_change(id: number, param2: number) {
    window_editor_edit_demand_change_show(id);
}
export function window_editor_demand_changes_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_DEMAND_CHANGES,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
