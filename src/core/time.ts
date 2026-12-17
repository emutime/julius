export type time_millis = number;
let current_time: time_millis = 0;
export function time_get_millis() {
    return current_time;
}
export function time_set_millis(millis: time_millis) {
    current_time = millis >>> 0;
}
