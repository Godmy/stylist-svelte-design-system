import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformSrgbToLinear } from '$stylist/color/function/transform/srgb-to-linear';
import type { ColorPoint } from '$stylist/color/type/object/color-point';

/** Place of a colour in the CIE 1931 chromaticity diagram; black is put at the white point. */
export function transformHexToChromaticity(hex: string): ColorPoint {
	const rgb = transformHexToRgb(hex);
	const red = transformSrgbToLinear(rgb.red);
	const green = transformSrgbToLinear(rgb.green);
	const blue = transformSrgbToLinear(rgb.blue);
	const x = 0.4124 * red + 0.3576 * green + 0.1805 * blue;
	const y = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
	const sum = x + y + 0.0193 * red + 0.1192 * green + 0.9505 * blue;
	return sum ? { x: x / sum, y: y / sum } : { x: 0.3127, y: 0.329 };
}
