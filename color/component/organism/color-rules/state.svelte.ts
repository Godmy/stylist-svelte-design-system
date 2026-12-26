import { COLOR_RULE } from '$stylist/color/const/record/color-rule';
import type { RecipeColorRules } from '$stylist/color/interface/recipe/color-rules';

/** Rules of ColorRules in the requested order; unknown keys are skipped. */
export function createColorRulesState(getProps: () => RecipeColorRules) {
	const props = $derived(getProps());
	const entries = $derived(
		(props.rules ?? Object.keys(COLOR_RULE)).flatMap((key) =>
			COLOR_RULE[key] ? [{ key, ...COLOR_RULE[key] }] : []
		)
	);
	return {
		get entries() {
			return entries;
		}
	};
}
export default createColorRulesState;
