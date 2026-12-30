import { ManagerColorMelodyPlayer } from '$stylist/color/class/manager/color-melody-player';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { resolveScoreLayers } from '$stylist/color/function/resolve/score-layers';
import { resolveVoiceInstruments } from '$stylist/color/function/resolve/voice-instruments';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Melody of ColorComposer: the notation is its only source, playback follows it. */
export function createColorComposerState(getProps: () => RecipeColorComposer) {
	const props = $derived(getProps());
	const player = new ManagerColorMelodyPlayer();
	let beats = $state(1);
	let active = $state<readonly number[]>();
	/** Notes shown by the light; it changes less often than the sound when notes are very short. */
	let lit = $state<readonly number[]>();
	let voice = $state(0);
	let tremolo = $state(false);
	let fermata = $state(false);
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
		verse.length > 0 &&
			parsed.voices.length < 2 &&
			serializeMelodyNotation(verse) === serializeMelodyNotation(parsed.notes)
	);
	const notes = $derived(parsed.notes);
	const voices = $derived(parsed.voices);
	const slices = $derived(createScoreSlices(voices));
	/** The chosen voice; a new one goes under the others. */
	const chosen = $derived(Math.min(voice, voices.length));
	const row = $derived(voices[chosen] ?? []);
	const scale = $derived(
		props.key ? resolveKeyScale(COLOR_KEY_TONIC[props.key], props.mode) : undefined
	);
	const tempo = $derived(Math.min(Math.max(props.tempo || 120, 30), 300));
	const syllable = $derived(
		fromVerse && active && notes[active[0]]?.tone
			? notes.slice(0, active[0]).filter((note) => note.tone).length
			: undefined
	);
	const instrumentsOf = (index: number) => resolveVoiceInstruments(props.instruments ?? [], index);
	const stop = () => {
		player.stop();
		active = undefined;
		clearTimeout(timer);
		lit = undefined;
	};
	let timer: ReturnType<typeof setTimeout> | undefined;
	let changed = 0;
	/** Light changes at most six times a second: that is three flashes, the limit of safety. */
	const light = (next?: readonly number[]) => {
		clearTimeout(timer);
		const wait = changed + 170 - Date.now();
		if (next && wait > 0) {
			timer = setTimeout(() => light(next), wait);
			return;
		}
		changed = Date.now();
		lit = next;
	};
	/** Notation in which the chosen voice is replaced. */
	const write = (next: readonly ColorNote[]) => {
		const all = [...voices];
		all[chosen] = next;
		return serializeMelodyNotation(all[0], parsed.metre, all.slice(1));
	};
	$effect(() => () => {
		clearTimeout(timer);
		player.destroy();
	});
	return {
		get notes() {
			return notes;
		},
		/** Voices under the first one. */
		get lower() {
			return voices.slice(1);
		},
		get voices() {
			return voices;
		},
		/** Voice that the keyboard writes to. */
		get voice() {
			return chosen;
		},
		set voice(value) {
			voice = value;
		},
		/** Whether the chosen voice has notes to undo. */
		get filled() {
			return row.length > 0;
		},
		get tremolo() {
			return tremolo;
		},
		set tremolo(value) {
			tremolo = value;
		},
		get fermata() {
			return fermata;
		},
		set fermata(value) {
			fermata = value;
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
		get lit() {
			return lit;
		},
		/** Tones that sound now. */
		get current() {
			const sounding = active ? active.map((note, index) => voices[index]?.[note]) : [pressed];
			return sounding.flatMap((note) => (note?.tone ? [note.tone, ...(note.chord ?? [])] : []));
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
		/** Seconds until the sound changes; the light of a timbre lasts as long. */
		get seconds() {
			const slice = slices.find((item) =>
				item.notes.every((note, index) => note === (lit?.[index] ?? -2))
			);
			return ((slice?.length ?? 0) * 60) / tempo;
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
			if (active) return resolveScoreLayers(voices, lit ?? [], system);
			return pressed ? resolveNoteLayers(pressed, system) : [];
		},
		stop,
		play() {
			player.play(
				voices,
				tempo,
				(next) => {
					active = next;
					light(next);
				},
				props.timbre,
				instrumentsOf
			);
		},
		/** Lets an instrument be heard; during the melody it is heard in the melody. */
		preview(instrument: ColorInstrument) {
			if (!active) player.sound(notes[0]?.tone ?? { step: 'violet', octave: 4 }, 1, [instrument]);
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
			return serializeMelodyNotation(
				parsed.notes,
				metre && { ...metre, upbeat: fits },
				voices.slice(1)
			);
		},
		/** Chooses an example and returns what the fields should hold. */
		open(key: string) {
			stop();
			pressed = undefined;
			voice = 0;
			work = key;
			const item = works[key];
			return (
				item && {
					text: item.text ?? '',
					notation:
						item.notation ??
						serializeMelodyNotation(
							transformTextToMelody(item.text ?? '', 4, item.language, rests)
						),
					tempo: item.tempo,
					key: item.key ?? ('' as const),
					mode: item.mode ?? ('major' as const),
					instruments: item.instruments
				}
			);
		},
		/** Notation with one more note, chord tone or, without a tone, rest; the tone sounds at once. */
		append(tone?: ColorTone) {
			stop();
			if (tone) player.sound(tone, 0.4, instrumentsOf(chosen));
			const last = row.at(-1);
			if (tone && stacking && last?.tone) {
				const tones = [last.tone, ...(last.chord ?? [])];
				const known = tones.some((item) => item.step === tone.step && item.octave === tone.octave);
				pressed = known ? last : { ...last, chord: [...(last.chord ?? []), tone] };
				return write([...row.slice(0, -1), pressed]);
			}
			pressed = {
				tone,
				beats,
				...(tone && loudness && { loudness }),
				...(tone && tremolo && { tremolo }),
				...(fermata && { fermata })
			};
			const before =
				tone && slurring && last?.tone ? [...row.slice(0, -1), { ...last, slurred: true }] : row;
			return write([...before, pressed]);
		},
		/** Notation without the last note of the chosen voice. */
		undo() {
			stop();
			return write(row.slice(0, -1));
		}
	};
}
export default createColorComposerState;
