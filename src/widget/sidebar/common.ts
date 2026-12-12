export const SIDEBAR_EXPANDED_WIDTH = 162;
export const SIDEBAR_COLLAPSED_WIDTH = 42;
export const SIDEBAR_MAIN_SECTION_HEIGHT = 450;
export const SIDEBAR_FILLER_Y_OFFSET = SIDEBAR_MAIN_SECTION_HEIGHT + TOP_MENU_HEIGHT;
export const MINIMAP_WIDTH = 146;
export const MINIMAP_HEIGHT = 111;
import { image_group } from 'core/image';
import { group_terrain } from 'core/image_group';
import { image_draw } from 'graphics/image';
import { TOP_MENU_HEIGHT } from 'graphics/menu';
import { screen_height, screen_width } from 'graphics/screen';
import GROUP_SIDE_PANEL = group_terrain.GROUP_SIDE_PANEL;
export function sidebar_common_get_x_offset_expanded() {
    return screen_width() - SIDEBAR_EXPANDED_WIDTH;
}
export function sidebar_common_get_x_offset_collapsed() {
    return screen_width() - SIDEBAR_COLLAPSED_WIDTH;
}
export function sidebar_common_get_height() {
    return screen_height() - TOP_MENU_HEIGHT;
}
export function sidebar_common_draw_relief(x_offset: number, y_offset: number, image: number, is_collapsed: number) {
    let image_base: number = image_group(image);
    let image_offset: number = image == GROUP_SIDE_PANEL ? 2 : 1;
    let y_max: number = screen_height();
    while (y_offset < y_max) {
        if (y_max - y_offset <= 120) {
            image_draw(image_base + image_offset + is_collapsed, x_offset, y_offset);
            y_offset += 120;
        } else {
            image_draw(image_base + image_offset + image_offset + is_collapsed, x_offset, y_offset);
            y_offset += 285;
        }
    }
}
