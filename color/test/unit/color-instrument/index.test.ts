import { afterEach, describe, expect, it, vi } from 'vitest';
import { ManagerColorMelodyPlayer } from '$stylist/color/class/manager/color-melody-player';
import { resolveVoiceInstruments } from '$stylist/color/function/resolve/voice-instruments';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';

/** Audio device that remembers the oscillators and does nothing else. */
const stub = () => {
	const oscillators: { type: string; start: ReturnType<typeof vi.fn> }[] = [];
	const parameter = () => ({
		value: 0,
		setValueAtTime: vi.fn(),
		linearRampToValueAtTime: vi.fn(),
		setTargetAtTime: vi.fn()
	});
	const node = () => ({
		connect: (target: unknown) => target,
		gain: parameter(),
		frequency: parameter(),
		detune: parameter(),
		pan: parameter(),
		Q: parameter(),
		threshold: parameter(),
		ratio: parameter(),
		start: vi.fn(),
		stop: vi.fn()
	});
	vi.stubGlobal(
		'AudioContext',
		class {
			state = 'running';
			currentTime = 0;
			sampleRate = 100;
			destination = {};
			close = vi.fn();
			createGain = node;
			createBiquadFilter = node;
			createStereoPanner = node;
			createDynamicsCompressor = node;
			createConvolver = node;
			createBufferSource = node;
			createBuffer = (_: number, length: number) => ({
				getChannelData: () => new Float32Array(length)
			});
			createOscillator = () => {
				const voice = { ...node(), type: 'sine' };
				oscillators.push(voice);
				return voice;
			};
		}
	);
	return oscillators;
};

afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe('instruments', () => {
	it('gives the last list to the voices after it and keeps an empty one silent', () => {
		expect(resolveVoiceInstruments([], 0)).toEqual(['tone']);
		expect(resolveVoiceInstruments([['harp'], []], 0)).toEqual(['harp']);
		expect(resolveVoiceInstruments([['harp'], []], 3)).toEqual([]);
	});

	it('changes the instruments while the melody sounds', () => {
		vi.useFakeTimers();
		const oscillators = stub();
		let instruments: readonly ColorInstrument[] = ['harp'];
		const { voices } = transformNotationToMelody('A4 A4 A4');
		new ManagerColorMelodyPlayer().play(voices, 60, vi.fn(), 'steady', () => instruments);
		const harp = oscillators.length;
		expect(oscillators.every((voice) => voice.type === 'triangle')).toBe(true);
		instruments = [];
		vi.advanceTimersByTime(1000);
		expect(oscillators).toHaveLength(harp);
		instruments = ['brass'];
		vi.advanceTimersByTime(1000);
		expect(oscillators.slice(harp).some((voice) => voice.type === 'sawtooth')).toBe(true);
	});

	it('starts every note by one clock', () => {
		vi.useFakeTimers();
		const oscillators = stub();
		const { voices } = transformNotationToMelody('A4:0.5 A4:0.25 A4');
		new ManagerColorMelodyPlayer().play(voices, 60, vi.fn());
		vi.advanceTimersByTime(2000);
		const starts = oscillators.map((voice) => voice.start.mock.calls[0][0] as number);
		expect(starts.map((start) => Math.round((start - starts[0]) * 100) / 100)).toEqual([
			0, 0.5, 0.75
		]);
	});
});
