<script lang="ts">
	import createColorStaffState from '$stylist/color/component/molecule/color-staff/state.svelte';
	import { COLOR_FERMATA_PATH } from '$stylist/color/const/value/color-fermata-path';
	import { COLOR_MELODY_MESSAGE } from '$stylist/color/const/record/color-melody-message';
	import { COLOR_STAFF_MESSAGE } from '$stylist/color/const/record/color-staff-message';
	import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		notes,
		voices,
		metre,
		active,
		system,
		class: className,
		...rest
	}: RecipeColorStaff = $props();

	const t = useMessage(COLOR_STAFF_MESSAGE);
	const word = useMessage(COLOR_MELODY_MESSAGE);
	const state = createColorStaffState(() => ({ notes, voices, metre, active, system }));
</script>

<div class="c-color-staff">
	<svg
		viewBox="0 0 {state.width} {state.height}"
		width={state.width}
		height={state.height}
		{...rest}
		class={className}
		role="img"
		aria-label={t('label', { notes: state.names(word) })}
	>
		{#each state.bands as band (band.number)}
			<rect x="28" y={band.y} width={state.width - 28} height={band.height} fill={band.hex} />
			<text class="c-color-staff__name" x="24" y={band.y + band.height / 2}>{band.name}</text>
		{/each}
		{#if metre}
			<text class="c-color-staff__metre" x="42" y={state.height / 2 - 8}>{metre.count}</text>
			<text class="c-color-staff__metre" x="42" y={state.height / 2 + 8}>{metre.unit}</text>
		{/if}
		{#if state.active}
			<rect
				x={state.active.x}
				y="0"
				width={state.active.width}
				height={state.height}
				fill="#ffffff"
				opacity="0.4"
			/>
		{/if}
		{#each state.silences as silence (silence.x)}
			<rect {...silence} y="0" height={state.height} fill="#231f20" />
		{/each}
		{#each state.columns as column, index (index)}
			{#if column.stem}
				<line {...column.stem} stroke="#231f20" stroke-width="2" />
			{/if}
			{#if column.fermata}
				<path
					d={COLOR_FERMATA_PATH}
					transform="translate({column.x + 12} {column.fermata})"
					fill="#231f20"
				/>
			{/if}
			{#if column.heads.length}
				{#each column.heads as head, order (order)}
					<line
						x1={column.x + 11}
						x2={Math.max(column.x + column.width - 3, column.x + 11)}
						y1={head.y}
						y2={head.y}
						stroke="#231f20"
						stroke-width={column.tremolo ? 9 : 3}
						stroke-dasharray={column.tremolo ? '2 3' : undefined}
						stroke-linecap={column.tremolo ? 'butt' : 'round'}
					/>
					<circle cx={column.x + 12} cy={head.y} r="10.5" fill="#231f20" />
					{#if order === 0 && column.lyric}
						<text class="c-color-staff__lyric" x={column.x + 12} y={head.y} fill={head.hex}
							>{column.lyric}</text
						>
					{/if}
				{/each}
			{/if}
		{/each}
		{#each state.bars as x (x)}
			<line x1={x} x2={x} y1="0" y2={state.height} stroke="#231f20" stroke-width="2" />
		{/each}
		{#each state.slurs as slur, index (index)}
			<path
				d="M{slur.start} {slur.y}Q{(slur.start + slur.end) / 2} {slur.y + 14} {slur.end} {slur.y}"
				fill="none"
				stroke="#231f20"
				stroke-width="2"
			/>
		{/each}
	</svg>
</div>

<style>
	.c-color-staff {
		overflow-x: auto;
	}

	.c-color-staff svg {
		display: block;
	}

	.c-color-staff__name {
		fill: var(--color-text-primary);
		font-size: 10px;
		text-anchor: end;
		dominant-baseline: central;
	}

	.c-color-staff__metre {
		fill: #231f20;
		font-size: 17px;
		font-weight: 700;
		text-anchor: middle;
		dominant-baseline: central;
	}

	.c-color-staff__lyric {
		font-size: 8px;
		font-weight: 700;
		text-anchor: middle;
		dominant-baseline: central;
	}
</style>
