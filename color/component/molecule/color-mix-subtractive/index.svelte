<script lang="ts">
	import ColorMixFigure from '$stylist/color/component/molecule/color-mix-figure/index.svelte';
	import { COLOR_MIX_MESSAGE } from '$stylist/color/const/record/color-mix-message';
	import { createColorMixture } from '$stylist/color/function/create/color-mixture';
	import { mergeColorSubtractive } from '$stylist/color/function/merge/color-subtractive';
	import type { RecipeColorMixSubtractive } from '$stylist/color/interface/recipe/color-mix-subtractive';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { colors = ['#00aeef', '#ec008c', '#fff200'], ...rest }: RecipeColorMixSubtractive = $props();

	const t = useMessage(COLOR_MIX_MESSAGE);
	const mixture = $derived(createColorMixture(colors, mergeColorSubtractive));
</script>

<ColorMixFigure
	{...rest}
	{colors}
	{mixture}
	surface="#ffffff"
	label={t('subtractive', {
		first: colors[0],
		second: colors[1],
		third: colors[2],
		all: mixture.all
	})}
/>
