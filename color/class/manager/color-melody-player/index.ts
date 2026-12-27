import { resolveToneFrequency } from '$stylist/color/function/resolve/tone-frequency';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTimbre } from '$stylist/color/type/alias/color-timbre';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/**
 * Plays colour melodies with the Web Audio API and reports the current note, so that light follows
 * sound. The audio context is created on the first sound: browsers require a user gesture.
 */
export class ManagerColorMelodyPlayer {
	#context?: AudioContext;
	#timer?: ReturnType<typeof setTimeout>;
	#voices = new Set<OscillatorNode>();

	/** Plays one tone at once. */
	sound(tone: ColorTone, seconds = 0.4): void {
		const context = this.#open();
		this.#voice(context, tone, context.currentTime, seconds, 0.25);
	}

	/** Plays the notes in turn; `onnote` gets the index of each one and `undefined` at the end. */
	play(
		notes: readonly ColorNote[],
		tempo: number,
		onnote: (index?: number) => void,
		timbre: ColorTimbre = 'steady'
	): void {
		this.stop();
		const context = this.#open();
		const next = (index: number) => {
			const note = notes[index];
			if (!note) {
				this.#timer = undefined;
				onnote(undefined);
				return;
			}
			const seconds = (note.beats * 60) / tempo;
			const tones = note.tone ? [note.tone, ...(note.chord ?? [])] : [];
			// The sum of the voices stays below the clipping level.
			const count = Math.max(tones.length, 1);
			const loudness =
				note.loudness === 'ff'
					? Math.min(0.45, 0.95 / count)
					: Math.min(0.25, 0.8 / count) * (note.loudness === 'p' ? 0.4 : 1);
			for (const tone of tones)
				this.#voice(context, tone, context.currentTime, seconds, loudness, timbre);
			onnote(index);
			this.#timer = setTimeout(() => next(index + 1), seconds * 1000);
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
	}

	#open(): AudioContext {
		this.#context ??= new AudioContext();
		if (this.#context.state === 'suspended') void this.#context.resume();
		return this.#context;
	}

	#voice(
		context: AudioContext,
		tone: ColorTone,
		start: number,
		seconds: number,
		loudness: number,
		timbre: ColorTimbre = 'steady'
	): void {
		const voice = context.createOscillator();
		const volume = context.createGain();
		voice.type = 'triangle';
		voice.frequency.value = resolveToneFrequency(tone);
		const end = start + Math.max(seconds, 0.05);
		// Short fades keep the edges of the note from clicking.
		volume.gain.setValueAtTime(0, start);
		if (timbre === 'impulse') {
			volume.gain.linearRampToValueAtTime(loudness, start + (end - start) * 0.45);
		} else if (timbre === 'strike') {
			volume.gain.linearRampToValueAtTime(loudness, start + 0.006);
			volume.gain.linearRampToValueAtTime(loudness * 0.25, start + (end - start) * 0.4);
		} else {
			volume.gain.linearRampToValueAtTime(loudness, start + 0.02);
			volume.gain.setValueAtTime(loudness, start + Math.max(seconds - 0.08, 0.03));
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
