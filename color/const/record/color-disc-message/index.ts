import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorDisc. */
export const COLOR_DISC_MESSAGE = {
	id: 'color/component/molecule/color-disc',
	role: {
		label: 'aria-label',
		spin: 'action',
		stop: 'action'
	},
	text: {
		en: {
			label: 'Disc of {count} sectors; spinning, it looks {result}',
			spin: 'Spin',
			stop: 'Stop'
		},
		ru: {
			label: 'Диск из {count} секторов; при вращении он выглядит как {result}',
			spin: 'Раскрутить',
			stop: 'Остановить'
		}
	}
} as const satisfies MessageCatalog;
