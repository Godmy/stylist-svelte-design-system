/**
 * How an octave changes a colour: the share of white above the fourth octave and of black below
 * it. Medians measured on table 25 of "Prometheus"; octaves 1–7 are contra to fourth in the
 * Russian count.
 */
export const COLOR_OCTAVE_TINT: Readonly<
	Record<number, { readonly toward: string; readonly share: number }>
> = {
	1: { toward: '#000000', share: 0.33 },
	2: { toward: '#000000', share: 0.25 },
	3: { toward: '#000000', share: 0.17 },
	4: { toward: '#ffffff', share: 0 },
	5: { toward: '#ffffff', share: 0.22 },
	6: { toward: '#ffffff', share: 0.45 },
	7: { toward: '#ffffff', share: 0.6 }
};
