import { time_get_millis, time_millis } from 'core/time';
import { StructView } from '../../ext/crt';

export const SPEED_CHANGE_IMMEDIATE = 0;
export enum speed_direction {
    SPEED_DIRECTION_NEGATIVE = -1,
    SPEED_DIRECTION_STOPPED = 0,
    SPEED_DIRECTION_POSITIVE = 1,
}
const SPEED_DIRECTION_NEGATIVE = speed_direction.SPEED_DIRECTION_NEGATIVE;
const SPEED_DIRECTION_STOPPED = speed_direction.SPEED_DIRECTION_STOPPED;
const SPEED_DIRECTION_POSITIVE = speed_direction.SPEED_DIRECTION_POSITIVE;
export class speed_type extends StructView {
    public static readonly START_TIME_OFFSET = 0;
    public static readonly TOTAL_TIME_OFFSET = 4;
    public static readonly LAST_SPEED_CHECK_OFFSET = 8;
    public static readonly SPEED_DIFFERENCE_OFFSET = 12;
    public static readonly DESIRED_SPEED_OFFSET = 20;
    public static readonly CURRENT_SPEED_OFFSET = 28;
    public static readonly ADJUSTED_CURRENT_SPEED_OFFSET = 36;
    public static readonly CUMULATIVE_DELTA_OFFSET = 44;
    public static readonly FINE_POSITION_OFFSET = 52;
    public static readonly ADJUST_FOR_TIME_OFFSET = 60;
    public static readonly SIZE = 64;
    declare public start_time: time_millis;
    declare public total_time: time_millis;
    declare public last_speed_check: time_millis;
    declare public speed_difference: number;
    declare public desired_speed: number;
    declare public current_speed: number;
    declare public adjusted_current_speed: number;
    declare public cumulative_delta: number;
    declare public fine_position: number;
    declare public adjust_for_time: number;
    public constructor(...args: any[]) {
        const shared = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store = shared ? args[0] : new ArrayBuffer(speed_type.SIZE);
        const base = shared ? (args[1] ?? 0) : 0;
        super(store, base, speed_type.SIZE);
        this.defineScalars({
            start_time: { offset: speed_type.START_TIME_OFFSET, kind: 'u32' },
            total_time: { offset: speed_type.TOTAL_TIME_OFFSET, kind: 'u32' },
            last_speed_check: { offset: speed_type.LAST_SPEED_CHECK_OFFSET, kind: 'u32' },
            speed_difference: { offset: speed_type.SPEED_DIFFERENCE_OFFSET, kind: 'f64' },
            desired_speed: { offset: speed_type.DESIRED_SPEED_OFFSET, kind: 'f64' },
            current_speed: { offset: speed_type.CURRENT_SPEED_OFFSET, kind: 'f64' },
            adjusted_current_speed: { offset: speed_type.ADJUSTED_CURRENT_SPEED_OFFSET, kind: 'f64' },
            cumulative_delta: { offset: speed_type.CUMULATIVE_DELTA_OFFSET, kind: 'f64' },
            fine_position: { offset: speed_type.FINE_POSITION_OFFSET, kind: 'f64' },
            adjust_for_time: { offset: speed_type.ADJUST_FOR_TIME_OFFSET, kind: 'i32' },
        });
        if (!shared) {
            args.length >= 1 && (this.start_time = args[0]);
            args.length >= 2 && (this.total_time = args[1]);
            args.length >= 3 && (this.last_speed_check = args[2]);
            args.length >= 4 && (this.speed_difference = args[3]);
            args.length >= 5 && (this.desired_speed = args[4]);
            args.length >= 6 && (this.current_speed = args[5]);
            args.length >= 7 && (this.adjusted_current_speed = args[6]);
            args.length >= 8 && (this.cumulative_delta = args[7]);
            args.length >= 9 && (this.fine_position = args[8]);
            args.length >= 10 && (this.adjust_for_time = args[9]);
        }
    }
}
const FRAME_TIME = 16.67;
export function speed_clear(speed: speed_type) {
    speed.cumulative_delta = 0.0;
    speed.fine_position = 0.0;
    speed.desired_speed = 0.0;
    speed.current_speed = 0.0;
    speed.speed_difference = 0.0;
    speed.start_time = 0;
    speed.total_time = 0;
    speed.last_speed_check = time_get_millis();
}
function adjust_speed_for_elapsed_time(delta: number, adjust_for_time: number, last_time: time_millis) {
    return adjust_for_time ? (delta / FRAME_TIME) * (time_get_millis() - last_time) : delta;
}
function adjust_speed_for_frame_time(delta: number, adjust_for_time: number, last_time: time_millis) {
    return adjust_for_time ? ((delta / (time_get_millis() - last_time)) * FRAME_TIME) : delta;
}
export function speed_set_target(speed: speed_type, new_speed: number, total_time: time_millis, adjust_for_time: number) {
    speed.adjust_for_time = adjust_for_time;
    if (new_speed == speed.desired_speed) {
        return;
    }
    if (total_time == SPEED_CHANGE_IMMEDIATE) {
        speed.desired_speed = new_speed;
        speed.current_speed = new_speed;
        speed.total_time = total_time;
        if (!adjust_for_time && time_get_millis() - speed.last_speed_check > 0) {
            speed.adjusted_current_speed = adjust_speed_for_frame_time(new_speed, 1, speed.last_speed_check);
        } else {
            speed.adjusted_current_speed = new_speed;
        }
        return;
    }
    speed.cumulative_delta = 0.0;
    speed.fine_position = 0.0;
    let base_speed: number = adjust_for_time ? speed.adjusted_current_speed : speed.current_speed;
    speed.speed_difference = base_speed - new_speed;
    speed.desired_speed = new_speed;
    speed.start_time = time_get_millis();
    speed.total_time = total_time;
}
export function speed_invert(speed: speed_type) {
    speed_set_target(speed, -speed.current_speed, SPEED_CHANGE_IMMEDIATE, speed.adjust_for_time);
}
export function speed_get_current_direction(speed: speed_type) {
    if (!speed.current_speed) {
        return SPEED_DIRECTION_STOPPED;
    }
    return (speed.current_speed > 0) ? SPEED_DIRECTION_POSITIVE : SPEED_DIRECTION_NEGATIVE;
}
function handle_fine_position(speed: speed_type, delta: number) {
    let delta_rounded: number = Math.trunc(delta);
    speed.fine_position += delta - delta_rounded;
    let extra_position: number = Math.trunc(speed.fine_position);
    speed.fine_position -= extra_position;
    return delta_rounded + extra_position;
}
export function speed_get_delta(speed: speed_type) {
    if (speed.adjust_for_time && speed.last_speed_check == time_get_millis()) {
        return 0;
    }
    let delta: number;
    let elapsed: time_millis = time_get_millis() - speed.start_time;
    let desired: number = speed.desired_speed;
    desired = adjust_speed_for_elapsed_time(speed.desired_speed, speed.adjust_for_time, speed.last_speed_check);
    if (speed.total_time == SPEED_CHANGE_IMMEDIATE) {
        delta = desired;
    } else if (speed.current_speed == speed.desired_speed || elapsed > speed.total_time * 4) {
        delta = desired;
        speed.current_speed = speed.desired_speed;
        speed.adjusted_current_speed = speed.desired_speed;
    } else {
        if (elapsed == 0) {
            delta = adjust_speed_for_elapsed_time(
                speed.current_speed, speed.adjust_for_time, speed.last_speed_check);
        } else {
            let full_delta: number = speed.speed_difference * (speed.total_time / FRAME_TIME);
            let exponent: number = Math.exp(-Math.trunc(elapsed) / speed.total_time);
            delta = full_delta - full_delta * exponent - speed.cumulative_delta;
            speed.cumulative_delta += delta;
            delta += desired;
            speed.current_speed = adjust_speed_for_frame_time(delta, speed.adjust_for_time, speed.last_speed_check);
            speed.adjusted_current_speed = speed.current_speed;
        }
    }
    speed.last_speed_check = time_get_millis();
    return handle_fine_position(speed, delta);
}
export function speed_is_changing(speed: speed_type) {
    return speed.current_speed != speed.desired_speed ? 1 : 0;
}
