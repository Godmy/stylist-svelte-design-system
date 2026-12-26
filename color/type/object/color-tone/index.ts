import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Sound and colour at once: a step of the scale in an octave (4 holds the A of 440 Hz). */
export type ColorTone = { readonly step: ColorScaleStep; readonly octave: number };
