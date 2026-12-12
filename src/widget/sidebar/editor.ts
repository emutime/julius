import { TOP_MENU_HEIGHT } from 'graphics/menu';
export const MINIMAP_Y_OFFSET = 30;
import { MINIMAP_WIDTH } from 'widget/sidebar/common';
import { MINIMAP_HEIGHT } from 'widget/sidebar/common';
import { SIDEBAR_FILLER_Y_OFFSET } from 'widget/sidebar/common';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { group_editor } from 'core/image_group_editor';
import GROUP_EDITOR_SIDE_PANEL = group_editor.GROUP_EDITOR_SIDE_PANEL;
import { map_point } from 'map/point';
import { map_tile } from 'map/point';
import { tool_type } from 'editor/tool';
import TOOL_GRASS = tool_type.TOOL_GRASS;
import TOOL_TREES = tool_type.TOOL_TREES;
import TOOL_WATER = tool_type.TOOL_WATER;
import TOOL_EARTHQUAKE_POINT = tool_type.TOOL_EARTHQUAKE_POINT;
import TOOL_SHRUB = tool_type.TOOL_SHRUB;
import TOOL_ROCKS = tool_type.TOOL_ROCKS;
import TOOL_MEADOW = tool_type.TOOL_MEADOW;
import TOOL_ROAD = tool_type.TOOL_ROAD;
import TOOL_RAISE_LAND = tool_type.TOOL_RAISE_LAND;
import TOOL_LOWER_LAND = tool_type.TOOL_LOWER_LAND;
import { editor_tool_type } from 'editor/tool';
import { editor_tool_set_type } from 'editor/tool';
import { editor_tool_brush_size } from 'editor/tool';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_EDITOR_SIDEBAR_BUTTONS = group_terrain.GROUP_EDITOR_SIDEBAR_BUTTONS;
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_NORMAL_RED = font_t.FONT_NORMAL_RED;
import FONT_NORMAL_GREEN = font_t.FONT_NORMAL_GREEN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { button_none } from 'graphics/button';
import { ib } from 'graphics/image_button';
import IB_NORMAL = ib.IB_NORMAL;
import IB_BUILD = ib.IB_BUILD;
import { image_button } from 'graphics/image_button';
import { image_buttons_draw } from 'graphics/image_button';
import { image_buttons_handle_mouse } from 'graphics/image_button';
import { lang_text_draw } from 'graphics/lang_text';
import { inner_panel_draw } from 'graphics/panel';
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
import WINDOW_EDITOR_MAP = window_id.WINDOW_EDITOR_MAP;
import WINDOW_EDITOR_BUILD_MENU = window_id.WINDOW_EDITOR_BUILD_MENU;
import WINDOW_EDITOR_ATTRIBUTES = window_id.WINDOW_EDITOR_ATTRIBUTES;
import { window_type } from 'graphics/window';
import { window_request_refresh } from 'graphics/window';
import { window_is } from 'graphics/window';
import { editor_request } from 'scenario/editor';
import { editor_invasion } from 'scenario/editor';
import { editor_price_change } from 'scenario/editor';
import { editor_demand_change } from 'scenario/editor';
import { scenario_editor_invasion_get } from 'scenario/editor';
import { scenario_editor_earthquake_severity } from 'scenario/editor_events';
import { scenario_editor_count_invasion_points } from 'scenario/editor_map';
import { scenario_editor_earthquake_point } from 'scenario/editor_map';
import { scenario_map_entry } from 'scenario/map';
import { scenario_map_exit } from 'scenario/map';
import { scenario_map_river_entry } from 'scenario/map';
import { scenario_map_river_exit } from 'scenario/map';
import { widget_map_editor_clear_current_tile } from 'widget/map_editor';
import { widget_minimap_draw } from 'widget/minimap';
import { widget_minimap_handle_mouse } from 'widget/minimap';
import { menu_item } from 'graphics/menu';
import { menu_bar_item } from 'graphics/menu';
import { sidebar_common_get_x_offset_expanded } from 'widget/sidebar/common';
import { sidebar_common_draw_relief } from 'widget/sidebar/common';
import { window_editor_attributes_show } from 'window/editor/attributes';
import { menu } from 'window/editor/build_menu';
import MENU_BRUSH_SIZE = menu.MENU_BRUSH_SIZE;
import MENU_PEOPLE_POINTS = menu.MENU_PEOPLE_POINTS;
import MENU_ELEVATION = menu.MENU_ELEVATION;
import MENU_INVASION_POINTS = menu.MENU_INVASION_POINTS;
import MENU_RIVER_POINTS = menu.MENU_RIVER_POINTS;
import MENU_NATIVE_BUILDINGS = menu.MENU_NATIVE_BUILDINGS;
import MENU_ANIMAL_POINTS = menu.MENU_ANIMAL_POINTS;
import { window_editor_build_menu_show } from 'window/editor/build_menu';
import { window_editor_build_menu_hide } from 'window/editor/build_menu';
import { window_editor_map_show } from 'window/editor/map';
let buttons_build: image_button[] = [
    new image_button(7, 123, 71, 23, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 45, button_attributes, button_none, 0, 0, 1),
    new image_button(84, 123, 71, 23, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 48, button_attributes, button_none, 1, 0, 1),
    new image_button(13, 267, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 0, button_build_tool, button_none, TOOL_GRASS, 0, 1),
    new image_button(63, 267, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 3, button_build_tool, button_none, TOOL_TREES, 0, 1),
    new image_button(113, 267, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 6, button_build_tool, button_none, TOOL_WATER, 0, 1),
    new image_button(13, 303, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 21, button_build_menu, button_none, MENU_ELEVATION, 0, 1),
    new image_button(63, 303, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 12, button_build_tool, button_none, TOOL_SHRUB, 0, 1),
    new image_button(113, 303, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 15, button_build_tool, button_none, TOOL_ROCKS, 0, 1),
    new image_button(13, 339, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 18, button_build_tool, button_none, TOOL_MEADOW, 0, 1),
    new image_button(63, 339, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 30, button_build_tool, button_none, TOOL_ROAD, 0, 1),
    new image_button(113, 339, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 24, button_build_menu, button_none, MENU_BRUSH_SIZE, 0, 1),
    new image_button(13, 375, 39, 26, IB_NORMAL, GROUP_EDITOR_SIDEBAR_BUTTONS, 9, button_build_tool, button_none, TOOL_EARTHQUAKE_POINT, 0, 1),
    new image_button(63, 375, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 39, button_build_menu, button_none, MENU_INVASION_POINTS, 0, 1),
    new image_button(113, 375, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 42, button_build_menu, button_none, MENU_PEOPLE_POINTS, 0, 1),
    new image_button(13, 411, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 33, button_build_menu, button_none, MENU_RIVER_POINTS, 0, 1),
    new image_button(63, 411, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 27, button_build_menu, button_none, MENU_NATIVE_BUILDINGS, 0, 1),
    new image_button(113, 411, 39, 26, IB_BUILD, GROUP_EDITOR_SIDEBAR_BUTTONS, 51, button_build_menu, button_none, MENU_ANIMAL_POINTS, 0, 1),
]
function draw_buttons() {
    image_buttons_draw(sidebar_common_get_x_offset_expanded(), TOP_MENU_HEIGHT, buttons_build, 17);
}
function draw_status() {
    let x_offset: number = sidebar_common_get_x_offset_expanded();
    inner_panel_draw(x_offset + 1, 175, 10, 7);
    let text_offset: number = x_offset + 6;
    let selected_tool: number = editor_tool_type();
    let brush_size: number = editor_tool_brush_size() - 1;
    lang_text_draw(49, selected_tool, text_offset, 178, FONT_NORMAL_WHITE);
    switch (selected_tool) {
        case TOOL_GRASS:
        case TOOL_TREES:
        case TOOL_WATER:
        case TOOL_SHRUB:
        case TOOL_ROCKS:
        case TOOL_MEADOW:
        case TOOL_RAISE_LAND:
        case TOOL_LOWER_LAND:
            lang_text_draw(48, brush_size, text_offset, 194, FONT_NORMAL_GREEN);
            break
        default:
            break
    }
    let entry: map_point = scenario_map_entry();
    let exit: map_point = scenario_map_exit();
    let people_text: number;
    let people_font: font_t = FONT_NORMAL_RED;
    if (entry.x == -1) {
        if (exit.x == -1) {
            people_text = 60;
        } else {
            people_text = 59;
        }
    } else if (exit.x == -1) {
        people_text = 61;
    } else {
        people_text = 62;
        people_font = FONT_NORMAL_GREEN;
    }
    lang_text_draw(44, people_text, text_offset, 224, people_font);
    entry = scenario_map_river_entry();
    exit = scenario_map_river_exit();
    if (entry.x != -1 || exit.x != -1) {
        if (entry.x == -1) {
            lang_text_draw(44, 137, text_offset, 239, FONT_NORMAL_RED);
        } else if (exit.x == -1) {
            lang_text_draw(44, 138, text_offset, 239, FONT_NORMAL_RED);
        } else {
            lang_text_draw(44, 67, text_offset, 239, FONT_NORMAL_GREEN);
        }
    }
    let invasion_points: number = scenario_editor_count_invasion_points();
    if (invasion_points == 1) {
        lang_text_draw(44, 64, text_offset, 254, FONT_NORMAL_GREEN);
    } else if (invasion_points > 1) {
        let width: number = text_draw_number(invasion_points, '@', " ", text_offset - 2, 254, FONT_NORMAL_GREEN);
        lang_text_draw(44, 65, text_offset + width - 8, 254, FONT_NORMAL_GREEN);
    } else {
        let first_invasion: editor_invasion;
        scenario_editor_invasion_get(0, first_invasion);
        if (first_invasion.type) {
            lang_text_draw(44, 63, text_offset, 254, FONT_NORMAL_RED);
        }
    }
    if (scenario_editor_earthquake_severity() > 0) {
        let earthquake: map_point = scenario_editor_earthquake_point();
        if (earthquake.x == -1 || earthquake.y == -1) {
            lang_text_draw(44, 57, text_offset, 269, FONT_NORMAL_RED);
        } else {
            lang_text_draw(44, 58, text_offset, 269, FONT_NORMAL_GREEN);
        }
    }
}
export function widget_sidebar_editor_draw_background() {
    let image_base: number = image_group(GROUP_EDITOR_SIDE_PANEL);
    let x_offset: number = sidebar_common_get_x_offset_expanded();
    image_draw(image_base, x_offset, TOP_MENU_HEIGHT);
    draw_buttons();
    widget_minimap_draw(x_offset + 8, MINIMAP_Y_OFFSET, MINIMAP_WIDTH, MINIMAP_HEIGHT, 1);
    draw_status();
    sidebar_common_draw_relief(x_offset, SIDEBAR_FILLER_Y_OFFSET, GROUP_EDITOR_SIDE_PANEL, 0);
}
export function widget_sidebar_editor_draw_foreground() {
    draw_buttons();
    widget_minimap_draw(sidebar_common_get_x_offset_expanded() + 8,
        MINIMAP_Y_OFFSET, MINIMAP_WIDTH, MINIMAP_HEIGHT, 0);
}
export function widget_sidebar_editor_handle_mouse(m: mouse) {
    if (widget_minimap_handle_mouse(m)) {
        return 1;
    }
    return image_buttons_handle_mouse(m, sidebar_common_get_x_offset_expanded(), 24, buttons_build, 17, null);
}
export function widget_sidebar_editor_handle_mouse_build_menu(m: mouse) {
    return image_buttons_handle_mouse(m, sidebar_common_get_x_offset_expanded(), 24, buttons_build, 17, null);
}
export function widget_sidebar_editor_handle_mouse_attributes(m: mouse) {
    return image_buttons_handle_mouse(m, sidebar_common_get_x_offset_expanded(), 24, buttons_build, 2, null);
}
function button_attributes(show: number, param2: number) {
    window_editor_build_menu_hide();
    if (show) {
        if (!window_is(WINDOW_EDITOR_ATTRIBUTES)) {
            window_editor_attributes_show();
        }
    } else {
        if (!window_is(WINDOW_EDITOR_MAP)) {
            window_editor_map_show();
        }
    }
}
function button_build_tool(tool: number, param2: number) {
    window_editor_build_menu_hide();
    widget_map_editor_clear_current_tile();
    editor_tool_set_type(tool);
    if (window_is(WINDOW_EDITOR_BUILD_MENU)) {
        window_editor_map_show();
    } else {
        window_request_refresh();
    }
}
function button_build_menu(submenu: number, param2: number) {
    window_editor_build_menu_show(submenu);
}
