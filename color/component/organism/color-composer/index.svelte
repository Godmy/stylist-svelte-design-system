<script lang="ts">
	import ColorInstruments from '$stylist/color/component/molecule/color-instruments/index.svelte';
	import ColorKeyboard from '$stylist/color/component/molecule/color-keyboard/index.svelte';
	import ColorMelody from '$stylist/color/component/molecule/color-melody/index.svelte';
	import ColorSignScore from '$stylist/color/component/molecule/color-sign-score/index.svelte';
	import ColorSpiral from '$stylist/color/component/molecule/color-spiral/index.svelte';
	import ColorStaff from '$stylist/color/component/molecule/color-staff/index.svelte';
	import ColorText from '$stylist/color/component/molecule/color-text/index.svelte';
	import createColorComposerState from '$stylist/color/component/organism/color-composer/state.svelte';
	import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
	import { TOKEN_COLOR_MELODY_VIEW } from '$stylist/color/const/array/color-melody-view';
	import { TOKEN_COLOR_METRE } from '$stylist/color/const/array/color-metre';
	import { TOKEN_COLOR_MODE } from '$stylist/color/const/array/color-mode';
	import { TOKEN_COLOR_NOTE_AUTHOR } from '$stylist/color/const/array/color-note-author';
	import { TOKEN_COLOR_TIMBRE } from '$stylist/color/const/array/color-timbre';
	import { COLOR_COMPOSER_MESSAGE } from '$stylist/color/const/record/color-composer-message';
	import { COLOR_KEY_MINOR_MESSAGE } from '$stylist/color/const/record/color-key-minor-message';
	import { COLOR_KEY_TABLE_MESSAGE } from '$stylist/color/const/record/color-key-table-message';
	import { COLOR_NOTE_TABLE_MESSAGE } from '$stylist/color/const/record/color-note-table-message';
	import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let {
		text = $bindable(''),
		notation = $bindable(''),
		tempo = $bindable(120),
		key = $bindable(''),
		mode = $bindable('major'),
		author = $bindable('yuryev'),
		octaves = $bindable('saturation'),
		timbre = $bindable('steady'),
		instruments = $bindable([['tone']]),
		suggested,
		view = $bindable('strip'),
		works,
		class: className,
		...rest
	}: RecipeColorComposer = $props();

	const state = createColorComposerState(() => ({
		text,
		notation,
		tempo,
		key,
		mode,
		author,
		octaves,
		timbre,
		instruments,
		works
	}));
	const locale = useLocale();
	const t = useMessage(COLOR_COMPOSER_MESSAGE);
	const major = useMessage(COLOR_KEY_TABLE_MESSAGE);
	const minor = useMessage(COLOR_KEY_MINOR_MESSAGE);
	const authorName = useMessage(COLOR_NOTE_TABLE_MESSAGE);
</script>

