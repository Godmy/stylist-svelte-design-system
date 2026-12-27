import type { LocalizedText } from '$stylist/localization/type/object/localized-text';
import type { ColorHarmonySet } from '$stylist/color/type/object/color-harmony-set';

/** Teaching of one author on how colours go together. */
export type ColorHarmonyEntry = {
	readonly title: LocalizedText;
	readonly text: LocalizedText;
	readonly source: LocalizedText;
	readonly sets: readonly ColorHarmonySet[];
};
