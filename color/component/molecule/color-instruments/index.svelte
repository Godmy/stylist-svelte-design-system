<script lang="ts">
	import createColorInstrumentsState from '$stylist/color/component/molecule/color-instruments/state.svelte';
	import { TOKEN_COLOR_INSTRUMENT } from '$stylist/color/const/array/color-instrument';
	import { COLOR_INSTRUMENTS_MESSAGE } from '$stylist/color/const/record/color-instruments-message';
	import type { RecipeColorInstruments } from '$stylist/color/interface/recipe/color-instruments';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		instruments = $bindable([['tone']]),
		voices = 1,
		suggested,
		oninstrument,
		class: className,
		...rest
	}: RecipeColorInstruments = $props();

	const state = createColorInstrumentsState(() => ({ instruments, voices }));
	const t = useMessage(COLOR_INSTRUMENTS_MESSAGE);
</script>

<div role="group" aria-label={t('label')} {...rest} class={['c-color-instruments', className]}>
	{#if state.rows.length > 1}
		<div class="c-color-instruments__row" role="group" aria-label={t('voices')}>
			<button
				type="button"
				aria-pressed={state.voice === undefined}
				onclick={() => (state.voice = undefined)}>{t('all')}</button
			>
			{#each state.rows as row, voice (voice)}
				<button
					type="button"
					aria-pressed={state.voice === voice}
					onclick={() => (state.voice = voice)}
					>{t('voice', {
						number: voice + 1,
						instruments: row.map((item) => t(item)).join(', ') || t('silent')
					})}</button
				>
			{/each}
		</div>
	{/if}
	<div class="c-color-instruments__row">
		{#each TOKEN_COLOR_INSTRUMENT as item (item)}
			<button
				type="button"
				class="c-color-instruments__instrument"
				aria-pressed={state.chosen(item)}
				onclick={() => {
					const added = !state.chosen(item);
					instruments = state.toggle(item);
					if (added) oninstrument?.(item);
				}}>{t(item)}</button
			>
		{/each}
		{#if suggested}
			<button type="button" onclick={() => (instruments = suggested)}>{t('suggested')}</button>
		{/if}
	</div>
	<p>{state.voice === undefined ? t('hintAll') : t('hintVoice')}</p>
</div>

<style>
	.c-color-instruments {
		display: grid;
		gap: 0.75rem;
		color: var(--color-text-primary);
		font-size: 0.9375rem;
	}

	.c-color-instruments__row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.c-color-instruments button {
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	.c-color-instruments .c-color-instruments__instrument {
		border-radius: 2rem;
	}

	.c-color-instruments button[aria-pressed='true'],
	.c-color-instruments button:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 1px;
	}

	.c-color-instruments p {
		margin: 0;
		color: var(--color-text-secondary);
		font-size: 0.875rem;
	}
</style>
