import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/** Description of a figure: what it shows, what to keep in mind and where it comes from. */
export type ColorTopicEntry = {
	readonly title: LocalizedText;
	readonly text: LocalizedText;
	/** Limits of the figure and later corrections to its source. */
	readonly note: LocalizedText;
	readonly source: LocalizedText;
};
