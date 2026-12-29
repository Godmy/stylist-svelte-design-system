import { afterEach, describe, expect, it, vi } from 'vitest';
import { ManagerColorMelodyPlayer } from '$stylist/color/class/manager/color-melody-player';
import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_KEY_ASSOCIATION } from '$stylist/color/const/record/color-key-association';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveChordTones } from '$stylist/color/function/resolve/chord-tones';
import { resolveKeyColor } from '$stylist/color/function/resolve/key-color';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneFrequency } from '$stylist/color/function/resolve/tone-frequency';
import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';

const syllables = (text: string) =>
	transformTextToSyllables(text)
		.filter((item) => item.step)
		.map((item) => `${item.before}${item.vowel}${item.after}`)
		.join('-');
const steps = (text: string) =>
	transformTextToSyllables(text).flatMap((item) => (item.step ? [item.step] : []));

describe('sound and colour', () => {
	it('tunes A4 to 440 Hz and changes the lightness with the octave', () => {
		expect(resolveToneFrequency({ step: 'violet', octave: 4 })).toBe(440);
		expect(resolveToneFrequency({ step: 'scarlet', octave: 4 })).toBeCloseTo(261.63, 1);
		expect(resolveToneFrequency({ step: 'violet', octave: 3 })).toBe(220);
		expect(resolveToneColor({ step: 'sky', octave: 4 })).toBe(COLOR_SCALE.sky.hex);
		const light = (octave: number) =>
			transformHexToRgb(resolveToneColor({ step: 'sky', octave })).red;
		for (let octave = 1; octave < 7; octave++)
			expect(light(octave + 1)).toBeGreaterThan(light(octave));
	});

	it('gives the scales of table 22', () => {
		expect(
			resolveKeyScale('scarlet')
				.map((step) => COLOR_SCALE[step].note)
				.join(' ')
		).toBe('C D E F G A B');
		expect(
			resolveKeyScale('violet')
				.map((step) => COLOR_SCALE[step].note)
				.join(' ')
		).toBe('A B C♯ D E F♯ G♯');
		// A natural minor key has the notes of its relative major.
		expect([...resolveKeyScale('violet', 'minor')].sort()).toEqual(
			[...resolveKeyScale('scarlet')].sort()
		);
		expect(resolveKeyColor('violet', 'minor')).toBe(resolveKeyColor('scarlet'));
	});

	it('differs by one colour between keys a fifth apart', () => {
		TOKEN_COLOR_KEY.forEach((key, index) => {
			const next = TOKEN_COLOR_KEY[(index + 1) % 12];
			const scale = resolveKeyScale(COLOR_KEY_TONIC[key]);
			const other = resolveKeyScale(COLOR_KEY_TONIC[next]);
			expect(scale.filter((step) => !other.includes(step))).toHaveLength(1);
		});
	});

	it('explains every key colour of Yuryev’s table 27 by the second degree', () => {
		const distance = (first: string, second: string) => {
			const a = transformHexToRgb(first);
			const b = transformHexToRgb(second);
			return Math.hypot(a.red - b.red, a.green - b.green, a.blue - b.blue);
		};
		for (const key of TOKEN_COLOR_KEY) {
			const printed = COLOR_KEY_ASSOCIATION.yuryev[key]!;
			const nearest = [...TOKEN_COLOR_SCALE_STEP].sort(
				(a, b) => distance(COLOR_SCALE[a].hex, printed) - distance(COLOR_SCALE[b].hex, printed)
			);
			const expected = resolveKeyScale(COLOR_KEY_TONIC[key])[1];
			// D-flat is printed between yellow and yellow-green.
			expect(nearest.slice(0, 2)).toContain(expected);
		}
	});

	it('builds the three positions of the chord of frame 78', () => {
		const chord = (inversion: 0 | 1 | 2) =>
			resolveChordTones({ step: 'orange', octave: 4 }, 'major', inversion).map((tone) => tone.step);
		expect(chord(0)).toEqual(['orange', 'green', 'blue']);
		expect(chord(1)).toEqual(['green', 'blue', 'orange']);
		expect(chord(2)).toEqual(['blue', 'orange', 'green']);
		const minor = resolveChordTones({ step: 'purple', octave: 4 }, 'minor');
		expect(minor.map((tone) => tone.step)).toEqual(['purple', 'orange', 'green']);
		expect(minor.map((tone) => tone.octave)).toEqual([4, 5, 5]);
	});
});

