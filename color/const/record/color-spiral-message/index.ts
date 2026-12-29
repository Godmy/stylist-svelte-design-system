import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorSpiral. */
export const COLOR_SPIRAL_MESSAGE = {
	id: 'color/component/molecule/color-spiral',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Melody as a spiral from the center: {notes}'
		},
		ru: {
			label: 'Мелодия спиралью от центра: {notes}'
		}
	}
} as const satisfies MessageCatalog;
