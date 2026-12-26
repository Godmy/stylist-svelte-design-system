import type { ColorPoint } from '$stylist/color/type/object/color-point';
import type { EyePart } from '$stylist/color/type/alias/eye-part';

/** Where EyeDiagram puts the number of every part. */
export const EYE_PART_POSITION: Readonly<Record<EyePart, ColorPoint>> = {
	cornea: { x: 262, y: 130 },
	iris: { x: 224, y: 82 },
	lens: { x: 216, y: 130 },
	vitreous: { x: 140, y: 130 },
	retina: { x: 92, y: 76 },
	fovea: { x: 70, y: 130 },
	choroid: { x: 126, y: 47 },
	sclera: { x: 168, y: 31 },
	nerve: { x: 37, y: 206 }
};
