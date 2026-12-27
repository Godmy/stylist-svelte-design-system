<script lang="ts">
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { COLOR_SIGN_PATH } from '$stylist/color/const/record/color-sign-path';
	import type { RecipeColorSign } from '$stylist/color/interface/recipe/color-sign';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		step,
		decorative = false,
		filled = false,
		class: className,
		...rest
	}: RecipeColorSign = $props();

	const t = useMessage(COLOR_SCALE_MESSAGE);
</script>

<svg
	viewBox="0 0 24 24"
	width="24"
	height="24"
	{...rest}
	class={['c-color-sign', className]}
	role={decorative ? undefined : 'img'}
	aria-label={decorative ? undefined : t(step)}
	aria-hidden={decorative ? 'true' : undefined}
>
	<path
		d={COLOR_SIGN_PATH[step]}
		fill={filled ? 'currentColor' : 'none'}
		stroke="currentColor"
		stroke-width="1.75"
		stroke-linejoin="round"
	/>
</svg>

<style>
	.c-color-sign {
		display: inline-block;
	}
</style>
