<script lang="ts">
	import ColorKeyboard from '$stylist/color/component/molecule/color-keyboard/index.svelte';
	import ColorMelody from '$stylist/color/component/molecule/color-melody/index.svelte';
	import ColorText from '$stylist/color/component/molecule/color-text/index.svelte';
	import createColorComposerState from '$stylist/color/component/organism/color-composer/state.svelte';
	import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
	import { COLOR_COMPOSER_MESSAGE } from '$stylist/color/const/record/color-composer-message';
	import { COLOR_KEY_TABLE_MESSAGE } from '$stylist/color/const/record/color-key-table-message';
	import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let {
		text = $bindable(''),
		notation = $bindable(''),
		tempo = $bindable(120),
		key = $bindable(''),
		works,
		class: className,
		...rest
	}: RecipeColorComposer = $props();

	const state = createColorComposerState(() => ({ text, notation, tempo, key, works }));
	const locale = useLocale();
	const t = useMessage(COLOR_COMPOSER_MESSAGE);
	const keyName = useMessage(COLOR_KEY_TABLE_MESSAGE);
</script>

<div {...rest} class={['c-color-composer', className]}>
	<div class="c-color-composer__screen" role="img" aria-label={t('screen')}>
		{#each state.screen as hex, order (order)}<span style:background-color={hex}></span>{/each}
	</div>

	<div class="c-color-composer__bar">
		<button
			type="button"
			class="c-color-composer__main"
			disabled={!state.notes.length}
			onclick={() => (state.playing ? state.stop() : state.play())}
			>{state.playing ? t('stop') : t('play')}</button
		>
		<label
			>{t('tempo')}
			<input type="number" min="30" max="300" bind:value={tempo} />
		</label>
		<label
			>{t('key')}
			<select bind:value={key}>
				<option value="">{t('any')}</option>
				{#each TOKEN_COLOR_KEY as item (item)}<option value={item}>{keyName(item)}</option>{/each}
			</select>
		</label>
		<label
			>{t('work')}
			<select
				onchange={(event) => {
					const chosen = state.open(event.currentTarget.value);
					if (chosen) ({ text, notation, tempo, key } = chosen);
				}}
			>
				<option value="">{t('none')}</option>
				{#each Object.entries(state.works) as [id, item] (id)}
					<option value={id}>{pickLocalized(item.title, locale.locale, locale.fallback)}</option>
				{/each}
			</select>
		</label>
	</div>

	{#if state.work}
		<p class="c-color-composer__hint">
			{pickLocalized(state.work.author, locale.locale, locale.fallback)}
			({pickLocalized(state.work.source, locale.locale, locale.fallback)}).
			{#if state.work.note}{pickLocalized(state.work.note, locale.locale, locale.fallback)}{/if}
		</p>
	{/if}

	{#if state.notes.length}
		<ColorMelody notes={state.notes} active={state.active} scale={state.scale} />
	{:else}
		<p class="c-color-composer__hint">{t('empty')}</p>
	{/if}

	<div class="c-color-composer__field">
		<label
			>{t('text')}
			<textarea rows="3" bind:value={text}></textarea>
		</label>
		<p class="c-color-composer__hint">{t('hint')}</p>
		{#if text}<ColorText {text} active={state.syllable} />{/if}
		<button type="button" disabled={!text.trim()} onclick={() => (notation = state.compose())}
			>{t('compose')}</button
		>
	</div>

	<div class="c-color-composer__field">
		<strong>{t('keyboard')}</strong>
		<ColorKeyboard
			octaves={[3, 4, 5]}
			active={state.current}
			scale={state.scale}
			onnote={(tone) => (notation = state.append(tone))}
		/>
		<div class="c-color-composer__bar">
			<label
				>{t('beats')}
				<select bind:value={state.beats}>
					{#each [0.5, 1, 2, 3, 4] as value (value)}<option {value}>{value}</option>{/each}
				</select>
			</label>
			<label class="c-color-composer__check"
				><input type="checkbox" bind:checked={state.stacking} />
				{t('stack')}</label
			>
			<button type="button" onclick={() => (notation = state.append())}>{t('rest')}</button>
			<button type="button" disabled={!state.notes.length} onclick={() => (notation = state.undo())}
				>{t('undo')}</button
			>
			<button
				type="button"
				disabled={!notation}
				onclick={() => {
					state.stop();
					notation = '';
				}}>{t('clear')}</button
			>
		</div>
		<label
			>{t('notation')}
			<textarea rows="2" spellcheck="false" bind:value={notation} oninput={() => state.stop()}
			></textarea>
		</label>
		{#if state.unknown.length}
			<p role="alert">{t('unknown', { words: state.unknown.join(', ') })}</p>
		{/if}
	</div>
</div>

<style>
	.c-color-composer {
		display: grid;
		gap: 1.25rem;
		color: var(--color-text-primary);
		font-size: 0.9375rem;
	}

	.c-color-composer__screen {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		height: 9rem;
		background: #000000;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.5rem;
	}

	/* Fast flashes of colour are uncomfortable and may be dangerous: fade between them. */
	.c-color-composer__screen span {
		flex: 1;
		transition: background-color 180ms ease;
	}

	@media (prefers-reduced-motion: reduce) {
		.c-color-composer__screen span {
			transition-duration: 1s;
		}
	}

	.c-color-composer__bar {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: 0.75rem;
	}

	.c-color-composer__field {
		display: grid;
		justify-items: start;
		gap: 0.75rem;
	}

	.c-color-composer__field > :global(.c-color-keyboard),
	.c-color-composer__field > label {
		width: 100%;
	}

	.c-color-composer label {
		display: grid;
		gap: 0.25rem;
	}

	.c-color-composer label.c-color-composer__check {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding-block: 0.5rem;
	}

	.c-color-composer__hint {
		margin: 0;
		color: var(--color-text-secondary);
		font-size: 0.875rem;
	}

	.c-color-composer :is(textarea, input, select),
	.c-color-composer__bar > button,
	.c-color-composer__field > button {
		box-sizing: border-box;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: var(--color-background-primary, transparent);
		color: inherit;
		font: inherit;
	}

	.c-color-composer textarea {
		width: 100%;
		resize: vertical;
	}

	.c-color-composer button:not(:disabled) {
		cursor: pointer;
	}

	.c-color-composer__bar > button:disabled,
	.c-color-composer__field > button:disabled {
		opacity: 0.5;
	}

	.c-color-composer__bar > .c-color-composer__main {
		min-width: 6rem;
		font-weight: 600;
	}
</style>
