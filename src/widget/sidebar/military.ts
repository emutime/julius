export const LAYOUTS_PER_LEGION = 5;
export const CONTENT_PADDING = 10;
export const CONTENT_WIDTH = SIDEBAR_EXPANDED_WIDTH - 2 * CONTENT_PADDING;
export const Y_OFFSET_LAYOUT_BUTTONS = 156;
export const Y_OFFSET_PANEL_START = 176;
export const MILITARY_PANEL_BLOCKS = 18;
import { BLOCK_SIZE } from 'graphics/panel';
import { Ref } from '../../../ext/crt';
import { COLOR_WHITE } from 'graphics/color';
import { SIDEBAR_EXPANDED_WIDTH } from 'widget/sidebar/common';
import { COLOR_SIDEBAR } from 'graphics/color';
import { MINIMAP_WIDTH } from 'widget/sidebar/common';
import { MINIMAP_HEIGHT } from 'widget/sidebar/common';
export const MILITARY_PANEL_HEIGHT = 474;
import { TOP_MENU_HEIGHT } from 'graphics/menu';
export const Y_OFFSET_BOTTOM_BUTTONS = 257;
import { MAX_FORMATIONS } from 'figure/formation';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import TOOLTIP_EXTRA_TEXT_JOINED_BY_SPACE = tooltip_extra_text_type.TOOLTIP_EXTRA_TEXT_JOINED_BY_SPACE;
import { tooltip_context } from 'graphics/tooltip';
import { buffer } from 'core/buffer';
import { building_type } from 'building/type';
import BUILDING_BARRACKS = building_type.BUILDING_BARRACKS;
import { resource_type } from 'game/resource';
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import { building_count_active } from 'building/count';
import { view_tile } from 'city/view';
import { map_callback } from 'city/view';
import { city_view_orientation } from 'city/view';
import { city_view_go_to_grid_offset } from 'city/view';
import { city_view_is_sidebar_collapsed } from 'city/view';
import { city_view_start_sidebar_toggle } from 'city/view';
import { city_view_toggle_sidebar } from 'city/view';
import { direction_type } from 'core/direction';
import DIR_2_RIGHT = direction_type.DIR_2_RIGHT;
import DIR_6_LEFT = direction_type.DIR_6_LEFT;
import { calc_percentage } from 'core/calc';
import { figure_type } from 'figure/type';
import FIGURE_FORT_LEGIONARY = figure_type.FIGURE_FORT_LEGIONARY;
import { formation, formation_type } from 'figure/formation';
import FORMATION_COLUMN = formation_type.FORMATION_COLUMN;
import FORMATION_DOUBLE_LINE_1 = formation_type.FORMATION_DOUBLE_LINE_1;
import FORMATION_DOUBLE_LINE_2 = formation_type.FORMATION_DOUBLE_LINE_2;
import FORMATION_SINGLE_LINE_1 = formation_type.FORMATION_SINGLE_LINE_1;
import FORMATION_SINGLE_LINE_2 = formation_type.FORMATION_SINGLE_LINE_2;
import FORMATION_TORTOISE = formation_type.FORMATION_TORTOISE;
import FORMATION_MOP_UP = formation_type.FORMATION_MOP_UP;
import { formation_state } from 'figure/formation';
import { formation_get } from 'figure/formation';
import { formation_set_selected } from 'figure/formation';
import { formation_toggle_empire_service } from 'figure/formation';
import { formation_get_num_legions } from 'figure/formation';
import { formation_calculate_figures } from 'figure/formation';
import { building } from 'building/building';
import { formation_legion_change_layout } from 'figure/formation_legion';
import { formation_legion_return_home } from 'figure/formation_legion';
import { arrow_button } from 'graphics/arrow_button';
import { arrow_buttons_draw } from 'graphics/arrow_button';
import { arrow_buttons_handle_mouse } from 'graphics/arrow_button';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_draw_vertical_line } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_SIDE_PANEL = group_terrain.GROUP_SIDE_PANEL;
import GROUP_FIGURE_FORT_STANDARD_ICONS = group_terrain.GROUP_FIGURE_FORT_STANDARD_ICONS;
import GROUP_FORT_FORMATIONS = group_terrain.GROUP_FORT_FORMATIONS;
import GROUP_FORT_ICONS = group_terrain.GROUP_FORT_ICONS;
import { image } from 'core/image';
import { image_group } from 'core/image';
import { image_get } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_NORMAL_RED = font_t.FONT_NORMAL_RED;
import FONT_NORMAL_GREEN = font_t.FONT_NORMAL_GREEN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { image_draw_scaled_down } from 'graphics/image';
import { ib } from 'graphics/image_button';
import IB_NORMAL = ib.IB_NORMAL;
import { image_button } from 'graphics/image_button';
import { image_buttons_draw } from 'graphics/image_button';
import { image_buttons_handle_mouse } from 'graphics/image_button';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_ellipsized } from 'graphics/lang_text';
import { lang_text_draw_multiline } from 'graphics/lang_text';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_CITY_MILITARY = window_id.WINDOW_CITY_MILITARY;
import { window_type } from 'graphics/window';
import { window_is } from 'graphics/window';
import { GRID } from 'map/grid';
import GRID_SIZE = GRID.GRID_SIZE;
import { map_grid_offset } from 'map/grid';
import { sound_speech_play_file } from 'sound/speech';
import { widget_minimap_invalidate } from 'widget/minimap';
import { widget_minimap_draw } from 'widget/minimap';
import { widget_sidebar_city_draw_background } from 'widget/sidebar/city';
import { menu_item } from 'graphics/menu';
import { menu_bar_item } from 'graphics/menu';
import { sidebar_common_get_x_offset_expanded } from 'widget/sidebar/common';
import { sidebar_common_get_height } from 'widget/sidebar/common';
import { sidebar_common_draw_relief } from 'widget/sidebar/common';
import { sidebar_extra_display } from 'widget/sidebar/extra';
import SIDEBAR_EXTRA_DISPLAY_ALL = sidebar_extra_display.SIDEBAR_EXTRA_DISPLAY_ALL;
import { sidebar_extra_draw_background } from 'widget/sidebar/extra';
import { sidebar_extra_draw_foreground } from 'widget/sidebar/extra';
import { sidebar_extra_handle_mouse } from 'widget/sidebar/extra';
import { slide_direction } from 'widget/sidebar/slide';
import SLIDE_DIRECTION_IN = slide_direction.SLIDE_DIRECTION_IN;
import SLIDE_DIRECTION_OUT = slide_direction.SLIDE_DIRECTION_OUT;
import { sidebar_slide } from 'widget/sidebar/slide';
import { window_city_show } from 'window/city';
import { window_city_return } from 'window/city';
import { window_military_menu_show } from 'window/military_menu';
let IMAGE_OFFSETS_TO_FORMATION: any[] = [
    FORMATION_COLUMN,
    FORMATION_TORTOISE,
    FORMATION_DOUBLE_LINE_1,
    FORMATION_DOUBLE_LINE_2,
    FORMATION_MOP_UP,
    FORMATION_SINGLE_LINE_1,
    FORMATION_SINGLE_LINE_2,
]
let LAYOUT_IMAGE_OFFSETS_LEGIONARY: any[][] = [
    [0, 0, 2, 3, 4],
    [0, 0, 3, 2, 4],
]
let LAYOUT_IMAGE_OFFSETS_AUXILIARY: any[][] = [
    [5, 6, 2, 3, 4],
    [6, 5, 3, 2, 4],
]
let LAYOUT_BUTTON_INDEXES_LEGIONARY: any[][] = [
    [FORMATION_TORTOISE, FORMATION_COLUMN, FORMATION_DOUBLE_LINE_1, FORMATION_DOUBLE_LINE_2, FORMATION_MOP_UP],
    [FORMATION_TORTOISE, FORMATION_COLUMN, FORMATION_DOUBLE_LINE_2, FORMATION_DOUBLE_LINE_1, FORMATION_MOP_UP],
]
let LAYOUT_BUTTON_INDEXES_AUXILIARY: any[][] = [
    [FORMATION_SINGLE_LINE_1, FORMATION_SINGLE_LINE_2, FORMATION_DOUBLE_LINE_1, FORMATION_DOUBLE_LINE_2, FORMATION_MOP_UP],
    [FORMATION_SINGLE_LINE_2, FORMATION_SINGLE_LINE_1, FORMATION_DOUBLE_LINE_2, FORMATION_DOUBLE_LINE_1, FORMATION_MOP_UP],
]
let buttons_title_close: image_button[] = [
    new image_button(127, 5, 31, 20, IB_NORMAL, 90, 0, button_close_military_sidebar, button_none, 0, 0, 1),
    new image_button(4, 3, 117, 31, IB_NORMAL, 93, 0, button_military_menu, button_none, 0, 0, 1),
]
let buttons_cycle_legion: arrow_button[] = [
    new arrow_button(10, 10, 19, 24, button_cycle_legion, 0, 0),
    new arrow_button(126, 10, 21, 24, button_cycle_legion, 1, 0),
]
let buttons_formation_layout: generic_button[][] = [
    [new generic_button(8, 0, 46, 46, button_select_formation_layout, button_none, 0, 0), new generic_button(58, 0, 46, 46, button_select_formation_layout, button_none, 1, 0), new generic_button(108, 0, 46, 46, button_select_formation_layout, button_none, 2, 0), new generic_button(0, 0, 0, 0, button_none, button_none, 0, 0), new generic_button(0, 0, 0, 0, button_none, button_none, 0, 0)],
    [new generic_button(33, 50, 46, 46, button_select_formation_layout, button_none, 0, 0), new generic_button(33, 0, 46, 46, button_select_formation_layout, button_none, 1, 0), new generic_button(83, 0, 46, 46, button_select_formation_layout, button_none, 2, 0), new generic_button(83, 50, 46, 46, button_select_formation_layout, button_none, 3, 0), new generic_button(0, 0, 0, 0, button_none, button_none, 0, 0)],
    [new generic_button(33, 0, 46, 46, button_select_formation_layout, button_none, 0, 0), new generic_button(83, 0, 46, 46, button_select_formation_layout, button_none, 1, 0), new generic_button(8, 50, 46, 46, button_select_formation_layout, button_none, 2, 0), new generic_button(58, 50, 46, 46, button_select_formation_layout, button_none, 3, 0), new generic_button(108, 50, 46, 46, button_select_formation_layout, button_none, 4, 0)],
]
let buttons_bottom: generic_button[] = [
    new generic_button(16, 0, 30, 30, button_go_to_legion, button_none, 0, 0),
    new generic_button(66, 0, 30, 30, button_return_to_fort, button_none, 0, 0),
    new generic_button(116, 0, 30, 30, button_empire_service, button_none, 0, 0),
]
export class legion_info {
    public formation_id: number = 0;
    public soldiers: number = 0;
    public health: number = 0;
    public morale: number = 0;
    public layout: number = 0;
    public is_at_fort: number = 0;
    public empire_service: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.formation_id = args[0]);
        args.length >= 2 && (this.soldiers = args[1]);
        args.length >= 3 && (this.health = args[2]);
        args.length >= 4 && (this.morale = args[3]);
        args.length >= 5 && (this.layout = args[4]);
        args.length >= 6 && (this.is_at_fort = args[5]);
        args.length >= 7 && (this.empire_service = args[6]);
    }
}
export class unnamed145_8 {
    public active_legion: legion_info = null;
    public top_buttons_focus_id: number = 0;
    public inner_buttons_focus_id: number = 0;
    public bottom_buttons_focus_id: number = 0;
    public city_view_was_collapsed: number = 0;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.active_legion = args[0]);
        args.length >= 2 && (this.top_buttons_focus_id = args[1]);
        args.length >= 3 && (this.inner_buttons_focus_id = args[2]);
        args.length >= 4 && (this.bottom_buttons_focus_id = args[3]);
        args.length >= 5 && (this.city_view_was_collapsed = args[4]);
    }
}
let data: unnamed145_8 = new unnamed145_8();
function available_layouts_for_legion(m: formation) {
    let layouts: number = LAYOUTS_PER_LEGION;
    if (m.figure_type == FIGURE_FORT_LEGIONARY) {
        if (m.has_military_training) {
            layouts = LAYOUTS_PER_LEGION - 1;
        } else {
            layouts = LAYOUTS_PER_LEGION - 2;
        }
    }
    return layouts;
}
function draw_layout_buttons(x: number, y: number, background: number, m: formation) {
    let index: number = 0;
    if (city_view_orientation() == DIR_6_LEFT || city_view_orientation() == DIR_2_RIGHT) {
        index = 1;
    }
    let offsets: any[] = (m.figure_type == FIGURE_FORT_LEGIONARY) ?
        LAYOUT_IMAGE_OFFSETS_LEGIONARY[index] : LAYOUT_IMAGE_OFFSETS_AUXILIARY[index];
    let formation_types: number = available_layouts_for_legion(m);
    let start_formation: number = LAYOUTS_PER_LEGION - formation_types;
    let button_offsets: generic_button[] = buttons_formation_layout[formation_types - 3];
    for (let i: number = start_formation; i < LAYOUTS_PER_LEGION; i++) {
        let btn: generic_button = button_offsets[i - start_formation];
        if (background) {
            image_draw_scaled_down(image_group(GROUP_FORT_FORMATIONS) + offsets[i],
                x + btn.x + 3, y + btn.y + 3, 2);
        } else {
            let is_selected_formation: number = (m.layout == IMAGE_OFFSETS_TO_FORMATION[offsets[i]]) ? 1 : 0;
            let is_button_focused: number = (i == data.inner_buttons_focus_id - 1 + start_formation) ? 1 : 0;
            button_border_draw(x + btn.x, y + btn.y, 46, 46, is_button_focused || is_selected_formation);
        }
    }
}
function get_health_text_id(health: number) {
    if (health <= 0) {
        return 26;
    } else if (health <= 20) {
        return 27;
    } else if (health <= 40) {
        return 28;
    } else if (health <= 55) {
        return 29;
    } else if (health <= 70) {
        return 30;
    } else if (health <= 90) {
        return 31;
    } else {
        return 32;
    }
}
function clear_focus_buttons() {
    data.top_buttons_focus_id = 0;
    data.inner_buttons_focus_id = 0;
    data.bottom_buttons_focus_id = 0;
}
function clear_legion_info(legion: legion_info) {
    legion.health = 0;
    legion.layout = 0;
    legion.morale = 0;
    legion.soldiers = 0;
    legion.is_at_fort = 0;
    legion.empire_service = 0;
}
function update_legion_info(legion: legion_info, m: formation) {
    legion.health = calc_percentage(m.total_damage, m.max_total_damage);
    legion.layout = m.layout;
    legion.morale = m.morale;
    legion.soldiers = m.num_figures;
    legion.is_at_fort = m.is_at_fort;
    legion.empire_service = m.empire_service;
}
function draw_military_info_text(x_offset: number, y_offset: number) {
    let legion: legion_info = data.active_legion;
    let m: formation = formation_get(legion.formation_id);
    update_legion_info(legion, m);
    let formation_image: number = image_group(GROUP_FIGURE_FORT_STANDARD_ICONS) + m.legion_id;
    image_draw(formation_image,
        x_offset + Math.trunc((CONTENT_WIDTH - image_get(formation_image).width) / 2), y_offset + 12);
    lang_text_draw_centered(138, m.legion_id, x_offset, y_offset + 40, CONTENT_WIDTH, FONT_NORMAL_WHITE);
    let width: number = text_draw_number(m.num_figures, '@', " ", x_offset, y_offset + 60, FONT_NORMAL_WHITE);
    lang_text_draw(138, 46 - m.figure_type, x_offset + width, y_offset + 60, FONT_NORMAL_WHITE);
    if (!m.num_figures) {
        let group_id: number
        let text_id: number;
        if (m.cursed_by_mars) {
            group_id = 89;
            text_id = 1;
        } else if (building_count_active(BUILDING_BARRACKS)) {
            group_id = 138;
            text_id = 10;
        } else {
            group_id = 138;
            text_id = 11;
        }
        lang_text_draw_multiline(group_id, text_id, x_offset, y_offset + 80, CONTENT_WIDTH, FONT_NORMAL_WHITE);
        clear_legion_info(legion);
        return;
    }
    let ellipsized_width: number = CONTENT_WIDTH + Math.trunc(CONTENT_PADDING / 2);
    lang_text_draw_ellipsized(138, 36, x_offset, y_offset + 80, ellipsized_width, FONT_NORMAL_WHITE);
    lang_text_draw_ellipsized(138, 37 + Math.trunc(m.morale / 5), x_offset + 4, y_offset + 98,
        ellipsized_width, m.morale < 13 ? FONT_NORMAL_RED : FONT_NORMAL_GREEN);
    lang_text_draw_ellipsized(138, 24, x_offset, y_offset + 120, ellipsized_width, FONT_NORMAL_WHITE);
    lang_text_draw_ellipsized(138, get_health_text_id(legion.health), x_offset + 4, y_offset + 138,
        ellipsized_width, legion.health < 55 ? FONT_NORMAL_GREEN : FONT_NORMAL_RED);
}
function draw_military_info_buttons(x_offset: number, y_offset: number) {
    if (!data.active_legion.soldiers) {
        return;
    }
    let m: formation = formation_get(data.active_legion.formation_id);
    draw_layout_buttons(x_offset, y_offset + Y_OFFSET_LAYOUT_BUTTONS, 1, m);
    let formation_options_image: number = image_group(GROUP_FORT_ICONS);
    let btn: generic_button[] = buttons_bottom;
    image_draw(formation_options_image, x_offset + btn[0].x + 3, y_offset + 260);
    image_draw(formation_options_image + 1 + m.is_at_fort, x_offset + btn[1].x + 3, y_offset + 260);
    image_draw(formation_options_image + 4 - m.empire_service, x_offset + btn[2].x + 3, y_offset + 260);
}
function draw_military_panel_background(x_offset: number) {
    graphics_draw_vertical_line(x_offset, Y_OFFSET_PANEL_START,
        Y_OFFSET_PANEL_START + MILITARY_PANEL_BLOCKS * BLOCK_SIZE, COLOR_WHITE);
    graphics_draw_vertical_line(x_offset + SIDEBAR_EXPANDED_WIDTH - 1,
        Y_OFFSET_PANEL_START, Y_OFFSET_PANEL_START + MILITARY_PANEL_BLOCKS * BLOCK_SIZE, COLOR_SIDEBAR);
    inner_panel_draw(x_offset + 1, Y_OFFSET_PANEL_START + 10,
        Math.trunc(SIDEBAR_EXPANDED_WIDTH / BLOCK_SIZE), MILITARY_PANEL_BLOCKS);
    inner_panel_draw(x_offset + 1, Y_OFFSET_PANEL_START, Math.trunc(SIDEBAR_EXPANDED_WIDTH / BLOCK_SIZE), 1);
    draw_military_info_text(x_offset + CONTENT_PADDING, Y_OFFSET_PANEL_START);
    draw_military_info_buttons(x_offset, Y_OFFSET_PANEL_START);
}
function draw_background(x_offset: number) {
    image_draw(image_group(GROUP_SIDE_PANEL) + 1, x_offset, 24);
    image_buttons_draw(x_offset, 24, buttons_title_close, 2);
    lang_text_draw_centered(61, 5, x_offset, 32, 117, FONT_NORMAL_GREEN);
    widget_minimap_draw(x_offset + 8, 59, MINIMAP_WIDTH, MINIMAP_HEIGHT, 1);
    draw_military_panel_background(x_offset);
    let extra_height: number = sidebar_extra_draw_background(x_offset, MILITARY_PANEL_HEIGHT,
        SIDEBAR_EXPANDED_WIDTH, sidebar_common_get_height() - MILITARY_PANEL_HEIGHT + TOP_MENU_HEIGHT,
        0, SIDEBAR_EXTRA_DISPLAY_ALL);
    sidebar_common_draw_relief(x_offset, MILITARY_PANEL_HEIGHT + extra_height, GROUP_SIDE_PANEL, 0);
}
export function widget_sidebar_military_draw_background() {
    draw_background(sidebar_common_get_x_offset_expanded());
}
function has_legion_changed(legion: legion_info, m: formation) {
    return legion.health != calc_percentage(m.total_damage, m.max_total_damage) ||
        legion.layout != m.layout ||
        legion.morale != m.morale ||
        legion.soldiers != m.num_figures ||
        legion.is_at_fort != m.is_at_fort ||
        legion.empire_service != m.empire_service;
}
function draw_military_panel_foreground(x_offset: number) {
    let m: formation = formation_get(data.active_legion.formation_id);
    if (has_legion_changed(data.active_legion, m)) {
        draw_military_panel_background(x_offset);
    }
    let y_offset: number = Y_OFFSET_PANEL_START;
    let num_legions: number = formation_get_num_legions();
    if (num_legions > 1) {
        arrow_buttons_draw(x_offset, y_offset, buttons_cycle_legion, 2);
    }
    if (m.num_figures) {
        draw_layout_buttons(x_offset, y_offset + Y_OFFSET_LAYOUT_BUTTONS, 0, m);
        for (let i: number = 0; i < 3; i++) {
            button_border_draw(x_offset + buttons_bottom[i].x, y_offset + Y_OFFSET_BOTTOM_BUTTONS,
                30, 30, data.bottom_buttons_focus_id == i + 1);
        }
    }
}
function draw_foreground(x_offset: number) {
    widget_minimap_draw(x_offset + 8, 59, MINIMAP_WIDTH, MINIMAP_HEIGHT, 0);
    image_buttons_draw(x_offset, 24, buttons_title_close, 2);
    lang_text_draw_centered(61, 5, x_offset, 32, 117, FONT_NORMAL_GREEN);
    draw_military_panel_foreground(x_offset);
    sidebar_extra_draw_foreground();
}
export function widget_sidebar_military_draw_foreground() {
    draw_foreground(sidebar_common_get_x_offset_expanded());
}
function draw_sliding(x_offset: number) {
    draw_background(x_offset);
    draw_foreground(x_offset);
}
export function widget_sidebar_military_handle_input(m: mouse) {
    let x_offset: number = sidebar_common_get_x_offset_expanded();
    let top_focus: Ref<number> = new Ref(data.top_buttons_focus_id);
    if (image_buttons_handle_mouse(m, x_offset, 24, buttons_title_close, 2, top_focus)) {
        data.top_buttons_focus_id = top_focus.v;
        return 1;
    }
    let num_legions: number = formation_get_num_legions();
    if (num_legions > 1 &&
        arrow_buttons_handle_mouse(m, x_offset, Y_OFFSET_PANEL_START, buttons_cycle_legion, 2, 0)) {
        return 1;
    }
    let selected_legion: formation = formation_get(data.active_legion.formation_id);
    if (data.active_legion.soldiers > 0) {
        let layout_buttons: generic_button[] = buttons_formation_layout[available_layouts_for_legion(selected_legion) - 3];
        let inner_focus: Ref<number> = new Ref(data.inner_buttons_focus_id);
        if (generic_buttons_handle_mouse(m, x_offset, Y_OFFSET_PANEL_START + Y_OFFSET_LAYOUT_BUTTONS,
            layout_buttons, 5, inner_focus)) {
            data.inner_buttons_focus_id = inner_focus.v;
            return 1;
        }
        let bottom_focus: Ref<number> = new Ref(data.bottom_buttons_focus_id);
        if (generic_buttons_handle_mouse(m, x_offset, Y_OFFSET_PANEL_START + Y_OFFSET_BOTTOM_BUTTONS,
            buttons_bottom, 3, bottom_focus)) {
            data.bottom_buttons_focus_id = bottom_focus.v;
            return 1;
        }
    }
    return sidebar_extra_handle_mouse(m);
}
function get_layout_text_id(layout: number) {
    switch (layout) {
        case FORMATION_SINGLE_LINE_1:
        case FORMATION_SINGLE_LINE_2:
            return 16;
        case FORMATION_DOUBLE_LINE_1:
        case FORMATION_DOUBLE_LINE_2:
            return 14;
        case FORMATION_TORTOISE:
            return 12;
        case FORMATION_MOP_UP:
            return 15;
        case FORMATION_COLUMN:
            return 13;
        default:
            return 16
    }
}
export function widget_sidebar_military_get_tooltip_text(c: tooltip_context) {
    if (data.top_buttons_focus_id) {
        if (data.top_buttons_focus_id == 1) {
            c.text_group = 68;
            return 2;
        }
        return 0;
    }
    if (data.inner_buttons_focus_id) {
        let index: number = data.inner_buttons_focus_id - 1;
        let layout: number;
        let m: formation = formation_get(data.active_legion.formation_id);
        if (m.figure_type == FIGURE_FORT_LEGIONARY) {
            let index_increase: number = m.has_military_training ? 1 : 2;
            if (index > 4 - index_increase) {
                return 0;
            }
            index += index_increase
            layout = LAYOUT_BUTTON_INDEXES_LEGIONARY[0][index];
        } else {
            layout = LAYOUT_BUTTON_INDEXES_AUXILIARY[0][index];
        }
        c.text_group = 138;
        return get_layout_text_id(layout);
    }
    if (data.bottom_buttons_focus_id) {
        c.extra_text_type = TOOLTIP_EXTRA_TEXT_JOINED_BY_SPACE;
        c.num_extra_texts = 1;
        c.text_group = 51;
        c.extra_text_groups[0] = 51;
        let text_id: number = data.bottom_buttons_focus_id * 2;
        c.extra_text_ids[0] = text_id;
        return text_id - 1;
    }
    return 0;
}
function set_formation_id(formation_id: number) {
    data.active_legion.formation_id = formation_id;
    clear_legion_info(data.active_legion);
    widget_minimap_invalidate();
}
function slide_in_finished() {
    if (data.city_view_was_collapsed) {
        city_view_toggle_sidebar();
    }
    widget_minimap_invalidate();
    window_city_return();
}
function slide_out_finished() {
    data.active_legion.formation_id = 0;
    widget_minimap_invalidate();
    window_city_show();
}
export function widget_sidebar_military_enter(formation_id: number) {
    clear_focus_buttons();
    let had_selected_legions: number = data.active_legion.formation_id;
    set_formation_id(formation_id);
    if (had_selected_legions) {
        return 0;
    }
    data.city_view_was_collapsed = city_view_is_sidebar_collapsed();
    if (data.city_view_was_collapsed) {
        city_view_start_sidebar_toggle();
        sidebar_slide(SLIDE_DIRECTION_IN, widget_sidebar_city_draw_background, draw_sliding, slide_in_finished);
    } else {
        slide_in_finished();
    }
    return 1;
}
export function widget_sidebar_military_exit() {
    clear_focus_buttons();
    if (!window_is(WINDOW_CITY_MILITARY)) {
        widget_minimap_invalidate();
        return 0;
    }
    if (data.city_view_was_collapsed) {
        city_view_toggle_sidebar();
        sidebar_slide(SLIDE_DIRECTION_OUT, widget_sidebar_city_draw_background, draw_sliding, slide_out_finished);
    } else {
        slide_out_finished();
    }
    return 1;
}
function button_military_menu(param1: number, param2: number) {
    window_military_menu_show();
}
function button_close_military_sidebar(param1: number, param2: number) {
    widget_sidebar_military_exit();
}
function button_cycle_legion(cycle_forward: number, param2: number) {
    let legion: legion_info = data.active_legion;
    let step: number = cycle_forward ? 1 : -1;
    let m: formation;
    for (let i: number = legion.formation_id + step; i != legion.formation_id; i += step) {
        if (i == 0) {
            i = MAX_FORMATIONS;
        } else if (i > MAX_FORMATIONS) {
            i = 1;
        }
        m = formation_get(i);
        if (m.in_use && !m.is_herd && m.is_legion) {
            legion.formation_id = i;
            break
        }
    }
    formation_set_selected(legion.formation_id);
    set_formation_id(legion.formation_id);
}
function button_select_formation_layout(index: number, param2: number) {
    let m: formation = formation_get(data.active_legion.formation_id);
    if (m.in_distant_battle) {
        return;
    }
    let layout_indexes: number[];
    let swap_lines: number = (city_view_orientation() == DIR_6_LEFT || city_view_orientation() == DIR_2_RIGHT) ? 1 : 0;
    if (m.figure_type == FIGURE_FORT_LEGIONARY) {
        let index_increase: number = m.has_military_training ? 1 : 2;
        if (index > 4 - index_increase) {
            return;
        }
        index += index_increase
        layout_indexes = LAYOUT_BUTTON_INDEXES_LEGIONARY[swap_lines];
    } else {
        layout_indexes = LAYOUT_BUTTON_INDEXES_AUXILIARY[swap_lines];
    }
    formation_legion_change_layout(m, layout_indexes[index]);
    switch (index) {
        case 0:
            sound_speech_play_file("wavs/cohort1.wav");
            break
        case 1:
            sound_speech_play_file("wavs/cohort2.wav");
            break
        case 2:
            sound_speech_play_file("wavs/cohort3.wav");
            break
        case 3:
            sound_speech_play_file("wavs/cohort4.wav");
            break
        case 4:
            sound_speech_play_file("wavs/cohort5.wav");
            break
    }
}
function button_go_to_legion(param1: number, param2: number) {
    let m: formation = formation_get(data.active_legion.formation_id);
    city_view_go_to_grid_offset(map_grid_offset(m.x_home, m.y_home));
}
function button_return_to_fort(param1: number, param2: number) {
    let m: formation = formation_get(data.active_legion.formation_id);
    if (!m.in_distant_battle) {
        formation_legion_return_home(m);
    }
}
function button_empire_service(param1: number, param2: number) {
    formation_toggle_empire_service(data.active_legion.formation_id);
    formation_calculate_figures();
}
