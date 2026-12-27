import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import { createColorRingSegment } from '$stylist/color/function/create/color-ring-segment';
import { resolveKeyColor } from '$stylist/color/function/resolve/key-color';
import { resolveRelativeTonic } from '$stylist/color/function/resolve/relative-tonic';
import { resolveStepKey } from '$stylist/color/function/resolve/step-key';
import type { RecipeColorKeyCircle } from '$stylist/color/interface/recipe/color-key-circle';

/** Places of the twenty-four keys: relative keys share a sector and its general colour. */
export function createColorKeyCircleState(getProps: () => RecipeColorKeyCircle) {
	const props = $derived(getProps());
	const tonic = $derived(props.tonic ?? 'scarlet');
	const mode = $derived(props.mode ?? 'major');
	const sectors = TOKEN_COLOR_KEY.map((key, index) => {
		const major = COLOR_KEY_TONIC[key];
		const angle = (index * Math.PI) / 6;
		const place = (name: 'major' | 'minor', radius: number, size: number) => {
			const step = name === 'major' ? major : resolveRelativeTonic(major, 'major');
			return {
				step,
				mode: name,
				key: resolveStepKey(step),
				size,
				x: radius * Math.sin(angle) - size / 2,
				y: -radius * Math.cos(angle) - size / 2
			};
		};
		return {
			key,
			hex: resolveKeyColor(major),
			path: createColorRingSegment(index, 12, 52, 118),
			places: [place('major', 98, 34), place('minor', 66, 26)]
		};
	});
	return {
		sectors,
		get tonic() {
			return tonic;
		},
		get mode() {
			return mode;
		},
		get key() {
			return resolveStepKey(tonic);
		},
		get color() {
			return resolveKeyColor(tonic, mode);
		}
	};
}
export default createColorKeyCircleState;
