export const ADVISOR_HEIGHT = 26;
import { advisor_type } from 'city/constants';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { city_finance_estimated_wages } from 'city/finance';
import { city_finance_calculate_totals } from 'city/finance';
import { city_finance_estimate_wages } from 'city/finance';
import { finance_overview } from 'city/finance';
import { labor_category_data } from 'city/labor';
import { city_labor_unemployment_percentage } from 'city/labor';
import { city_labor_workers_employed } from 'city/labor';
import { city_labor_workers_unemployed } from 'city/labor';
import { city_labor_wages } from 'city/labor';
import { city_labor_change_wages } from 'city/labor';
import { city_labor_wages_rome } from 'city/labor';
import { city_labor_category } from 'city/labor';
import { direction_type } from 'core/direction';
import { arrow_button } from 'graphics/arrow_button';
import { arrow_buttons_draw } from 'graphics/arrow_button';
import { arrow_buttons_handle_mouse } from 'graphics/arrow_button';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_LABOR_PRIORITY_LOCK = group_terrain.GROUP_LABOR_PRIORITY_LOCK;
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_NORMAL_RED = font_t.FONT_NORMAL_RED;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import FONT_SMALL_PLAIN = font_t.FONT_SMALL_PLAIN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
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
import { window_invalidate } from 'graphics/window';
import { window_labor_priority_show } from 'window/labor_priority';
let category_buttons: generic_button[] = [
    new generic_button(40, 77, 560, 22, button_priority, button_none, 0, 0),
    new generic_button(40, 102, 560, 22, button_priority, button_none, 1, 0),
    new generic_button(40, 127, 560, 22, button_priority, button_none, 2, 0),
    new generic_button(40, 152, 560, 22, button_priority, button_none, 3, 0),
    new generic_button(40, 177, 560, 22, button_priority, button_none, 4, 0),
    new generic_button(40, 202, 560, 22, button_priority, button_none, 5, 0),
    new generic_button(40, 227, 560, 22, button_priority, button_none, 6, 0),
    new generic_button(40, 252, 560, 22, button_priority, button_none, 7, 0),
    new generic_button(40, 277, 560, 22, button_priority, button_none, 8, 0),
];
let wage_buttons: arrow_button[] = [
    new arrow_button(158, 354, 17, 24, arrow_button_wages, 1, 0),
    new arrow_button(182, 354, 15, 24, arrow_button_wages, 0, 0),
];
let focus_button_id: number;
let arrow_button_focus: number;
function draw_background() {
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS), 10, 10);
    lang_text_draw(50, 0, 60, 12, FONT_LARGE_BLACK);
    lang_text_draw(50, 21, 60, 56, FONT_SMALL_PLAIN);
    lang_text_draw(50, 22, 170, 56, FONT_SMALL_PLAIN);
    lang_text_draw(50, 23, 400, 56, FONT_SMALL_PLAIN);
    lang_text_draw(50, 24, 500, 56, FONT_SMALL_PLAIN);
    let width: number = text_draw_number(city_labor_workers_employed(), '@', " ", 32, 320, FONT_NORMAL_BLACK);
    width += lang_text_draw(50, 12, 32 + width, 320, FONT_NORMAL_BLACK)
    width += text_draw_number(city_labor_workers_unemployed(), '@', " ", 50 + width, 320, FONT_NORMAL_BLACK)
    width += lang_text_draw(50, 13, 50 + width, 320, FONT_NORMAL_BLACK)
    text_draw_number(city_labor_unemployment_percentage(), '@', "%)", 50 + width, 320, FONT_NORMAL_BLACK);
    inner_panel_draw(64, 350, 32, 2);
    lang_text_draw(50, 14, 70, 359, FONT_NORMAL_WHITE);
    width = text_draw_number(city_labor_wages(), '@', " ", 230, 359, FONT_NORMAL_WHITE);
    width += lang_text_draw(50, 15, 230 + width, 359, FONT_NORMAL_WHITE)
    width += lang_text_draw(50, 18, 230 + width, 359, FONT_NORMAL_WHITE)
    text_draw_number(city_labor_wages_rome(), '@', " )", 230 + width, 359, FONT_NORMAL_WHITE);
    width = lang_text_draw(50, 19, 64, 390, FONT_NORMAL_BLACK);
    text_draw_money(city_finance_estimated_wages(), 64 + width, 390, FONT_NORMAL_BLACK);
    return ADVISOR_HEIGHT;
}
function draw_foreground() {
    arrow_buttons_draw(0, 0, wage_buttons, 2);
    inner_panel_draw(32, 70, 36, 15);
    for (let i: number = 0; i < 9; i++) {
        let focus: number = (i == focus_button_id - 1) ? 1 : 0;
        let y_offset: number = 82 + 25 * i;
        button_border_draw(40, 77 + 25 * i, 560, 22, focus);
        let cat: labor_category_data = city_labor_category(i);
        if (cat.priority) {
            image_draw(image_group(GROUP_LABOR_PRIORITY_LOCK), 70, y_offset - 2);
            text_draw_number(cat.priority, '@', " ", 90, y_offset, FONT_NORMAL_WHITE);
        }
        lang_text_draw(50, i + 1, 170, y_offset, FONT_NORMAL_WHITE);
        text_draw_number(cat.workers_needed, '@', " ", 410, y_offset, FONT_NORMAL_WHITE);
        let font: font_t = FONT_NORMAL_WHITE;
        if (cat.workers_needed != cat.workers_allocated) {
            font = FONT_NORMAL_RED;
        }
        text_draw_number(cat.workers_allocated, '@', " ", 510, y_offset, font);
    }
}
function handle_mouse(m: mouse) {
    if (generic_buttons_handle_mouse(m, 0, 0, category_buttons, 9, focus_button_id)) {
        return 1;
    }
    return arrow_buttons_handle_mouse(m, 0, 0, wage_buttons, 2, arrow_button_focus);
}
function arrow_button_wages(is_down: number, param2: number) {
    city_labor_change_wages(is_down ? -1 : 1);
    city_finance_estimate_wages();
    city_finance_calculate_totals();
    window_invalidate();
}
function button_priority(category: number, param2: number) {
    window_labor_priority_show(category);
}
function get_tooltip_text() {
    if (focus_button_id) {
        return 90;
    } else if (arrow_button_focus) {
        return 91;
    } else {
        return 0;
    }
}
export function window_advisor_labor() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    get_tooltip_text,
);
    return window;
}