<div {...rest} class={['c-color-composer', className]}>
	<div class="c-color-composer__screen" role="img" aria-label={t('screen')}>
		<!-- A new note starts the timbre again; notes too short for it shine evenly. -->
		{#key timbre === 'steady' ? undefined : state.lit}
			<div
				class={[
					'c-color-composer__light',
					state.playing && state.seconds >= 0.4 && `c-color-composer__light--${timbre}`
				]}
				style:--note="{state.seconds}s"
			>
				{#each state.screen as { hex, stripe }, order (order)}
					<!-- A tremolo is striped, not flashing. -->
					<span
						class={[stripe && 'c-color-composer__stripes']}
						style:background-color={hex}
						style:--stripe={stripe}
					></span>
				{/each}
			</div>
		{/key}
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
				{#each TOKEN_COLOR_KEY as item (item)}<option value={item}
						>{mode === 'minor' ? minor(item) : major(item)}</option
					>{/each}
			</select>
		</label>
		<label
			>{t('mode')}
			<select bind:value={mode}>
				{#each TOKEN_COLOR_MODE as item (item)}<option value={item}>{t(item)}</option>{/each}
			</select>
		</label>
		<label
			>{t('metre')}
			<select
				value={state.metre ? `${state.metre.count}/${state.metre.unit}` : ''}
				onchange={(event) => (notation = state.measure(event.currentTarget.value))}
			>
				<option value="">{t('free')}</option>
				{#each new Set( [...TOKEN_COLOR_METRE, ...(state.metre ? [`${state.metre.count}/${state.metre.unit}`] : [])] ) as item (item)}
					<option value={item}>{item}</option>
				{/each}
			</select>
		</label>
		<label
			>{t('work')}
			<select
				onchange={(event) => {
					const chosen = state.open(event.currentTarget.value);
					if (!chosen) return;
					({ text, notation, tempo, key, mode } = chosen);
					suggested = chosen.instruments;
					if (suggested) instruments = suggested;
				}}
			>
				<option value="">{t('none')}</option>
				{#each Object.entries(state.works) as [id, item] (id)}
					<option value={id}>{pickLocalized(item.title, locale.locale, locale.fallback)}</option>
				{/each}
			</select>
		</label>
	</div>

	<div class="c-color-composer__bar">
		<label
			>{t('view')}
			<select bind:value={view}>
				{#each TOKEN_COLOR_MELODY_VIEW as item (item)}<option value={item}>{t(item)}</option>{/each}
			</select>
		</label>
		<label
			>{t('author')}
			<select bind:value={author}>
				{#each TOKEN_COLOR_NOTE_AUTHOR as item (item)}<option value={item}
						>{authorName(item)}</option
					>{/each}
			</select>
		</label>
		{#if author === 'yuryev'}
			<label
				>{t('octaves')}
				<select bind:value={octaves}>
					<option value="saturation">{t('saturation')}</option>
					<option value="warm-cold">{t('warmCold')}</option>
				</select>
			</label>
		{/if}
		<label
			>{t('timbre')}
			<select bind:value={timbre} onchange={() => state.stop()}>
				{#each TOKEN_COLOR_TIMBRE as item (item)}<option value={item}>{t(item)}</option>{/each}
			</select>
		</label>
	</div>

	<ColorInstruments
		bind:instruments
		voices={state.voices.length}
		{suggested}
		oninstrument={(instrument) => state.preview(instrument)}
	/>

	{#if state.work}
		<p class="c-color-composer__hint">
			{pickLocalized(state.work.author, locale.locale, locale.fallback)}
			({pickLocalized(state.work.source, locale.locale, locale.fallback)}).
			{#if state.work.note}{pickLocalized(state.work.note, locale.locale, locale.fallback)}{/if}
		</p>
	{/if}

	{#if state.notes.length}
		{#if view === 'staff'}
			<ColorStaff
				notes={state.notes}
				voices={state.lower}
				metre={state.metre}
				active={state.active}
				system={state.system}
			/>
		{:else if view === 'signs'}
			<ColorSignScore
				notes={state.notes}
				voices={state.lower}
				metre={state.metre}
				active={state.active}
			/>
		{:else if view === 'spiral'}
			<ColorSpiral
				notes={state.notes}
				voices={state.lower}
				metre={state.metre}
				active={state.active}
				system={state.system}
			/>
		{:else}
			<ColorMelody
				notes={state.notes}
				voices={state.lower}
				metre={state.metre}
				active={state.active}
				scale={state.scale}
				system={state.system}
			/>
		{/if}
	{:else}
		<p class="c-color-composer__hint">{t('empty')}</p>
	{/if}

	<div class="c-color-composer__field">
		<label
			>{t('text')}
			<textarea rows="3" bind:value={text}></textarea>
		</label>
		<p class="c-color-composer__hint">{t('hint')}</p>
		{#if text}<ColorText {text} language={state.language} active={state.syllable} />{/if}
		<label class="c-color-composer__check"
			><input type="checkbox" bind:checked={state.rests} />
			{t('rests')}</label
		>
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
			system={state.system}
			onnote={(tone) => (notation = state.append(tone))}
		/>
		<div class="c-color-composer__bar">
			<label
				>{t('voice')}
				<select bind:value={state.voice}>
					{#each { length: state.voices.length || 1 }, index (index)}
						<option value={index}>{index + 1}</option>
					{/each}
					{#if state.voices.length}
						<option value={state.voices.length}
							>{t('newVoice', { number: state.voices.length + 1 })}</option
						>
					{/if}
				</select>
			</label>
			<label
				>{t('beats')}
				<select bind:value={state.beats}>
					{#each [0.25, 0.5, 1, 1.5, 2, 3, 4] as value (value)}<option {value}>{value}</option
						>{/each}
				</select>
			</label>
			<label
				>{t('loudness')}
				<select bind:value={state.loudness}>
					<option value="">{t('ordinary')}</option>
					<option value="p">{t('quiet')}</option>
					<option value="ff">{t('loud')}</option>
				</select>
			</label>
			<label class="c-color-composer__check"
				><input type="checkbox" bind:checked={state.stacking} />
				{t('stack')}</label
			>
			<label class="c-color-composer__check"
				><input type="checkbox" bind:checked={state.slurring} />
				{t('slur')}</label
			>
			<label class="c-color-composer__check"
				><input type="checkbox" bind:checked={state.tremolo} />
				{t('tremolo')}</label
			>
			<label class="c-color-composer__check"
				><input type="checkbox" bind:checked={state.fermata} />
				{t('fermata')}</label
			>
			<button type="button" onclick={() => (notation = state.append())}>{t('rest')}</button>
			<button type="button" disabled={!state.filled} onclick={() => (notation = state.undo())}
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
		{#if state.uneven.length}
			<p>{t('uneven', { numbers: state.uneven.join(', ') })}</p>
		{/if}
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
		overflow: hidden;
		height: 9rem;
		background: #000000;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.5rem;
	}

	.c-color-composer__light {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.c-color-composer__light--impulse {
		animation: c-color-composer-impulse var(--note) ease-in-out both;
	}

	.c-color-composer__light--strike {
		animation: c-color-composer-strike var(--note) ease-out both;
	}

	/* Two soft waves a second: faster ones could trigger a seizure. */
	.c-color-composer__light--vibration {
		animation: c-color-composer-vibration 500ms ease-in-out infinite alternate;
	}

	@keyframes c-color-composer-impulse {
		0%,
		100% {
			opacity: 0.25;
		}

		45% {
			opacity: 1;
		}
	}

	@keyframes c-color-composer-strike {
		0% {
			opacity: 1;
		}

		100% {
			opacity: 0.2;
		}
	}

	@keyframes c-color-composer-vibration {
		from {
			opacity: 1;
		}

		to {
			opacity: 0.7;
		}
	}

	/* Fast flashes of colour are uncomfortable and may be dangerous: fade between them. */
	.c-color-composer__screen span {
		flex: 1;
		transition: background-color 180ms ease;
	}

	.c-color-composer__screen .c-color-composer__stripes {
		background-image: repeating-linear-gradient(90deg, transparent 0 14px, var(--stripe) 14px 20px);
	}

	@media (prefers-reduced-motion: reduce) {
		.c-color-composer__light {
			animation: none;
		}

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
