import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorKeyCircle. */
export const COLOR_KEY_CIRCLE_MESSAGE = {
	id: 'color/component/organism/color-key-circle',
	role: {
		label: 'aria-label',
		color: 'label'
	},
	text: {
		en: {
			label: 'Circle of keys: major keys outside, minor keys inside',
			color: 'general color: {name}'
		},
		ru: {
			label: 'Круг тональностей: мажорные снаружи, минорные внутри',
			color: 'общий колорит: {name}'
		}
	}
} as const satisfies MessageCatalog;
