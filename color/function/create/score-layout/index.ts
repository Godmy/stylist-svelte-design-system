import { createMelodyBars } from '$stylist/color/function/create/melody-bars';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Columns of every voice in one range of tones; the longest voice gives the bar lines. */
export function createScoreLayout(
	voices: readonly (readonly ColorNote[])[],
	margin = 1,
	metre?: ColorMetre
) {
	const layouts = voices.map((notes) => createMelodyColumns(notes, margin, metre));
	const beats = Math.max(0, ...layouts.map((layout) => layout.beats));
	const heard = layouts.filter((_, index) => voices[index].some((note) => note.tone));
	const ranges = heard.length ? heard : [createMelodyColumns([], margin)];
	return {
		voices: layouts,
		beats,
		bars: createMelodyBars([{ beats }], metre),
		low: Math.min(...ranges.map((layout) => layout.low)),
		high: Math.max(...ranges.map((layout) => layout.high))
	};
}
