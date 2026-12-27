import type { ColorHarmonyAuthor } from '$stylist/color/type/alias/color-harmony-author';
import type { ColorHarmonyEntry } from '$stylist/color/type/object/color-harmony-entry';

/** How Aristotle and Leonardo put colours together, after frames 59 and 60. */
export const COLOR_HARMONY: Readonly<Record<ColorHarmonyAuthor, ColorHarmonyEntry>> = {
	aristotle: {
		title: { en: 'Aristotle', ru: 'Аристотель' },
		text: {
			en: 'The elements have colors, the other colors come from mixing them. Like sounds, colors please when they stand in simple proportions.',
			ru: 'У стихий есть цвета, а остальные цвета рождаются из их смешения. Как и звуки, цвета приятны, когда стоят в простых отношениях.'
		},
		source: { en: 'filmstrip, frame 59', ru: 'диафильм, кадр 59' },
		sets: [
			{
				title: { en: 'Elements', ru: 'Стихии' },
				form: 'row',
				colors: [
					{ hex: '#ffffff', name: { en: 'air', ru: 'воздух' } },
					{ hex: '#e68924', name: { en: 'fire', ru: 'огонь' } },
					{ hex: '#171817', name: { en: 'earth', ru: 'земля' } }
				]
			},
			{
				title: { en: 'Air and fire give', ru: 'Воздух и огонь дают' },
				form: 'row',
				colors: [{ hex: '#713f97', name: { en: 'violet', ru: 'фиолетовый' } }]
			},
			{
				title: { en: 'Fire and earth give', ru: 'Огонь и земля дают' },
				form: 'row',
				colors: [
					{ hex: '#45a649', name: { en: 'green', ru: 'зелёный' } },
					{ hex: '#a51c34', name: { en: 'crimson', ru: 'багряный' } }
				]
			},
			{
				title: { en: 'Splendid colors', ru: 'Цвета великолепные' },
				form: 'pair',
				colors: [
					{ hex: '#ae212b', name: { en: 'red', ru: 'красный' } },
					{ hex: '#79499c', name: { en: 'violet', ru: 'фиолетовый' } }
				]
			}
		]
	},
	leonardo: {
		title: { en: 'Leonardo da Vinci', ru: 'Леонардо да Винчи' },
		text: {
			en: 'He began with a symbolic row of colors, then set them against each other: opposites side by side strengthen each other, and a color inside another one changes its force.',
			ru: 'Он начал с символического ряда, а затем сопоставил цвета: противоположные рядом усиливают друг друга, а цвет внутри другого меняет свою силу.'
		},
		source: { en: 'filmstrip, frame 60', ru: 'диафильм, кадр 60' },
		sets: [
			{
				title: { en: 'Symbolic row', ru: 'Символический ряд' },
				form: 'row',
				colors: [
					{ hex: '#ffffff', name: { en: 'light', ru: 'свет' } },
					{ hex: '#f1bc19', name: { en: 'earth', ru: 'земля' } },
					{ hex: '#399c47', name: { en: 'water', ru: 'вода' } },
					{ hex: '#4069b0', name: { en: 'air', ru: 'воздух' } },
					{ hex: '#c72959', name: { en: 'fire', ru: 'огонь' } },
					{ hex: '#070609', name: { en: 'darkness', ru: 'мрак' } }
				]
			},
			{
				title: { en: 'Light and darkness', ru: 'Свет и мрак' },
				form: 'pair',
				colors: [
					{ hex: '#ffffff', name: { en: 'white', ru: 'белый' } },
					{ hex: '#09090c', name: { en: 'black', ru: 'чёрный' } }
				]
			},
			{
				title: { en: 'Water and fire', ru: 'Вода и огонь' },
				form: 'pair',
				colors: [
					{ hex: '#369f47', name: { en: 'green', ru: 'зелёный' } },
					{ hex: '#c92b59', name: { en: 'crimson', ru: 'малиновый' } }
				]
			},
			{
				title: { en: 'Earth and air', ru: 'Земля и воздух' },
				form: 'pair',
				colors: [
					{ hex: '#eab61d', name: { en: 'yellow', ru: 'жёлтый' } },
					{ hex: '#4059a8', name: { en: 'blue', ru: 'синий' } }
				]
			},
			{
				title: { en: 'Red in orange', ru: 'Красный в оранжевом' },
				form: 'nested',
				colors: [
					{ hex: '#f4991e', name: { en: 'orange', ru: 'оранжевый' } },
					{ hex: '#cf2029', name: { en: 'red', ru: 'красный' } }
				]
			},
			{
				title: { en: 'Green in violet', ru: 'Зелёный в фиолетовом' },
				form: 'nested',
				colors: [
					{ hex: '#7c2e86', name: { en: 'violet', ru: 'фиолетовый' } },
					{ hex: '#31a94b', name: { en: 'green', ru: 'зелёный' } }
				]
			},
			{
				title: { en: 'Blue in green', ru: 'Синий в зелёном' },
				form: 'nested',
				colors: [
					{ hex: '#2e9e49', name: { en: 'green', ru: 'зелёный' } },
					{ hex: '#4e55a4', name: { en: 'blue', ru: 'синий' } }
				]
			}
		]
	}
};
