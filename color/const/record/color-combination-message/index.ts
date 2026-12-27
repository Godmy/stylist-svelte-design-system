import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorCombination. */
export const COLOR_COMBINATION_MESSAGE = {
	id: 'color/component/organism/color-combination',
	role: {
		choose: 'label',
		complement: 'title',
		fifth: 'title',
		major: 'title',
		minor: 'title',
		scale: 'title',
		octave: 'title'
	},
	text: {
		en: {
			choose: 'Choose a color',
			complement: 'Complementary: together they fade to gray',
			fifth: 'Neighbors by fifths: the softest passage',
			major: 'Major chord',
			minor: 'Minor chord',
			scale: 'Palette of the major key',
			octave: 'Octaves: the same color darker and lighter'
		},
		ru: {
			choose: 'Выберите цвет',
			complement: 'Дополнительный: вместе гаснут до серого',
			fifth: 'Соседи по квинтам: самый мягкий переход',
			major: 'Мажорный аккорд',
			minor: 'Минорный аккорд',
			scale: 'Палитра мажорной тональности',
			octave: 'Октавы: тот же цвет темнее и светлее'
		}
	}
} as const satisfies MessageCatalog;
