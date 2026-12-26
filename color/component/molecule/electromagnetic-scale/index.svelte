<script lang="ts">
	import createElectromagneticScaleState from '$stylist/color/component/molecule/electromagnetic-scale/state.svelte';
	import { COLOR_ELECTROMAGNETIC_SCALE_MESSAGE } from '$stylist/color/const/record/electromagnetic-scale-message';
	import { transformWavelengthToHex } from '$stylist/color/function/transform/wavelength-to-hex';
	import type { RecipeElectromagneticScale } from '$stylist/color/interface/recipe/electromagnetic-scale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { bands, class: className, ...rest }: RecipeElectromagneticScale = $props();

	const id = $props.id();
	const state = createElectromagneticScaleState(() => ({ bands }));
	const t = useMessage(COLOR_ELECTROMAGNETIC_SCALE_MESSAGE);
</script>

<svg
	viewBox="0 0 730 {state.height + 24}"
	{...rest}
	class={['c-electromagnetic-scale', className]}
	role="img"
	aria-label="{t('label')}: {state.rows.map((row) => t(row.band)).join(', ')}"
>
	<defs>
		<linearGradient id="{id}-visible">
			{#each [400, 440, 480, 510, 550, 580, 620, 700] as wavelength (wavelength)}
				<stop offset={(wavelength - 380) / 400} stop-color={transformWavelengthToHex(wavelength)} />
			{/each}
		</linearGradient>
	</defs>
	{#each state.decades as decade (decade.x)}
		<path class="c-electromagnetic-scale__grid" d="M{decade.x} 24V{state.height}" />
		<text class="c-electromagnetic-scale__power" x={decade.x} y="16"
			>10<tspan dy="-5" font-size="8">{decade.power}</tspan></text
		>
	{/each}
	{#each state.rows as row (row.band)}
		<text class="c-electromagnetic-scale__name" x="0" y={row.y + 13}>{t(row.band)}</text>
		<rect
			class="c-electromagnetic-scale__band"
			x={row.x}
			y={row.y}
			width={row.width}
			height="18"
			style:fill={row.band === 'visible' ? `url(#${id}-visible)` : undefined}
		/>
	{/each}
	<text class="c-electromagnetic-scale__unit" x="710" y={state.height + 16}>{t('unit')}</text>
</svg>

<style>
	.c-electromagnetic-scale {
		display: block;
		width: 100%;
		min-width: 36rem;
		height: auto;
		color: var(--color-text-primary);
		font-size: 13px;
	}

	.c-electromagnetic-scale__grid {
		stroke: var(--color-border-primary);
	}

	.c-electromagnetic-scale__name {
		fill: currentColor;
	}

	.c-electromagnetic-scale__band {
		fill: var(--color-text-secondary);
	}

	.c-electromagnetic-scale__power,
	.c-electromagnetic-scale__unit {
		fill: var(--color-text-secondary);
		font-size: 11px;
		text-anchor: middle;
	}

	.c-electromagnetic-scale__unit {
		text-anchor: end;
	}
</style>
