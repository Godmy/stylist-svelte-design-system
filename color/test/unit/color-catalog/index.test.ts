import { describe, expect, it } from 'vitest';
import { COLOR_CATALOG } from '$stylist/color/const/record/color-catalog';
import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';

const read = (notation = '') => transformNotationToMelody(notation);

describe('catalogues of our pieces', () => {
	it.each(Object.values(COLOR_CATALOG).flatMap((works) => Object.entries(works)))(
		'keeps its bars and voices: %s',
		(_, work) => {
			const { voices, metre, unknown, uneven } = read(work.notation);
			expect(unknown).toEqual([]);
			expect(uneven).toEqual([]);
			expect(metre?.upbeat).toBeUndefined();
			expect(voices.length).toBeGreaterThan(1);
			const [first, ...others] = voices.map((voice) =>
				voice.reduce((sum, note) => sum + note.beats, 0)
			);
			for (const length of others) expect(length).toBeCloseTo(first, 6);
		}
	);

	it('strikes twelve before the feast', () => {
		const strokes = read(COLOR_CATALOG.winter.midnight.notation).voices[1];
		expect(strokes.findIndex((note) => note.chord)).toBe(12);
	});

	it('gathers speed and never slows down before the stop', () => {
		const strokes = read(COLOR_CATALOG.discovery.train.notation).voices[1].slice(0, -1);
		expect(strokes[0].beats).toBe(1);
		expect(strokes.at(-1)?.beats).toBe(0.25);
		expect(strokes.every((note, index) => !index || note.beats <= strokes[index - 1].beats)).toBe(
			true
		);
	});

	it('cuts the train into slices that a voice does not blur', () => {
		const slices = createScoreSlices(read(COLOR_CATALOG.discovery.train.notation).voices);
		expect(slices.every((slice) => slice.beats > 0.05)).toBe(true);
	});
});
