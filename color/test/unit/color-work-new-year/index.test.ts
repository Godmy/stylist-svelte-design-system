import { describe, expect, it } from 'vitest';
import { COLOR_WORK_NEW_YEAR } from '$stylist/color/const/record/color-work-new-year';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';

describe('pieces for the New Year', () => {
	it.each(Object.entries(COLOR_WORK_NEW_YEAR))('keeps its bars and voices: %s', (_, work) => {
		const { voices, metre, unknown, uneven } = transformNotationToMelody(work.notation ?? '');
		expect(unknown).toEqual([]);
		expect(uneven).toEqual([]);
		expect(metre?.upbeat).toBeUndefined();
		const lengths = voices.map((voice) => voice.reduce((sum, note) => sum + note.beats, 0));
		expect(voices.length).toBeGreaterThan(1);
		expect(new Set(lengths).size).toBe(1);
	});

	it('strikes twelve before the feast', () => {
		const strokes = transformNotationToMelody(COLOR_WORK_NEW_YEAR.midnight.notation ?? '')
			.voices[1];
		expect(strokes.findIndex((note) => note.chord)).toBe(12);
	});
});
