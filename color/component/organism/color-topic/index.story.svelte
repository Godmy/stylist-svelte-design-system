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
	import ColorKeyCircle from '$stylist/color/component/organism/color-key-circle/index.svelte';
	import ColorImpression from '$stylist/color/component/molecule/color-impression/index.svelte';
	import ColorCharacter from '$stylist/color/component/molecule/color-character/index.svelte';
	import ColorMixLaw from '$stylist/color/component/molecule/color-mix-law/index.svelte';
	import ColorDisc from '$stylist/color/component/molecule/color-disc/index.svelte';
	import ChromaticityDiagram from '$stylist/color/component/molecule/chromaticity-diagram/index.svelte';
	import ColorSolid from '$stylist/color/component/molecule/color-solid/index.svelte';
	import ColorRow from '$stylist/color/component/molecule/color-row/index.svelte';
	import ColorNoteTable from '$stylist/color/component/organism/color-note-table/index.svelte';
	import ColorVowelTable from '$stylist/color/component/organism/color-vowel-table/index.svelte';
	import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
	import ColorVerse from '$stylist/color/component/molecule/color-verse/index.svelte';
	import { COLOR_WORK } from '$stylist/color/const/record/color-work';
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
	{:else if props.topic === 'color-key-table'}<ColorKeyTable />
	{:else if props.topic === 'color-key-circle'}<ColorKeyCircle />
	{:else if props.topic === 'color-impression'}<ColorImpression />
	{:else if props.topic === 'color-character'}<ColorCharacter />
	{:else if props.topic === 'color-mix-law'}<ColorMixLaw />
	{:else if props.topic === 'color-disc'}<ColorDisc colors={['#ffcb06', '#3e59a8']} />
	{:else if props.topic === 'chromaticity-diagram'}<ChromaticityDiagram />
	{:else if props.topic === 'color-solid'}<ColorSolid />
	{:else if props.topic === 'color-row'}<ColorRow />
	{:else if props.topic === 'color-note-table'}<ColorNoteTable />
	{:else if props.topic === 'color-vowel-table'}<ColorVowelTable />
	{:else if props.topic === 'color-verse'}<ColorVerse
			text={COLOR_WORK['blok-twelve'].text ?? ''}
		/>{/if}
</ColorTopic>
