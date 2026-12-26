<script lang="ts">
	import { COLOR_HATCH_PATH } from '$stylist/color/const/record/color-hatch-path';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import type { RecipeColorHatch } from '$stylist/color/interface/recipe/color-hatch';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		step,
		tinted = false,
		decorative = false,
		class: className,
		...rest
	}: RecipeColorHatch = $props();

	const id = $props.id();
	const t = useMessage(COLOR_SCALE_MESSAGE);
	const hex = $derived(COLOR_SCALE[step].hex);
</script>

<svg
	viewBox="0 0 48 48"
	{...rest}
	class={['c-color-hatch', className]}
	role={decorative ? undefined : 'img'}
	aria-label={decorative ? undefined : t(step)}
	aria-hidden={decorative ? 'true' : undefined}
	style:color={tinted ? resolveColorContrast(hex) : undefined}
>
	<defs>
		<pattern id="{id}-hatch" width="12" height="12" patternUnits="userSpaceOnUse">
			<path d={COLOR_HATCH_PATH[step]} fill="none" stroke="currentColor" />
		</pattern>
	</defs>
	{#if tinted}<rect width="48" height="48" fill={hex} />{/if}
	<rect width="48" height="48" fill="url(#{id}-hatch)" />
	<rect x=".5" y=".5" width="47" height="47" fill="none" stroke="currentColor" />
</svg>

<style>
	.c-color-hatch {
		display: block;
		width: 3rem;
		height: auto;
		color: var(--color-text-primary);
	}
</style>
