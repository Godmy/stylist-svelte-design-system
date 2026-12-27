import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Melody as text: `C4 F#4:2 -:1 C4+E4+G4[la]`. Tones of a chord are joined by a plus, the syllable
 * is in brackets, the number after the colon is the duration in beats, `~p` is quiet and `~ff` is
 * very loud.
 */
export function serializeMelodyNotation(notes: readonly ColorNote[]): string {
	return notes
		.map(({ tone, chord = [], beats, lyric, loudness }) => {
			const names = tone
				? [tone, ...chord].map((item) => resolveToneName(item).replace('♯', '#')).join('+')
				: '-';
			return [
				names,
				tone && lyric && `[${lyric}]`,
				beats !== 1 && `:${beats}`,
				tone && loudness && `~${loudness}`
			]
				.filter(Boolean)
				.join('');
		})
		.join(' ');
}
