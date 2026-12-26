import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Accessible names of the additive and subtractive mixing figures. */
export const COLOR_MIX_MESSAGE = {
	id: 'color/const/record/color-mix-message',
	role: { additive: 'aria-label', subtractive: 'aria-label' },
	text: {
		en: {
			additive: 'Light beams {first}, {second} and {third} add up to {all}',
			subtractive: 'Paints {first}, {second} and {third} mix into {all}'
		},
		ru: {
			additive: 'Лучи света {first}, {second} и {third} складываются в {all}',
			subtractive: 'Краски {first}, {second} и {third} смешиваются в {all}'
		}
	}
} as const satisfies MessageCatalog;
