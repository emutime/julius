export const ADVISOR_HEIGHT = 26;
import { COLOR_BLACK } from 'graphics/color';
import { advisor_type } from 'city/constants';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { city_finance_treasury } from 'city/finance';
import { city_finance_tax_percentage } from 'city/finance';
import { city_finance_change_tax_percentage } from 'city/finance';
import { city_finance_percentage_taxed_people } from 'city/finance';
import { city_finance_estimated_tax_income } from 'city/finance';
import { city_finance_calculate_totals } from 'city/finance';
import { city_finance_estimate_taxes } from 'city/finance';
import { finance_overview } from 'city/finance';
import { city_finance_overview_last_year } from 'city/finance';
import { city_finance_overview_this_year } from 'city/finance';
import { direction_type } from 'core/direction';
import { arrow_button } from 'graphics/arrow_button';
import { arrow_buttons_draw } from 'graphics/arrow_button';
import { arrow_buttons_handle_mouse } from 'graphics/arrow_button';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_draw_horizontal_line } from 'graphics/graphics';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_NORMAL_RED = font_t.FONT_NORMAL_RED;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_amount } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
import { text_draw_percentage } from 'graphics/text';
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
let arrow_buttons_taxes: arrow_button[] = [
    new arrow_button(180, 75, 17, 24, button_change_taxes, 1, 0),
    new arrow_button(204, 75, 15, 24, button_change_taxes, 0, 0),
];
let arrow_button_focus: number;
function draw_row(group: number, number: number, y: number, value_last_year: number, value_this_year: number) {
    lang_text_draw(group, number, 80, y, FONT_NORMAL_BLACK);
    text_draw_number(value_last_year, '@', " ", 290, y, FONT_NORMAL_BLACK);
    text_draw_number(value_this_year, '@', " ", 430, y, FONT_NORMAL_BLACK);
}
function draw_background() {
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 10, 10, 10);
    lang_text_draw(60, 0, 60, 12, FONT_LARGE_BLACK);
    inner_panel_draw(64, 48, 34, 5);
    let treasury: number = city_finance_treasury();
    let last_year: finance_overview = city_finance_overview_last_year();
    let this_year: finance_overview = city_finance_overview_this_year();
    let width: number;
    if (treasury < 0) {
        width = lang_text_draw(60, 3, 70, 58, FONT_NORMAL_RED);
        lang_text_draw_amount(8, 0, -treasury, 72 + width, 58, FONT_NORMAL_RED);
    } else {
        width = lang_text_draw(60, 2, 70, 58, FONT_NORMAL_WHITE);
        lang_text_draw_amount(8, 0, treasury, 72 + width, 58, FONT_NORMAL_WHITE);
    }
    lang_text_draw(60, 1, 70, 81, FONT_NORMAL_WHITE);
    width = text_draw_percentage(city_finance_tax_percentage(), 240, 81, FONT_NORMAL_WHITE);
    width += lang_text_draw(60, 4, 240 + width, 81, FONT_NORMAL_WHITE)
    lang_text_draw_amount(8, 0, city_finance_estimated_tax_income(), 240 + width, 81, FONT_NORMAL_WHITE);
    width = text_draw_percentage(city_finance_percentage_taxed_people(), 70, 103, FONT_NORMAL_WHITE);
    lang_text_draw(60, 5, 70 + width, 103, FONT_NORMAL_WHITE);
    lang_text_draw(60, 6, 270, 133, FONT_NORMAL_BLACK);
    lang_text_draw(60, 7, 400, 133, FONT_NORMAL_BLACK);
    draw_row(60, 8, 155, last_year.income.taxes, this_year.income.taxes);
    draw_row(60, 9, 170, last_year.income.exports, this_year.income.exports);
    draw_row(60, 20, 185, last_year.income.donated, this_year.income.donated);
    graphics_draw_horizontal_line(280, 350, 198, COLOR_BLACK);
    graphics_draw_horizontal_line(420, 490, 198, COLOR_BLACK);
    draw_row(60, 10, 203, last_year.income.total, this_year.income.total);
    draw_row(60, 11, 227, last_year.expenses.imports, this_year.expenses.imports);
    draw_row(60, 12, 242, last_year.expenses.wages, this_year.expenses.wages);
    draw_row(60, 13, 257, last_year.expenses.construction, this_year.expenses.construction);
    width = lang_text_draw(60, 14, 80, 272, FONT_NORMAL_BLACK);
    text_draw_percentage(10, 80 + width, 272, FONT_NORMAL_BLACK);
    text_draw_number(last_year.expenses.interest, '@', " ", 290, 272, FONT_NORMAL_BLACK);
    text_draw_number(this_year.expenses.interest, '@', " ", 430, 272, FONT_NORMAL_BLACK);
    draw_row(60, 15, 287, last_year.expenses.salary, this_year.expenses.salary);
    draw_row(60, 16, 302, last_year.expenses.sundries, this_year.expenses.sundries);
    draw_row(60, 21, 317, last_year.expenses.tribute, this_year.expenses.tribute);
    graphics_draw_horizontal_line(280, 350, 330, COLOR_BLACK);
    graphics_draw_horizontal_line(420, 490, 330, COLOR_BLACK);
    draw_row(60, 17, 335, last_year.expenses.total, this_year.expenses.total);
    draw_row(60, 18, 358, last_year.net_in_out, this_year.net_in_out);
    draw_row(60, 19, 381, last_year.balance, this_year.balance);
    return ADVISOR_HEIGHT;
}
function draw_foreground() {
    arrow_buttons_draw(0, 0, arrow_buttons_taxes, 2);
}
function handle_mouse(m: mouse) {
    return arrow_buttons_handle_mouse(m, 0, 0, arrow_buttons_taxes, 2, arrow_button_focus);
}
function button_change_taxes(is_down: number, param2: number) {
    city_finance_change_tax_percentage(is_down ? -1 : 1);
    city_finance_estimate_taxes();
    city_finance_calculate_totals();
    window_invalidate();
}
function get_tooltip_text() {
    if (arrow_button_focus) {
        return 120;
    } else {
        return 0;
    }
}
export function window_advisor_financial() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    get_tooltip_text,
);
    return window;
}
