<script lang="ts">
	import ColorHatch from '$stylist/color/component/atom/color-hatch/index.svelte';
	import ColorCircle from '$stylist/color/component/molecule/color-circle/index.svelte';
	import ColorMixAdditive from '$stylist/color/component/molecule/color-mix-additive/index.svelte';
	import ColorMixSubtractive from '$stylist/color/component/molecule/color-mix-subtractive/index.svelte';
	import ColorScale from '$stylist/color/component/molecule/color-scale/index.svelte';
	import ColorVisionModel from '$stylist/color/component/molecule/color-vision-model/index.svelte';
	import ElectromagneticScale from '$stylist/color/component/molecule/electromagnetic-scale/index.svelte';
	import EyeDiagram from '$stylist/color/component/molecule/eye-diagram/index.svelte';
	import EyeSensitivity from '$stylist/color/component/molecule/eye-sensitivity/index.svelte';
	import PrismDispersion from '$stylist/color/component/molecule/prism-dispersion/index.svelte';
	import SpectrumBand from '$stylist/color/component/molecule/spectrum-band/index.svelte';
	import ColorKeyTable from '$stylist/color/component/organism/color-key-table/index.svelte';
	import ColorTopic from '$stylist/color/component/organism/color-topic/index.svelte';
	import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
	import type { RecipeColorTopic } from '$stylist/color/interface/recipe/color-topic';

	let props: RecipeColorTopic = $props();
</script>

<ColorTopic {...props}>
	{#if props.topic === 'prism-dispersion'}<PrismDispersion />
	{:else if props.topic === 'electromagnetic-scale'}<ElectromagneticScale />
	{:else if props.topic === 'spectrum-band'}<SpectrumBand />
	{:else if props.topic === 'eye-diagram'}<EyeDiagram />
	{:else if props.topic === 'eye-sensitivity'}<EyeSensitivity />
	{:else if props.topic === 'color-vision-model'}<ColorVisionModel />
	{:else if props.topic === 'color-mix-additive'}<ColorMixAdditive />
	{:else if props.topic === 'color-mix-subtractive'}<ColorMixSubtractive />
	{:else if props.topic === 'color-circle'}<ColorCircle />
	{:else if props.topic === 'color-scale'}
		<ColorScale layers={['name', 'hatch', 'sign', 'wavelength', 'note', 'vowel']} />
	{:else if props.topic === 'color-hatch'}
		<div style="display: flex; flex-wrap: wrap; gap: 0.5rem">
			{#each TOKEN_COLOR_SCALE_STEP as step (step)}<ColorHatch {step} tinted />{/each}
		</div>
	{:else if props.topic === 'color-key-table'}<ColorKeyTable />{/if}
</ColorTopic>
