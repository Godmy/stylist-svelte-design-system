import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { createColorRingSegment } from '$stylist/color/function/create/color-ring-segment';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import type { RecipeColorCircle } from '$stylist/color/interface/recipe/color-circle';

/** Segments of ColorCircle and the selected complementary pair. */
export function createColorCircleState(getProps: () => RecipeColorCircle) {
	const props = $derived(getProps());
	const selected = $derived(props.selected ?? 'scarlet');
	const complement = $derived(resolveColorComplement(selected));
	const segments = $derived.by(() => {
		const count = TOKEN_COLOR_SCALE_STEP.length;
		// A fifth is seven semitones; seven and twelve share no divisor, so every step is met once.
		const interval = props.order === 'fifths' ? 7 : 1;
		return Array.from({ length: count }, (_, index) => {
			const step = TOKEN_COLOR_SCALE_STEP[(index * interval) % count];
			const angle = (index / count) * 2 * Math.PI;
			return {
				step,
				hex: COLOR_SCALE[step].hex,
				ink: resolveColorContrast(COLOR_SCALE[step].hex),
				note: COLOR_SCALE[step].note,
				path: createColorRingSegment(index, count, 58, 96),
				x: 77 * Math.sin(angle),
				y: -77 * Math.cos(angle)
			};
		});
	});
	const pair = $derived(
		[selected, complement].map((step) => segments.find((segment) => segment.step === step)!.path)
	);
	return {
		get pair() {
			return pair;
		},
		get selected() {
			return selected;
		},
		get complement() {
			return complement;
		},
		get segments() {
			return segments;
		},
		get selectedHex() {
			return COLOR_SCALE[selected].hex;
		},
		get complementHex() {
			return COLOR_SCALE[complement].hex;
		}
	};
}
export default createColorCircleState;
