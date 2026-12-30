import type { ColorWork } from '$stylist/color/type/object/color-work';

/** Our own cheerful pieces for the New Year, composed by the rules of the domain. */
export const COLOR_WORK_NEW_YEAR: Readonly<Record<string, ColorWork>> = {
	bells: {
		title: { en: 'Sleigh Bells', ru: '«Бубенцы»' },
		author: { en: 'Stylist', ru: 'Stylist' },
		source: { en: 'our own piece', ru: 'собственная пьеса' },
		note: {
			en: 'A polka with a bouncing bass; the bells ring in a tremolo.',
			ru: 'Полька с прыгающим басом; бубенцы звенят тремоло.'
		},
		tempo: 132,
		key: 'c',
		notation: [
			'4/4 G5:0.5 G5:0.5 E5 G5:0.5 A5:0.5 G5 | A5:0.5 A5:0.5 F5 A5:0.5 C6:0.5 A5 | G5 C6:0.5 D6:0.5 E6 C6 | D6:1.5 B5:0.5 G5:2 |',
			'G5:0.5 G5:0.5 E5 G5:0.5 A5:0.5 G5 | A5:0.5 A5:0.5 F5 A5:0.5 C6:0.5 A5 | C6:0.5 A5:0.5 F5 D6:0.5 B5:0.5 G5 | C6 E6 C6 - |',
			'E6:1.5 D6:0.5 C6 A5 | B5:1.5 C6:0.5 B5 G5 | A5:0.5 B5:0.5 C6 A5:0.5 B5:0.5 C6 | D6:3* - |',
			'G5:0.5 G5:0.5 E5 G5:0.5 A5:0.5 G5 | A5:0.5 A5:0.5 F5 A5:0.5 C6:0.5 A5 | F6:0.5 E6:0.5 D6 B5:0.5 D6:0.5 G6 | E6 G5 C6+E6:2^',
			'//',
			'C3 E4+G4 G3 E4+G4 | F3 F4+A4 C4 F4+A4 | C3 E4+G4 A3 E4+A4 | G3 D4+G4 G3 D4+G4 |',
			'C3 E4+G4 G3 E4+G4 | F3 F4+A4 C4 F4+A4 | F3 F4+A4 G3 D4+G4 | C3 E4+G4 C3 - |',
			'A3 C4+E4 E3 C4+E4 | E3 G3+B3 B3 G3+B3 | F3 F4+A4 C4 F4+A4 | G3+D4+F4:3* - |',
			'C3 E4+G4 G3 E4+G4 | F3 F4+A4 C4 F4+A4 | F3 F4+A4 G3 F4+G4 | C4 G3 C3+C4+G4:2^'
		].join(' ')
	},
	waltz: {
		title: { en: 'Snow Waltz', ru: '«Снежный вальс»' },
		author: { en: 'Stylist', ru: 'Stylist' },
		source: { en: 'our own piece', ru: 'собственная пьеса' },
		note: {
			en: 'A light whirl of snowflakes in three beats.',
			ru: 'Лёгкое кружение снежинок на три счёта.'
		},
		tempo: 160,
		key: 'g',
		notation: [
			'3/4 B5:2 D6 | D6 B5 G5 | C6:2 E6 | E6 C6 A5 | F#5:0.5 A5:0.5 D6 C6 | B5:0.5 D6:0.5 G6 D6 | C6 B5 A5 | G5:2 - |',
			'E6:2 G6 | G6 E6 C6 | D6:2 G6 | D6 B5 G5 | A5 C6 E6 | D6 C6 F#5 | G5:0.5 B5:0.5 D6:0.5 G6:0.5 B6 | G6:3^',
			'//',
			'G3 B3+D4 B3+D4 | G3 B3+D4 B3+D4 | C4 E4+G4 E4+G4 | A3 C4+E4 C4+E4 | D4 F#4+A4 F#4+A4 | G3 B3+D4 B3+D4 | D4 F#4+A4 F#4+A4 | G3 B3+D4 - |',
			'C4 E4+G4 E4+G4 | C4 E4+G4 E4+G4 | G3 B3+D4 B3+D4 | G3 B3+D4 B3+D4 | A3 C4+E4 C4+E4 | D4 F#4+C5 F#4+C5 | G3 B3+D4 B3+D4 | G3+B3+D4:3*^'
		].join(' ')
	},
	'round-dance': {
		title: { en: 'Round the Tree', ru: '«Хоровод у ёлки»' },
		author: { en: 'Stylist', ru: 'Stylist' },
		source: { en: 'our own piece', ru: 'собственная пьеса' },
		note: {
			en: 'A brisk dance in a minor key, in the manner of a folk tune.',
			ru: 'Задорный пляс в миноре, похожий на народный.'
		},
		tempo: 126,
		key: 'a',
		mode: 'minor',
		notation: [
			'2/4 A5:0.5 B5:0.5 C6:0.5 B5:0.5 | A5 E5 | A5:0.5 B5:0.5 C6:0.5 D6:0.5 | E6:2 | F6:0.5 E6:0.5 D6 | E6:0.5 D6:0.5 C6 | B5:0.5 C6:0.5 D6:0.5 B5:0.5 | A5:2 |',
			'C6 C6:0.5 D6:0.5 | E6 G6 | F6:0.5 E6:0.5 D6 | E6:2* | F6:0.5 E6:0.5 D6 | E6:0.5 D6:0.5 C6 | B5:0.5 E6:0.5 G#5:0.5 B5:0.5 | A5 A6^',
			'//',
			'A3 C4+E4 | A3 C4+E4 | A3 C4+E4 | C4 E4+G4 | D4 F4+A4 | A3 C4+E4 | E3 G#3+B3 | A3 C4+E4 |',
			'C4 E4+G4 | C4 E4+G4 | G3 B3+D4 | C4 E4+G4 | D4 F4+A4 | A3 C4+E4 | E3 G#3+B3 | A3 A3+C4+E4^'
		].join(' ')
	},
	midnight: {
		title: { en: 'Twelve Strokes', ru: '«Двенадцать ударов»' },
		author: { en: 'Stylist', ru: 'Stylist' },
		source: { en: 'our own piece', ru: 'собственная пьеса' },
		note: {
			en: 'The clock strikes twelve in the middle voice, then the feast begins.',
			ru: 'Средний голос отбивает двенадцать ударов, и начинается праздник.'
		},
		tempo: 126,
		key: 'f',
		notation: [
			'4/4 -:4 | -:2 A5:0.5 C6:0.5 F6 | G6:0.5 F6:0.5 E6:0.5 D6:0.5 C6:2 | D6:0.5 E6:0.5 F6:0.5 G6:0.5 A6:2^ |',
			'A5 C6:0.5 C6:0.5 A5 F5 | G5 Bb5:0.5 Bb5:0.5 G5 E5 | A5 C6 F6 E6 | D6:3 - |',
			'D6:0.5 D6:0.5 F6 D6:0.5 D6:0.5 Bb5 | C6:0.5 C6:0.5 F6 C6:0.5 C6:0.5 A5 | Bb5 G5 C6 E6 | F6 C6 F6+A6:2^',
			'//',
			'C5 C5 C5 C5 | C5 C5 C5 C5 | C5 C5 C5 C5 | D5+F5:2 C5+F5:2*^ |',
			'- F4+A4 - F4+A4 | - E4+Bb4 - E4+Bb4 | - F4+A4 - F4+A4 | - F4+Bb4 F4+Bb4 - |',
			'- F4+Bb4 - F4+Bb4 | - F4+A4 - F4+A4 | - E4+Bb4 - E4+Bb4 | F4+A4 C5 C5+F5:2*^',
			'//',
			'F3+C4:4 | F3+C4:4 | C3+G3:4 | Bb3+D4:2 F3+C4:2^ |',
			'F3:2 C3:2 | C3:2 G3:2 | F3:2 A3:2 | Bb3:3 - |',
			'Bb3:2 D3:2 | F3:2 C3:2 | G3:2 C3:2 | F3 C3 F3+C4:2^'
		].join(' ')
	},
	boogie: {
		title: { en: 'Tangerine Boogie', ru: '«Мандариновый буги»' },
		author: { en: 'Stylist', ru: 'Stylist' },
		source: { en: 'our own piece', ru: 'собственная пьеса' },
		note: {
			en: 'Twelve bars of boogie with a walking bass.',
			ru: 'Двенадцать тактов буги с шагающим басом.'
		},
		tempo: 152,
		notation: [
			'4/4 G5:0.5 Bb5:0.5 B5 D6 B5 | E6:0.5 D6:0.5 B5 G5 - | G5:0.5 Bb5:0.5 B5 D6 E6 | D6:3* - |',
			'C6:0.5 Eb6:0.5 E6 G6 E6 | C6:0.5 A5:0.5 G5 E5 - | G5:0.5 Bb5:0.5 B5 D6 B5 | G6:0.5 E6:0.5 D6 B5:2 |',
			'A5:0.5 C6:0.5 D6 F#6 D6 | E6:0.5 C6:0.5 G5 E5 G5 | G5:0.5 Bb5:0.5 B5:0.5 D6:0.5 E6:0.5 D6:0.5 B5 | G5 D5 G5+B5+F6:2^',
			'//',
			'G3 B3 D4 E4 | G3 B3 D4 E4 | G3 B3 D4 E4 | G3 B3 D4 E4 |',
			'C3 E3 G3 A3 | C3 E3 G3 A3 | G3 B3 D4 E4 | G3 B3 D4 E4 |',
			'D3 F#3 A3 B3 | C3 E3 G3 A3 | G3 B3 D4 E4 | G3 D3 G3+D4:2^'
		].join(' ')
	}
};
