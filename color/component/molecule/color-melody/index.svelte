<script lang="ts">
	import createColorMelodyState from '$stylist/color/component/molecule/color-melody/state.svelte';
	import { COLOR_FERMATA_PATH } from '$stylist/color/const/value/color-fermata-path';
	import { COLOR_MELODY_MESSAGE } from '$stylist/color/const/record/color-melody-message';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import type { RecipeColorMelody } from '$stylist/color/interface/recipe/color-melody';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		notes,
		voices,
		metre,
		active,
		scale,
		system,
		class: className,
		...rest
	}: RecipeColorMelody = $props();

	const t = useMessage(COLOR_MELODY_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const state = createColorMelodyState(() => ({ notes, voices, metre, active, scale, system }));
</script>

{#snippet strip(items: (typeof state.voices)[number]['items'])}
	{#each items as { note, layers, ...item }, index (index)}
		<li
			class={[
				'c-color-melody__note',
				layers.length > 1 && 'c-color-melody__note--chord',
				item.joined && 'c-color-melody__note--joined',
				item.joins && 'c-color-melody__note--joins',
				item.active && 'c-color-melody__note--active'
			]}
			style:width="{item.width}rem"
			style:color={item.ink}
			title={[
				note.tone
					? layers.length > 1
						? layers.map((layer) => layer.name).join(', ')
						: name(note.tone.step)
					: t('rest'),
				note.tremolo && t('tremolo'),
				note.fermata && t('fermata')
			]
				.filter(Boolean)
				.join(', ')}
			aria-current={item.active ? 'true' : undefined}
		>
			<div class="c-color-melody__body">
				<!-- The highest tone is on top, as in the scores of frames 80 and 82. -->
				{#each layers as layer, order (order)}
					<span
						class={['c-color-melody__layer', layer.stripe && 'c-color-melody__layer--tremolo']}
						style:--from="{(order / layers.length) * 100}%"
						style:--to="{(1 - (order + 1) / layers.length) * 100}%"
						style:--order={layers.length - order}
						style:--stripe={layer.stripe}
						style:background-color={layer.hex}
					></span>
				{/each}
				{#if note.fermata}
					<svg
						class="c-color-melody__fermata"
						viewBox="-10 -10 20 11"
						role="img"
						aria-label={t('fermata')}
						style:color={item.light}><path d={COLOR_FERMATA_PATH} /></svg
					>
				{/if}
				{#if note.tremolo}<span class="c-color-melody__hidden">{t('tremolo')}</span>{/if}
				{#if note.tone}
					{#if note.loudness}<em>{note.loudness}</em>{/if}
					<span>{item.lyric}</span>
					{#if layers.length > 1}
						<span class="c-color-melody__hidden"
							>{layers.map((layer) => layer.name).join(', ')}</span
						>
					{:else}
						<strong>{layers[0].name}</strong>
					{/if}
					{#if item.outside}<span role="img" aria-label={t('outside')} title={t('outside')}>*</span
						>{/if}
				{:else}
					<span class="c-color-melody__hidden">{t('rest')}</span>
				{/if}
			</div>
			{#each item.bars as bar (bar)}
				<span class="c-color-melody__bar" style:left="{bar}rem"></span>
			{/each}
		</li>
	{/each}
{/snippet}

<ol
	aria-label={t('label')}
	{...rest}
	class={['c-color-melody', state.voices.length > 1 && 'c-color-melody--voices', className]}
>
	{#if metre}
		<li class="c-color-melody__metre">
			<span class="c-color-melody__hidden">{t('metre')} {metre.count}/{metre.unit}</span>
			<span aria-hidden="true">{metre.count}</span>
			<span aria-hidden="true">{metre.unit}</span>
		</li>
	{/if}
	{#if state.voices.length > 1}
		<!-- Voices meet at a common line, as the two halves of frame 80 do. -->
		<li class="c-color-melody__score">
			{#each state.voices as voice, index (index)}
				<ol
					class="c-color-melody__voice"
					aria-label={t('voice', { number: index + 1 })}
					style:--height="{voice.height}rem"
				>
					{@render strip(voice.items)}
				</ol>
			{/each}
		</li>
	{:else}
		{@render strip(state.voices[0].items)}
	{/if}
</ol>

<style>
	.c-color-melody {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 0;
		margin: 0;
		padding: 0.5rem 0;
		list-style: none;
	}

	.c-color-melody__metre {
		display: grid;
		position: relative;
		align-content: center;
		width: 1.75rem;
		height: 4.5rem;
		font-size: 1.25rem;
		font-weight: 700;
		line-height: 1.1;
		text-align: center;
	}

	.c-color-melody__note {
		position: relative;
		box-sizing: border-box;
		height: 4.5rem;
		border-radius: 0.5rem;
		font-size: 0.75rem;
		line-height: 1.3;
	}

	.c-color-melody__note--chord {
		height: 9rem;
	}

	.c-color-melody__body {
		display: grid;
		position: relative;
		align-content: end;
		justify-items: center;
		box-sizing: border-box;
		height: 100%;
		padding: 0.25rem 0;
		overflow: hidden;
		border: 1px solid #231f20;
		background: #231f20;
		border-radius: inherit;
	}

	/* Notes under a slur grow together. */
	.c-color-melody__note--joined {
		border-start-start-radius: 0;
		border-end-start-radius: 0;
	}

	.c-color-melody__note--joins {
		border-start-end-radius: 0;
		border-end-end-radius: 0;
	}

	.c-color-melody__note--joined > .c-color-melody__body {
		border-inline-start-width: 0;
	}

	.c-color-melody__note--joins > .c-color-melody__body {
		border-inline-end-width: 0;
	}

	.c-color-melody__layer {
		position: absolute;
		inset: var(--from) 0 0;
	}

	.c-color-melody__layer--tremolo {
		background-image: repeating-linear-gradient(90deg, transparent 0 5px, var(--stripe) 5px 7px);
	}

	.c-color-melody__body > .c-color-melody__fermata {
		position: absolute;
		top: 0.3rem;
		width: min(1.25rem, 90%);
		fill: currentColor;
	}

	/* Voices keep one time, so the score does not wrap. */
	.c-color-melody--voices {
		flex-wrap: nowrap;
		overflow-x: auto;
	}

	.c-color-melody--voices > .c-color-melody__metre {
		flex: none;
		height: auto;
	}

	.c-color-melody__score {
		flex: none;
		background: #231f20;
	}

	.c-color-melody__voice {
		display: flex;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.c-color-melody__voice > .c-color-melody__note {
		flex: none;
		height: var(--height);
		border-radius: 0;
	}

	.c-color-melody__voice:first-child > .c-color-melody__note {
		border-start-start-radius: 1rem;
		border-start-end-radius: 1rem;
	}

	/* The lowest voice is the upper one turned over: its layers hang from the common line. */
	.c-color-melody__voice:last-child > .c-color-melody__note {
		border-end-start-radius: 1rem;
		border-end-end-radius: 1rem;
	}

	.c-color-melody__voice:last-child .c-color-melody__layer {
		inset: 0 0 var(--to);
		z-index: var(--order);
		border-radius: 0;
	}

	.c-color-melody__voice:last-child
		.c-color-melody__layer:not(:nth-last-child(1 of .c-color-melody__layer)) {
		border-radius: 0 0 50% 50% / 0 0 1rem 1rem;
	}

	.c-color-melody__voice .c-color-melody__body {
		isolation: isolate;
	}

	.c-color-melody__voice .c-color-melody__body > :not(.c-color-melody__layer) {
		z-index: 20;
	}

	.c-color-melody__voice .c-color-melody__bar {
		inset-block: 0;
		background: #f6ecd2;
	}

	.c-color-melody__layer + .c-color-melody__layer {
		border-radius: 50% 50% 0 0 / 1rem 1rem 0 0;
	}

	/* The text stays above the layers. */
	.c-color-melody__body
		> :not(.c-color-melody__layer, .c-color-melody__hidden, .c-color-melody__fermata) {
		position: relative;
	}

	.c-color-melody__bar {
		position: absolute;
		z-index: 2;
		inset-block: -0.4rem;
		width: 3px;
		margin-left: -1.5px;
		background: var(--color-text-primary);
	}

	.c-color-melody__note--active {
		z-index: 1;
		transform: translateY(-4px);
		box-shadow: 0 0 0 3px var(--color-text-primary);
	}

	.c-color-melody__voice > .c-color-melody__note--active {
		transform: none;
		box-shadow: none;
	}

	/* The frame lies over the layers of colour. */
	.c-color-melody__voice > .c-color-melody__note--active::after {
		position: absolute;
		z-index: 3;
		inset: 0;
		border: 3px solid #ffffff;
		border-radius: inherit;
		box-shadow: inset 0 0 0 2px #231f20;
		content: '';
	}

	.c-color-melody__hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
</style>
