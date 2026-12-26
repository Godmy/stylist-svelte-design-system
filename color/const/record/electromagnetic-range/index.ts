import type { ElectromagneticBand } from '$stylist/color/type/alias/electromagnetic-band';

/** Conventional limits of the ranges in nanometres; neighbours overlap in practice. */
export const ELECTROMAGNETIC_RANGE: Readonly<
	Record<ElectromagneticBand, readonly [min: number, max: number]>
> = {
	gamma: [1e-5, 1e-2],
	'x-ray': [1e-2, 10],
	ultraviolet: [10, 380],
	visible: [380, 780],
	infrared: [780, 1e6],
	microwave: [1e6, 1e9],
	radio: [1e9, 1e14]
};
