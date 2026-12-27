import type { ColorCharacterSystem } from '$stylist/color/type/alias/color-character-system';
import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/**
 * Colours of the circles of characters, clockwise from the top; opposite places have opposite
 * characters. Goethe named four of his six colours.
 */
export const COLOR_CHARACTER: Readonly<
	Record<ColorCharacterSystem, readonly { readonly hex: string; readonly name?: LocalizedText }[]>
> = {
	yuryev: [
		{ hex: '#dac830', name: { en: 'light', ru: 'лёгкий' } },
		{ hex: '#ec5b24', name: { en: 'warm', ru: 'тёплый' } },
		{ hex: '#cb2128', name: { en: 'active', ru: 'активный' } },
		{ hex: '#ac1d48', name: { en: 'solemn', ru: 'торжественный' } },
		{ hex: '#4d286c', name: { en: 'heavy', ru: 'тяжёлый' } },
		{ hex: '#176ba7', name: { en: 'cold', ru: 'холодный' } },
		{ hex: '#116850', name: { en: 'passive', ru: 'пассивный' } },
		{ hex: '#727a33', name: { en: 'simple', ru: 'простой' } }
	],
	goethe: [
		{ hex: '#d93358', name: { en: 'activity', ru: 'активность' } },
		{ hex: '#9565a6' },
		{ hex: '#376fb3', name: { en: 'sadness', ru: 'грусть' } },
		{ hex: '#298c52', name: { en: 'calmness', ru: 'спокойствие' } },
		{ hex: '#d98328', name: { en: 'gladness', ru: 'радость' } },
		{ hex: '#de4026' }
	]
};
