import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorVisionModel. */
export const COLOR_VISION_MODEL_MESSAGE = {
	id: 'color/component/molecule/color-vision-model',
	role: {
		trichromatic: 'aria-label',
		opponent: 'aria-label',
		staged: 'aria-label',
		cones: 'label',
		channels: 'label',
		brain: 'label'
	},
	text: {
		en: {
			trichromatic: 'Three-component model: red, green and blue receivers report to the brain',
			opponent: 'Opponent model: red–green, light–dark and yellow–blue pairs report to the brain',
			staged:
				'Two-stage model: three cone types feed three opponent channels, which report to the brain',
			cones: 'Cones',
			channels: 'Opponent channels',
			brain: 'Brain'
		},
		ru: {
			trichromatic:
				'Трёхкомпонентная модель: красный, зелёный и синий приёмники передают сигнал в мозг',
			opponent:
				'Оппонентная модель: пары красный–зелёный, светлый–тёмный и жёлтый–синий передают сигнал в мозг',
			staged:
				'Двухступенчатая модель: три типа колбочек питают три оппонентных канала, а они передают сигнал в мозг',
			cones: 'Колбочки',
			channels: 'Оппонентные каналы',
			brain: 'Мозг'
		}
	}
} as const satisfies MessageCatalog;
