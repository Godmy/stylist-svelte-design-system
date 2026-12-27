import { describe, expect, it } from 'vitest';
import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { createAccidentalShape } from '$stylist/color/function/create/accidental-shape';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { mergeColorOptical } from '$stylist/color/function/merge/color-optical';
import { resolveChordTones } from '$stylist/color/function/resolve/chord-tones';
import { resolveColorCombinations } from '$stylist/color/function/resolve/color-combinations';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { resolveGrayShare } from '$stylist/color/function/resolve/gray-share';
import { resolveKeyColor } from '$stylist/color/function/resolve/key-color';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import { resolveLetterColor } from '$stylist/color/function/resolve/letter-color';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { resolveRelativeTonic } from '$stylist/color/function/resolve/relative-tonic';
import { resolveStepKey } from '$stylist/color/function/resolve/step-key';
import { resolveStepName } from '$stylist/color/function/resolve/step-name';
import { resolveToneAccidental } from '$stylist/color/function/resolve/tone-accidental';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformHexToChromaticity } from '$stylist/color/function/transform/hex-to-chromaticity';
import { transformHexToOklch } from '$stylist/color/function/transform/hex-to-oklch';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformOklchToHex } from '$stylist/color/function/transform/oklch-to-hex';
import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';
import { transformTranslationToLines } from '$stylist/color/function/transform/translation-to-lines';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

const shapes = (root: ColorScaleStep, mode: ColorMode = 'major') =>
	resolveChordTones({ step: root, octave: 4 }, mode).map((tone) =>
		resolveToneAccidental(tone.step, root, mode)
	);

describe('chords and keys', () => {
	// Read from the pictures of frames 78 and 79 and of table 26.
	it.each<[ColorScaleStep, ColorMode, string]>([
		['scarlet', 'major', 'natural natural natural'],
		['orange', 'major', 'flat natural flat'],
		['yellow-green', 'major', 'flat natural flat'],
		['yellow', 'major', 'natural sharp natural'],
		['pink', 'major', 'natural sharp sharp'],
		['emerald', 'major', 'both both both'],
		['violet', 'minor', 'natural natural natural'],
		['orange', 'minor', 'sharp natural sharp'],
		['scarlet', 'minor', 'natural flat natural']
	])('shapes of %s %s', (root, mode, expected) => {
		expect(shapes(root, mode).join(' ')).toBe(expected);
	});

	it('gives a minor key the colour of its relative major, as table 26 does', () => {
		for (const key of TOKEN_COLOR_KEY) {
			const tonic = COLOR_KEY_TONIC[key];
			const minor = resolveRelativeTonic(tonic, 'major');
			expect(resolveKeyColor(minor, 'minor')).toBe(resolveKeyColor(tonic));
			expect(resolveRelativeTonic(minor, 'minor')).toBe(tonic);
			expect(resolveStepKey(tonic)).toBe(key);
			expect([...resolveKeyScale(minor, 'minor')].sort()).toEqual(
				[...resolveKeyScale(tonic)].sort()
			);
		}
	});

	it('spells flats and draws closed shapes inside the radius', () => {
		expect(resolveStepName('purple', 'flat')).toBe('B♭');
		expect(resolveStepName('purple')).toBe('A♯');
		expect(resolveStepName('yellow', 'flat')).toBe('D');
		for (const accidental of ['natural', 'sharp', 'flat', 'both'] as const) {
			const path = createAccidentalShape(accidental, 10);
			expect(path).toMatch(/^M.*Z$/);
			expect(Math.max(...(path.match(/-?\d+\.?\d*/g) ?? []).map(Number))).toBeLessThanOrEqual(10);
		}
	});
});

