import { COLOR_INSTRUMENT_VOICE } from '$stylist/color/const/record/color-instrument-voice';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';

/**
 * Schedules one note of an instrument into `target` and returns its sources, so that they can be
 * stopped earlier. Works on the screen and in an `OfflineAudioContext`, that is for a film too.
 */
export function createInstrumentSound(
	context: BaseAudioContext,
	target: AudioNode,
	instrument: Exclude<ColorInstrument, 'tone'>,
	note: {
		readonly frequency: number;
		readonly start: number;
		readonly seconds: number;
		readonly loudness: number;
	}
): readonly AudioScheduledSourceNode[] {
	const voice = COLOR_INSTRUMENT_VOICE[instrument];
	const { frequency, start } = note;
	const seconds = Math.max(note.seconds, 0.05);
	const attack = Math.min(voice.attack, seconds / 2);
	// Low strings and bells ring longer than high ones.
	const fade = voice.decay && voice.decay * Math.min(2.5, (262 / frequency) ** 0.4);
	const end = fade && voice.rings ? start + attack + fade * 5 : start + seconds + voice.release;
	const sources: AudioScheduledSourceNode[] = [];

	const volume = context.createGain();
	volume.gain.setValueAtTime(0, start);
	volume.gain.linearRampToValueAtTime(note.loudness * voice.level, start + attack);
	if (!voice.rings) volume.gain.setTargetAtTime(0, start + seconds, voice.release / 5);
	volume.connect(target);

	let entry: AudioNode = volume;
	if (voice.formants) {
		const mouth = context.createGain();
		for (const [order, formant] of voice.formants.entries()) {
			const resonance = context.createBiquadFilter();
			const share = context.createGain();
			resonance.type = 'bandpass';
			// A soprano opens the mouth wider: the first resonance never falls below the note.
			resonance.frequency.value = Math.max(formant, order ? 0 : frequency);
			resonance.Q.value = 3 + order * 2;
			share.gain.value = 1 / (order + 1);
			mouth.connect(resonance).connect(share).connect(volume);
		}
		entry = mouth;
	} else if (voice.brightness) {
		const bright = context.createBiquadFilter();
		const open = Math.min(frequency * voice.brightness, 9000);
		bright.type = 'lowpass';
		bright.Q.value = 0.5;
		// Counted once per block of samples: a whole orchestra plays at once.
		bright.frequency.automationRate = 'k-rate';
		// The sound opens together with the bow or the breath and closes a little afterwards.
		bright.frequency.setValueAtTime(open * 0.35, start);
		bright.frequency.linearRampToValueAtTime(open, start + attack * 1.6);
		bright.frequency.setTargetAtTime(open * 0.7, start + attack * 1.6, 0.4);
		bright.connect(volume);
		entry = bright;
	}

	const sway = voice.vibrato && seconds > 0.45 ? context.createGain() : undefined;
	if (sway && voice.vibrato) {
		const swing = context.createOscillator();
		swing.frequency.value = 5.3;
		sway.gain.setValueAtTime(0, start + 0.2);
		sway.gain.linearRampToValueAtTime(voice.vibrato, start + 0.7);
		swing.connect(sway);
		sources.push(swing);
	}

	for (const [order, cents] of voice.players.entries()) {
		const seat = context.createStereoPanner();
		const count = voice.players.length;
		seat.pan.value = count > 1 ? (order / (count - 1) - 0.5) * 0.9 : 0;
		seat.connect(entry);
		for (const [ratio, share] of voice.partials) {
			if (frequency * ratio > 14000) continue;
			const source = context.createOscillator();
			const part = context.createGain();
			source.type = voice.wave;
			source.frequency.value = frequency * ratio;
			source.detune.automationRate = 'k-rate';
			source.detune.value = cents;
			part.gain.setValueAtTime(share / count, start);
			// High partials die first: that is how a strike is heard.
			if (fade) part.gain.setTargetAtTime(0, start + attack, fade / Math.sqrt(Math.max(ratio, 1)));
			sway?.connect(source.detune);
			source.connect(part).connect(seat);
			sources.push(source);
		}
	}

	if (voice.breath) {
		const air = context.createBuffer(1, Math.ceil(context.sampleRate / 2), context.sampleRate);
		const wave = air.getChannelData(0);
		for (let at = 0; at < wave.length; at += 1) wave[at] = Math.random() * 2 - 1;
		const noise = context.createBufferSource();
		const pipe = context.createBiquadFilter();
		const share = context.createGain();
		noise.buffer = air;
		noise.loop = true;
		pipe.type = 'bandpass';
		pipe.frequency.value = Math.min(frequency * 2, 9000);
		share.gain.value = voice.breath;
		noise.connect(pipe).connect(share).connect(volume);
		sources.push(noise);
	}

	for (const source of sources) {
		source.start(start);
		source.stop(end);
	}
	return sources;
}
