export const BRIEF_DESC_LENGTH = 64;
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_load_climate } from 'core/image';
import { image_group } from 'core/image';
import { group_editor } from 'core/image_group_editor';
import GROUP_EDITOR_SCENARIO_IMAGE = group_editor.GROUP_EDITOR_SCENARIO_IMAGE;
import GROUP_EDITOR_RESOURCE_ICONS = group_editor.GROUP_EDITOR_RESOURCE_ICONS;
import { string_copy } from 'core/string';
import { resource_type } from 'game/resource';
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import RESOURCE_IMAGE_ICON = resource_image_type.RESOURCE_IMAGE_ICON;
import { resource_image_offset } from 'game/resource';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { mouse_in_dialog } from 'input/mouse';
import { arrow_button } from 'graphics/arrow_button';
import { arrow_buttons_draw } from 'graphics/arrow_button';
import { arrow_buttons_handle_mouse } from 'graphics/arrow_button';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_in_dialog } from 'graphics/graphics';
import { graphics_reset_dialog } from 'graphics/graphics';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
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
import WINDOW_EDITOR_ATTRIBUTES = window_id.WINDOW_EDITOR_ATTRIBUTES;
import { window_type } from 'graphics/window';
import { window_request_refresh } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_request_get } from 'scenario/editor';
import { scenario_editor_invasion_get } from 'scenario/editor';
import { scenario_editor_cycle_image } from 'scenario/editor';
import { scenario_editor_cycle_climate } from 'scenario/editor';
import { scenario_editor_update_brief_description } from 'scenario/editor';
import { scenario_editor_set_enemy } from 'scenario/editor';
import { scenario_climate } from 'scenario/property';
import { scenario_property_climate } from 'scenario/property';
import { scenario_property_start_year } from 'scenario/property';
import { scenario_property_enemy } from 'scenario/property';
import { scenario_image_id } from 'scenario/property';
import { scenario_brief_description } from 'scenario/property';
import { input_box } from 'widget/input_box';
import { input_box_start } from 'widget/input_box';
import { input_box_pause } from 'widget/input_box';
import { input_box_resume } from 'widget/input_box';
import { input_box_stop } from 'widget/input_box';
import { input_box_handle_mouse } from 'widget/input_box';
import { input_box_draw } from 'widget/input_box';
import { widget_minimap_invalidate } from 'widget/minimap';
import { widget_sidebar_editor_handle_mouse_attributes } from 'widget/sidebar/editor';
import { window_editor_allowed_buildings_show } from 'window/editor/allowed_buildings';
import { window_editor_demand_changes_show } from 'window/editor/demand_changes';
import { window_editor_invasions_show } from 'window/editor/invasions';
import { window_editor_map_draw_all } from 'window/editor/map';
import { window_editor_map_show } from 'window/editor/map';
import { window_editor_price_changes_show } from 'window/editor/price_changes';
import { window_editor_requests_show } from 'window/editor/requests';
import { window_editor_special_events_show } from 'window/editor/special_events';
import { window_editor_starting_conditions_show } from 'window/editor/starting_conditions';
import { window_editor_win_criteria_show } from 'window/editor/win_criteria';
import { window_select_list_show } from 'window/select_list';
let buttons: generic_button[] = [
    new generic_button(212, 76, 250, 30, button_starting_conditions, button_none, 1, 0),
    new generic_button(212, 116, 250, 30, change_climate, button_none, 2, 0),
    new generic_button(212, 156, 250, 30, button_requests, button_none, 3, 0),
    new generic_button(212, 196, 250, 30, button_enemy, button_none, 4, 0),
    new generic_button(212, 236, 250, 30, button_invasions, button_none, 5, 0),
    new generic_button(212, 276, 250, 30, button_allowed_buildings, button_none, 6, 0),
    new generic_button(212, 316, 250, 30, button_win_criteria, button_none, 7, 0),
    new generic_button(212, 356, 250, 30, button_special_events, button_none, 8, 0),
    new generic_button(212, 396, 250, 30, button_price_changes, button_none, 9, 0),
    new generic_button(212, 436, 250, 30, button_demand_changes, button_none, 10, 0),
];
let image_arrows: arrow_button[] = [
    new arrow_button(20, 424, 19, 24, change_image, 0, 0),
    new arrow_button(44, 424, 21, 24, change_image, 1, 0),
];
export class unnamed66_8 {
    public is_paused: number = 0;
    public brief_description: number[] = new Array(BRIEF_DESC_LENGTH).fill(0);
    public focus_button_id: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.is_paused = args[0]);
        args.length >= 2 && (this.brief_description = args[1]);
        args.length >= 3 && (this.focus_button_id = args[2]);
    }
}
let data: unnamed66_8 = new unnamed66_8();
let scenario_description_input: input_box = new input_box(
    92,
    40,
    19,
    2,
    FONT_NORMAL_WHITE,
    1,
    data.brief_description,
    BRIEF_DESC_LENGTH,
);
function start() {
    if (data.is_paused) {
        input_box_resume(scenario_description_input);
    } else {
        string_copy(scenario_brief_description(), data.brief_description, BRIEF_DESC_LENGTH);
        input_box_start(scenario_description_input);
    }
}
function stop(paused: number) {
    if (paused) {
        input_box_pause(scenario_description_input);
    } else {
        input_box_stop(scenario_description_input);
    }
    data.is_paused = paused;
    scenario_editor_update_brief_description(data.brief_description);
}
function draw_background() {
    window_editor_map_draw_all();
    graphics_in_dialog();
    outer_panel_draw(0, 28, 30, 28);
    button_border_draw(18, 278, 184, 144, 0);
    image_draw(image_group(GROUP_EDITOR_SCENARIO_IMAGE) + scenario_image_id(), 20, 280);
    graphics_reset_dialog();
}
function draw_foreground() {
    graphics_in_dialog();
    input_box_draw(scenario_description_input);
    button_border_draw(212, 76, 250, 30, data.focus_button_id == 1);
    lang_text_draw_centered(44, 88, 212, 85, 250, FONT_NORMAL_BLACK);
    lang_text_draw(44, 76, 32, 125, FONT_NORMAL_BLACK);
    button_border_draw(212, 116, 250, 30, data.focus_button_id == 2);
    lang_text_draw_centered(44, 77 + scenario_property_climate(), 212, 125, 250, FONT_NORMAL_BLACK);
    lang_text_draw(44, 40, 32, 165, FONT_NORMAL_BLACK);
    button_border_draw(212, 156, 250, 30, data.focus_button_id == 3);
    let request: editor_request;
    scenario_editor_request_get(0, request);
    if (request.resource) {
        lang_text_draw_year(scenario_property_start_year() + request.year, 222, 165, FONT_NORMAL_BLACK);
        let width: number = text_draw_number(request.amount, '@', " ", 312, 165, FONT_NORMAL_BLACK);
        let offset: number = request.resource + resource_image_offset(request.resource, RESOURCE_IMAGE_ICON);
        image_draw(image_group(GROUP_EDITOR_RESOURCE_ICONS) + offset, 322 + width, 160);
    } else {
        lang_text_draw_centered(44, 19, 212, 165, 250, FONT_NORMAL_BLACK);
    }
    lang_text_draw(44, 41, 32, 205, FONT_NORMAL_BLACK);
    button_border_draw(212, 196, 250, 30, data.focus_button_id == 4);
    lang_text_draw_centered(37, scenario_property_enemy(), 212, 205, 250, FONT_NORMAL_BLACK);
    lang_text_draw(44, 42, 32, 245, FONT_NORMAL_BLACK);
    button_border_draw(212, 236, 250, 30, data.focus_button_id == 5);
    let invasion: editor_invasion;
    scenario_editor_invasion_get(0, invasion);
    if (invasion.type) {
        lang_text_draw_year(scenario_property_start_year() + invasion.year, 222, 245, FONT_NORMAL_BLACK);
        let width: number = text_draw_number(invasion.amount, '@', " ", 302, 245, FONT_NORMAL_BLACK);
        lang_text_draw(34, invasion.type, 302 + width, 245, FONT_NORMAL_BLACK);
    } else {
        lang_text_draw_centered(44, 20, 212, 245, 250, FONT_NORMAL_BLACK);
    }
    button_border_draw(212, 276, 250, 30, data.focus_button_id == 6);
    lang_text_draw_centered(44, 44, 212, 285, 250, FONT_NORMAL_BLACK);
    button_border_draw(212, 316, 250, 30, data.focus_button_id == 7);
    lang_text_draw_centered(44, 45, 212, 325, 250, FONT_NORMAL_BLACK);
    button_border_draw(212, 356, 250, 30, data.focus_button_id == 8);
    lang_text_draw_centered(44, 49, 212, 365, 250, FONT_NORMAL_BLACK);
    button_border_draw(212, 396, 250, 30, data.focus_button_id == 9);
    lang_text_draw_centered(44, 95, 212, 405, 250, FONT_NORMAL_BLACK);
    button_border_draw(212, 436, 250, 30, data.focus_button_id == 10);
    lang_text_draw_centered(44, 94, 212, 445, 250, FONT_NORMAL_BLACK);
    arrow_buttons_draw(0, 0, image_arrows, 2);
    graphics_reset_dialog();
}
function handle_input(m: mouse, h: hotkeys) {
    let m_dialog: mouse = mouse_in_dialog(m);
    if (input_box_handle_mouse(m_dialog, scenario_description_input) ||
        generic_buttons_handle_mouse(m_dialog, 0, 0, buttons, 10, data.focus_button_id) ||
        arrow_buttons_handle_mouse(m_dialog, 0, 0, image_arrows, 2, 0) ||
        widget_sidebar_editor_handle_mouse_attributes(m)) {
        return;
    }
    if (input_go_back_requested(m, h)) {
        stop(0);
        window_editor_map_show();
    }
}
function button_starting_conditions(param1: number, param2: number) {
    stop(1);
    window_editor_starting_conditions_show();
}
function button_requests(param1: number, param2: number) {
    stop(1);
    window_editor_requests_show();
}
function set_enemy(enemy: number) {
    scenario_editor_set_enemy(enemy);
    start();
}
function button_enemy(param1: number, param2: number) {
    stop(1);
    window_select_list_show(screen_dialog_offset_x() + 12, screen_dialog_offset_y() + 40, 37, 20, set_enemy);
}
function button_invasions(param1: number, param2: number) {
    stop(1);
    window_editor_invasions_show();
}
function button_allowed_buildings(param1: number, param2: number) {
    stop(1);
    window_editor_allowed_buildings_show();
}
function button_win_criteria(param1: number, param2: number) {
    stop(1);
    window_editor_win_criteria_show();
}
function button_special_events(param1: number, param2: number) {
    stop(1);
    window_editor_special_events_show();
}
function button_price_changes(param1: number, param2: number) {
    stop(1);
    window_editor_price_changes_show();
}
function button_demand_changes(param1: number, param2: number) {
    stop(1);
    window_editor_demand_changes_show();
}
function change_climate(param1: number, param2: number) {
    scenario_editor_cycle_climate();
    image_load_climate(scenario_property_climate(), 1, 0);
    widget_minimap_invalidate();
    window_request_refresh();
}
function change_image(forward: number, param2: number) {
    scenario_editor_cycle_image(forward);
    window_request_refresh();
}
export function window_editor_attributes_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_ATTRIBUTES,
    draw_background,
    draw_foreground,
    handle_input,
);
    start();
    window_show(window);
}
