import { SIDEBAR_EXPANDED_WIDTH } from 'widget/sidebar/common';
import { TOP_MENU_HEIGHT } from 'graphics/menu';
export const SIDEBAR_DECELERATION_OFFSET = 125;
export const SLIDE_ACCELERATION_MILLIS = 65;
export const SLIDE_SPEED = 7;
import { SPEED_CHANGE_IMMEDIATE } from 'core/speed';
export const enum slide_direction {
    SLIDE_DIRECTION_IN = 0,
    SLIDE_DIRECTION_OUT = 1,
}
import SLIDE_DIRECTION_IN = slide_direction.SLIDE_DIRECTION_IN;
import SLIDE_DIRECTION_OUT = slide_direction.SLIDE_DIRECTION_OUT;
import { time_millis } from 'core/time';
import { speed_direction } from 'core/speed';
import { speed_type } from 'core/speed';
import { speed_clear } from 'core/speed';
import { speed_set_target } from 'core/speed';
import { speed_get_delta } from 'core/speed';
import { color_t } from 'graphics/color';
import { clip_code } from 'graphics/graphics';
import { clip_info } from 'graphics/graphics';
import { graphics_set_clip_rectangle } from 'graphics/graphics';
import { graphics_reset_clip_rectangle } from 'graphics/graphics';
import { touch_coords } from 'input/touch';
import { touch_mode } from 'input/touch';
import { touch } from 'input/touch';
import { mouse_button } from 'input/mouse';
import { scroll_state } from 'input/mouse';
import { mouse } from 'input/mouse';
import { menu_item } from 'graphics/menu';
import { menu_bar_item } from 'graphics/menu';
import { tooltip_type } from 'graphics/tooltip';
import { tooltip_extra_text_type } from 'graphics/tooltip';
import { tooltip_context } from 'graphics/tooltip';
import { key_type } from 'input/keys';
import { key_modifier_type } from 'input/keys';
import { hotkey_action } from 'core/hotkey_config';
import { hotkey_mapping } from 'core/hotkey_config';
import { hotkeys } from 'input/hotkey';
import { window_id } from 'graphics/window';
import WINDOW_SLIDING_SIDEBAR = window_id.WINDOW_SLIDING_SIDEBAR;
import { window_type } from 'graphics/window';
import { window_request_refresh } from 'graphics/window';
import { window_show } from 'graphics/window';
import { sound_effect } from 'sound/effect';
import SOUND_EFFECT_SIDEBAR = sound_effect.SOUND_EFFECT_SIDEBAR;
import { sound_effect_play } from 'sound/effect';
import { sidebar_common_get_x_offset_expanded } from 'widget/sidebar/common';
import { sidebar_common_get_height } from 'widget/sidebar/common';
import { window_city_draw } from 'window/city';
export class unnamed15_8 {
    public position: number = 0;
    public slide_speed: speed_type = null;
    public direction: slide_direction = null;
    public back_sidebar_draw: () => void = null;
    public front_sidebar_draw: (x_offset: number) => void = null;
    public finished_callback: () => void = null;
    public constructor(...args: any[]) {
        args.length >= 1 && (this.position = args[0]);
        args.length >= 2 && (this.slide_speed = args[1]);
        args.length >= 3 && (this.direction = args[2]);
        args.length >= 4 && (this.back_sidebar_draw = args[3]);
        args.length >= 5 && (this.front_sidebar_draw = args[4]);
        args.length >= 6 && (this.finished_callback = args[5]);
    }
}
let data: unnamed15_8 = new unnamed15_8();
function draw_sliding_foreground() {
    window_request_refresh();
    data.position += speed_get_delta(data.slide_speed)
    let is_finished: number = 0;
    if (data.position >= SIDEBAR_EXPANDED_WIDTH) {
        data.position = SIDEBAR_EXPANDED_WIDTH;
        is_finished = 1;
    }
    let x_offset: number = sidebar_common_get_x_offset_expanded();
    graphics_set_clip_rectangle(x_offset, TOP_MENU_HEIGHT, SIDEBAR_EXPANDED_WIDTH, sidebar_common_get_height());
    if (data.direction == SLIDE_DIRECTION_IN) {
        if (data.position > SIDEBAR_DECELERATION_OFFSET) {
            speed_set_target(data.slide_speed, 1, SLIDE_ACCELERATION_MILLIS, 1);
        }
        x_offset += SIDEBAR_EXPANDED_WIDTH - data.position
    } else {
        x_offset += data.position
    }
    data.back_sidebar_draw();
    data.front_sidebar_draw(x_offset);
    graphics_reset_clip_rectangle();
    if (is_finished) {
        data.finished_callback();
    }
}
export function sidebar_slide(direction: slide_direction, back_sidebar_callback: () => void, front_sidebar_callback: (x_offset: number) => void, finished_callback: () => void) {
    data.direction = direction;
    data.position = 0;
    speed_clear(data.slide_speed);
    speed_set_target(data.slide_speed, SLIDE_SPEED,
        direction == SLIDE_DIRECTION_OUT ? SLIDE_ACCELERATION_MILLIS : SPEED_CHANGE_IMMEDIATE, 1);
    data.back_sidebar_draw = back_sidebar_callback;
    data.front_sidebar_draw = front_sidebar_callback;
    data.finished_callback = finished_callback;
    sound_effect_play(SOUND_EFFECT_SIDEBAR);
    let window: window_type = new window_type(
    WINDOW_SLIDING_SIDEBAR,
    window_city_draw,
    draw_sliding_foreground,
    0,
    0,
);
    window_show(window);
}
