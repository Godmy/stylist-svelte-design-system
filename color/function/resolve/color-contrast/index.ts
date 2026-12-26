import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformSrgbToLinear } from '$stylist/color/function/transform/srgb-to-linear';

/** Black or white, whichever has the higher WCAG contrast on the given colour. */
export function resolveColorContrast(hex: string): '#000000' | '#ffffff' {
	const { red, green, blue } = transformHexToRgb(hex);
	const luminance =
		0.2126 * transformSrgbToLinear(red) +
		0.7152 * transformSrgbToLinear(green) +
		0.0722 * transformSrgbToLinear(blue);
	return (luminance + 0.05) ** 2 > 0.05 * 1.05 ? '#000000' : '#ffffff';
}
