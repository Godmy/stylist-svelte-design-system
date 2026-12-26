import { transformWavelengthToHex } from '$stylist/color/function/transform/wavelength-to-hex';

/**
 * CSS gradient of the spectrum between two wavelengths. With `marks` every area between
 * neighbouring marks is filled with the colour of its middle.
 */
export function createSpectrumGradient(
	min: number,
	max: number,
	marks: readonly number[] = []
): string {
	const percent = (value: number) => `${+(((value - min) / (max - min)) * 100).toFixed(2)}%`;
	const inner = marks.filter((mark) => mark > min && mark < max).sort((a, b) => a - b);
	if (inner.length) {
		const borders = [min, ...inner, max];
		const areas = borders.slice(1).map((end, index) => {
			const start = borders[index];
			return `${transformWavelengthToHex((start + end) / 2)} ${percent(start)} ${percent(end)}`;
		});
		return `linear-gradient(90deg, ${areas.join(', ')})`;
	}
	const stops = Array.from({ length: 41 }, (_, index) => min + ((max - min) * index) / 40);
	return `linear-gradient(90deg, ${stops
		.map((value) => `${transformWavelengthToHex(value)} ${percent(value)}`)
		.join(', ')})`;
}
