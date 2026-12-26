import { resolveToneFrequency } from '$stylist/color/function/resolve/tone-frequency';
import type { ColorNote } from '$stylist/color/type/object/color-note';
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
	play(notes: readonly ColorNote[], tempo: number, onnote: (index?: number) => void): void {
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
			const loudness = Math.min(0.25, 0.8 / Math.max(tones.length, 1));
			for (const tone of tones) this.#voice(context, tone, context.currentTime, seconds, loudness);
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
		loudness: number
	): void {
		const voice = context.createOscillator();
		const volume = context.createGain();
		voice.type = 'triangle';
		voice.frequency.value = resolveToneFrequency(tone);
		// Short fades keep the edges of the note from clicking.
		volume.gain.setValueAtTime(0, start);
		volume.gain.linearRampToValueAtTime(loudness, start + 0.02);
		volume.gain.setValueAtTime(loudness, start + Math.max(seconds - 0.08, 0.03));
		volume.gain.linearRampToValueAtTime(0, start + Math.max(seconds, 0.05));
		voice.connect(volume).connect(context.destination);
		voice.onended = () => this.#voices.delete(voice);
		this.#voices.add(voice);
		voice.start(start);
		voice.stop(start + Math.max(seconds, 0.05) + 0.02);
	}
}
