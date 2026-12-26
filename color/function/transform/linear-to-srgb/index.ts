/** sRGB channel (0–255) of a light intensity; intensities outside 0–1 are clamped. */
export function transformLinearToSrgb(intensity: number): number {
	const value = Math.min(Math.max(intensity, 0), 1);
	return 255 * (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);
}
