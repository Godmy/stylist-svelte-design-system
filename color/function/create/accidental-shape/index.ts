import type { ColorAccidental } from '$stylist/color/type/alias/color-accidental';

/** SVG path around the origin of the shape that stands for an accidental; corners lie at `radius`. */
export function createAccidentalShape(accidental: ColorAccidental, radius: number): string {
	const point = (length: number, angle: number) =>
		`${(length * Math.sin(angle)).toFixed(2)} ${(-length * Math.cos(angle)).toFixed(2)}`;
	if (accidental === 'natural')
		return `M0 ${-radius}A${radius} ${radius} 0 1 1 0 ${radius}A${radius} ${radius} 0 1 1 0 ${-radius}Z`;
	if (accidental === 'both') {
		// The outline of a square laid over a diamond.
		const inner = radius * Math.SQRT1_2 * (1 / Math.cos(Math.PI / 8));
		const corners = Array.from({ length: 16 }, (_, index) =>
			point(index % 2 ? inner : radius, (index * Math.PI) / 8)
		);
		return `M${corners.join('L')}Z`;
	}
	const turn = accidental === 'flat' ? Math.PI / 4 : 0;
	const corners = [0, 1, 2, 3].map((index) => point(radius, turn + (index * Math.PI) / 2));
	return `M${corners.join('L')}Z`;
}
