<script lang="ts">
	import createColorStaffState from '$stylist/color/component/molecule/color-staff/state.svelte';
	import { COLOR_STAFF_MESSAGE } from '$stylist/color/const/record/color-staff-message';
	import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { notes, active, system, class: className, ...rest }: RecipeColorStaff = $props();

	const t = useMessage(COLOR_STAFF_MESSAGE);
	const state = createColorStaffState(() => ({ notes, system }));
</script>

<div class="c-color-staff">
	<svg
		viewBox="0 0 {state.width} {state.height}"
		width={state.width}
		height={state.height}
		{...rest}
		class={className}
		role="img"
		aria-label={t('label', { notes: state.names(t('rest')) })}
	>
		{#each state.bands as band (band.number)}
			<rect x="28" y={band.y} width={state.width - 28} height={band.height} fill={band.hex} />
			<text class="c-color-staff__name" x="24" y={band.y + band.height / 2}>{band.name}</text>
		{/each}
		{#each state.columns as column, index (index)}
			{#if !column.heads.length}
				<rect x={column.x} y="0" width={column.width} height={state.height} fill="#231f20" />
			{:else}
				{#if index === active}
					<rect
						x={column.x}
						y="0"
						width={column.width}
						height={state.height}
						fill="#ffffff"
						opacity="0.4"
					/>
				{/if}
				{#each column.heads as head, order (order)}
					<line
						x1={column.x + 11}
						x2={column.x + column.width - 3}
						y1={head.y}
						y2={head.y}
						stroke="#231f20"
						stroke-width="3"
						stroke-linecap="round"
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

	.c-color-staff__lyric {
		font-size: 8px;
		font-weight: 700;
		text-anchor: middle;
		dominant-baseline: central;
	}
</style>
