import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { resolveRelativeTonic } from '$stylist/color/function/resolve/relative-tonic';
import type { ColorAccidental } from '$stylist/color/type/alias/color-accidental';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** What a key is written with: sharps, flats, either of them or nothing (C major, A minor). */
export function resolveKeyAccidental(
	tonic: ColorScaleStep,
	mode: ColorMode = 'major'
): ColorAccidental {
	const major = mode === 'major' ? tonic : resolveRelativeTonic(tonic, mode);
	// Seven is its own inverse modulo twelve, so the product is the place in the circle of fifths.
	const place = (TOKEN_COLOR_SCALE_STEP.indexOf(major) * 7) % 12;
	return place === 0 ? 'natural' : place < 6 ? 'sharp' : place === 6 ? 'both' : 'flat';
}
