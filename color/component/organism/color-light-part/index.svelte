<script lang="ts">
	import createColorLightPartState from '$stylist/color/component/organism/color-light-part/state.svelte';
	import { COLOR_LIGHT_PART_MESSAGE } from '$stylist/color/const/record/color-light-part-message';
	import type { RecipeColorLightPart } from '$stylist/color/interface/recipe/color-light-part';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let {
		strands,
		palette,
		division = 1,
		columns = 20,
		remarks,
		tempo = 30,
		class: className,
		...rest
	}: RecipeColorLightPart = $props();

	const state = createColorLightPartState(() => ({
		strands,
		palette,
		division,
		columns,
		remarks,
		tempo
	}));
	const t = useMessage(COLOR_LIGHT_PART_MESSAGE);
	const locale = useLocale();
</script>

<div {...rest} class={['c-color-light-part', className]}>
	<div class="c-color-light-part__screen" role="img" aria-label={t('screen')}>
		{#each state.lights as hex, index (index)}<span style:background-color={hex}></span>{/each}
	</div>

	<div class="c-color-light-part__bar">
		<button type="button" onclick={() => state.toggle()}
			>{state.playing ? t('stop') : t('play')}</button
		>
		<label
			><span
				>{t('bar', { bar: state.bar, bars: state.bars })}{#if state.remark}<em
						>&nbsp;— {pickLocalized(state.remark.text, locale.locale, locale.fallback)}</em
					>{/if}</span
			>
			<input type="range" min="1" max={state.bars} bind:value={state.bar} />
		</label>
	</div>

	<div class="c-color-light-part__strip" role="img" aria-label={t('strip', { bars: state.bars })}>
		{#each state.rows as row (row.start)}
			<div class="c-color-light-part__remarks">
				<span>{row.start / state.division + 1}</span>
				{#each row.remarks as remark (remark.bar)}
					<span
						style:left="{(((remark.bar - 1) * state.division - row.start) / state.width) * 100}%"
						>{pickLocalized(remark.text, locale.locale, locale.fallback)}</span
					>
				{/each}
			</div>
			<svg
				viewBox="0 0 {state.width} {row.lights.length * 2}"
				preserveAspectRatio="none"
				style:height="{row.lights.length * 0.75}rem"
			>
				{#each row.lights as runs, index (index)}
					{#each runs as run (run.start)}
						<rect
							x={run.start - row.start}
							y={index * 2}
							width={run.length}
							height="2"
							fill={palette[run.code] ?? '#000000'}
						/>
					{/each}
				{/each}
				{#if state.position >= row.start && state.position < row.start + state.width}
					<line
						x1={state.position - row.start}
						x2={state.position - row.start}
						y2={row.lights.length * 2}
						vector-effect="non-scaling-stroke"
					/>
				{/if}
			</svg>
		{/each}
	</div>
</div>

<style>
	.c-color-light-part {
		display: grid;
		gap: 1rem;
		color: var(--color-text-primary);
		font-size: 0.9375rem;
	}

	.c-color-light-part__screen {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		height: 9rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.5rem;
	}

	/* Lights change softly: sharp flashes may be dangerous. */
	.c-color-light-part__screen span {
		flex: 1;
		transition: background-color 400ms ease;
	}

	@media (prefers-reduced-motion: reduce) {
		.c-color-light-part__screen span {
			transition-duration: 2s;
		}
	}

	.c-color-light-part__bar {
		display: flex;
		align-items: end;
		gap: 1rem;
	}

	.c-color-light-part__bar button {
		min-width: 8rem;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.c-color-light-part__bar label {
		display: grid;
		flex: 1;
		gap: 0.25rem;
	}

	.c-color-light-part__strip svg {
		display: block;
		width: 100%;
	}

	.c-color-light-part__strip line {
		stroke: #ffffff;
		stroke-width: 3px;
	}

	.c-color-light-part__remarks {
		position: relative;
		height: 1.5rem;
		padding-top: 0.25rem;
		color: var(--color-text-secondary);
		font-size: 0.75rem;
		line-height: 1.5;
		white-space: nowrap;
	}

	.c-color-light-part__remarks span + span {
		position: absolute;
		padding-inline-start: 1.75rem;
	}
</style>
