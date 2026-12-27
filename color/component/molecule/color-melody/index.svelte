<script lang="ts">
	import { COLOR_MELODY_MESSAGE } from '$stylist/color/const/record/color-melody-message';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
	import type { RecipeColorMelody } from '$stylist/color/interface/recipe/color-melody';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { notes, active, scale, system, class: className, ...rest }: RecipeColorMelody = $props();

	const t = useMessage(COLOR_MELODY_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
</script>

<ol aria-label={t('label')} {...rest} class={['c-color-melody', className]}>
	{#each notes as note, index (index)}
		{@const layers = resolveNoteLayers(note, system)}
		{@const outside =
			!!note.tone &&
			!!scale &&
			[note.tone, ...(note.chord ?? [])].some((tone) => !scale.includes(tone.step))}
		<li
			class={[
				'c-color-melody__note',
				layers.length > 1 && 'c-color-melody__note--chord',
				index === active && 'c-color-melody__note--active'
			]}
			style:width="{note.beats * 2.75}rem"
			style:color={resolveColorContrast(layers.at(-1)?.hex ?? '#231f20')}
			title={note.tone
				? layers.length > 1
					? layers.map((layer) => layer.name).join(', ')
					: name(note.tone.step)
				: t('rest')}
			aria-current={index === active ? 'true' : undefined}
		>
			<!-- The highest tone is on top, as in the scores of frames 80 and 82. -->
			{#each layers as layer, order (order)}
				<span
					class="c-color-melody__layer"
					style:top="{(order / layers.length) * 100}%"
					style:background-color={layer.hex}
				></span>
			{/each}
			{#if note.tone}
				{#if note.loudness}<em>{note.loudness}</em>{/if}
				<span>{note.lyric ?? ''}</span>
				{#if layers.length > 1}
					<span class="c-color-melody__hidden">{layers.map((layer) => layer.name).join(', ')}</span>
				{:else}
					<strong>{layers[0].name}</strong>
				{/if}
				{#if outside}<span role="img" aria-label={t('outside')} title={t('outside')}>*</span>{/if}
			{:else}
				<span class="c-color-melody__hidden">{t('rest')}</span>
			{/if}
		</li>
	{/each}
</ol>

<style>
	.c-color-melody {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 0;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.c-color-melody__note {
		display: grid;
		position: relative;
		align-content: end;
		justify-items: center;
		box-sizing: border-box;
		min-width: 1rem;
		height: 4.5rem;
		padding: 0.25rem 0;
		overflow: hidden;
		border: 1px solid #231f20;
		background: #231f20;
		border-radius: 0.5rem;
		font-size: 0.75rem;
		line-height: 1.3;
	}

	.c-color-melody__note--chord {
		height: 9rem;
	}

	.c-color-melody__layer {
		position: absolute;
		inset: 0;
	}

	.c-color-melody__layer + .c-color-melody__layer {
		border-radius: 50% 50% 0 0 / 1rem 1rem 0 0;
	}

	/* The text stays above the layers. */
	.c-color-melody__note > :not(.c-color-melody__layer, .c-color-melody__hidden) {
		position: relative;
	}

	.c-color-melody__note--active {
		z-index: 1;
		transform: translateY(-4px);
		box-shadow: 0 0 0 3px var(--color-text-primary);
	}

	.c-color-melody__hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
</style>
