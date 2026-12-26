import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/** Rule of composing colour music and where it comes from. */
export type ColorRuleEntry = {
	readonly title: LocalizedText;
	readonly text: LocalizedText;
	readonly source: LocalizedText;
};
