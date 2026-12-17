export function log_debug(msg: string, ...args: any[]): void {
    console.debug(msg, ...args);
}

export function log_info(msg: string, param_str: string | number, param_int: number): void {
    console.info(msg, param_str, param_int);
}

export function log_warn(msg: string, ...args: any[]): void {
    console.warn(msg, ...args);
}

export function log_error(msg: string, param_str: string | number, param_int: number): void {
    console.error(msg, param_str, param_int);
}