describe('alphabet and music', () => {
	it('divides words as frame 97 does', () => {
		expect(syllables('приближений сгораний приемлет лазурная держите')).toBe(
			'при-бли-же-ний-сго-ра-ний-при-ем-лет-ла-зур-на-я-дер-жи-те'
		);
	});

	it('colours vowels, their iotated pairs and weak vowels', () => {
		expect(steps('А я Э У и ы ю ё')).toEqual([
			'yellow',
			'yellow-green',
			'warm-green',
			'purple',
			'sky',
			'blue',
			'violet',
			'pink'
		]);
		// Frame 97: «Не приЕмлет лазУрная тишь».
		expect(steps('Не приЕмлет лазУрная тишь')).toEqual(
			'emerald sky green emerald yellow purple yellow yellow-green sky'.split(' ')
		);
		expect(steps('река')).toEqual(['green', 'yellow']);
		expect(steps('река\u0301')).toEqual(['emerald', 'yellow']);
		expect(steps('Maya jo')).toEqual(['yellow', 'yellow-green', 'pink']);
	});

	it('keeps every character of the text', () => {
		const text = 'Съешь ещё — этих мя́гких булок,\nв VPS 2026!';
		expect(
			transformTextToSyllables(text)
				.map((item) => item.before + item.vowel + item.after)
				.join('')
		).toBe(text);
	});

	it('turns a verse into notes with stress and rests', () => {
		expect(serializeMelodyNotation(transformTextToMelody('МАма, он дОма.'))).toBe(
			'D4[МА]:2 D4[ма] - C4[он] C4[дО]:2 D4[ма]'
		);
		expect(transformTextToMelody('… , !')).toEqual([]);
	});

	it('reads its own notation, flats and H, and reports other words', () => {
		const { notes, unknown } = transformNotationToMelody('C4 Db4:2 - H3:0.5 Cb4 B#4 X9 C4:0');
		expect(serializeMelodyNotation(notes)).toBe('C4 C#4:2 - B3:0.5 B3 C5');
		expect(unknown).toEqual(['X9', 'C4:0']);
	});
});

describe('player', () => {
	afterEach(() => {
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it('leads the light through the notes and falls silent on stop', () => {
		vi.useFakeTimers();
		const oscillators: { frequency: { value: number }; stop: ReturnType<typeof vi.fn> }[] = [];
		const parameter = () => ({
			value: 0,
			setValueAtTime: vi.fn(),
			linearRampToValueAtTime: vi.fn()
		});
		const node = () => ({ connect: vi.fn((target: unknown) => target) });
		vi.stubGlobal(
			'AudioContext',
			class {
				state = 'running';
				currentTime = 0;
				destination = {};
				close = vi.fn();
				createGain = () => ({ ...node(), gain: parameter() });
				createOscillator = () => {
					const voice = { ...node(), frequency: parameter(), start: vi.fn(), stop: vi.fn() };
					oscillators.push(voice);
					return voice;
				};
			}
		);
		const player = new ManagerColorMelodyPlayer();
		const seen: (number | undefined)[] = [];
		const { notes } = transformNotationToMelody('A4 - A5:2');
		player.play([notes], 60, (active) => seen.push(active?.[0]));
		vi.advanceTimersByTime(2000);
		expect(seen).toEqual([0, 1, 2]);
		expect(oscillators.map((voice) => voice.frequency.value)).toEqual([440, 880]);
		vi.advanceTimersByTime(2000);
		expect(seen).toEqual([0, 1, 2, undefined]);

		player.play([notes], 60, (active) => seen.push(active?.[0]));
		player.stop();
		vi.advanceTimersByTime(5000);
		expect(seen).toHaveLength(5);
		// Once scheduled and once cut short.
		expect(oscillators.at(-1)!.stop).toHaveBeenCalledTimes(2);
	});
});
