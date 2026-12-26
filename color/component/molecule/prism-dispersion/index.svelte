<script lang="ts">
	import createPrismDispersionState from '$stylist/color/component/molecule/prism-dispersion/state.svelte';
	import { COLOR_PRISM_DISPERSION_MESSAGE } from '$stylist/color/const/record/prism-dispersion-message';
	import type { RecipePrismDispersion } from '$stylist/color/interface/recipe/prism-dispersion';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { spread, class: className, ...rest }: RecipePrismDispersion = $props();

	const state = createPrismDispersionState(() => ({ spread }));
	const t = useMessage(COLOR_PRISM_DISPERSION_MESSAGE);
</script>

<!-- The scene is a dark room, so its colours do not follow the theme. -->
<svg
	viewBox="0 0 540 230"
	{...rest}
	class={['c-prism-dispersion', className]}
	role="img"
	aria-label={t('label')}
>
	<rect width="540" height="230" fill="#0b0b0f" />
	<path d="M200 40L280 178.56H120Z" fill="#ffffff1f" stroke="#ffffff99" stroke-width="1.5" />
	<!-- The beam reaches the face at 55° to its normal, that is 25° above the horizontal. -->
	<path d="M10 179.23L160 109.28" stroke="#fff" stroke-width="3" />
	{#each state.wedges as wedge (wedge.wavelength)}
		<path d={wedge.path} fill={wedge.hex} stroke={wedge.hex} stroke-width=".6" />
	{/each}
	<path d="M451 10V220" stroke="#ffffff99" stroke-width="2" />
	<g class="c-prism-dispersion__text">
		<text x="12" y="204">{t('white')}</text>
		<text x="460" y={state.red.y}>{t('red')}</text>
		<text x="460" y={state.violet.y + 6}>{t('violet')}</text>
	</g>
</svg>

<style>
	.c-prism-dispersion {
		display: block;
		width: 100%;
		max-width: 40rem;
		height: auto;
	}

	.c-prism-dispersion__text {
		fill: #fff;
		font-size: 13px;
	}
</style>
