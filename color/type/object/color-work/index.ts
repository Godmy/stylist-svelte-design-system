import type { ColorEnsemble } from '$stylist/color/type/alias/color-ensemble';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/** Example of colour music: a verse coloured by its vowels or a melody coloured by its notes. */
export type ColorWork = {
	readonly title: LocalizedText;
	readonly author: LocalizedText;
	readonly source: LocalizedText;
	readonly note?: LocalizedText;
	readonly tempo: number;
	readonly key?: ColorKey;
	/** Mode of the key; major when omitted. */
	readonly mode?: ColorMode;
	/** Language whose digraphs matter for the colours. */
	readonly language?: 'de';
	/** Verse with marked stress. Its melody is made from it when there is no notation. */
	readonly text?: string;
	readonly notation?: string;
	/** Instruments the voices are written for. */
	readonly instruments?: ColorEnsemble;
};
