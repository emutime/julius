export const FILE_NAME_MAX = 300;
import { dir_get_file } from 'core/dir';
import { string_from_bytes } from 'core/string';
import { platform_file_manager_compare_filename } from 'platform/file_manager';
import { platform_file_manager_open_file } from 'platform/file_manager';
import { platform_file_manager_close_file } from 'platform/file_manager';
import { platform_file_manager_remove_file } from 'platform/file_manager';
const DOT = 0x2e;
export function file_open(filename: string, mode: string) {
    return platform_file_manager_open_file(filename, mode);
}
export function file_close(stream: FILE) {
    return platform_file_manager_close_file(stream);
}
export function file_has_extension(filename: string | ArrayLike<number>, extension: string | ArrayLike<number>): number {
    const extensionStr = extension == null ? "" : typeof extension === "string" ? extension : string_from_bytes(extension);
    if (!extensionStr || extensionStr.length == 0) {
        return 1;
    }
    const filenameStr = typeof filename === "string" ? filename : string_from_bytes(filename);
    const dotIndex: number = filenameStr.indexOf(".");
    const ext: string = dotIndex == -1 ? "" : filenameStr.substring(dotIndex + 1);
    return platform_file_manager_compare_filename(ext, extensionStr) == 0 ? 1 : 0;
}
export function file_change_extension(filename: string | (ArrayLike<number> & { [index: number]: number }), new_extension: string | ArrayLike<number>): string | void {
    const newExtStr = new_extension == null ? "" : typeof new_extension === "string" ? new_extension : string_from_bytes(new_extension);
    if (typeof filename === "string") {
        const dotIndex: number = filename.indexOf(".");
        if (dotIndex == -1) {
            return filename;
        }
        return filename.substring(0, dotIndex + 1) + newExtStr.substring(0, 3);
    }
    let i: number = 0;
    let c: number;
    do {
        c = filename[i];
        i++;
    } while (c != DOT && c);
    if (c == DOT) {
        filename[i] = newExtStr.charCodeAt(0) || 0;
        filename[i + 1] = newExtStr.charCodeAt(1) || 0;
        filename[i + 2] = newExtStr.charCodeAt(2) || 0;
        filename[i + 3] = 0;
    }
}
export function file_append_extension(filename: string | (ArrayLike<number> & { [index: number]: number }), extension: string | ArrayLike<number>): string | void {
    const extensionStr = extension == null ? "" : typeof extension === "string" ? extension : string_from_bytes(extension);
    if (typeof filename === "string") {
        return filename + "." + extensionStr.substring(0, 3);
    }
    let i: number = 0;
    let c: number;
    do {
        c = filename[i];
        i++;
    } while (c);
    i--;
    filename[i] = DOT;
    filename[i + 1] = extensionStr.charCodeAt(0) || 0;
    filename[i + 2] = extensionStr.charCodeAt(1) || 0;
    filename[i + 3] = extensionStr.charCodeAt(2) || 0;
    filename[i + 4] = 0;
}
export function file_remove_extension(filename: string | (ArrayLike<number> & { [index: number]: number })): string | void {
    if (typeof filename === "string") {
        const dotIndex: number = filename.indexOf(".");
        if (dotIndex == -1) {
            return filename;
        }
        return filename.substring(0, dotIndex);
    }
    let i: number = 0;
    let c: number;
    do {
        c = filename[i];
        i++;
    } while (c != DOT && c);
    if (c == DOT) {
        i--;
        filename[i] = 0;
    }
}
export function file_exists(filename: string | ArrayLike<number>, localizable: number): number {
    const filenameStr = typeof filename === "string" ? filename : string_from_bytes(filename);
    return dir_get_file(filenameStr, localizable) != null ? 1 : 0;
}
export function file_remove(filename: string | ArrayLike<number>) {
    const filenameStr = typeof filename === "string" ? filename : string_from_bytes(filename);
    return platform_file_manager_remove_file(filenameStr);
}
