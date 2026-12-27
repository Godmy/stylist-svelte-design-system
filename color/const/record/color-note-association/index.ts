import type { ColorNoteAuthor } from '$stylist/color/type/alias/color-note-author';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/**
 * Colours of single notes by other authors, measured on frames 63 (Newton) and 76. A missing note
 * was not coloured. The five Chinese degrees are placed on C D E G A. Yuryev's own colours are in
 * COLOR_SCALE.
 */
export const COLOR_NOTE_ASSOCIATION: Readonly<
	Record<Exclude<ColorNoteAuthor, 'yuryev'>, Readonly<Partial<Record<ColorScaleStep, string>>>>
> = {
	chinese: {
		scarlet: '#ffffff',
		yellow: '#d2202d',
		'warm-green': '#125c7e',
		sky: '#edc731',
		violet: '#1b1f25'
	},
	newton: {
		scarlet: '#cb1f57',
		yellow: '#e54a25',
		'warm-green': '#f8b813',
		green: '#92c347',
		sky: '#4cc9ec',
		violet: '#5070b6',
		pink: '#8171b3'
	},
	castel: {
		scarlet: '#e37aae',
		orange: '#d12d2e',
		yellow: '#db6d28',
		'yellow-green': '#d0a52c',
		'warm-green': '#cbb937',
		green: '#9fa544',
		emerald: '#4fb850',
		sky: '#33ac79',
		blue: '#2aa5c4',
		violet: '#4987c6',
		purple: '#895ca7',
		pink: '#ba5fa3'
	},
	helmholtz: {
		scarlet: '#54bf93',
		orange: '#c3da6f',
		yellow: '#f5a027',
		'yellow-green': '#f1622b',
		'warm-green': '#ea2f44',
		green: '#e95077',
		emerald: '#ea87b5',
		sky: '#6057a4',
		blue: '#5f72b6',
		violet: '#548cc9',
		purple: '#5398d0',
		pink: '#2aabd4'
	},
	loef: {
		scarlet: '#993d8b',
		orange: '#724a93',
		yellow: '#3968b0',
		'yellow-green': '#2290ae',
		'warm-green': '#399d7f',
		green: '#709442',
		emerald: '#afa646',
		sky: '#cba12c',
		blue: '#ea5423',
		violet: '#d4342a',
		purple: '#eb3150',
		pink: '#ed7bb0'
	},
	scriabin: {
		scarlet: '#dd3c30',
		orange: '#9684bc',
		yellow: '#d7ae2c',
		'yellow-green': '#48608c',
		'warm-green': '#49b0cf',
		green: '#e44b76',
		emerald: '#4e88c5',
		sky: '#f16c23',
		blue: '#a559a3',
		violet: '#60bc53',
		purple: '#445c95',
		pink: '#6aa5b9'
	}
};
