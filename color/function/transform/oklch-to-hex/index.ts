import { transformLinearToSrgb } from '$stylist/color/function/transform/linear-to-srgb';
import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';
import type { ColorOklch } from '$stylist/color/type/object/color-oklch';

/** Colour from OKLCH, or nothing when a screen cannot show it. */
export function transformOklchToHex({ lightness, chroma, hue }: ColorOklch): string | undefined {
	const a = chroma * Math.cos((hue * Math.PI) / 180);
	const b = chroma * Math.sin((hue * Math.PI) / 180);
	const long = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const middle = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const short = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
	const channels = [
		4.0767416621 * long - 3.3077115913 * middle + 0.2309699292 * short,
		-1.2684380046 * long + 2.6097574011 * middle - 0.3413193965 * short,
		-0.0041960863 * long - 0.7034186147 * middle + 1.707614701 * short
	];
	if (channels.some((channel) => channel < -0.001 || channel > 1.001)) return undefined;
	const [red, green, blue] = channels.map((channel) =>
		transformLinearToSrgb(Math.min(Math.max(channel, 0), 1))
	);
	return transformRgbToHex({ red, green, blue });
}
