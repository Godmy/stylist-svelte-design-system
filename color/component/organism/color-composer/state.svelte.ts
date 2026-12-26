import { ManagerColorMelodyPlayer } from '$stylist/color/class/manager/color-melody-player';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Melody of ColorComposer: the notation is its only source, playback follows it. */
export function createColorComposerState(getProps: () => RecipeColorComposer) {
	const props = $derived(getProps());
	const player = new ManagerColorMelodyPlayer();
	let beats = $state(1);
	let active = $state<number>();
	let pressed = $state<ColorTone>();
	const parsed = $derived(transformNotationToMelody(props.notation ?? ''));
	const verse = $derived(transformTextToMelody(props.text ?? ''));
	// While the notes are still those of the verse, they keep its syllables.
	const fromVerse = $derived(
		verse.length > 0 && serializeMelodyNotation(verse) === serializeMelodyNotation(parsed.notes)
	);
	const notes = $derived(fromVerse ? verse : parsed.notes);
	const current = $derived(active === undefined ? pressed : notes[active]?.tone);
	const scale = $derived(props.key ? resolveKeyScale(COLOR_KEY_TONIC[props.key]) : undefined);
	const syllable = $derived(
		fromVerse && active !== undefined && notes[active]?.tone
			? notes.slice(0, active).filter((note) => note.tone).length
			: undefined
	);
	const stop = () => {
		player.stop();
		active = undefined;
	};
	$effect(() => () => player.destroy());
	return {
		get notes() {
			return notes;
		},
		/** Duration of the notes added from the keyboard. */
		get beats() {
			return beats;
		},
		set beats(value) {
			beats = value;
		},
		get unknown() {
			return parsed.unknown;
		},
		get active() {
			return active;
		},
		get current() {
			return current;
		},
		get playing() {
			return active !== undefined;
		},
		get scale() {
			return scale;
		},
		/** Number of the sounding syllable while the melody is the one of the verse. */
		get syllable() {
			return syllable;
		},
		get screen() {
			return current ? resolveToneColor(current) : '#000000';
		},
		stop,
		play() {
			player.play(
				notes,
				Math.min(Math.max(props.tempo || 120, 30), 300),
				(index) => (active = index)
			);
		},
		/** Notation made from the verse. */
		compose() {
			stop();
			return serializeMelodyNotation(verse);
		},
		/** Notation with one more note, or a rest without a tone; the tone sounds at once. */
		append(tone?: ColorTone) {
			stop();
			pressed = tone;
			if (tone) player.sound(tone);
			return serializeMelodyNotation([...parsed.notes, { tone, beats }]);
		},
		/** Notation without the last note. */
		undo() {
			stop();
			return serializeMelodyNotation(parsed.notes.slice(0, -1));
		}
	};
}
export default createColorComposerState;
