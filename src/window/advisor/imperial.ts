export const ADVISOR_HEIGHT = 27;
import { advisor_type } from 'city/constants';
import { resource_trade_status } from 'city/constants';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { emperor_gift } from 'city/emperor';
import { city_emperor_calculate_gift_costs } from 'city/emperor';
import { city_emperor_salary_rank } from 'city/emperor';
import { city_emperor_salary_amount } from 'city/emperor';
import { city_emperor_personal_savings } from 'city/emperor';
import { city_emperor_rank } from 'city/emperor';
import { city_finance_treasury } from 'city/finance';
import { finance_overview } from 'city/finance';
import { city_military_total_legions } from 'city/military';
import { city_military_empire_service_legions } from 'city/military';
import { city_military_clear_empire_service_legions } from 'city/military';
import { city_military_distant_battle_city } from 'city/military';
import { city_military_distant_battle_enemy_strength } from 'city/military';
import { city_military_distant_battle_roman_army_is_traveling_forth } from 'city/military';
import { city_military_months_until_distant_battle } from 'city/military';
import { building_type } from 'building/type';
import { selected_rating } from 'city/ratings';
import { city_rating_favor } from 'city/ratings';
import { resource_type } from 'game/resource';
import RESOURCE_WEAPONS = resource_type.RESOURCE_WEAPONS;
import RESOURCE_DENARII = resource_type.RESOURCE_DENARII;
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import RESOURCE_IMAGE_ICON = resource_image_type.RESOURCE_IMAGE_ICON;
import { resource_image_offset } from 'game/resource';
import { resource_list } from 'city/resource';
import { city_resource_count } from 'city/resource';
import { buffer } from 'core/buffer';
import { empire_city } from 'empire/city';
import { empire_city_get } from 'empire/city';
import { building } from 'building/building';
import { figure_type } from 'figure/type';
import { formation_state } from 'figure/formation';
import { formation } from 'figure/formation';
import { formation_legions_dispatch_to_distant_battle } from 'figure/formation_legion';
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
import FONT_LARGE_BROWN = font_t.FONT_LARGE_BROWN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_amount } from 'graphics/lang_text';
import { lang_text_draw_multiline } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw } from 'graphics/text';
import { text_draw_number } from 'graphics/text';
import { text_draw_money } from 'graphics/text';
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
import { scenario_climate } from 'scenario/property';
import { scenario_player_name } from 'scenario/property';
import { scenario_request_state } from 'scenario/request';
import { scenario_request } from 'scenario/request';
import { scenario_request_dispatch } from 'scenario/request';
import { scenario_request_foreach_visible } from 'scenario/request';
import { scenario_request_get_visible } from 'scenario/request';
import { window_donate_to_city_show } from 'window/donate_to_city';
import { window_empire_show } from 'window/empire';
import { window_gift_to_emperor_show } from 'window/gift_to_emperor';
import { popup_dialog_type } from 'window/popup_dialog';
import POPUP_DIALOG_SEND_GOODS = popup_dialog_type.POPUP_DIALOG_SEND_GOODS;
import POPUP_DIALOG_NOT_ENOUGH_GOODS = popup_dialog_type.POPUP_DIALOG_NOT_ENOUGH_GOODS;
import POPUP_DIALOG_NO_LEGIONS_AVAILABLE = popup_dialog_type.POPUP_DIALOG_NO_LEGIONS_AVAILABLE;
import POPUP_DIALOG_NO_LEGIONS_SELECTED = popup_dialog_type.POPUP_DIALOG_NO_LEGIONS_SELECTED;
import POPUP_DIALOG_SEND_TROOPS = popup_dialog_type.POPUP_DIALOG_SEND_TROOPS;
import { window_popup_dialog_show } from 'window/popup_dialog';
import { window_set_salary_show } from 'window/set_salary';
export const enum status {
    STATUS_NOT_ENOUGH_RESOURCES = -1,
    STATUS_CONFIRM_SEND_LEGIONS = -2,
    STATUS_NO_LEGIONS_SELECTED = -3,
    STATUS_NO_LEGIONS_AVAILABLE = -4,
}
import STATUS_NOT_ENOUGH_RESOURCES = status.STATUS_NOT_ENOUGH_RESOURCES;
import STATUS_CONFIRM_SEND_LEGIONS = status.STATUS_CONFIRM_SEND_LEGIONS;
import STATUS_NO_LEGIONS_SELECTED = status.STATUS_NO_LEGIONS_SELECTED;
import STATUS_NO_LEGIONS_AVAILABLE = status.STATUS_NO_LEGIONS_AVAILABLE;
let imperial_buttons: generic_button[] = [
    new generic_button(320, 367, 250, 20, button_donate_to_city, button_none, 0, 0),
    new generic_button(70, 393, 500, 20, button_set_salary, button_none, 0, 0),
    new generic_button(320, 341, 250, 20, button_gift_to_emperor, button_none, 0, 0),
    new generic_button(38, 96, 560, 40, button_request, button_none, 0, 0),
    new generic_button(38, 138, 560, 40, button_request, button_none, 1, 0),
    new generic_button(38, 180, 560, 40, button_request, button_none, 2, 0),
    new generic_button(38, 222, 560, 40, button_request, button_none, 3, 0),
    new generic_button(38, 264, 560, 40, button_request, button_none, 4, 0),
];
let focus_button_id: number;
let selected_request_id: number;
function draw_request(index: number, request: scenario_request) {
    if (index >= 5) {
        return;
    }
    button_border_draw(38, 96 + 42 * index, 560, 40, 0);
    text_draw_number(request.amount, '@', " ", 40, 102 + 42 * index, FONT_NORMAL_WHITE);
    let resource_offset: number = request.resource + resource_image_offset(request.resource, RESOURCE_IMAGE_ICON);
    image_draw(image_group(GROUP_RESOURCE_ICONS) + resource_offset, 110, 100 + 42 * index);
    lang_text_draw(23, request.resource, 150, 102 + 42 * index, FONT_NORMAL_WHITE);
    let width: number = lang_text_draw_amount(8, 4, request.months_to_comply, 310, 102 + 42 * index, FONT_NORMAL_WHITE);
    lang_text_draw(12, 2, 310 + width, 102 + 42 * index, FONT_NORMAL_WHITE);
    if (request.resource == RESOURCE_DENARII) {
        let treasury: number = city_finance_treasury();
        width = text_draw_number(treasury, '@', " ", 40, 120 + 42 * index, FONT_NORMAL_WHITE);
        width += lang_text_draw(52, 44, 40 + width, 120 + 42 * index, FONT_NORMAL_WHITE)
        if (treasury < request.amount) {
            lang_text_draw(52, 48, 80 + width, 120 + 42 * index, FONT_NORMAL_WHITE);
        } else {
            lang_text_draw(52, 47, 80 + width, 120 + 42 * index, FONT_NORMAL_WHITE);
        }
    } else {
        let amount_stored: number = city_resource_count(request.resource);
        width = text_draw_number(amount_stored, '@', " ", 40, 120 + 42 * index, FONT_NORMAL_WHITE);
        width += lang_text_draw(52, 43, 40 + width, 120 + 42 * index, FONT_NORMAL_WHITE)
        if (amount_stored < request.amount) {
            lang_text_draw(52, 48, 80 + width, 120 + 42 * index, FONT_NORMAL_WHITE);
        } else {
            lang_text_draw(52, 47, 80 + width, 120 + 42 * index, FONT_NORMAL_WHITE);
        }
    }
}
function draw_background() {
    city_emperor_calculate_gift_costs();
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 2, 10, 10);
    text_draw(scenario_player_name(), 60, 12, FONT_LARGE_BLACK, 0);
    let width: number = lang_text_draw(52, 0, 60, 44, FONT_NORMAL_BLACK);
    text_draw_number(city_rating_favor(), '@', " ", 60 + width, 44, FONT_NORMAL_BLACK);
    lang_text_draw_multiline(52, Math.trunc(city_rating_favor() / 5) + 22, 60, 60, 544, FONT_NORMAL_BLACK);
    inner_panel_draw(32, 90, 36, 14);
    let num_requests: number = 0;
    if (city_military_months_until_distant_battle() > 0
        && !city_military_distant_battle_roman_army_is_traveling_forth()) {
        button_border_draw(38, 96, 560, 40, 0);
        image_draw(image_group(GROUP_RESOURCE_ICONS) + RESOURCE_WEAPONS, 50, 106);
        width = lang_text_draw(52, 72, 80, 102, FONT_NORMAL_WHITE);
        lang_text_draw(21, empire_city_get(city_military_distant_battle_city()).name_id,
            80 + width, 102, FONT_NORMAL_WHITE);
        let strength_text_id: number;
        let enemy_strength: number = city_military_distant_battle_enemy_strength();
        if (enemy_strength < 46) {
            strength_text_id = 73;
        } else if (enemy_strength < 89) {
            strength_text_id = 74;
        } else {
            strength_text_id = 75;
        }
        width = lang_text_draw(52, strength_text_id, 80, 120, FONT_NORMAL_WHITE);
        lang_text_draw_amount(8, 4, city_military_months_until_distant_battle(), 80 + width, 120, FONT_NORMAL_WHITE);
        num_requests = 1;
    }
    num_requests = scenario_request_foreach_visible(num_requests, draw_request);
    if (!num_requests) {
        lang_text_draw_multiline(52, 21, 64, 160, 512, FONT_NORMAL_WHITE);
    }
    return ADVISOR_HEIGHT;
}
function get_request_status(index: number) {
    let num_requests: number = 0;
    if (city_military_months_until_distant_battle() > 0
        && !city_military_distant_battle_roman_army_is_traveling_forth()) {
        num_requests = 1;
        if (index == 0) {
            if (city_military_total_legions() <= 0) {
                return STATUS_NO_LEGIONS_AVAILABLE;
            } else if (city_military_empire_service_legions() <= 0) {
                return STATUS_NO_LEGIONS_SELECTED;
            } else {
                return STATUS_CONFIRM_SEND_LEGIONS;
            }
        }
    }
    let request: scenario_request = scenario_request_get_visible(index - num_requests);
    if (request) {
        if (request.resource == RESOURCE_DENARII) {
            if (city_finance_treasury() <= request.amount) {
                return STATUS_NOT_ENOUGH_RESOURCES;
            }
        } else {
            if (city_resource_count(request.resource) < request.amount) {
                return STATUS_NOT_ENOUGH_RESOURCES;
            }
        }
        return request.id + 1;
    }
    return 0;
}
function draw_foreground() {
    inner_panel_draw(64, 324, 32, 6);
    lang_text_draw(32, city_emperor_rank(), 72, 338, FONT_LARGE_BROWN);
    let width: number = lang_text_draw(52, 1, 72, 372, FONT_NORMAL_WHITE);
    text_draw_money(city_emperor_personal_savings(), 80 + width, 372, FONT_NORMAL_WHITE);
    button_border_draw(320, 367, 250, 20, focus_button_id == 1);
    lang_text_draw_centered(52, 2, 320, 372, 250, FONT_NORMAL_WHITE);
    button_border_draw(70, 393, 500, 20, focus_button_id == 2);
    width = lang_text_draw(52, city_emperor_salary_rank() + 4, 120, 398, FONT_NORMAL_WHITE);
    width += text_draw_number(city_emperor_salary_amount(), '@', " ", 120 + width, 398, FONT_NORMAL_WHITE)
    lang_text_draw(52, 3, 120 + width, 398, FONT_NORMAL_WHITE);
    button_border_draw(320, 341, 250, 20, focus_button_id == 3);
    lang_text_draw_centered(52, 49, 320, 346, 250, FONT_NORMAL_WHITE);
    if (get_request_status(0)) {
        button_border_draw(38, 96, 560, 40, focus_button_id == 4);
    }
    if (get_request_status(1)) {
        button_border_draw(38, 138, 560, 40, focus_button_id == 5);
    }
    if (get_request_status(2)) {
        button_border_draw(38, 180, 560, 40, focus_button_id == 6);
    }
    if (get_request_status(3)) {
        button_border_draw(38, 222, 560, 40, focus_button_id == 7);
    }
    if (get_request_status(4)) {
        button_border_draw(38, 264, 560, 40, focus_button_id == 8);
    }
}
function handle_mouse(m: mouse) {
    return generic_buttons_handle_mouse(m, 0, 0, imperial_buttons, 8, focus_button_id);
}
function button_donate_to_city(param1: number, param2: number) {
    window_donate_to_city_show();
}
function button_set_salary(param1: number, param2: number) {
    window_set_salary_show();
}
function button_gift_to_emperor(param1: number, param2: number) {
    window_gift_to_emperor_show();
}
function confirm_nothing(accepted: number) {
}
function confirm_send_troops(accepted: number) {
    if (accepted) {
        formation_legions_dispatch_to_distant_battle();
        window_empire_show();
    }
}
function confirm_send_goods(accepted: number) {
    if (accepted) {
        scenario_request_dispatch(selected_request_id);
    }
}
function button_request(index: number, param2: number) {
    let status: number = get_request_status(index);
    if (status) {
        city_military_clear_empire_service_legions();
        switch (status) {
            case STATUS_NO_LEGIONS_AVAILABLE:
                window_popup_dialog_show(POPUP_DIALOG_NO_LEGIONS_AVAILABLE, confirm_nothing, 0);
                break
            case STATUS_NO_LEGIONS_SELECTED:
                window_popup_dialog_show(POPUP_DIALOG_NO_LEGIONS_SELECTED, confirm_nothing, 0);
                break
            case STATUS_CONFIRM_SEND_LEGIONS:
                window_popup_dialog_show(POPUP_DIALOG_SEND_TROOPS, confirm_send_troops, 2);
                break
            case STATUS_NOT_ENOUGH_RESOURCES:
                window_popup_dialog_show(POPUP_DIALOG_NOT_ENOUGH_GOODS, confirm_nothing, 0);
                break
            default:
                selected_request_id = status - 1
                window_popup_dialog_show(POPUP_DIALOG_SEND_GOODS, confirm_send_goods, 2);
                break
        }
    }
}
function get_tooltip_text() {
    if (focus_button_id && focus_button_id <= 2) {
        return 93 + focus_button_id;
    } else if (focus_button_id == 3) {
        return 131;
    } else {
        return 0;
    }
}
export function window_advisor_imperial() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    get_tooltip_text,
);
    return window;
}
