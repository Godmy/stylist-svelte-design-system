import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/** Group of colours that an author put together. */
export type ColorHarmonySet = {
	readonly title: LocalizedText;
	/** `row` shows single colours, `pair` joins them, `nested` puts each next one inside. */
	readonly form: 'row' | 'pair' | 'nested';
	readonly colors: readonly { readonly hex: string; readonly name: LocalizedText }[];
};
