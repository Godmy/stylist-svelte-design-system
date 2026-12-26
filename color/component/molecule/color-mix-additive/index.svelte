<script lang="ts">
	import ColorMixFigure from '$stylist/color/component/molecule/color-mix-figure/index.svelte';
	import { COLOR_MIX_MESSAGE } from '$stylist/color/const/record/color-mix-message';
	import { createColorMixture } from '$stylist/color/function/create/color-mixture';
	import { mergeColorAdditive } from '$stylist/color/function/merge/color-additive';
	import type { RecipeColorMixAdditive } from '$stylist/color/interface/recipe/color-mix-additive';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { colors = ['#ff0000', '#00ff00', '#0000ff'], ...rest }: RecipeColorMixAdditive = $props();

	const t = useMessage(COLOR_MIX_MESSAGE);
	const mixture = $derived(createColorMixture(colors, mergeColorAdditive));
</script>

<ColorMixFigure
	{...rest}
	{colors}
	{mixture}
	surface="#000000"
	label={t('additive', {
		first: colors[0],
		second: colors[1],
		third: colors[2],
		all: mixture.all
	})}
/>
