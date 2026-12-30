<script lang="ts">
	import ColorComposer from '$stylist/color/component/organism/color-composer/index.svelte';
	import createColorPlaylistState from '$stylist/color/component/page/color-playlist/state.svelte';
	import { TOKEN_COLOR_CATALOG } from '$stylist/color/const/array/color-catalog';
	import { COLOR_PLAYLIST_MESSAGE } from '$stylist/color/const/record/color-playlist-message';
	import type { RecipeColorPlaylist } from '$stylist/color/interface/recipe/color-playlist';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let {
		catalog = $bindable('winter'),
		works,
		class: className,
		...rest
	}: RecipeColorPlaylist = $props();

	const state = createColorPlaylistState(() => ({ catalog, works }));
	const locale = useLocale();
	const t = useMessage(COLOR_PLAYLIST_MESSAGE);
</script>

<main aria-label={t('label')} {...rest} class={['c-color-playlist', className]}>
	{#if !works}
		<div class="c-color-playlist__catalogs" role="group" aria-label={t('catalogs')}>
			{#each TOKEN_COLOR_CATALOG as item (item)}
				<button
					type="button"
					class="c-color-playlist__catalog"
					aria-pressed={catalog === item}
					onclick={() => (catalog = item)}>{t(item)}</button
				>
			{/each}
		</div>
	{/if}
	<div class="c-color-playlist__pieces" role="group" aria-label={t('pieces')}>
		{#each state.pieces as { id, work, colors } (id)}
			<button
				type="button"
				class="c-color-playlist__piece"
				aria-pressed={state.chosen(work)}
				onclick={() => state.choose(work)}
			>
				<span class="c-color-playlist__cover" aria-hidden="true">
					{#each colors as color, order (order)}<span style:background-color={color}></span>{/each}
				</span>
				<strong>{pickLocalized(work.title, locale.locale, locale.fallback)}</strong>
				{#if work.note}
					<span>{pickLocalized(work.note, locale.locale, locale.fallback)}</span>
				{/if}
			</button>
		{/each}
	</div>
	<!-- Another catalogue or piece starts the composer anew, so the previous one falls silent. -->
	{#key `${catalog} ${state.turn}`}
		<ColorComposer
			works={state.works}
			bind:text={state.draft.text}
			bind:notation={state.draft.notation}
			bind:tempo={state.draft.tempo}
			bind:key={state.draft.key}
			bind:mode={state.draft.mode}
			bind:instruments={state.draft.instruments}
			suggested={state.draft.suggested}
		/>
	{/key}
</main>

<style>
	.c-color-playlist {
		display: grid;
		align-content: start;
		gap: 1.5rem;
		min-width: 0;
		padding: 1.5rem;
		color: var(--color-text-primary);
	}

	.c-color-playlist__catalogs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.c-color-playlist__catalog {
		padding: 0.5rem 1rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 2rem;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	.c-color-playlist__pieces {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: 1rem;
	}

	.c-color-playlist__piece {
		display: grid;
		align-content: start;
		gap: 0.5rem;
		padding: 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.5rem;
		background: none;
		color: inherit;
		font: inherit;
		text-align: start;
		cursor: pointer;
	}

	.c-color-playlist__catalog[aria-pressed='true'],
	.c-color-playlist__catalog:focus-visible,
	.c-color-playlist__piece[aria-pressed='true'],
	.c-color-playlist__piece:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 1px;
	}

	.c-color-playlist__cover {
		display: flex;
		height: 2.5rem;
		overflow: hidden;
		border-radius: 0.25rem;
	}

	.c-color-playlist__cover > span {
		flex: 1;
	}
</style>
