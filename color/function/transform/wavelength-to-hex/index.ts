import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';

/**
 * Approximate screen colour of monochromatic light (Bruton's piecewise model): a display cannot
 * show spectral colours exactly. Black outside 380–780 nm.
 */
export function transformWavelengthToHex(wavelength: number): string {
	if (!(wavelength >= 380 && wavelength <= 780)) return '#000000';
	let red = 0;
	let green = 0;
	let blue = 0;
	if (wavelength < 440) {
		red = (440 - wavelength) / 60;
		blue = 1;
	} else if (wavelength < 490) {
		green = (wavelength - 440) / 50;
		blue = 1;
	} else if (wavelength < 510) {
		green = 1;
		blue = (510 - wavelength) / 20;
	} else if (wavelength < 580) {
		red = (wavelength - 510) / 70;
		green = 1;
	} else if (wavelength < 645) {
		red = 1;
		green = (645 - wavelength) / 65;
	} else red = 1;
	// The eye is less sensitive towards both ends of the range.
	const edge =
		wavelength < 420
			? 0.3 + (0.7 * (wavelength - 380)) / 40
			: wavelength > 700
				? 0.3 + (0.7 * (780 - wavelength)) / 80
				: 1;
	const channel = (value: number) => 255 * (value * edge) ** 0.8;
	return transformRgbToHex({ red: channel(red), green: channel(green), blue: channel(blue) });
}
