<script lang="ts">
	import ColorChord from '$stylist/color/component/molecule/color-chord/index.svelte';
	import createColorKeyCircleState from '$stylist/color/component/organism/color-key-circle/state.svelte';
	import { COLOR_KEY_CIRCLE_MESSAGE } from '$stylist/color/const/record/color-key-circle-message';
	import { COLOR_KEY_MINOR_MESSAGE } from '$stylist/color/const/record/color-key-minor-message';
	import { COLOR_KEY_TABLE_MESSAGE } from '$stylist/color/const/record/color-key-table-message';
	import type { RecipeColorKeyCircle } from '$stylist/color/interface/recipe/color-key-circle';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		tonic = $bindable('scarlet'),
		mode = $bindable('major'),
		onkey,
		class: className,
		...rest
	}: RecipeColorKeyCircle = $props();

	const t = useMessage(COLOR_KEY_CIRCLE_MESSAGE);
	const major = useMessage(COLOR_KEY_TABLE_MESSAGE);
	const minor = useMessage(COLOR_KEY_MINOR_MESSAGE);
	const state = createColorKeyCircleState(() => ({ tonic, mode }));
</script>

<div {...rest} class={['c-color-key-circle', className]}>
	<svg viewBox="-120 -120 240 240" role="group" aria-label={t('label')}>
		{#each state.sectors as sector (sector.key)}
			<path d={sector.path} fill={sector.hex} />
			{#each sector.places as place (place.mode)}
				{@const chosen = place.step === state.tonic && place.mode === state.mode}
				<g
					class="c-color-key-circle__key"
					role="button"
					tabindex="0"
					aria-label={place.mode === 'major' ? major(place.key) : minor(place.key)}
					aria-pressed={chosen}
					onclick={() => {
						({ step: tonic, mode } = place);
						onkey?.(place.step, place.mode);
					}}
					onkeydown={(event) => {
						if (event.key !== 'Enter' && event.key !== ' ') return;
						event.preventDefault();
						({ step: tonic, mode } = place);
						onkey?.(place.step, place.mode);
					}}
				>
					{#if chosen}
						<circle
							class="c-color-key-circle__chosen"
							cx={place.x + place.size / 2}
							cy={place.y + place.size / 2}
							r={place.size / 2 + 2}
						/>
					{/if}
					<ColorChord
						root={place.step}
						mode={place.mode}
						decorative
						x={place.x}
						y={place.y}
						width={place.size}
						height={place.size}
						style="width: {place.size}px; height: {place.size}px"
					/>
				</g>
			{/each}
		{/each}
		<circle r="46" fill={state.color} />
		<ColorChord
			root={state.tonic}
			mode={state.mode}
			decorative
			x="-34"
			y="-34"
			width="68"
			height="68"
			style="width: 68px; height: 68px"
		/>
	</svg>
	<p class="c-color-key-circle__name" aria-live="polite">
		{state.mode === 'major' ? major(state.key) : minor(state.key)}
	</p>
</div>

<style>
	.c-color-key-circle {
		width: 100%;
		max-width: 34rem;
		color: var(--color-text-primary);
	}

	.c-color-key-circle > svg {
		display: block;
	}

	.c-color-key-circle__key {
		cursor: pointer;
		outline: none;
	}

	.c-color-key-circle__chosen {
		fill: #ffffff;
		stroke: #231f20;
		stroke-width: 2;
	}

	.c-color-key-circle__key:focus-visible {
		outline: 3px solid var(--color-border-focus, #2563eb);
		outline-offset: 2px;
	}

	.c-color-key-circle__name {
		margin: 0.75rem 0 0;
		font-weight: 600;
		text-align: center;
	}
</style>
