/**
 * Look of a note of `beats` quarters in ordinary notation: a hollow head from a half note up, no
 * stem from a whole one, flags of the short ones and dots that add a half and a quarter.
 */
export function resolveNoteValue(beats: number) {
	const base = [4, 2, 1, 0.5, 0.25].find((value) => value <= beats) ?? 0.125;
	const ratio = beats / base;
	return {
		hollow: base >= 2,
		stem: base < 4,
		flags: base < 1 ? -Math.log2(base) : 0,
		dots: ratio === 1.5 ? 1 : ratio === 1.75 ? 2 : 0
	};
}
