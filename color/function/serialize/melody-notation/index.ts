import { checkMelodyBar } from '$stylist/color/function/check/melody-bar';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Melody as text: `4/4 C4 F#4:2 -:1 | (C4+E4+G4[la] D4)`. Tones of a chord are joined by a plus, the
 * syllable is in brackets, the number after the colon is the duration in beats, `~p` is quiet and
 * `~ff` is very loud, `*` is a tremolo and `^` a fermata. The metre comes first, `|` is a bar line,
 * parentheses are a slur. The voices of `lower` follow the melody, each after `//`.
 */
export function serializeMelodyNotation(
	notes: readonly ColorNote[],
	metre?: ColorMetre,
	lower: readonly (readonly ColorNote[])[] = []
): string {
	const words = metre ? [`${metre.count}/${metre.unit}`] : [];
	const write = (voice: readonly ColorNote[]) => {
		let position = 0;
		voice.forEach((note, index) => {
			const { tone, chord = [], beats, lyric, loudness, slurred, tremolo, fermata } = note;
			const names = tone
				? [tone, ...chord].map((item) => resolveToneName(item).replace('♯', '#')).join('+')
				: '-';
			const before = !!voice[index - 1]?.slurred;
			const after = !!slurred && index < voice.length - 1;
			words.push(
				[
					after && !before && '(',
					names,
					tone && lyric && `[${lyric}]`,
					beats !== 1 && `:${beats}`,
					tone && tremolo && '*',
					fermata && '^',
					tone && loudness && `~${loudness}`,
					before && !after && ')'
				]
					.filter(Boolean)
					.join('')
			);
			position += beats;
			if (metre && checkMelodyBar(position, metre)) words.push('|');
		});
	};
	[notes, ...lower]
		.filter((voice) => voice.length)
		.forEach((voice, index) => {
			if (index) words.push('//');
			write(voice);
		});
	return words.join(' ');
}
