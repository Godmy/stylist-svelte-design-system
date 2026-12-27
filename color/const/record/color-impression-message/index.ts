import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorImpression. */
export const COLOR_IMPRESSION_MESSAGE = {
	id: 'color/component/molecule/color-impression',
	role: {
		temperature: 'aria-label',
		distance: 'aria-label',
		weight: 'aria-label',
		cold: 'value',
		warm: 'value',
		near: 'value',
		far: 'value',
		heavy: 'value',
		light: 'value'
	},
	text: {
		en: {
			temperature: 'Cold colors on the left, warm ones on the right, gray between them',
			distance: 'Yellow and red seem near, green, violet and blue seem far',
			weight: 'Dark violet and purple outweigh yellow and sky blue',
			cold: 'cold',
			warm: 'warm',
			near: 'near',
			far: 'far',
			heavy: 'heavy',
			light: 'light'
		},
		ru: {
			temperature: 'Слева холодные цвета, справа тёплые, между ними серый',
			distance: 'Жёлтый и красный кажутся близкими, зелёный, фиолетовый и синий — далёкими',
			weight: 'Тёмный фиолетовый и пурпурный перевешивают жёлтый и голубой',
			cold: 'холодная',
			warm: 'тёплая',
			near: 'близкие',
			far: 'далёкие',
			heavy: 'тяжёлые',
			light: 'лёгкие'
		}
	}
} as const satisfies MessageCatalog;
