import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorKeyScale. */
export const COLOR_KEY_SCALE_MESSAGE = {
	id: 'color/component/molecule/color-key-scale',
	role: { major: 'title', minor: 'title', color: 'label' },
	text: {
		en: { major: '{note} major', minor: '{note} minor', color: 'general color: {name}' },
		ru: { major: '{note} мажор', minor: '{note} минор', color: 'общий колорит: {name}' }
	}
} as const satisfies MessageCatalog;
