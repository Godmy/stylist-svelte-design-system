import { describe, expect, it } from 'vitest';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { serializeMelodyNotation } from '$stylist/color/function/serialize/melody-notation';
import { transformLightStrand } from '$stylist/color/function/transform/light-strand';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';

const colours = (key: string) => {
	const { text = '', notation } = COLOR_WORK[key];
	const notes = notation ? transformNotationToMelody(notation).notes : transformTextToMelody(text);
	return notes.flatMap((note) => note.tone?.step ?? []).join(' ');
};

describe('works coloured by Yuryev', () => {
	// Expected colours are read from the pictures of the source, not from our tables.
	it.each([
		[
			'kimigayo',
			'yellow scarlet yellow warm-green sky warm-green yellow warm-green sky violet sky violet yellow pink violet sky'
		],
		['ave-maria', 'scarlet pink scarlet warm-green yellow scarlet'],
		['blessing', 'emerald sky violet violet orange yellow warm-green emerald'],
		[
			'basho',
			'sky sky yellow-green yellow scarlet sky sky pink sky sky scarlet sky yellow sky scarlet yellow warm-green'
		],
		[
			'mayakovsky',
			'scarlet pink scarlet warm-green scarlet sky scarlet pink purple sky yellow green scarlet yellow emerald yellow-green purple purple scarlet emerald sky scarlet pink yellow blue scarlet pink sky yellow sky'
		]
	])('matches the source: %s', (key, expected) => {
		expect(colours(key)).toBe(expected);
	});

	it('reads and writes chords with syllables', () => {
		const notation = 'C4+E4+G4[ла]:2 - A#3';
		const { notes, unknown } = transformNotationToMelody(notation);
		expect(unknown).toEqual([]);
		expect(serializeMelodyNotation(notes)).toBe(notation);
		expect(resolveNoteLayers(notes[0]).map((layer) => layer.name)).toEqual(['G4', 'E4', 'C4']);
		expect(resolveNoteLayers(notes[1])).toEqual([]);
		expect(transformNotationToMelody('C4+X2 C4+ [ла]').unknown).toEqual(['C4+X2', 'C4+', '[ла]']);
	});

	it('cuts a strand of light at the ends of rows', () => {
		expect(transformLightStrand('v5 g2', 4)).toEqual([
			{ code: 'v', start: 0, length: 4 },
			{ code: 'v', start: 4, length: 1 },
			{ code: 'g', start: 5, length: 2 }
		]);
		expect(transformLightStrand('v5')).toEqual([{ code: 'v', start: 0, length: 5 }]);
	});
});
