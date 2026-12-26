import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Reads `C4 F#4:2 Bb3:0.5 -:1`: note, octave (4 when omitted) and beats (1 when omitted).
 * Words that are not notes are returned in `unknown` and skipped.
 */
export function transformNotationToMelody(notation: string): {
	readonly notes: readonly ColorNote[];
	readonly unknown: readonly string[];
} {
	const notes: ColorNote[] = [];
	const unknown: string[] = [];
	for (const word of notation.split(/\s+/).filter(Boolean)) {
		const match = /^(?:([A-Ha-h])([#♯b♭]?)([1-7])?|-)(?::(\d+(?:\.\d+)?))?$/.exec(word);
		const beats = Number(match?.[4] ?? 1);
		if (!match || beats <= 0 || beats > 16) {
			unknown.push(word);
			continue;
		}
		if (!match[1]) {
			notes.push({ beats });
			continue;
		}
		// H is the German and Russian name of B natural.
		const natural =
			{ c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11, h: 11 }[match[1].toLowerCase()] ?? 0;
		const shift = /[#♯]/.test(match[2]) ? 1 : match[2] ? -1 : 0;
		const semitone = natural + shift;
		const octave = Number(match[3] ?? 4) + Math.floor(semitone / 12);
		notes.push({ tone: { step: TOKEN_COLOR_SCALE_STEP[(semitone + 12) % 12], octave }, beats });
	}
	return { notes, unknown };
}
