// 占位实现：C 源 core/encoding_trad_chinese.c 尚未移植（台账 id=321，另排期）。
// 仅提供 core/encoding.ts 依赖的符号；init 为空操作，转换输出空串，CJK 运行期不可用。
export function encoding_trad_chinese_init(): void {
}
export function encoding_trad_chinese_to_utf8(input: string | ArrayLike<number>, output: ArrayLike<number> & { [index: number]: number }, output_length: number): void {
    if (output_length > 0) {
        output[0] = 0;
    }
}
export function encoding_trad_chinese_from_utf8(input: string | ArrayLike<number>, output: ArrayLike<number> & { [index: number]: number }, output_length: number): void {
    if (output_length > 0) {
        output[0] = 0;
    }
}
export function encoding_trad_chinese_big5_to_image_id(big5: number): number {
    return 0;
}
