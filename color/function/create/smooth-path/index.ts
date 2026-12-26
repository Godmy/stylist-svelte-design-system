import type { ColorPoint } from '$stylist/color/type/object/color-point';

/** SVG path through every point (Catmull–Rom), kept between the heights of its neighbours. */
export function createSmoothPath(points: readonly ColorPoint[]): string {
	if (!points.length) return '';
	const at = (index: number) => points[Math.min(Math.max(index, 0), points.length - 1)];
	const round = (value: number) => +value.toFixed(2);
	const curves = points.slice(1).map((end, index) => {
		const start = points[index];
		const within = (value: number) =>
			Math.min(Math.max(value, Math.min(start.y, end.y)), Math.max(start.y, end.y));
		const before = at(index - 1);
		const after = at(index + 2);
		return `C${round(start.x + (end.x - before.x) / 6)} ${round(within(start.y + (end.y - before.y) / 6))} ${round(end.x - (after.x - start.x) / 6)} ${round(within(end.y - (after.y - start.y) / 6))} ${round(end.x)} ${round(end.y)}`;
	});
	return `M${round(points[0].x)} ${round(points[0].y)}${curves.join('')}`;
}
