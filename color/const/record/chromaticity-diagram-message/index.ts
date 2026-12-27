import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ChromaticityDiagram. */
export const CHROMATICITY_DIAGRAM_MESSAGE = {
	id: 'color/component/molecule/chromaticity-diagram',
	role: {
		label: 'aria-label',
		choose: 'hint'
	},
	text: {
		en: {
			label: 'Color graph with the mixing line of {first} and {second}',
			choose: 'Choose a color to see its line of mixing with the complement.'
		},
		ru: {
			label: 'Цветовой график с линией смешения: {first} и {second}',
			choose: 'Выберите цвет, чтобы увидеть линию его смешения с дополнительным.'
		}
	}
} as const satisfies MessageCatalog;
