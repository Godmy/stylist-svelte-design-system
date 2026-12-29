import { describe, expect, it } from 'vitest';
import { COLOR_SCORE_SAMPLE } from '$stylist/color/const/value/color-score-sample';
import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { createScoreSounds } from '$stylist/color/function/create/score-sounds';
import { resolveActiveSpan } from '$stylist/color/function/resolve/active-span';
import { createScoreLayout } from '$stylist/color/function/create/score-layout';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { resolveScoreLayers } from '$stylist/color/function/resolve/score-layers';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';

const voicesOf = (notation: string) => transformNotationToMelody(notation).voices;

describe('score of several voices', () => {
	it('reads and writes voices, tremolo and fermatas', () => {
		const { voices, notes, metre, unknown, uneven } = transformNotationToMelody(COLOR_SCORE_SAMPLE);
		expect(unknown).toEqual([]);
		expect(uneven).toEqual([]);
		expect(voices).toHaveLength(2);
		expect(notes).toBe(voices[0]);
		expect(voices[1][0]).toMatchObject({ beats: 4, tremolo: true });
		expect(voices[1].at(-1)).toMatchObject({ beats: 4, fermata: true });
		expect(serializeMelodyNotation(voices[0], metre, voices.slice(1))).toBe(
			`${COLOR_SCORE_SAMPLE.replace(' //', ' | //')} |`
		);
		expect(serializeMelodyNotation(voicesOf('(C4:2*^~p D4^)')[0])).toBe('(C4:2*^~p D4^)');
	});

	it('counts wrong bar lines through all the voices and drops empty ones', () => {
		expect(transformNotationToMelody('2/4 C4:2 | D4:2 // C4 | D4').uneven).toEqual([2]);
		expect(transformNotationToMelody('3/4 C4 | D4:3 | // C3 | D3:3 |')).toMatchObject({
			metre: { upbeat: 1 },
			uneven: []
		});
		expect(voicesOf('C4 // // D4 //')).toHaveLength(2);
		expect(transformNotationToMelody('').notes).toEqual([]);
	});

	it('cuts time where any voice changes and stops it at a fermata', () => {
		const slices = createScoreSlices(voicesOf('C5 D5:2 E5^ // C4:2 D4:2^ // C3'));
		expect(slices.map((slice) => slice.notes)).toEqual([
			[0, 0, 0],
			[1, 0, -1],
			[1, 1, -1],
			[2, 1, -1]
		]);
		expect(slices.map((slice) => slice.length)).toEqual([1, 1, 1, 2]);
		// Triplets do not leave slivers.
		expect(createScoreSlices(voicesOf('C5:0.333 D5:0.333 E5:0.334 // C4'))).toHaveLength(3);
		expect(createScoreSlices(voicesOf('C5:0.333 D5:0.333 E5:0.333 F5 // C4 D4'))).toHaveLength(4);
	});

	it('holds a low note, ties equal tones and numbers the sides of a tremolo', () => {
		const sounds = createScoreSounds(voicesOf('(C5+E5 C5) D5^ // C4:3 // E3+G3:2*'));
		const rows = sounds.map(({ tone, slice, length, turn }) => [
			resolveToneName(tone),
			slice,
			length,
			turn
		]);
		expect(rows).toEqual([
			['C5', 0, 2, undefined],
			['E5', 0, 1, undefined],
			['D5', 2, 1.5, undefined],
			['C4', 0, 3.5, undefined],
			['E3', 0, 2, 0],
			['G3', 0, 2, 1]
		]);
		expect(sounds[0].crowd).toBe(5);
		expect(
			createScoreSounds(voicesOf('(C4 D4)')).map((sound) => [sound.joined, sound.joins])
		).toEqual([
			[false, true],
			[true, false]
		]);
	});

	it('finds what sounds together', () => {
		const voices = voicesOf('C5 D5 // F4:2');
		expect(resolveActiveSpan(createScoreLayout(voices).voices, [1, 0])).toEqual({
			start: 1,
			beats: 1
		});
		expect(resolveActiveSpan(createScoreLayout(voices).voices)).toBeUndefined();
		expect(resolveScoreLayers(voices, [1, 0]).map((layer) => layer.name)).toEqual(['D5', 'F4']);
	});

	it('stripes a tremolo with the colour of its neighbour', () => {
		const [high, low] = resolveNoteLayers(voicesOf('C4+G4*')[0][0]);
		expect([high.stripe, low.stripe]).toEqual([low.hex, high.hex]);
		expect(resolveNoteLayers(voicesOf('C4')[0][0])[0].stripe).toBeUndefined();
	});
});
