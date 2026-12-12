export const MAX_ITEMS_PER_MENU = 15;
export const MENU_X_OFFSET = 170;
export const MENU_Y_OFFSET = 110;
export const MENU_ITEM_HEIGHT = 24;
export const MENU_ITEM_WIDTH = 160;
export const MENU_CLICK_MARGIN = 20;
export const enum menu {
    MENU_NONE = -1,
    MENU_BRUSH_SIZE = 0,
    MENU_PEOPLE_POINTS = 1,
    MENU_ELEVATION = 2,
    MENU_INVASION_POINTS = 3,
    MENU_RIVER_POINTS = 4,
    MENU_NATIVE_BUILDINGS = 5,
    MENU_ANIMAL_POINTS = 6,
    MENU_NUM_ITEMS = 7,
}
import MENU_NONE = menu.MENU_NONE;
import MENU_BRUSH_SIZE = menu.MENU_BRUSH_SIZE;
import MENU_PEOPLE_POINTS = menu.MENU_PEOPLE_POINTS;
import MENU_ELEVATION = menu.MENU_ELEVATION;
import MENU_INVASION_POINTS = menu.MENU_INVASION_POINTS;
import MENU_RIVER_POINTS = menu.MENU_RIVER_POINTS;
import MENU_NATIVE_BUILDINGS = menu.MENU_NATIVE_BUILDINGS;
import MENU_ANIMAL_POINTS = menu.MENU_ANIMAL_POINTS;
import MENU_NUM_ITEMS = menu.MENU_NUM_ITEMS;
import { buffer } from 'core/buffer';
import { view_tile } from 'city/view';
import { map_callback } from 'city/view';
import { city_view_get_viewport } from 'city/view';
import { Ref } from '../../../ext/crt';
import { map_point } from 'map/point';
import { map_tile } from 'map/point';
import { tool_type } from 'editor/tool';
import TOOL_ACCESS_RAMP = tool_type.TOOL_ACCESS_RAMP;
import TOOL_RAISE_LAND = tool_type.TOOL_RAISE_LAND;
import TOOL_LOWER_LAND = tool_type.TOOL_LOWER_LAND;
import TOOL_INVASION_POINT = tool_type.TOOL_INVASION_POINT;
import TOOL_ENTRY_POINT = tool_type.TOOL_ENTRY_POINT;
import TOOL_EXIT_POINT = tool_type.TOOL_EXIT_POINT;
import TOOL_RIVER_ENTRY_POINT = tool_type.TOOL_RIVER_ENTRY_POINT;
import TOOL_RIVER_EXIT_POINT = tool_type.TOOL_RIVER_EXIT_POINT;
import TOOL_NATIVE_HUT = tool_type.TOOL_NATIVE_HUT;
import TOOL_NATIVE_CENTER = tool_type.TOOL_NATIVE_CENTER;
import TOOL_NATIVE_FIELD = tool_type.TOOL_NATIVE_FIELD;
import TOOL_FISHING_POINT = tool_type.TOOL_FISHING_POINT;
import TOOL_HERD_POINT = tool_type.TOOL_HERD_POINT;
import { editor_tool_set_type } from 'editor/tool';
import { editor_tool_set_with_id } from 'editor/tool';
import { editor_tool_set_brush_size } from 'editor/tool';
import { button_none } from 'graphics/button';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { font_t } from 'graphics/font';
import FONT_NORMAL_GREEN = font_t.FONT_NORMAL_GREEN;
import { font_definition } from 'graphics/font';
import { color_t } from 'graphics/color';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { label_draw } from 'graphics/panel';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_EDITOR_BUILD_MENU = window_id.WINDOW_EDITOR_BUILD_MENU;
import { window_type } from 'graphics/window';
import { window_show } from 'graphics/window';
import { input_go_back_requested } from 'input/input';
import { widget_map_editor_clear_current_tile } from 'widget/map_editor';
import { widget_sidebar_editor_handle_mouse_build_menu } from 'widget/sidebar/editor';
import { window_editor_map_draw_panels } from 'window/editor/map';
import { window_editor_map_draw } from 'window/editor/map';
import { window_editor_map_show } from 'window/editor/map';
let build_menu_buttons: generic_button[] = [
    new generic_button(0, 0, 160, 20, button_menu_item, button_none, 0, 0),
    new generic_button(0, 24, 160, 20, button_menu_item, button_none, 1, 0),
    new generic_button(0, 48, 160, 20, button_menu_item, button_none, 2, 0),
    new generic_button(0, 72, 160, 20, button_menu_item, button_none, 3, 0),
    new generic_button(0, 96, 160, 20, button_menu_item, button_none, 4, 0),
    new generic_button(0, 120, 160, 20, button_menu_item, button_none, 5, 0),
    new generic_button(0, 144, 160, 20, button_menu_item, button_none, 6, 0),
    new generic_button(0, 168, 160, 20, button_menu_item, button_none, 7, 0),
    new generic_button(0, 192, 160, 20, button_menu_item, button_none, 8, 0),
    new generic_button(0, 216, 160, 20, button_menu_item, button_none, 9, 0),
    new generic_button(0, 240, 160, 20, button_menu_item, button_none, 10, 0),
    new generic_button(0, 264, 160, 20, button_menu_item, button_none, 11, 0),
    new generic_button(0, 288, 160, 20, button_menu_item, button_none, 12, 0),
    new generic_button(0, 312, 160, 20, button_menu_item, button_none, 13, 0),
    new generic_button(0, 336, 160, 20, button_menu_item, button_none, 14, 0),
];
let Y_MENU_OFFSETS: any[] = [
    0,
    322,
    306,
    274,
    258,
    226,
    210,
    178,
    162,
    130,
    114,
    82,
    66,
    34,
    18,
    - 30,
]
let MENU_TYPES: any[][] = [
    [0, 1, 2, 3, 4, - 1],
    [5, 6, -1],
    [7, 8, 9, -1],
    [10, 11, 12, 13, 14, 15, 16, 17, -1],
    [18, 19, -1],
    [20, 21, 22, -1],
    [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, -1],
]
export class unnamed56_8 {
    public selected_submenu: number = 0;
    public num_items: number = 0;
    public y_offset: number = 0;
    public focus_button_id: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.selected_submenu = args[0]);
        args.length >= 2 && (this.num_items = args[1]);
        args.length >= 3 && (this.y_offset = args[2]);
        args.length >= 4 && (this.focus_button_id = args[3]);
    }
}
let data: unnamed56_8 = new unnamed56_8(MENU_NONE);
function count_items(submenu: number) {
    let count: number = 0;
    for (let i: number = 0; i < MAX_ITEMS_PER_MENU && MENU_TYPES[submenu][i] >= 0; i++) {
        count++;
    }
    return count;
}
function init(submenu: number) {
    data.selected_submenu = submenu;
    data.num_items = count_items(submenu);
    data.y_offset = Y_MENU_OFFSETS[data.num_items];
}
function draw_background() {
    window_editor_map_draw_panels();
}
function get_sidebar_x_offset() {
    const view_x = new Ref(0);
    const view_y = new Ref(0);
    const view_width = new Ref(0);
    const view_height = new Ref(0);
    city_view_get_viewport(view_x, view_y, view_width, view_height);
    return view_x.v + view_width.v;
}
function draw_menu_buttons() {
    let x_offset: number = get_sidebar_x_offset();
    for (let i: number = 0; i < data.num_items; i++) {
        label_draw(x_offset - MENU_X_OFFSET, data.y_offset + MENU_Y_OFFSET + MENU_ITEM_HEIGHT * i, 10,
            data.focus_button_id == i + 1 ? 1 : 2);
        lang_text_draw_centered(48, MENU_TYPES[data.selected_submenu][i], x_offset - MENU_X_OFFSET,
            data.y_offset + MENU_Y_OFFSET + 3 + MENU_ITEM_HEIGHT * i,
            MENU_ITEM_WIDTH, FONT_NORMAL_GREEN);
    }
}
function draw_foreground() {
    window_editor_map_draw();
    draw_menu_buttons();
}
function click_outside_menu(m: mouse, x_offset: number) {
    return m.left.went_up &&
        (m.x < x_offset - MENU_X_OFFSET - MENU_CLICK_MARGIN ||
            m.x > x_offset + MENU_CLICK_MARGIN ||
            m.y < data.y_offset + MENU_Y_OFFSET - MENU_CLICK_MARGIN ||
            m.y > data.y_offset + MENU_Y_OFFSET + MENU_CLICK_MARGIN + MENU_ITEM_HEIGHT * data.num_items);
}
function handle_build_submenu(m: mouse) {
    return generic_buttons_handle_mouse(
        m, get_sidebar_x_offset() - MENU_X_OFFSET, data.y_offset + MENU_Y_OFFSET,
        build_menu_buttons, data.num_items, data.focus_button_id);
}
function handle_input(m: mouse, h: hotkeys) {
    if (handle_build_submenu(m) ||
        widget_sidebar_editor_handle_mouse_build_menu(m)) {
        return;
    }
    if (input_go_back_requested(m, h) || click_outside_menu(m, get_sidebar_x_offset())) {
        data.selected_submenu = MENU_NONE;
        window_editor_map_show();
    }
}
function button_menu_item(index: number, param2: number) {
    widget_map_editor_clear_current_tile();
    switch (data.selected_submenu) {
        case MENU_BRUSH_SIZE:
            editor_tool_set_brush_size(index + 1);
            break
        case MENU_ELEVATION:
            switch (index) {
                case 0:
                    editor_tool_set_type(TOOL_RAISE_LAND);
                    break
                case 1:
                    editor_tool_set_type(TOOL_LOWER_LAND);
                    break
                case 2:
                    editor_tool_set_type(TOOL_ACCESS_RAMP);
                    break
            }
            break
        case MENU_PEOPLE_POINTS:
            switch (index) {
                case 0:
                    editor_tool_set_type(TOOL_ENTRY_POINT);
                    break
                case 1:
                    editor_tool_set_type(TOOL_EXIT_POINT);
                    break
            }
            break
        case MENU_RIVER_POINTS:
            switch (index) {
                case 0:
                    editor_tool_set_type(TOOL_RIVER_ENTRY_POINT);
                    break
                case 1:
                    editor_tool_set_type(TOOL_RIVER_EXIT_POINT);
                    break
            }
            break
        case MENU_NATIVE_BUILDINGS:
            switch (index) {
                case 0:
                    editor_tool_set_type(TOOL_NATIVE_HUT);
                    break
                case 1:
                    editor_tool_set_type(TOOL_NATIVE_CENTER);
                    break
                case 2:
                    editor_tool_set_type(TOOL_NATIVE_FIELD);
                    break
            }
            break
        case MENU_INVASION_POINTS:
            editor_tool_set_with_id(TOOL_INVASION_POINT, index);
            break
        case MENU_ANIMAL_POINTS:
            if (index < 8) {
                editor_tool_set_with_id(TOOL_FISHING_POINT, index);
            } else {
                editor_tool_set_with_id(TOOL_HERD_POINT, index - 8);
            }
            break
    }
    data.selected_submenu = MENU_NONE;
    window_editor_map_show();
}
export function window_editor_build_menu_show(submenu: number) {
    if (submenu == MENU_NONE || submenu == data.selected_submenu) {
        window_editor_build_menu_hide();
        return;
    }
    init(submenu);
    let window: window_type = new window_type(
    WINDOW_EDITOR_BUILD_MENU,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
export function window_editor_build_menu_hide() {
    data.selected_submenu = MENU_NONE;
    window_editor_map_show();
}
