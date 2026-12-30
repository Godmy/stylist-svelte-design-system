import { createHallEcho } from '$stylist/color/function/create/hall-echo';
import { createInstrumentSound } from '$stylist/color/function/create/instrument-sound';
import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { createScoreSounds } from '$stylist/color/function/create/score-sounds';
import { resolveToneFrequency } from '$stylist/color/function/resolve/tone-frequency';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTimbre } from '$stylist/color/type/alias/color-timbre';
import type { ColorScoreSound } from '$stylist/color/type/object/color-score-sound';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/**
 * Plays colour melodies with the Web Audio API and reports the current notes, so that light follows
 * sound. The audio context is created on the first sound: browsers require a user gesture.
 */
export class ManagerColorMelodyPlayer {
	#context?: AudioContext;
	#timer?: ReturnType<typeof setTimeout>;
	#voices = new Set<AudioScheduledSourceNode>();
	#hall?: AudioNode;

	/** Plays one tone at once. */
	sound(tone: ColorTone, seconds = 0.4, instruments: readonly ColorInstrument[] = ['tone']): void {
		const context = this.#open();
		this.#perform(context, instruments, tone, context.currentTime, seconds, 0.25);
	}

	/**
	 * Plays voices together; `onnote` gets the index of the sounding note in every voice whenever one
	 * of them changes, and `undefined` at the end. The instruments of a voice are asked for before
	 * every note, so they may change while the melody sounds.
	 */
	play(
		voices: readonly (readonly ColorNote[])[],
		tempo: number,
		onnote: (notes?: readonly number[]) => void,
		timbre: ColorTimbre = 'steady',
		instrumentsOf: (voice: number) => readonly ColorInstrument[] = () => ['tone']
	): void {
		this.stop();
		const context = this.#open();
		const slices = createScoreSlices(voices);
		const sounds = createScoreSounds(voices);
		// Sounds follow the audio clock from one origin: delays of the timer do not add up.
		const lead = 0.06;
		const origin = context.currentTime + lead;
		const began = Date.now();
		const next = (index: number) => {
			const slice = slices[index];
			if (!slice) {
				this.#timer = undefined;
				onnote(undefined);
				return;
			}
			for (const sound of sounds) {
				if (sound.slice !== index) continue;
				// The sum of the voices stays below the clipping level.
				const loudness =
					sound.loudness === 'ff'
						? Math.min(0.45, 0.95 / sound.crowd)
						: Math.min(0.25, 0.8 / sound.crowd) * (sound.loudness === 'p' ? 0.4 : 1);
				const seconds = (sound.length * 60) / tempo;
				const start = Math.max(origin + (slice.time * 60) / tempo, context.currentTime);
				this.#perform(
					context,
					instrumentsOf(sound.voice),
					sound.tone,
					start,
					seconds,
					loudness,
					timbre,
					sound
				);
			}
			onnote(slice.notes);
			const due = began + ((slice.time + slice.length) * 60000) / tempo;
			this.#timer = setTimeout(() => next(index + 1), Math.max(due - Date.now(), 0));
		};
		next(0);
	}

	/** Silences everything that sounds and cancels the rest of the melody. */
	stop(): void {
		clearTimeout(this.#timer);
		this.#timer = undefined;
		for (const voice of this.#voices) voice.stop();
		this.#voices.clear();
	}

	/** Stops the sound and releases the audio device. */
	destroy(): void {
		this.stop();
		void this.#context?.close();
		this.#context = undefined;
		this.#hall = undefined;
	}

	#open(): AudioContext {
		this.#context ??= new AudioContext();
		if (this.#context.state === 'suspended') void this.#context.resume();
		return this.#context;
	}

	/** Instruments play in a hall: a part of the sound returns as an echo, loud chords are softened. */
	#stage(context: AudioContext): AudioNode {
		if (this.#hall) return this.#hall;
		const hall = context.createGain();
		const softener = context.createDynamicsCompressor();
		const walls = context.createConvolver();
		const far = context.createGain();
		walls.buffer = createHallEcho(context);
		far.gain.value = 0.4;
		softener.threshold.value = -12;
		softener.ratio.value = 6;
		hall.connect(softener).connect(context.destination);
		hall.connect(walls).connect(far).connect(softener);
		this.#hall = hall;
		return hall;
	}

	#perform(
		context: AudioContext,
		instruments: readonly ColorInstrument[],
		tone: ColorTone,
		start: number,
		seconds: number,
		loudness: number,
		timbre: ColorTimbre = 'steady',
		link?: Pick<ColorScoreSound, 'joined' | 'joins' | 'turn'>
	): void {
		// Instruments in unison share the loudness of the voice.
		const share = loudness / Math.sqrt(instruments.length || 1);
		for (const instrument of instruments) {
			if (instrument === 'tone') {
				this.#voice(context, tone, start, seconds, share, timbre, link);
				continue;
			}
			// A tremolo is about seven strokes a second for each of its two sides.
			const count = link?.turn === undefined ? 1 : Math.max(2 * Math.round(seconds / 0.14), 2);
			for (let index = link?.turn ?? 0; index < count; index += link?.turn === undefined ? 1 : 2) {
				const sources = createInstrumentSound(context, this.#stage(context), instrument, {
					frequency: resolveToneFrequency(tone),
					start: start + (index * seconds) / count,
					seconds: seconds / count,
					loudness: share
				});
				for (const source of sources) {
					source.onended = () => this.#voices.delete(source);
					this.#voices.add(source);
				}
			}
		}
	}

	#voice(
		context: AudioContext,
		tone: ColorTone,
		start: number,
		seconds: number,
		loudness: number,
		timbre: ColorTimbre = 'steady',
		link?: Pick<ColorScoreSound, 'joined' | 'joins' | 'turn'>
	): void {
		const voice = context.createOscillator();
		const volume = context.createGain();
		voice.type = 'triangle';
		voice.frequency.value = resolveToneFrequency(tone);
		const long = Math.max(seconds, 0.05);
		// Under a slur a note fades while the next one begins, so the sound does not break.
		const legato = !!link?.joins && link.turn === undefined;
		const end = start + long + (legato ? 0.05 : 0);
		// Short fades keep the edges of the note from clicking.
		volume.gain.setValueAtTime(0, start);
		if (link?.turn !== undefined) {
			// About seven strokes a second for each of the two sides of a tremolo.
			const count = Math.max(2 * Math.round(long / 0.14), 2);
			const step = long / count;
			for (let index = 0; index < count; index += 1) {
				const level = index % 2 === link.turn ? loudness : loudness * 0.08;
				const from = start + index * step;
				volume.gain.linearRampToValueAtTime(level, from + step * 0.2);
				volume.gain.setValueAtTime(level, from + step * 0.85);
			}
		} else if (timbre === 'impulse') {
			volume.gain.linearRampToValueAtTime(loudness, start + (end - start) * 0.45);
		} else if (timbre === 'strike') {
			volume.gain.linearRampToValueAtTime(loudness, start + 0.006);
			volume.gain.linearRampToValueAtTime(loudness * 0.25, start + (end - start) * 0.4);
		} else {
			volume.gain.linearRampToValueAtTime(loudness, start + (link?.joined ? 0.05 : 0.02));
			volume.gain.setValueAtTime(
				loudness,
				legato ? start + long : start + Math.max(long - 0.08, 0.03)
			);
		}
		volume.gain.linearRampToValueAtTime(0, end);
		if (timbre === 'vibration') this.#tremble(context, voice, start, end);
		voice.connect(volume).connect(context.destination);
		voice.onended = () => this.#voices.delete(voice);
		this.#voices.add(voice);
		voice.start(start);
		voice.stop(end + 0.02);
	}

	/** Vibrato: the pitch swings around the note like that of a bowed string. */
	#tremble(context: AudioContext, voice: OscillatorNode, start: number, end: number): void {
		const swing = context.createOscillator();
		const depth = context.createGain();
		swing.frequency.value = 5.5;
		depth.gain.value = voice.frequency.value * 0.008;
		swing.connect(depth).connect(voice.frequency);
		swing.onended = () => this.#voices.delete(swing);
		this.#voices.add(swing);
		swing.start(start);
		swing.stop(end + 0.02);
	}
}
