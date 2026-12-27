import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorAtlas. */
export const COLOR_ATLAS_MESSAGE = {
	id: 'color/component/page/color-atlas',
	role: {
		title: 'title',
		combine: 'title',
		music: 'title',
		writing: 'title',
		compose: 'title',
		rules: 'title',
		works: 'title'
	},
	text: {
		en: {
			title: 'Atlas of color',
			combine: 'How colors go together',
			music: 'Sound and color',
			writing: 'Letter and color',
			compose: 'Compose',
			rules: 'Rules',
			works: 'A translation in the colors of the original'
		},
		ru: {
			title: 'Атлас цвета',
			combine: 'Как сочетаются цвета',
			music: 'Звук и цвет',
			writing: 'Буква и цвет',
			compose: 'Сочинить',
			rules: 'Правила',
			works: 'Перевод в цветах оригинала'
		}
	}
} as const satisfies MessageCatalog;
