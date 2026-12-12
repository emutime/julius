export const ADVISOR_HEIGHT = 27;
import { advisor_type } from 'city/constants';
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { building_type } from 'building/type';
import { selected_rating } from 'city/ratings';
import SELECTED_RATING_CULTURE = selected_rating.SELECTED_RATING_CULTURE;
import SELECTED_RATING_PROSPERITY = selected_rating.SELECTED_RATING_PROSPERITY;
import SELECTED_RATING_PEACE = selected_rating.SELECTED_RATING_PEACE;
import SELECTED_RATING_FAVOR = selected_rating.SELECTED_RATING_FAVOR;
import { city_rating_culture } from 'city/ratings';
import { city_rating_prosperity } from 'city/ratings';
import { city_rating_peace } from 'city/ratings';
import { city_rating_favor } from 'city/ratings';
import { city_rating_selected } from 'city/ratings';
import { city_rating_select } from 'city/ratings';
import { city_rating_selected_explanation } from 'city/ratings';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import GROUP_RATINGS_COLUMN = group_terrain.GROUP_RATINGS_COLUMN;
import GROUP_RATINGS_BACKGROUND = group_terrain.GROUP_RATINGS_BACKGROUND;
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_group } from 'core/image';
import { image_get } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_multiline } from 'graphics/lang_text';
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
import { window_invalidate } from 'graphics/window';
import { buffer } from 'core/buffer';
import { scenario_criteria_population_enabled } from 'scenario/criteria';
import { scenario_criteria_population } from 'scenario/criteria';
import { scenario_criteria_culture_enabled } from 'scenario/criteria';
import { scenario_criteria_culture } from 'scenario/criteria';
import { scenario_criteria_prosperity_enabled } from 'scenario/criteria';
import { scenario_criteria_prosperity } from 'scenario/criteria';
import { scenario_criteria_peace_enabled } from 'scenario/criteria';
import { scenario_criteria_peace } from 'scenario/criteria';
import { scenario_criteria_favor_enabled } from 'scenario/criteria';
import { scenario_criteria_favor } from 'scenario/criteria';
import { scenario_climate } from 'scenario/property';
import { scenario_is_open_play } from 'scenario/property';
let rating_buttons: generic_button[] = [
    new generic_button(80, 286, 110, 66, button_rating, button_none, SELECTED_RATING_CULTURE, 0),
    new generic_button(200, 286, 110, 66, button_rating, button_none, SELECTED_RATING_PROSPERITY, 0),
    new generic_button(320, 286, 110, 66, button_rating, button_none, SELECTED_RATING_PEACE, 0),
    new generic_button(440, 286, 110, 66, button_rating, button_none, SELECTED_RATING_FAVOR, 0),
];
let focus_button_id: number;
function draw_rating_column(x_offset: number, y_offset: number, value: number, has_reached: number) {
    let image_base: number = image_group(GROUP_RATINGS_COLUMN);
    let y: number = y_offset - image_get(image_base).height;
    image_draw(image_base, x_offset, y);
    for (let i: number = 0; i < 2 * value; i++) {
        image_draw(image_base + 1, x_offset + 11, --y);
    }
    if (value >= 30 && has_reached) {
        image_draw(image_base + 2, x_offset - 6, y);
    }
}
function draw_background() {
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 3, 10, 10);
    let width: number = lang_text_draw(53, 0, 60, 12, FONT_LARGE_BLACK);
    if (!scenario_criteria_population_enabled() || scenario_is_open_play()) {
        lang_text_draw(53, 7, 80 + width, 17, FONT_NORMAL_BLACK);
    } else {
        width += lang_text_draw(53, 6, 80 + width, 17, FONT_NORMAL_BLACK)
        text_draw_number(scenario_criteria_population(), '@', ")", 80 + width, 17, FONT_NORMAL_BLACK);
    }
    image_draw(image_group(GROUP_RATINGS_BACKGROUND), 60, 48);
    let open_play: number = scenario_is_open_play();
    let culture: number = city_rating_culture();
    let has_culture_goal: number = (!open_play && scenario_criteria_culture_enabled()) ? 1 : 0;
    button_border_draw(80, 286, 110, 66, focus_button_id == SELECTED_RATING_CULTURE);
    lang_text_draw_centered(53, 1, 80, 294, 110, FONT_NORMAL_BLACK);
    text_draw_number_centered(culture, 80, 309, 100, FONT_LARGE_BLACK);
    width = text_draw_number(has_culture_goal ? scenario_criteria_culture() : 0,
        '@', " ", 85, 334, FONT_NORMAL_BLACK);
    lang_text_draw(53, 5, 85 + width, 334, FONT_NORMAL_BLACK);
    let has_reached: number = (!has_culture_goal || culture >= scenario_criteria_culture()) ? 1 : 0;
    draw_rating_column(110, 274, culture, has_reached);
    let prosperity: number = city_rating_prosperity();
    let has_prosperity_goal: number = !open_play && scenario_criteria_prosperity_enabled();
    button_border_draw(200, 286, 110, 66, focus_button_id == SELECTED_RATING_PROSPERITY);
    lang_text_draw_centered(53, 2, 200, 294, 110, FONT_NORMAL_BLACK);
    text_draw_number_centered(prosperity, 200, 309, 100, FONT_LARGE_BLACK);
    width = text_draw_number(has_prosperity_goal ? scenario_criteria_prosperity() : 0,
        '@', " ", 205, 334, FONT_NORMAL_BLACK);
    lang_text_draw(53, 5, 205 + width, 334, FONT_NORMAL_BLACK);
    has_reached = (!has_prosperity_goal || prosperity >= scenario_criteria_prosperity()) ? 1 : 0;
    draw_rating_column(230, 274, prosperity, has_reached);
    let peace: number = city_rating_peace();
    let has_peace_goal: number = !open_play && scenario_criteria_peace_enabled();
    button_border_draw(320, 286, 110, 66, focus_button_id == SELECTED_RATING_PEACE);
    lang_text_draw_centered(53, 3, 320, 294, 110, FONT_NORMAL_BLACK);
    text_draw_number_centered(peace, 320, 309, 100, FONT_LARGE_BLACK);
    width = text_draw_number(has_peace_goal ? scenario_criteria_peace() : 0,
        '@', " ", 325, 334, FONT_NORMAL_BLACK);
    lang_text_draw(53, 5, 325 + width, 334, FONT_NORMAL_BLACK);
    has_reached = (!has_peace_goal || peace >= scenario_criteria_peace()) ? 1 : 0;
    draw_rating_column(350, 274, peace, has_reached);
    let favor: number = city_rating_favor();
    let has_favor_goal: number = !open_play && scenario_criteria_favor_enabled();
    button_border_draw(440, 286, 110, 66, focus_button_id == SELECTED_RATING_FAVOR);
    lang_text_draw_centered(53, 4, 440, 294, 110, FONT_NORMAL_BLACK);
    text_draw_number_centered(favor, 440, 309, 100, FONT_LARGE_BLACK);
    width = text_draw_number(has_favor_goal ? scenario_criteria_favor() : 0,
        '@', " ", 445, 334, FONT_NORMAL_BLACK);
    lang_text_draw(53, 5, 445 + width, 334, FONT_NORMAL_BLACK);
    has_reached = (!has_favor_goal || favor >= scenario_criteria_favor()) ? 1 : 0;
    draw_rating_column(470, 274, favor, has_reached);
    inner_panel_draw(64, 356, 32, 4);
    switch (city_rating_selected()) {
        case SELECTED_RATING_CULTURE:
            lang_text_draw(53, 1, 72, 359, FONT_NORMAL_WHITE);
            if (culture <= 90) {
                lang_text_draw_multiline(53, 9 + city_rating_selected_explanation(),
                    72, 374, 496, FONT_NORMAL_WHITE);
            } else {
                lang_text_draw_multiline(53, 50, 72, 374, 496, FONT_NORMAL_WHITE);
            }
            break
        case SELECTED_RATING_PROSPERITY:
            lang_text_draw(53, 2, 72, 359, FONT_NORMAL_WHITE);
            if (prosperity <= 90) {
                lang_text_draw_multiline(53, 16 + city_rating_selected_explanation(),
                    72, 374, 496, FONT_NORMAL_WHITE);
            } else {
                lang_text_draw_multiline(53, 51, 72, 374, 496, FONT_NORMAL_WHITE);
            }
            break
        case SELECTED_RATING_PEACE:
            lang_text_draw(53, 3, 72, 359, FONT_NORMAL_WHITE);
            if (peace <= 90) {
                lang_text_draw_multiline(53, 41 + city_rating_selected_explanation(),
                    72, 374, 496, FONT_NORMAL_WHITE);
            } else {
                lang_text_draw_multiline(53, 52, 72, 374, 496, FONT_NORMAL_WHITE);
            }
            break
        case SELECTED_RATING_FAVOR:
            lang_text_draw(53, 4, 72, 359, FONT_NORMAL_WHITE);
            if (favor <= 90) {
                lang_text_draw_multiline(53, 27 + city_rating_selected_explanation(),
                    72, 374, 496, FONT_NORMAL_WHITE);
            } else {
                lang_text_draw_multiline(53, 53, 72, 374, 496, FONT_NORMAL_WHITE);
            }
            break
        default:
            lang_text_draw_centered(53, 8, 72, 380, 496, FONT_NORMAL_WHITE)
            break
    }
    return ADVISOR_HEIGHT;
}
function draw_foreground() {
    button_border_draw(80, 286, 110, 66, focus_button_id == SELECTED_RATING_CULTURE);
    button_border_draw(200, 286, 110, 66, focus_button_id == SELECTED_RATING_PROSPERITY);
    button_border_draw(320, 286, 110, 66, focus_button_id == SELECTED_RATING_PEACE);
    button_border_draw(440, 286, 110, 66, focus_button_id == SELECTED_RATING_FAVOR);
}
function handle_mouse(m: mouse) {
    return generic_buttons_handle_mouse(m, 0, 0, rating_buttons, 4, focus_button_id);
}
function button_rating(rating: number, param2: number) {
    city_rating_select(rating);
    window_invalidate();
}
function get_tooltip_text() {
    switch (focus_button_id) {
        case SELECTED_RATING_CULTURE:
            return 102;
        case SELECTED_RATING_PROSPERITY:
            return 103;
        case SELECTED_RATING_PEACE:
            return 104;
        case SELECTED_RATING_FAVOR:
            return 105;
        default: return 0
    }
}
export function window_advisor_ratings() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    get_tooltip_text,
);
    return window;
}
