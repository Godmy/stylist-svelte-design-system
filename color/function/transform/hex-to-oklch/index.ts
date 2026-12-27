import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformSrgbToLinear } from '$stylist/color/function/transform/srgb-to-linear';
import type { ColorOklch } from '$stylist/color/type/object/color-oklch';

/** Colour in OKLCH, where equal steps look about equal. */
export function transformHexToOklch(hex: string): ColorOklch {
	const rgb = transformHexToRgb(hex);
	const red = transformSrgbToLinear(rgb.red);
	const green = transformSrgbToLinear(rgb.green);
	const blue = transformSrgbToLinear(rgb.blue);
	const long = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
	const middle = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
	const short = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
	const a = 1.9779984951 * long - 2.428592205 * middle + 0.4505937099 * short;
	const b = 0.0259040371 * long + 0.7827717662 * middle - 0.808675766 * short;
	return {
		lightness: 0.2104542553 * long + 0.793617785 * middle - 0.0040720468 * short,
		chroma: Math.hypot(a, b),
		hue: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360
	};
}
