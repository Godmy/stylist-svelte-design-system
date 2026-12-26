<script lang="ts">
	import { COLOR_MELODY_MESSAGE } from '$stylist/color/const/record/color-melody-message';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
	import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
	import type { RecipeColorMelody } from '$stylist/color/interface/recipe/color-melody';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { notes, active, scale, class: className, ...rest }: RecipeColorMelody = $props();

	const t = useMessage(COLOR_MELODY_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
</script>

<ol aria-label={t('label')} {...rest} class={['c-color-melody', className]}>
	{#each notes as note, index (index)}
		{@const hex = note.tone ? resolveToneColor(note.tone) : '#231f20'}
		{@const outside = !!note.tone && !!scale && !scale.includes(note.tone.step)}
		<li
			class={['c-color-melody__note', index === active && 'c-color-melody__note--active']}
			style:width="{note.beats * 2.75}rem"
			style:background-color={hex}
			style:color={resolveColorContrast(hex)}
			title={note.tone ? name(note.tone.step) : t('rest')}
			aria-current={index === active ? 'true' : undefined}
		>
			{#if note.tone}
				<span>{note.lyric ?? ''}</span>
				<strong>{resolveToneName(note.tone)}</strong>
				{#if outside}<span role="img" aria-label={t('outside')} title={t('outside')}>*</span>{/if}
			{:else}
				<span class="c-color-melody__rest">{t('rest')}</span>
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
		border-radius: 0.5rem;
		font-size: 0.75rem;
		line-height: 1.3;
	}

	.c-color-melody__note--active {
		z-index: 1;
		transform: translateY(-4px);
		box-shadow: 0 0 0 3px var(--color-text-primary);
	}

	.c-color-melody__rest {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
</style>
