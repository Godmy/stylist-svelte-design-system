import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorChord. */
export const COLOR_CHORD_MESSAGE = {
	id: 'color/component/molecule/color-chord',
	role: { major: 'aria-label', minor: 'aria-label' },
	text: {
		en: {
			major: '{note} major chord from the bass up: {tones}',
			minor: '{note} minor chord from the bass up: {tones}'
		},
		ru: {
			major: 'Мажорный аккорд {note}, снизу вверх: {tones}',
			minor: 'Минорный аккорд {note}, снизу вверх: {tones}'
		}
	}
} as const satisfies MessageCatalog;
