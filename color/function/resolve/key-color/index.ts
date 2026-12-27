import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/**
 * General colour of a key: the note in the middle of its seven notes laid out by fifths, that is
 * the second degree of a major key and the fourth of a minor one. The rule is derived from
 * Yuryev's table 27 and holds for all its twelve keys. A minor key has the colour of its relative
 * major, as table 26 shows. The spinning disc of figure 4 does not
 * explain them: the average light of any scale is nearly the same dull beige.
 */
export function resolveKeyColor(tonic: ColorScaleStep, mode: ColorMode = 'major'): string {
	return COLOR_SCALE[resolveKeyScale(tonic, mode)[mode === 'major' ? 1 : 3]].hex;
}
