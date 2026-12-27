import type { ColorNoteAuthor } from '$stylist/color/type/alias/color-note-author';
import type { ColorOctaveSystem } from '$stylist/color/type/alias/color-octave-system';

/** How sounds get their colours; Yuryev's scale with octaves by lightness when omitted. */
export type ColorSystem = {
	readonly author?: ColorNoteAuthor;
	/** Applies to Yuryev's scale only: other authors did not describe octaves. */
	readonly octaves?: ColorOctaveSystem;
};
