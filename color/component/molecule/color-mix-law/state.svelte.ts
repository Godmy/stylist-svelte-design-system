import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { mergeColorOptical } from '$stylist/color/function/merge/color-optical';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { resolveGrayShare } from '$stylist/color/function/resolve/gray-share';
import type { RecipeColorMixLaw } from '$stylist/color/interface/recipe/color-mix-law';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Sums of ColorMixLaw: colours at even places are results, every sum is calculated. */
export function createColorMixLawState(getProps: () => RecipeColorMixLaw) {
	const props = $derived(getProps());
	const hex = (step: ColorScaleStep) => COLOR_SCALE[step].hex;
	const rows = $derived.by((): { chain: string[]; share?: number }[] => {
		if (props.law === 2)
			return (
				[
					['blue', 'green'],
					['yellow', 'green'],
					['yellow', 'pink'],
					['blue', 'pink']
				] as const
			).map(([first, second]) => ({
				chain: [hex(first), hex(second), mergeColorOptical([hex(first), hex(second)])]
			}));
		if (props.law === 3) {
			const pink = mergeColorOptical([hex('purple'), hex('scarlet')]);
			const yellow = mergeColorOptical([hex('yellow-green'), hex('orange')]);
			const sum = mergeColorOptical([pink, yellow]);
			return [
				{ chain: [hex('purple'), hex('scarlet'), pink, yellow, sum] },
				{ chain: [hex('yellow-green'), hex('orange'), yellow, pink, sum] }
			];
		}
		return TOKEN_COLOR_SCALE_STEP.slice(0, 6).map((step) => {
			const first = hex(step);
			const second = hex(resolveColorComplement(step));
			const share = resolveGrayShare(first, second);
			return {
				chain: [first, second, mergeColorOptical([first, second], [share, 1 - share])],
				share: Math.round(share * 100)
			};
		});
	});
	return {
		get rows() {
			return rows;
		}
	};
}
export default createColorMixLawState;
