import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { checkMelodyBar } from '$stylist/color/function/check/melody-bar';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/**
 * Reads `C4 F#4:2 Bb3:0.5 -:1 C4+E4+G4[la]`: a note with its octave (4 when omitted) or several
 * notes joined by a plus, a syllable in brackets, beats after a colon (1 when omitted) and loudness
 * after a tilde: `C4:2~p` or `C4~ff`. Notes in parentheses are under one slur: `(D4[ga] E4)`. After
 * the beats `*` is a tremolo and `^` a fermata: `C4+E4:2*^`. `//` begins the next voice, which sounds
 * together with the previous ones: `E5 D5 // C4:2`; `notes` is the first voice.
 *
 * The melody may begin with a metre: `4/4`. Then `|` is a bar line: the first one may close an
 * incomplete bar, the others must agree with the metre. Numbers of those that do not, counted through
 * all the voices, are in `uneven`; words that are not notes are returned in `unknown` and skipped.
 */
export function transformNotationToMelody(notation: string): {
	readonly notes: readonly ColorNote[];
	readonly voices: readonly (readonly ColorNote[])[];
	readonly metre?: ColorMetre;
	readonly unknown: readonly string[];
	readonly uneven: readonly number[];
} {
	let notes: ColorNote[] = [];
	const voices = [notes];
	const unknown: string[] = [];
	const lines: number[] = [];
	let metre: ColorMetre | undefined;
	let position = 0;
	let slurred = false;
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
		const signature = /^([1-9]\d?)\/(1|2|4|8|16)$/.exec(word);
		if (signature && !metre && !notes.length && voices.length === 1) {
			metre = { count: Number(signature[1]), unit: Number(signature[2]) };
			continue;
		}
		if (word === '//') {
			notes = [];
			voices.push(notes);
			position = 0;
			slurred = false;
			continue;
		}
		if (word === '|' && metre) {
			if (notes.length) lines.push(position);
			continue;
		}
		const match =
			/^(\()?([^[\]:~()|*^/]+)(?:\[([^[\]]+)\])?(?::(\d+(?:\.\d+)?))?(\*)?(\^)?(?:~(p|ff))?(\))?$/.exec(
				word
			);
		const beats = Number(match?.[4] ?? 1);
		const tones = match && match[2] !== '-' ? match[2].split('+').map(read) : [];
		const known = tones.filter((tone) => tone !== undefined);
		const opens = !!match?.[1];
		const closes = !!match?.[8];
		if (
			!match ||
			beats <= 0 ||
			beats > 16 ||
			known.length < tones.length ||
			(opens && slurred) ||
			(closes && !opens && !slurred)
		) {
			unknown.push(word);
			continue;
		}
		slurred = (slurred || opens) && !closes;
		const [tone, ...chord] = known;
		notes.push({
			...(tone && { tone }),
			...(chord.length && { chord }),
			beats,
			...(tone && match[7] && { loudness: match[7] === 'p' ? ('p' as const) : ('ff' as const) }),
			...(tone && match[3] && { lyric: match[3] }),
			...(slurred && { slurred }),
			...(tone && match[5] && { tremolo: true }),
			...(match[6] && { fermata: true })
		});
		position += beats;
	}
	if (metre && lines[0] < (metre.count * 4) / metre.unit - 0.01)
		metre = { ...metre, upbeat: lines[0] };
	const uneven = lines.flatMap((line, index) =>
		metre && !checkMelodyBar(line, metre) ? [index + 1] : []
	);
	const heard = voices.filter((voice) => voice.length);
	return { notes: heard[0] ?? [], voices: heard, ...(metre && { metre }), unknown, uneven };
}
