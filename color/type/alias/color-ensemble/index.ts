import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';

/**
 * Instruments of every voice from the first one; several play in unison, none keeps the voice
 * silent. Voices beyond the list are played like the last one in it.
 */
export type ColorEnsemble = readonly (readonly ColorInstrument[])[];
