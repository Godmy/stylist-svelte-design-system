/**
 * SVG path of one of `count` equal ring segments around the origin. Segment 0 is centred at the
 * top, the others follow clockwise.
 */
export function createColorRingSegment(
	index: number,
	count: number,
	inner: number,
	outer: number
): string {
	const step = (2 * Math.PI) / count;
	const start = (index - 0.5) * step;
	const end = (index + 0.5) * step;
	const point = (radius: number, angle: number) =>
		`${(radius * Math.sin(angle)).toFixed(3)} ${(-radius * Math.cos(angle)).toFixed(3)}`;
	const large = step > Math.PI ? 1 : 0;
	return [
		`M${point(outer, start)}`,
		`A${outer} ${outer} 0 ${large} 1 ${point(outer, end)}`,
		`L${point(inner, end)}`,
		`A${inner} ${inner} 0 ${large} 0 ${point(inner, start)}`,
		'Z'
	].join('');
}