describe('mixing', () => {
	it('fades every pair to nearly gray and keeps equal looks equal', () => {
		for (const step of TOKEN_COLOR_SCALE_STEP.slice(0, 6)) {
			const first = COLOR_SCALE[step].hex;
			const second = COLOR_SCALE[resolveColorComplement(step)].hex;
			const share = resolveGrayShare(first, second);
			const chroma = (hex: string) => transformHexToOklch(hex).chroma;
			const mixture = chroma(mergeColorOptical([first, second], [share, 1 - share]));
			expect(share).toBeGreaterThan(0);
			expect(share).toBeLessThan(1);
			expect(mixture).toBeLessThan(Math.min(chroma(first), chroma(second)) * 0.6);
		}
		expect(mergeColorOptical(['#ff0000', '#ff0000'])).toBe('#ff0000');
		expect(mergeColorOptical(['#ffffff', '#000000'])).toBe('#bcbcbc');
	});

	it('converts to the graph and to OKLCH and back', () => {
		const white = transformHexToChromaticity('#ffffff');
		expect(white.x).toBeCloseTo(0.3127, 3);
		expect(white.y).toBeCloseTo(0.329, 3);
		const red = transformHexToChromaticity('#ff0000');
		expect(red.x).toBeCloseTo(0.64, 2);
		for (const step of TOKEN_COLOR_SCALE_STEP) {
			const { hex } = COLOR_SCALE[step];
			expect(transformOklchToHex(transformHexToOklch(hex))).toBe(hex);
		}
		expect(transformOklchToHex({ lightness: 0.5, chroma: 0.5, hue: 0 })).toBeUndefined();
	});

	it('groups what goes with a colour', () => {
		const groups = Object.fromEntries(
			resolveColorCombinations('scarlet').map(({ rule, colors }) => [
				rule,
				colors.map((color) => color.step).join(' ')
			])
		);
		expect(groups.complement).toBe('scarlet emerald');
		expect(groups.fifth).toBe('green scarlet sky');
		expect(groups.major).toBe('scarlet warm-green sky');
		expect(groups.minor).toBe('scarlet yellow-green sky');
	});
});

describe('systems and writing', () => {
	it('colours by another author and by warmth', () => {
		expect(resolveToneColor({ step: 'scarlet', octave: 4 }, { author: 'scriabin' })).toBe(
			'#dd3c30'
		);
		expect(resolveToneColor({ step: 'orange', octave: 4 }, { author: 'newton' })).toBe(
			COLOR_SCALE.gray.hex
		);
		const warm = (octave: number) =>
			resolveToneColor({ step: 'green', octave }, { octaves: 'warm-cold' });
		expect([2, 4, 6].map(warm)).toEqual(['#83af40', '#67bd45', '#02ad4c']);
		expect(warm(1)).toBe(warm(2));
		expect(warm(7)).toBe(warm(6));
	});

	it('reads, writes and shows loudness', () => {
		const notation = 'C4[ла]:2~p D4~ff E4';
		const { notes, unknown } = transformNotationToMelody(notation);
		expect(unknown).toEqual([]);
		expect(serializeMelodyNotation(notes)).toBe(notation);
		const plain = resolveNoteLayers({ ...notes[0], loudness: undefined })[0].hex;
		expect(resolveNoteLayers(notes[0])[0].hex).not.toBe(plain);
		expect(transformNotationToMelody('C4~mf').unknown).toEqual(['C4~mf']);
	});

	it('finds letters of the authors', () => {
		expect(resolveLetterColor('A', 'rimbaud')).toBe(COLOR_SCALE.black.hex);
		expect(resolveLetterColor('О', 'bely')).toBe(COLOR_SCALE.scarlet.hex);
		expect(resolveLetterColor('ъ', 'bely')).toBeUndefined();
	});

	it('knows weak vowels only where the stress is known', () => {
		const weak = (text: string) =>
			transformTextToSyllables(text).flatMap((item) => (item.step ? [item.weak] : []));
		expect(weak('водА')).toEqual([true, false]);
		expect(weak('вода')).toEqual([false, false]);
		expect(weak('дом')).toEqual([false]);
	});

	it('lays the colours of a line under its translation', () => {
		const lines = transformTranslationToLines('дом\nводА', 'house');
		expect(lines).toHaveLength(2);
		expect(lines[0]).toMatchObject({ original: 'дом', text: 'house' });
		expect(lines[1].text).toBe('');
		expect(lines[1].blocks.map((block) => block.stressed)).toEqual([false, true]);
	});

	it('places notes in columns', () => {
		const { notes } = transformNotationToMelody('C4 C4+G4:0.5 -:2');
		const layout = createMelodyColumns(notes);
		expect(layout.columns.map((column) => column.start)).toEqual([0, 1, 1.75]);
		expect([layout.low, layout.high, layout.beats]).toEqual([47, 56, 3.75]);
		expect(createMelodyColumns([]).beats).toBe(0);
	});
});
