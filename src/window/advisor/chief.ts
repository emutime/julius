export const ADVISOR_HEIGHT = 23;
export const X_OFFSET = 232;
import { advisor_type } from 'city/constants';
import { no_immigration_cause } from 'city/constants';
import NO_IMMIGRATION_LOW_WAGES = no_immigration_cause.NO_IMMIGRATION_LOW_WAGES;
import NO_IMMIGRATION_NO_JOBS = no_immigration_cause.NO_IMMIGRATION_NO_JOBS;
import NO_IMMIGRATION_NO_FOOD = no_immigration_cause.NO_IMMIGRATION_NO_FOOD;
import NO_IMMIGRATION_HIGH_TAXES = no_immigration_cause.NO_IMMIGRATION_HIGH_TAXES;
import NO_IMMIGRATION_MANY_TENTS = no_immigration_cause.NO_IMMIGRATION_MANY_TENTS;
import NO_IMMIGRATION_LOW_MOOD = no_immigration_cause.NO_IMMIGRATION_LOW_MOOD;
import { resource_trade_status } from 'city/constants';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { city_figures_imperial_soldiers } from 'city/figures';
import { city_figures_enemies } from 'city/figures';
import { city_figures_rioters } from 'city/figures';
import { city_figures_soldiers } from 'city/figures';
import { city_figures_total_invading_enemies } from 'city/figures';
import { city_finance_treasury } from 'city/finance';
import { finance_overview } from 'city/finance';
import { city_finance_overview_last_year } from 'city/finance';
import { city_health } from 'city/health';
import { house_demands } from 'city/houses';
import { city_houses_demands } from 'city/houses';
import { labor_category_data } from 'city/labor';
import { city_labor_unemployment_percentage } from 'city/labor';
import { city_labor_workers_needed } from 'city/labor';
import { city_labor_workers_unemployed } from 'city/labor';
import { city_migration_no_immigration_cause } from 'city/migration';
import { city_migration_no_room_for_immigrants } from 'city/migration';
import { city_migration_percentage } from 'city/migration';
import { city_migration_newcomers } from 'city/migration';
import { city_military_distant_battle_roman_army_is_traveling } from 'city/military';
import { city_military_months_until_distant_battle } from 'city/military';
import { resource_type } from 'game/resource';
import RESOURCE_MAX = resource_type.RESOURCE_MAX;
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import { resource_list } from 'city/resource';
import { city_resource_food_supply_months } from 'city/resource';
import { city_resource_food_percentage_produced } from 'city/resource';
import { city_sentiment } from 'city/sentiment';
import { city_sentiment_protesters } from 'city/sentiment';
import { city_sentiment_criminals } from 'city/sentiment';
import { direction_type } from 'core/direction';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import GROUP_BULLET = group_terrain.GROUP_BULLET;
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_NORMAL_RED = font_t.FONT_NORMAL_RED;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import FONT_NORMAL_GREEN = font_t.FONT_NORMAL_GREEN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_amount } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
import { text_draw_money } from 'graphics/text';
import { text_draw_percentage } from 'graphics/text';
import { buffer } from 'core/buffer';
import { scenario_invasion_exists_upcoming } from 'scenario/invasion';
import { scenario_climate } from 'scenario/property';
import { scenario_property_rome_supplies_wheat } from 'scenario/property';
function draw_title(y: number, text_id: number) {
    image_draw(image_group(GROUP_BULLET), 32, y + 1);
    lang_text_draw(61, text_id, 52, y, FONT_NORMAL_WHITE);
}
function draw_background() {
    let width: number;
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 11, 10, 10);
    lang_text_draw(61, 0, 60, 12, FONT_LARGE_BLACK);
    inner_panel_draw(24, 60, 37, 16);
    draw_title(66, 1);
    if (city_labor_unemployment_percentage() > 0) {
        width = lang_text_draw(61, 12, X_OFFSET, 66, FONT_NORMAL_RED);
        width += text_draw_percentage(city_labor_unemployment_percentage(), X_OFFSET + width, 66, FONT_NORMAL_RED)
        text_draw_number(city_labor_workers_unemployed() - city_labor_workers_needed(), '(', ")",
            X_OFFSET + width, 66, FONT_NORMAL_RED);
    } else if (city_labor_workers_needed() > 0) {
        width = lang_text_draw(61, 13, X_OFFSET, 66, FONT_NORMAL_RED);
        lang_text_draw_amount(8, 12, city_labor_workers_needed(), X_OFFSET + width, 66, FONT_NORMAL_RED);
    } else {
        lang_text_draw(61, 14, X_OFFSET, 66, FONT_NORMAL_GREEN);
    }
    draw_title(86, 2);
    let treasury: number = city_finance_treasury();
    let balance_last_year: number = city_finance_overview_last_year().balance;
    if (treasury > balance_last_year) {
        width = lang_text_draw(61, 15, X_OFFSET, 86, FONT_NORMAL_GREEN);
        text_draw_money(treasury - balance_last_year, X_OFFSET + width, 86, FONT_NORMAL_GREEN);
    } else if (treasury < balance_last_year) {
        width = lang_text_draw(61, 16, X_OFFSET, 86, FONT_NORMAL_RED);
        text_draw_money(balance_last_year - treasury, X_OFFSET + width, 86, FONT_NORMAL_RED);
    } else {
        lang_text_draw(61, 17, X_OFFSET, 86, FONT_NORMAL_GREEN);
    }
    draw_title(106, 3);
    if (city_figures_total_invading_enemies() > 3) {
        lang_text_draw(61, 79, X_OFFSET, 106, FONT_NORMAL_GREEN);
    } else if (city_migration_newcomers() >= 5) {
        lang_text_draw(61, 25, X_OFFSET, 106, FONT_NORMAL_GREEN);
    } else if (city_migration_no_room_for_immigrants()) {
        lang_text_draw(61, 18, X_OFFSET, 106, FONT_NORMAL_RED);
    } else if (city_migration_percentage() >= 80) {
        lang_text_draw(61, 25, X_OFFSET, 106, FONT_NORMAL_GREEN);
    } else {
        let text_id: number;
        switch (city_migration_no_immigration_cause()) {
            case NO_IMMIGRATION_LOW_WAGES:
                text_id = 19;
                break
            case NO_IMMIGRATION_NO_JOBS:
                text_id = 20;
                break
            case NO_IMMIGRATION_NO_FOOD:
                text_id = 21;
                break
            case NO_IMMIGRATION_HIGH_TAXES:
                text_id = 22;
                break
            case NO_IMMIGRATION_MANY_TENTS:
                text_id = 70;
                break
            case NO_IMMIGRATION_LOW_MOOD:
                text_id = 71;
                break
            default: text_id = 0
                break
        }
        if (text_id) {
            lang_text_draw(61, text_id, X_OFFSET, 106, FONT_NORMAL_GREEN);
        }
    }
    draw_title(126, 4);
    if (scenario_property_rome_supplies_wheat()) {
        lang_text_draw(61, 26, X_OFFSET, 126, FONT_NORMAL_GREEN);
    } else if (city_resource_food_supply_months() > 0) {
        width = lang_text_draw(61, 28, X_OFFSET, 126, FONT_NORMAL_GREEN);
        lang_text_draw_amount(8, 4, city_resource_food_supply_months(), X_OFFSET + width, 126, FONT_NORMAL_GREEN);
    } else {
        lang_text_draw(61, 27, X_OFFSET, 126, FONT_NORMAL_RED);
    }
    draw_title(146, 62);
    if (scenario_property_rome_supplies_wheat()) {
        lang_text_draw(61, 26, X_OFFSET, 146, FONT_NORMAL_GREEN);
    } else {
        let pct: number = city_resource_food_percentage_produced();
        if (pct > 150) {
            lang_text_draw(61, 63, X_OFFSET, 146, FONT_NORMAL_GREEN);
        } else if (pct > 105) {
            lang_text_draw(61, 64, X_OFFSET, 146, FONT_NORMAL_GREEN);
        } else if (pct > 95) {
            lang_text_draw(61, 65, X_OFFSET, 146, FONT_NORMAL_GREEN);
        } else if (pct > 75) {
            lang_text_draw(61, 66, X_OFFSET, 146, FONT_NORMAL_RED);
        } else if (pct > 30) {
            lang_text_draw(61, 67, X_OFFSET, 146, FONT_NORMAL_RED);
        } else if (pct > 0) {
            lang_text_draw(61, 68, X_OFFSET, 146, FONT_NORMAL_RED);
        } else {
            lang_text_draw(61, 69, X_OFFSET, 146, FONT_NORMAL_RED);
        }
    }
    draw_title(166, 5);
    if (city_figures_imperial_soldiers()) {
        lang_text_draw(61, 76, X_OFFSET, 166, FONT_NORMAL_RED);
    } else if (city_figures_enemies()) {
        lang_text_draw(61, 75, X_OFFSET, 166, FONT_NORMAL_RED);
    } else if (scenario_invasion_exists_upcoming()) {
        lang_text_draw(61, 74, X_OFFSET, 166, FONT_NORMAL_RED);
    } else if (city_military_distant_battle_roman_army_is_traveling()) {
        lang_text_draw(61, 78, X_OFFSET, 166, FONT_NORMAL_GREEN);
    } else if (city_military_months_until_distant_battle() > 0) {
        lang_text_draw(61, 77, X_OFFSET, 166, FONT_NORMAL_RED);
    } else if (city_figures_soldiers() > 0) {
        lang_text_draw(61, 73, X_OFFSET, 166, FONT_NORMAL_GREEN);
    } else {
        lang_text_draw(61, 72, X_OFFSET, 166, FONT_NORMAL_GREEN);
    }
    draw_title(186, 6);
    if (city_figures_rioters()) {
        lang_text_draw(61, 33, X_OFFSET, 186, FONT_NORMAL_RED);
    } else if (city_sentiment_criminals() > 10) {
        lang_text_draw(61, 32, X_OFFSET, 186, FONT_NORMAL_RED);
    } else if (city_sentiment_criminals()) {
        lang_text_draw(61, 31, X_OFFSET, 186, FONT_NORMAL_RED);
    } else if (city_sentiment_protesters()) {
        lang_text_draw(61, 30, X_OFFSET, 186, FONT_NORMAL_RED);
    } else {
        lang_text_draw(61, 29, X_OFFSET, 186, FONT_NORMAL_GREEN);
    }
    draw_title(206, 7);
    let health_rate: number = city_health();
    if (health_rate >= 40) {
        lang_text_draw(56, Math.trunc(health_rate / 10) + 27, X_OFFSET, 206, FONT_NORMAL_GREEN);
    } else {
        lang_text_draw(56, Math.trunc(health_rate / 10) + 27, X_OFFSET, 206, FONT_NORMAL_RED);
    }
    let demands: house_demands = city_houses_demands();
    draw_title(226, 8);
    if (demands.education == 1) {
        lang_text_draw(61, 39, X_OFFSET, 226, FONT_NORMAL_RED);
    } else if (demands.education == 2) {
        lang_text_draw(61, 40, X_OFFSET, 226, FONT_NORMAL_RED);
    } else if (demands.education == 3) {
        lang_text_draw(61, 41, X_OFFSET, 226, FONT_NORMAL_RED);
    } else {
        lang_text_draw(61, 42, X_OFFSET, 226, FONT_NORMAL_GREEN);
    }
    draw_title(246, 9);
    if (demands.religion == 1) {
        lang_text_draw(61, 46, X_OFFSET, 246, FONT_NORMAL_RED);
    } else if (demands.religion == 2) {
        lang_text_draw(61, 47, X_OFFSET, 246, FONT_NORMAL_RED);
    } else if (demands.religion == 3) {
        lang_text_draw(61, 48, X_OFFSET, 246, FONT_NORMAL_RED);
    } else {
        lang_text_draw(61, 49, X_OFFSET, 246, FONT_NORMAL_GREEN);
    }
    draw_title(266, 10);
    if (demands.entertainment == 1) {
        lang_text_draw(61, 43, X_OFFSET, 266, FONT_NORMAL_RED);
    } else if (demands.entertainment == 2) {
        lang_text_draw(61, 44, X_OFFSET, 266, FONT_NORMAL_RED);
    } else {
        lang_text_draw(61, 45, X_OFFSET, 266, FONT_NORMAL_GREEN);
    }
    draw_title(286, 11);
    let sentiment: number = city_sentiment();
    if (sentiment <= 0) {
        lang_text_draw(61, 50, X_OFFSET, 286, FONT_NORMAL_RED);
    } else if (sentiment >= 100) {
        lang_text_draw(61, 61, X_OFFSET, 286, FONT_NORMAL_GREEN);
    } else {
        lang_text_draw(61, Math.trunc(sentiment / 10) + 51, X_OFFSET, 286, FONT_NORMAL_GREEN);
    }
    return ADVISOR_HEIGHT;
}
export function window_advisor_chief() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    0,
    0,
    0,
);
    return window;
}
