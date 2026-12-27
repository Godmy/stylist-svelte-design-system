import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorMixLaw. */
export const COLOR_MIX_LAW_MESSAGE = {
	id: 'color/component/molecule/color-mix-law',
	role: {
		first: 'title',
		second: 'title',
		third: 'title',
		share: 'value'
	},
	text: {
		en: {
			first: 'First law: a color and its complement give gray',
			second: 'Second law: two other colors give one between them',
			third: 'Third law: colors that look alike mix alike',
			share: '{first}% and {second}%'
		},
		ru: {
			first: 'Первый закон: цвет и его дополнительный дают серый',
			second: 'Второй закон: два других цвета дают промежуточный',
			third: 'Третий закон: одинаковые на вид цвета смешиваются одинаково',
			share: '{first}% и {second}%'
		}
	}
} as const satisfies MessageCatalog;
