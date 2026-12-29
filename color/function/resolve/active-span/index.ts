import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Time in which all the chosen notes sound together, one index for every voice. */
export function resolveActiveSpan(
	voices: readonly {
		readonly columns: readonly { readonly note: ColorNote; readonly start: number }[];
	}[],
	active?: number | readonly number[]
): { readonly start: number; readonly beats: number } | undefined {
	const chosen = (typeof active === 'number' ? [active] : (active ?? [])).flatMap(
		(index, voice) => voices[voice]?.columns[index] ?? []
	);
	if (!chosen.length) return undefined;
	const start = Math.max(...chosen.map((column) => column.start));
	const end = Math.min(...chosen.map((column) => column.start + column.note.beats));
	return { start, beats: Math.max(end - start, 0) };
}
