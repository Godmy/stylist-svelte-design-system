<script lang="ts">
	import type { RecipeColorMixFigure } from '$stylist/color/interface/recipe/color-mix-figure';

	let {
		colors,
		mixture,
		label,
		surface,
		class: className,
		...rest
	}: RecipeColorMixFigure = $props();

	const id = $props.id();
</script>

<svg
	viewBox="0 0 200 190"
	{...rest}
	class={['c-color-mix-figure', className]}
	role="img"
	aria-label={label}
>
	<defs>
		<clipPath id="{id}-second"><circle cx="70" cy="122" r="52" /></clipPath>
		<clipPath id="{id}-third"><circle cx="130" cy="122" r="52" /></clipPath>
	</defs>
	<rect width="200" height="190" fill={surface} />
	<circle cx="100" cy="68" r="52" fill={colors[0]} />
	<circle cx="70" cy="122" r="52" fill={colors[1]} />
	<circle cx="130" cy="122" r="52" fill={colors[2]} />
	<circle cx="100" cy="68" r="52" fill={mixture.firstSecond} clip-path="url(#{id}-second)" />
	<circle cx="100" cy="68" r="52" fill={mixture.thirdFirst} clip-path="url(#{id}-third)" />
	<circle cx="70" cy="122" r="52" fill={mixture.secondThird} clip-path="url(#{id}-third)" />
	<g clip-path="url(#{id}-second)">
		<circle cx="100" cy="68" r="52" fill={mixture.all} clip-path="url(#{id}-third)" />
	</g>
</svg>

<style>
	.c-color-mix-figure {
		display: block;
		width: 100%;
		max-width: 20rem;
		height: auto;
	}
</style>
