import { city_view_get_viewport } from 'city/view';
import { Ref } from '../../../ext/crt';
import { image_group } from 'core/image';
import { group_terrain } from 'core/image_group';
import { editor_tool_is_active } from 'editor/tool';
import { graphics_clear_screen } from 'graphics/graphics';
import { image_draw } from 'graphics/image';
import { BLOCK_SIZE, inner_panel_draw } from 'graphics/panel';
import { window_id, window_is, window_show, window_type } from 'graphics/window';
import { hotkeys } from 'input/hotkey';
import { mouse, mouse_get } from 'input/mouse';
import { widget_map_editor_draw, widget_map_editor_handle_input } from 'widget/map_editor';
import { widget_sidebar_editor_draw_background, widget_sidebar_editor_draw_foreground, widget_sidebar_editor_handle_mouse } from 'widget/sidebar/editor';
import { widget_top_menu_editor_draw, widget_top_menu_editor_handle_input } from 'widget/top_menu_editor';
import { file_dialog_type, file_type, window_file_dialog_show } from 'window/file_dialog';
import GROUP_OK_CANCEL_SCROLL_BUTTONS = group_terrain.GROUP_OK_CANCEL_SCROLL_BUTTONS;
import WINDOW_EDITOR_MAP = window_id.WINDOW_EDITOR_MAP;
import FILE_DIALOG_SAVE = file_dialog_type.FILE_DIALOG_SAVE;
import FILE_DIALOG_LOAD = file_dialog_type.FILE_DIALOG_LOAD;
import FILE_TYPE_SCENARIO = file_type.FILE_TYPE_SCENARIO;
function draw_background() {
    graphics_clear_screen();
    widget_sidebar_editor_draw_background();
    widget_top_menu_editor_draw();
}
function draw_cancel_construction() {
    if (!mouse_get().is_touch || !editor_tool_is_active()) {
        return;
    }
    const x = new Ref(0);
    const y = new Ref(0);
    const width = new Ref(0);
    const height = new Ref(0);
    city_view_get_viewport(x, y, width, height);
    width.v -= 4 * BLOCK_SIZE
    inner_panel_draw(width.v - 4, 40, 3, 2);
    image_draw(image_group(GROUP_OK_CANCEL_SCROLL_BUTTONS) + 4, width.v, 44);
}
function draw_foreground() {
    widget_sidebar_editor_draw_foreground();
    widget_map_editor_draw();
    if (window_is(WINDOW_EDITOR_MAP)) {
        draw_cancel_construction();
    }
}
function handle_hotkeys(h: hotkeys) {
    if (h.load_file) {
        window_file_dialog_show(FILE_TYPE_SCENARIO, FILE_DIALOG_LOAD);
    }
    if (h.save_file) {
        window_file_dialog_show(FILE_TYPE_SCENARIO, FILE_DIALOG_SAVE);
    }
}
function handle_input(m: mouse, h: hotkeys) {
    handle_hotkeys(h);
    if (widget_top_menu_editor_handle_input(m, h)) {
        return;
    }
    if (widget_sidebar_editor_handle_mouse(m)) {
        return;
    }
    widget_map_editor_handle_input(m, h);
}
export function window_editor_map_draw_all() {
    draw_background();
    draw_foreground();
}
export function window_editor_map_draw_panels() {
    draw_background();
}
export function window_editor_map_draw() {
    widget_map_editor_draw();
}
export function window_editor_map_show() {
    let window: window_type = new window_type(
    WINDOW_EDITOR_MAP,
    draw_background,
    draw_foreground,
    handle_input,
);
    window_show(window);
}
