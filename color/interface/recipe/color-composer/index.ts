import type { HTMLAttributes } from 'svelte/elements';
import type { ColorEnsemble } from '$stylist/color/type/alias/color-ensemble';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorMelodyView } from '$stylist/color/type/alias/color-melody-view';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorNoteAuthor } from '$stylist/color/type/alias/color-note-author';
import type { ColorOctaveSystem } from '$stylist/color/type/alias/color-octave-system';
import type { ColorTimbre } from '$stylist/color/type/alias/color-timbre';
import type { ColorWork } from '$stylist/color/type/object/color-work';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorComposer extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Verse to turn into a melody. Bindable. */
	text?: string;
	/** Melody such as `4/4 C4 F#4:2 -:1 | (C4+E4+G4[la] D4)`; `//` begins another voice. Written by the composer, may be edited. Bindable. */
	notation?: string;
	/** Works offered as examples; those of Yuryev's filmstrip by default. */
	works?: Readonly<Record<string, ColorWork>>;
	/** Beats per minute. Bindable. */
	tempo?: number;
	/** Key whose palette is kept to, or none. Bindable. */
	key?: ColorKey | '';
	/** Mode of the key. Bindable. */
	mode?: ColorMode;
	/** Whose colours of notes to use. Bindable. */
	author?: ColorNoteAuthor;
	/** How Yuryev's scale colours octaves. Bindable. */
	octaves?: ColorOctaveSystem;
	/** Course of light, and of a plain tone, inside a note. Bindable. */
	timbre?: ColorTimbre;
	/** Instruments of every voice; the timbre changes the sound of the plain tone only. Bindable. */
	instruments?: ColorEnsemble;
	/** Instruments the piece was written for. */
	suggested?: ColorEnsemble;
	/** How the melody is written. Bindable. */
	view?: ColorMelodyView;
}
