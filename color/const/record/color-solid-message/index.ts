import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorSolid. */
export const COLOR_SOLID_MESSAGE = {
	id: 'color/component/molecule/color-solid',
	role: {
		label: 'aria-label',
		lightness: 'label',
		saturation: 'label'
	},
	text: {
		en: {
			label: 'Slice of the color solid: {first} and {second} by lightness and saturation',
			lightness: 'Lightness',
			saturation: 'Saturation'
		},
		ru: {
			label: 'Срез цветового тела: {first} и {second} по светлоте и насыщенности',
			lightness: 'Светлота',
			saturation: 'Насыщенность'
		}
	}
} as const satisfies MessageCatalog;
