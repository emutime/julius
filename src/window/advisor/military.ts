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
import { city_figures_imperial_soldiers } from 'city/figures';
import { city_figures_enemies } from 'city/figures';
import { city_military_total_legions } from 'city/military';
import { city_military_total_soldiers } from 'city/military';
import { city_military_distant_battle_roman_army_is_traveling_forth } from 'city/military';
import { city_military_distant_battle_roman_army_is_traveling_back } from 'city/military';
import { city_military_months_until_distant_battle } from 'city/military';
import { buffer } from 'core/buffer';
import { view_tile } from 'city/view';
import { map_callback } from 'city/view';
import { city_view_go_to_grid_offset } from 'city/view';
import { building_type } from 'building/type';
import { building } from 'building/building';
import { figure_type } from 'figure/type';
import FIGURE_FORT_JAVELIN = figure_type.FIGURE_FORT_JAVELIN;
import FIGURE_FORT_MOUNTED = figure_type.FIGURE_FORT_MOUNTED;
import FIGURE_FORT_LEGIONARY = figure_type.FIGURE_FORT_LEGIONARY;
import { formation_state } from 'figure/formation';
import { formation } from 'figure/formation';
import { formation_get } from 'figure/formation';
import { formation_toggle_empire_service } from 'figure/formation';
import { formation_get_num_legions } from 'figure/formation';
import { formation_for_legion } from 'figure/formation';
import { formation_calculate_figures } from 'figure/formation';
import { formation_legion_return_home } from 'figure/formation_legion';
import { button_none } from 'graphics/button';
import { button_border_draw } from 'graphics/button';
import { generic_button } from 'graphics/generic_button';
import { generic_buttons_handle_mouse } from 'graphics/generic_button';
import { language_type } from 'core/locale';
import { encoding_type } from 'core/encoding';
import { group_terrain } from 'core/image_group';
import GROUP_FIGURE_FORT_STANDARD_ICONS = group_terrain.GROUP_FIGURE_FORT_STANDARD_ICONS;
import GROUP_ADVISOR_ICONS = group_terrain.GROUP_ADVISOR_ICONS;
import GROUP_BULLET = group_terrain.GROUP_BULLET;
import GROUP_FORT_ICONS = group_terrain.GROUP_FORT_ICONS;
import { color_t } from 'graphics/color';
import { image } from 'core/image';
import { image_group } from 'core/image';
import { font_t } from 'graphics/font';
import FONT_NORMAL_BLACK = font_t.FONT_NORMAL_BLACK;
import FONT_NORMAL_WHITE = font_t.FONT_NORMAL_WHITE;
import FONT_LARGE_BLACK = font_t.FONT_LARGE_BLACK;
import FONT_SMALL_PLAIN = font_t.FONT_SMALL_PLAIN;
import FONT_NORMAL_GREEN = font_t.FONT_NORMAL_GREEN;
import { font_definition } from 'graphics/font';
import { image_draw } from 'graphics/image';
import { lang_text_draw } from 'graphics/lang_text';
import { lang_text_draw_centered } from 'graphics/lang_text';
import { lang_text_draw_amount } from 'graphics/lang_text';
import { lang_text_draw_multiline } from 'graphics/lang_text';
import { outer_panel_draw } from 'graphics/panel';
import { inner_panel_draw } from 'graphics/panel';
import { text_draw_number } from 'graphics/text';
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
import { GRID } from 'map/grid';
import GRID_SIZE = GRID.GRID_SIZE;
import { map_grid_offset } from 'map/grid';
import { scenario_invasion_exists_upcoming } from 'scenario/invasion';
import { window_city_show } from 'window/city';
let fort_buttons: generic_button[] = [
    new generic_button(400, 83, 30, 30, button_go_to_legion, button_none, 1, 0),
    new generic_button(480, 83, 30, 30, button_return_to_fort, button_none, 1, 0),
    new generic_button(560, 83, 30, 30, button_empire_service, button_none, 1, 0),
    new generic_button(400, 127, 30, 30, button_go_to_legion, button_none, 2, 0),
    new generic_button(480, 127, 30, 30, button_return_to_fort, button_none, 2, 0),
    new generic_button(560, 127, 30, 30, button_empire_service, button_none, 2, 0),
    new generic_button(400, 171, 30, 30, button_go_to_legion, button_none, 3, 0),
    new generic_button(480, 171, 30, 30, button_return_to_fort, button_none, 3, 0),
    new generic_button(560, 171, 30, 30, button_empire_service, button_none, 3, 0),
    new generic_button(400, 215, 30, 30, button_go_to_legion, button_none, 4, 0),
    new generic_button(480, 215, 30, 30, button_return_to_fort, button_none, 4, 0),
    new generic_button(560, 215, 30, 30, button_empire_service, button_none, 4, 0),
    new generic_button(400, 259, 30, 30, button_go_to_legion, button_none, 5, 0),
    new generic_button(480, 259, 30, 30, button_return_to_fort, button_none, 5, 0),
    new generic_button(560, 259, 30, 30, button_empire_service, button_none, 5, 0),
    new generic_button(400, 303, 30, 30, button_go_to_legion, button_none, 6, 0),
    new generic_button(480, 303, 30, 30, button_return_to_fort, button_none, 6, 0),
    new generic_button(560, 303, 30, 30, button_empire_service, button_none, 6, 0),
];
let focus_button_id: number;
let num_legions: number;
function draw_background() {
    outer_panel_draw(0, 0, 40, ADVISOR_HEIGHT);
    image_draw(image_group(GROUP_ADVISOR_ICONS) + 1, 10, 10);
    lang_text_draw(51, 0, 60, 12, FONT_LARGE_BLACK);
    lang_text_draw(51, 1, 390, 43, FONT_SMALL_PLAIN);
    lang_text_draw(51, 2, 390, 58, FONT_SMALL_PLAIN);
    lang_text_draw(51, 3, 470, 43, FONT_SMALL_PLAIN);
    lang_text_draw(51, 4, 470, 58, FONT_SMALL_PLAIN);
    lang_text_draw(51, 5, 550, 43, FONT_SMALL_PLAIN);
    lang_text_draw(51, 6, 550, 58, FONT_SMALL_PLAIN);
    lang_text_draw(138, 36, 290, 58, FONT_SMALL_PLAIN);
    num_legions = formation_get_num_legions();
    let enemy_text_id: number;
    if (city_figures_enemies()) {
        enemy_text_id = 10;
    } else if (city_figures_imperial_soldiers()) {
        enemy_text_id = 11;
    } else if (scenario_invasion_exists_upcoming()) {
        enemy_text_id = 9;
    } else {
        enemy_text_id = 8;
    }
    let distant_battle_text_id: number;
    if (city_military_distant_battle_roman_army_is_traveling_back()) {
        distant_battle_text_id = 15;
    } else if (city_military_distant_battle_roman_army_is_traveling_forth()) {
        distant_battle_text_id = 14;
    } else if (city_military_months_until_distant_battle() > 0) {
        distant_battle_text_id = 13;
    } else {
        distant_battle_text_id = 12;
    }
    let bullet_x: number = 60;
    let text_x: number = 80;
    if (num_legions <= 0) {
        image_draw(image_group(GROUP_BULLET), bullet_x, 359);
        lang_text_draw(51, enemy_text_id, text_x, 358, FONT_NORMAL_BLACK);
        image_draw(image_group(GROUP_BULLET), bullet_x, 379);
        lang_text_draw(51, distant_battle_text_id, text_x, 378, FONT_NORMAL_BLACK);
    } else {
        image_draw(image_group(GROUP_BULLET), bullet_x, 349);
        let width: number = lang_text_draw_amount(8, 46, city_military_total_soldiers(), text_x, 348, FONT_NORMAL_BLACK);
        width += lang_text_draw(51, 7, text_x + width, 348, FONT_NORMAL_BLACK)
        lang_text_draw_amount(8, 48, city_military_total_legions(), text_x + width, 348, FONT_NORMAL_BLACK);
        image_draw(image_group(GROUP_BULLET), bullet_x, 369);
        lang_text_draw(51, enemy_text_id, text_x, 368, FONT_NORMAL_BLACK);
        image_draw(image_group(GROUP_BULLET), bullet_x, 389);
        lang_text_draw(51, distant_battle_text_id, text_x, 388, FONT_NORMAL_BLACK);
    }
    inner_panel_draw(32, 70, 36, 17);
    if (num_legions <= 0) {
        lang_text_draw_multiline(51, 16, 64, 200, 496, FONT_NORMAL_GREEN);
        return ADVISOR_HEIGHT;
    }
    for (let i: number = 0; i < num_legions; i++) {
        let m: formation = formation_get(formation_for_legion(i + 1));
        button_border_draw(38, 77 + 44 * i, 560, 40, 0);
        image_draw(image_group(GROUP_FIGURE_FORT_STANDARD_ICONS) + m.legion_id, 48, 82 + 44 * i);
        lang_text_draw(138, m.legion_id, 100, 83 + 44 * i, FONT_NORMAL_WHITE);
        let width: number = text_draw_number(m.num_figures, '@', " ", 100, 100 + 44 * i, FONT_NORMAL_GREEN);
        switch (m.figure_type) {
            case FIGURE_FORT_LEGIONARY:
                lang_text_draw(138, 33, 100 + width, 100 + 44 * i, FONT_NORMAL_GREEN);
                break
            case FIGURE_FORT_MOUNTED:
                lang_text_draw(138, 34, 100 + width, 100 + 44 * i, FONT_NORMAL_GREEN);
                break
            case FIGURE_FORT_JAVELIN:
                lang_text_draw(138, 35, 100 + width, 100 + 44 * i, FONT_NORMAL_GREEN);
                break
        }
        lang_text_draw_centered(138, 37 + Math.trunc(m.morale / 5), 240, 91 + 44 * i, 150, FONT_NORMAL_GREEN);
        let image_id: number = image_group(GROUP_FORT_ICONS);
        button_border_draw(400, 83 + 44 * i, 30, 30, 0);
        image_draw(image_id, 403, 86 + 44 * i);
        button_border_draw(480, 83 + 44 * i, 30, 30, 0);
        if (m.is_at_fort || m.in_distant_battle) {
            image_draw(image_id + 2, 483, 86 + 44 * i);
        } else {
            image_draw(image_id + 1, 483, 86 + 44 * i);
        }
        button_border_draw(560, 83 + 44 * i, 30, 30, 0);
        if (m.empire_service) {
            image_draw(image_id + 3, 563, 86 + 44 * i);
        } else {
            image_draw(image_id + 4, 563, 86 + 44 * i);
        }
    }
    return ADVISOR_HEIGHT;
}
function draw_foreground() {
    num_legions = formation_get_num_legions();
    for (let i: number = 0; i < num_legions; i++) {
        button_border_draw(400, 83 + 44 * i, 30, 30, focus_button_id == 3 * i + 1);
        button_border_draw(480, 83 + 44 * i, 30, 30, focus_button_id == 3 * i + 2);
        button_border_draw(560, 83 + 44 * i, 30, 30, focus_button_id == 3 * i + 3);
    }
}
function handle_mouse(m: mouse) {
    return generic_buttons_handle_mouse(m, 0, 0, fort_buttons, 3 * num_legions, focus_button_id);
}
function button_go_to_legion(legion_id: number, param2: number) {
    let m: formation = formation_get(formation_for_legion(legion_id));
    city_view_go_to_grid_offset(map_grid_offset(m.x_home, m.y_home));
    window_city_show();
}
function button_return_to_fort(legion_id: number, param2: number) {
    let m: formation = formation_get(formation_for_legion(legion_id));
    if (!m.in_distant_battle) {
        formation_legion_return_home(m);
        window_invalidate();
    }
}
function button_empire_service(legion_id: number, param2: number) {
    let formation_id: number = formation_for_legion(legion_id);
    formation_toggle_empire_service(formation_id);
    formation_calculate_figures();
    window_invalidate();
}
export function window_advisor_military() {
    let window: advisor_window_type = new advisor_window_type(
    draw_background,
    draw_foreground,
    handle_mouse,
    0,
);
    return window;
}
