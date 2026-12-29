import { describe, expect, it } from 'vitest';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { createMelodyBars } from '$stylist/color/function/create/melody-bars';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { createVerseLines } from '$stylist/color/function/create/verse-lines';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveNoteValue } from '$stylist/color/function/resolve/note-value';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';

describe('rhythm', () => {
	it.each(Object.entries(COLOR_WORK).filter(([, work]) => work.notation))(
		'has bars that agree with the metre: %s',
		(_, work) => {
			const { metre, unknown, uneven } = transformNotationToMelody(work.notation ?? '');
			expect(metre).toMatchObject({ count: 4, unit: 4 });
			expect(unknown).toEqual([]);
			expect(uneven).toEqual([]);
		}
	);

	it('reads and writes metre, upbeat and slurs', () => {
		const notation = '3/4 C4 | (D4[ga] E4:0.5 F4:0.5) G4 | A4:3 |';
		const { notes, metre } = transformNotationToMelody(notation);
		expect(metre).toEqual({ count: 3, unit: 4, upbeat: 1 });
		expect(serializeMelodyNotation(notes, metre)).toBe(notation);
		expect(createMelodyBars(notes, metre)).toEqual([1, 4]);
		expect(createMelodyColumns(notes, 0, metre).slurs).toEqual([{ from: 1, to: 3 }]);
		// Six eighths are three quarters.
		expect(createMelodyBars(notes, { count: 6, unit: 8 })).toEqual([3, 6]);
		// A line may fall inside a long note.
		expect(createMelodyBars([{ beats: 5 }], { count: 2, unit: 4 })).toEqual([2, 4]);
	});

	it('reports bar lines and slurs that make no sense', () => {
		expect(transformNotationToMelody('4/4 C4:4 | D4 | E4:3 |').uneven).toEqual([2]);
		expect(transformNotationToMelody('4/4 C4:4 C4 | D4').uneven).toEqual([1]);
		expect(transformNotationToMelody('C4 | D4) 3/4 0/4').unknown).toEqual([
			'|',
			'D4)',
			'3/4',
			'0/4'
		]);
		const { notes } = transformNotationToMelody('(C4 D4');
		expect(serializeMelodyNotation(notes)).toBe('(C4 D4)');
	});

	it('keeps places proportional to time', () => {
		const { notes } = transformNotationToMelody('C4:1.5 D4:0.25 E4:0.25 F4');
		expect(createMelodyColumns(notes).columns.map((column) => column.start)).toEqual([
			0, 1.5, 1.75, 2
		]);
		expect(resolveMelodyUnit(notes, 30, 20)).toBe(80);
		expect(resolveMelodyUnit([{ beats: 2 }], 30, 20)).toBe(30);
	});

	it('writes durations as ordinary notes do', () => {
		expect(resolveNoteValue(4)).toEqual({ hollow: true, stem: false, flags: 0, dots: 0 });
		expect(resolveNoteValue(3)).toEqual({ hollow: true, stem: true, flags: 0, dots: 1 });
		expect(resolveNoteValue(1.75)).toEqual({ hollow: false, stem: true, flags: 0, dots: 2 });
		expect(resolveNoteValue(0.25)).toEqual({ hollow: false, stem: true, flags: 2, dots: 0 });
	});

	it('gives the lines of frame 97 equal lengths', () => {
		const lines = createVerseLines(COLOR_WORK['blok-twelve'].text ?? '');
		expect(lines.map((line) => line.beats)).toEqual([12, 12]);
		expect(lines.map((line) => line.words.length)).toEqual([3, 4]);
		expect(lines[0].words[0].map((syllable) => syllable.beats)).toEqual([1, 1, 1, 2, 1]);
	});

	it('can leave out the rests of punctuation', () => {
		const notes = transformTextToMelody('мама, у\nя', 4, undefined, false);
		expect(notes.every((note) => note.tone)).toBe(true);
		expect(notes).toHaveLength(4);
	});
});
