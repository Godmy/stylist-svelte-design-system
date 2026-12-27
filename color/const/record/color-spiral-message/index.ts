import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorSpiral. */
export const COLOR_SPIRAL_MESSAGE = {
	id: 'color/component/molecule/color-spiral',
	role: {
		label: 'aria-label',
		rest: 'value'
	},
	text: {
		en: {
			label: 'Melody as a spiral from the center: {notes}',
			rest: 'rest'
		},
		ru: {
			label: 'Мелодия спиралью от центра: {notes}',
			rest: 'пауза'
		}
	}
} as const satisfies MessageCatalog;
