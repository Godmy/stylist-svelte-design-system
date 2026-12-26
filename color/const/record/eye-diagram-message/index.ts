import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of EyeDiagram. */
export const COLOR_EYE_DIAGRAM_MESSAGE = {
	id: 'color/component/molecule/eye-diagram',
	role: {
		label: 'aria-label',
		cornea: 'value',
		iris: 'value',
		lens: 'value',
		vitreous: 'value',
		retina: 'value',
		fovea: 'value',
		choroid: 'value',
		sclera: 'value',
		nerve: 'value'
	},
	text: {
		en: {
			label: 'Section of the human eye: the lens casts an inverted image on the retina',
			cornea: 'Cornea',
			iris: 'Iris',
			lens: 'Lens',
			vitreous: 'Vitreous body',
			retina: 'Retina',
			fovea: 'Fovea',
			choroid: 'Choroid',
			sclera: 'Sclera',
			nerve: 'Optic nerve'
		},
		ru: {
			label: 'Разрез глаза человека: хрусталик даёт на сетчатке перевёрнутое изображение',
			cornea: 'Роговица',
			iris: 'Радужка',
			lens: 'Хрусталик',
			vitreous: 'Стекловидное тело',
			retina: 'Сетчатка',
			fovea: 'Центральная ямка',
			choroid: 'Сосудистая оболочка',
			sclera: 'Склера',
			nerve: 'Зрительный нерв'
		}
	}
} as const satisfies MessageCatalog;
