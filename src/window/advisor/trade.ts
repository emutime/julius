export const ADVISOR_HEIGHT = 27;
import { advisor_type } from 'city/constants';
import { resource_trade_status } from 'city/constants';
import TRADE_STATUS_IMPORT = resource_trade_status.TRADE_STATUS_IMPORT;
import TRADE_STATUS_EXPORT = resource_trade_status.TRADE_STATUS_EXPORT;
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { resource_type } from 'game/resource';
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import RESOURCE_IMAGE_ICON = resource_image_type.RESOURCE_IMAGE_ICON;
import { resource_image_offset } from 'game/resource';
import { resource_list } from 'city/resource';
import { city_resource_count } from 'city/resource';
import { city_resource_get_available } from 'city/resource';
import { city_resource_trade_status } from 'city/resource';
import { city_resource_export_over } from 'city/resource';
import { city_resource_is_stockpiled } from 'city/resource';
import { city_resource_is_mothballed } from 'city/resource';
import { city_resource_determine_available } from 'city/resource';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import GROUP_RESOURCE_ICONS = group_terrain.GROUP_RESOURCE_ICONS;
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_get_width } from 'graphics/lang_text';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
import { text_draw_number_centered } from 'graphics/text';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import { window_type } from 'graphics/window';
import { window_empire_show } from 'window/empire';
import { window_resource_settings_show } from 'window/resource_settings';
import { window_trade_prices_show } from 'window/trade_prices';
let resource_buttons: generic_button[] = [
    new generic_button(400, 398, 200, 23, button_prices, button_none, 1, 0),
    new generic_button(100, 398, 200, 23, button_empire, button_none, 1, 0),
    new generic_button(80, 56, 480, 20, button_resource, button_none, 0, 0),
    new generic_button(80, 78, 480, 20, button_resource, button_none, 1, 0),
    new generic_button(80, 100, 480, 20, button_resource, button_none, 2, 0),
    new generic_button(80, 122, 480, 20, button_resource, button_none, 3, 0),
    new generic_button(80, 144, 480, 20, button_resource, button_none, 4, 0),
    new generic_button(80, 166, 480, 20, button_resource, button_none, 5, 0),
    new generic_button(80, 188, 480, 20, button_resource, button_none, 6, 0),
    new generic_button(80, 210, 480, 20, button_resource, button_none, 7, 0),
    new generic_button(80, 232, 480, 20, button_resource, button_none, 8, 0),
    new generic_button(80, 254, 480, 20, button_resource, button_none, 9, 0),
    new generic_button(80, 276, 480, 20, button_resource, button_none, 10, 0),
    new generic_button(80, 298, 480, 20, button_resource, button_none, 11, 0),
    new generic_button(80, 320, 480, 20, button_resource, button_none, 12, 0),
    new generic_button(80, 342, 480, 20, button_resource, button_none, 13, 0),
    new generic_button(80, 364, 480, 20, button_resource, button_none, 14, 0),
];
let focus_button_id: number;
function draw_background() {
    city_resource_determine_available();
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 4, 10, 10);
    lang_text_draw(54, 0, 60, 12, FONT_LARGE_BLACK);
    let width: number = lang_text_get_width(54, 1, FONT_NORMAL_BLACK);
    lang_text_draw(54, 1, 600 - width, 38, FONT_NORMAL_BLACK);
    return ADVISOR_HEIGHT;
}
function draw_foreground() {
    inner_panel_draw(32, 52, 36, 21);
    let list: resource_list = city_resource_get_available();
    for (let i: number = 0; i < list.size; i++) {
        let y_offset: number = 22 * i;
        let resource: number = list.items[i];
        let image_offset: number = resource + resource_image_offset(resource, RESOURCE_IMAGE_ICON);
        image_draw(image_group(GROUP_RESOURCE_ICONS) + image_offset, 48, y_offset + 54);
        image_draw(image_group(GROUP_RESOURCE_ICONS) + image_offset, 568, y_offset + 54);
        if (focus_button_id - 3 == i) {
            button_border_draw(80, y_offset + 54, 480, 24, 1);
        }
        lang_text_draw(23, resource, 88, y_offset + 61, FONT_NORMAL_WHITE);
        text_draw_number_centered(city_resource_count(resource),
            180, y_offset + 61, 60, FONT_NORMAL_WHITE);
        if (city_resource_is_mothballed(resource)) {
            lang_text_draw_centered(18, 5, 240, y_offset + 61, 100, FONT_NORMAL_WHITE);
        }
        if (city_resource_is_stockpiled(resource)) {
            lang_text_draw(54, 3, 340, y_offset + 61, FONT_NORMAL_WHITE);
        } else {
            let trade_status: resource_trade_status = city_resource_trade_status(resource);
            if (trade_status == TRADE_STATUS_IMPORT) {
                lang_text_draw(54, 5, 340, y_offset + 61, FONT_NORMAL_WHITE);
            } else if (trade_status == TRADE_STATUS_EXPORT) {
                let width: number = lang_text_draw(54, 6, 340, y_offset + 61, FONT_NORMAL_WHITE);
                text_draw_number(city_resource_export_over(resource), '@', " ",
                    340 + width, y_offset + 61, FONT_NORMAL_WHITE);
            }
        }
    }
    button_border_draw(398, 396, 200, 24, focus_button_id == 1);
    lang_text_draw_centered(54, 2, 400, 402, 200, FONT_NORMAL_BLACK);
    button_border_draw(98, 396, 200, 24, focus_button_id == 2);
    lang_text_draw_centered(54, 30, 100, 402, 200, FONT_NORMAL_BLACK);
}
function handle_mouse(m: mouse) {
    let num_resources: number = city_resource_get_available().size;
    return generic_buttons_handle_mouse(m, 0, 0, resource_buttons, num_resources + 2, focus_button_id);
}
function button_prices(param1: number, param2: number) {
    window_trade_prices_show();
}
function button_empire(param1: number, param2: number) {
    window_empire_show();
}
function button_resource(resource_index: number, param2: number) {
    window_resource_settings_show(city_resource_get_available().items[resource_index]);
}
function get_tooltip_text() {
    if (focus_button_id == 1) {
        return 106;
    } else if (focus_button_id == 2) {
        return 41;
    } else if (focus_button_id) {
        return 107;
    } else {
        return 0;
    }
}
export function window_advisor_trade() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    get_tooltip_text,
);
    return window;
}
