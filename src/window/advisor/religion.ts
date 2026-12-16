
import { advisor_type } from 'city/constants';
import { god_type } from 'city/constants';
import GOD_CERES = god_type.GOD_CERES;
import GOD_NEPTUNE = god_type.GOD_NEPTUNE;
import GOD_MERCURY = god_type.GOD_MERCURY;
import GOD_MARS = god_type.GOD_MARS;
import GOD_VENUS = god_type.GOD_VENUS;
import { time_millis } from 'core/time';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { advisor_window_type } from 'window/advisors';
import { buffer } from 'core/buffer';
import { building_type } from 'building/type';
import BUILDING_SMALL_TEMPLE_CERES = building_type.BUILDING_SMALL_TEMPLE_CERES;
import BUILDING_SMALL_TEMPLE_NEPTUNE = building_type.BUILDING_SMALL_TEMPLE_NEPTUNE;
import BUILDING_SMALL_TEMPLE_MERCURY = building_type.BUILDING_SMALL_TEMPLE_MERCURY;
import BUILDING_SMALL_TEMPLE_MARS = building_type.BUILDING_SMALL_TEMPLE_MARS;
import BUILDING_SMALL_TEMPLE_VENUS = building_type.BUILDING_SMALL_TEMPLE_VENUS;
import BUILDING_LARGE_TEMPLE_CERES = building_type.BUILDING_LARGE_TEMPLE_CERES;
import BUILDING_LARGE_TEMPLE_NEPTUNE = building_type.BUILDING_LARGE_TEMPLE_NEPTUNE;
import BUILDING_LARGE_TEMPLE_MERCURY = building_type.BUILDING_LARGE_TEMPLE_MERCURY;
import BUILDING_LARGE_TEMPLE_MARS = building_type.BUILDING_LARGE_TEMPLE_MARS;
import BUILDING_LARGE_TEMPLE_VENUS = building_type.BUILDING_LARGE_TEMPLE_VENUS;
import BUILDING_ORACLE = building_type.BUILDING_ORACLE;
import { resource_type } from 'game/resource';
import { workshop_type } from 'game/resource';
import { resource_image_type } from 'game/resource';
import { building_count_total } from 'building/count';
import { city_gods_calculate_least_happy } from 'city/gods';
import { city_god_happiness } from 'city/gods';
import { city_god_wrath_bolts } from 'city/gods';
import { city_god_months_since_festival } from 'city/gods';
import { city_god_least_happy } from 'city/gods';
import { house_demands } from 'city/houses';
import { city_houses_demands } from 'city/houses';
import { set_tooltips } from 'game/settings';
import { set_difficulty } from 'game/settings';
import { set_sound_type } from 'game/settings';
import { set_sound } from 'game/settings';
import { setting_gods_enabled } from 'game/settings';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import GROUP_GOD_BOLT = group_terrain.GROUP_GOD_BOLT;
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import FONT_SMALL_PLAIN = font_t.FONT_SMALL_PLAIN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_multiline } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number_centered } from 'graphics/text';
function get_religion_advice() {
    let least_happy: number = city_god_least_happy();
    let demands: house_demands = city_houses_demands();
    if (least_happy >= 0 && city_god_wrath_bolts(least_happy) > 4) {
        return 6 + least_happy;
    } else if (demands.religion == 1) {
        return demands.requiring.religion ? 1 : 0;
    } else if (demands.religion == 2) {
        return 2;
    } else if (demands.religion == 3) {
        return 3;
    } else if (!demands.requiring.religion) {
        return 4;
    } else if (least_happy >= 0) {
        return 6 + least_happy;
    } else {
        return 5;
    }
}
function draw_god_row(god: god_type, y_offset: number, small_temple: building_type, large_temple: building_type) {
    lang_text_draw(59, 11 + god, 40, y_offset, FONT_NORMAL_WHITE);
    lang_text_draw(59, 16 + god, 120, y_offset + 1, FONT_SMALL_PLAIN);
    text_draw_number_centered(building_count_total(small_temple), 230, y_offset, 50, FONT_NORMAL_WHITE);
    text_draw_number_centered(building_count_total(large_temple), 290, y_offset, 50, FONT_NORMAL_WHITE);
    text_draw_number_centered(city_god_months_since_festival(god), 360, y_offset, 50, FONT_NORMAL_WHITE);
    let width: number = lang_text_draw(59, 32 + Math.trunc(city_god_happiness(god) / 10), 460, y_offset, FONT_NORMAL_WHITE);
    let bolts: number = city_god_wrath_bolts(god);
    for (let i: number = 0; i < Math.trunc(bolts / 10); i++) {
        image_draw(image_group(GROUP_GOD_BOLT), 10 * i + width + 460, y_offset - 4);
    }
}
function draw_background() {
    let height_blocks: number;
    if (setting_gods_enabled()) {
        height_blocks = 17;
        outer_panel_draw(0, 0, 40, height_blocks);
    } else {
        height_blocks = 20;
        outer_panel_draw(0, 0, 40, height_blocks);
        lang_text_draw_multiline(59, 43, 60, 256, 520, FONT_NORMAL_BLACK);
    }
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 9, 10, 10);
    lang_text_draw(59, 0, 60, 12, FONT_LARGE_BLACK);
    lang_text_draw(59, 5, 270, 32, FONT_SMALL_PLAIN);
    lang_text_draw(59, 1, 240, 46, FONT_SMALL_PLAIN);
    lang_text_draw(59, 2, 300, 46, FONT_SMALL_PLAIN);
    lang_text_draw(59, 3, 450, 46, FONT_SMALL_PLAIN);
    lang_text_draw(59, 6, 370, 18, FONT_SMALL_PLAIN);
    lang_text_draw(59, 9, 370, 32, FONT_SMALL_PLAIN);
    lang_text_draw(59, 7, 370, 46, FONT_SMALL_PLAIN);
    inner_panel_draw(32, 60, 36, 8);
    draw_god_row(GOD_CERES, 66, BUILDING_SMALL_TEMPLE_CERES, BUILDING_LARGE_TEMPLE_CERES);
    draw_god_row(GOD_NEPTUNE, 86, BUILDING_SMALL_TEMPLE_NEPTUNE, BUILDING_LARGE_TEMPLE_NEPTUNE);
    draw_god_row(GOD_MERCURY, 106, BUILDING_SMALL_TEMPLE_MERCURY, BUILDING_LARGE_TEMPLE_MERCURY);
    draw_god_row(GOD_MARS, 126, BUILDING_SMALL_TEMPLE_MARS, BUILDING_LARGE_TEMPLE_MARS);
    draw_god_row(GOD_VENUS, 146, BUILDING_SMALL_TEMPLE_VENUS, BUILDING_LARGE_TEMPLE_VENUS);
    lang_text_draw(59, 8, 40, 166, FONT_NORMAL_WHITE);
    text_draw_number_centered(building_count_total(BUILDING_ORACLE), 230, 166, 50, FONT_NORMAL_WHITE);
    city_gods_calculate_least_happy();
    lang_text_draw_multiline(59, 21 + get_religion_advice(), 60, 196, 512, FONT_NORMAL_BLACK);
    return height_blocks;
}
export function window_advisor_religion() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    0,
    0,
    0,
);
    return window;
}
