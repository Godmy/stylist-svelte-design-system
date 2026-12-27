import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/**
 * Reads `C4 F#4:2 Bb3:0.5 -:1 C4+E4+G4[la]`: a note with its octave (4 when omitted) or several
 * notes joined by a plus, a syllable in brackets, beats after a colon (1 when omitted) and loudness
 * after a tilde: `C4:2~p` or `C4~ff`.
 * Words that are not notes are returned in `unknown` and skipped.
 */
export function transformNotationToMelody(notation: string): {
	readonly notes: readonly ColorNote[];
	readonly unknown: readonly string[];
} {
	const notes: ColorNote[] = [];
	const unknown: string[] = [];
	const read = (name: string): ColorTone | undefined => {
		const match = /^([A-Ha-h])([#♯b♭]?)([1-7])?$/.exec(name);
		if (!match) return undefined;
		// H is the German and Russian name of B natural.
		const natural =
			{ c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11, h: 11 }[match[1].toLowerCase()] ?? 0;
		const semitone = natural + (/[#♯]/.test(match[2]) ? 1 : match[2] ? -1 : 0);
		return {
			step: TOKEN_COLOR_SCALE_STEP[(semitone + 12) % 12],
			octave: Number(match[3] ?? 4) + Math.floor(semitone / 12)
		};
	};
	for (const word of notation.split(/\s+/).filter(Boolean)) {
		const match = /^([^[\]:~]+)(?:\[([^[\]]+)\])?(?::(\d+(?:\.\d+)?))?(?:~(p|ff))?$/.exec(word);
		const beats = Number(match?.[3] ?? 1);
		const tones = match && match[1] !== '-' ? match[1].split('+').map(read) : [];
		const known = tones.filter((tone) => tone !== undefined);
		if (!match || beats <= 0 || beats > 16 || known.length < tones.length) {
			unknown.push(word);
			continue;
		}
		const [tone, ...chord] = known;
		notes.push({
			...(tone && { tone }),
			...(chord.length && { chord }),
			beats,
			...(tone && match[4] && { loudness: match[4] === 'p' ? ('p' as const) : ('ff' as const) }),
			...(tone && match[2] && { lyric: match[2] })
		});
	}
	return { notes, unknown };
}
