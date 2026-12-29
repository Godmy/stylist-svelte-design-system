import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorScoreSlice } from '$stylist/color/type/object/color-score-slice';

/**
 * Cuts voices that sound together wherever a note begins or ends in any of them. A fermata holds
 * all the voices: the slice in which its note ends grows by half of the note.
 */
export function createScoreSlices(
	voices: readonly (readonly ColorNote[])[]
): readonly ColorScoreSlice[] {
	const spans = voices.map((notes) => {
		let end = 0;
		return notes.map((note) => ({ start: end, end: (end += note.beats) }));
	});
	const edges = [0];
	for (const end of spans
		.flatMap((voice) => voice.map((span) => span.end))
		.toSorted((first, second) => first - second))
		// Triplets are written with rounded durations.
		if (end - edges[edges.length - 1] > 0.01) edges.push(end);
	let time = 0;
	return edges.slice(1).map((end, index) => {
		const start = edges[index];
		const middle = (start + end) / 2;
		const notes = spans.map((voice) =>
			voice.findIndex((span) => span.start < middle && span.end > middle)
		);
		const pause = Math.max(
			0,
			...notes.map((note, voice) => {
				const item = voices[voice][note];
				return item?.fermata && spans[voice][note].end < end + 0.011 ? item.beats / 2 : 0;
			})
		);
		const slice = { start, beats: end - start, time, length: end - start + pause, notes };
		time += slice.length;
		return slice;
	});
}
