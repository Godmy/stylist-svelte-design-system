import { ManagerColorMelodyPlayer } from '$stylist/color/class/manager/color-melody-player';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Melody of ColorComposer: the notation is its only source, playback follows it. */
export function createColorComposerState(getProps: () => RecipeColorComposer) {
	const props = $derived(getProps());
	const player = new ManagerColorMelodyPlayer();
	let beats = $state(1);
	let active = $state<number>();
	let pressed = $state<ColorNote>();
	let stacking = $state(false);
	let work = $state('');
	let slurring = $state(false);
	let rests = $state(true);
	let loudness = $state<ColorNote['loudness'] | ''>('');
	const parsed = $derived(transformNotationToMelody(props.notation ?? ''));
	const works = $derived(props.works ?? COLOR_WORK);
	// A verse typed over the example is read by the common rules again.
	const language = $derived(
		props.text && works[work]?.text === props.text ? works[work].language : undefined
	);
	const system = $derived({ author: props.author, octaves: props.octaves });
	const verse = $derived(transformTextToMelody(props.text ?? '', 4, language, rests));
	const fromVerse = $derived(
		verse.length > 0 && serializeMelodyNotation(verse) === serializeMelodyNotation(parsed.notes)
	);
	const notes = $derived(parsed.notes);
	const current = $derived(active === undefined ? pressed : notes[active]);
	const scale = $derived(
		props.key ? resolveKeyScale(COLOR_KEY_TONIC[props.key], props.mode) : undefined
	);
	const tempo = $derived(Math.min(Math.max(props.tempo || 120, 30), 300));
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
		get metre() {
			return parsed.metre;
		},
		/** Numbers of the bar lines that disagree with the metre. */
		get uneven() {
			return parsed.uneven;
		},
		/** Whether the keyboard joins a new note to the last one by a slur. */
		get slurring() {
			return slurring;
		},
		set slurring(value) {
			slurring = value;
		},
		/** Whether punctuation marks of the verse become rests. */
		get rests() {
			return rests;
		},
		set rests(value) {
			rests = value;
		},
		get unknown() {
			return parsed.unknown;
		},
		get active() {
			return active;
		},
		/** Tones that sound now. */
		get current() {
			return current?.tone ? [current.tone, ...(current.chord ?? [])] : [];
		},
		/** Whether the keyboard adds tones to the last chord instead of new notes. */
		get stacking() {
			return stacking;
		},
		set stacking(value) {
			stacking = value;
		},
		/** Loudness of the notes added from the keyboard. */
		get loudness() {
			return loudness;
		},
		set loudness(value) {
			loudness = value;
		},
		get language() {
			return language;
		},
		get system() {
			return system;
		},
		/** Length of the sounding note in seconds; the light of a timbre lasts as long. */
		get seconds() {
			return current ? (current.beats * 60) / tempo : 0;
		},
		get works() {
			return works;
		},
		get work() {
			return works[work];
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
		/** Colours of the sounding tones from the highest to the lowest. */
		get screen() {
			return current ? resolveNoteLayers(current, system).map((layer) => layer.hex) : [];
		},
		stop,
		play() {
			player.play(notes, tempo, (index) => (active = index), props.timbre);
		},
		/** Notation made from the verse. */
		compose() {
			stop();
			return serializeMelodyNotation(verse, parsed.metre && { ...parsed.metre, upbeat: undefined });
		},
		/** Notation in another metre, such as `3/4`, or without bars. */
		measure(value: string) {
			stop();
			const metre = transformNotationToMelody(value).metre;
			const fits =
				metre && (parsed.metre?.upbeat ?? 0) < (metre.count * 4) / metre.unit
					? parsed.metre?.upbeat
					: undefined;
			return serializeMelodyNotation(parsed.notes, metre && { ...metre, upbeat: fits });
		},
		/** Chooses an example and returns what the fields should hold. */
		open(key: string) {
			stop();
			pressed = undefined;
			work = key;
			const chosen = works[key];
			return (
				chosen && {
					text: chosen.text ?? '',
					notation:
						chosen.notation ??
						serializeMelodyNotation(
							transformTextToMelody(chosen.text ?? '', 4, chosen.language, rests)
						),
					tempo: chosen.tempo,
					key: chosen.key ?? ('' as const),
					mode: chosen.mode ?? ('major' as const)
				}
			);
		},
		/** Notation with one more note, chord tone or, without a tone, rest; the tone sounds at once. */
		append(tone?: ColorTone) {
			stop();
			if (tone) player.sound(tone);
			const last = parsed.notes.at(-1);
			if (tone && stacking && last?.tone) {
				const tones = [last.tone, ...(last.chord ?? [])];
				const known = tones.some((item) => item.step === tone.step && item.octave === tone.octave);
				pressed = known ? last : { ...last, chord: [...(last.chord ?? []), tone] };
				return serializeMelodyNotation([...parsed.notes.slice(0, -1), pressed], parsed.metre);
			}
			pressed = { tone, beats, ...(tone && loudness && { loudness }) };
			const before =
				tone && slurring && last?.tone
					? [...parsed.notes.slice(0, -1), { ...last, slurred: true }]
					: parsed.notes;
			return serializeMelodyNotation([...before, pressed], parsed.metre);
		},
		/** Notation without the last note. */
		undo() {
			stop();
			return serializeMelodyNotation(parsed.notes.slice(0, -1), parsed.metre);
		}
	};
}
export default createColorComposerState;
