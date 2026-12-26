/** Light intensity (0–1) of an sRGB channel (0–255). */
export function transformSrgbToLinear(channel: number): number {
	const value = channel / 255;
	return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}
