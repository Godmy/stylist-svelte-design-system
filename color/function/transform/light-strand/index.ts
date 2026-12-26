import type { ColorLightRun } from '$stylist/color/type/object/color-light-run';

/**
 * Reads a strand of light such as `v72 g12`: a one-letter colour code and a length. With `row` the
 * runs are cut where a row of that length ends.
 */
export function transformLightStrand(strand: string, row = Infinity): readonly ColorLightRun[] {
	const runs: ColorLightRun[] = [];
	let start = 0;
	for (const [, code, size] of strand.matchAll(/([a-z])(\d+)/g)) {
		let left = Number(size);
		while (left > 0) {
			const length = Math.min(left, Number.isFinite(row) ? row - (start % row) : left);
			runs.push({ code, start, length });
			start += length;
			left -= length;
		}
	}
	return runs;
}
