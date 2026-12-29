<script lang="ts">
	import ChromaticityDiagram from '$stylist/color/component/molecule/chromaticity-diagram/index.svelte';
	import ColorAlphabet from '$stylist/color/component/molecule/color-alphabet/index.svelte';
	import ColorCharacter from '$stylist/color/component/molecule/color-character/index.svelte';
	import ColorCircle from '$stylist/color/component/molecule/color-circle/index.svelte';
	import ColorDisc from '$stylist/color/component/molecule/color-disc/index.svelte';
	import ColorImpression from '$stylist/color/component/molecule/color-impression/index.svelte';
	import ColorMixLaw from '$stylist/color/component/molecule/color-mix-law/index.svelte';
	import ColorRow from '$stylist/color/component/molecule/color-row/index.svelte';
	import ColorSolid from '$stylist/color/component/molecule/color-solid/index.svelte';
	import ColorTranslation from '$stylist/color/component/molecule/color-translation/index.svelte';
	import ColorVerse from '$stylist/color/component/molecule/color-verse/index.svelte';
	import ColorCombination from '$stylist/color/component/organism/color-combination/index.svelte';
	import ColorComposer from '$stylist/color/component/organism/color-composer/index.svelte';
	import ColorHarmony from '$stylist/color/component/organism/color-harmony/index.svelte';
	import ColorKeyCircle from '$stylist/color/component/organism/color-key-circle/index.svelte';
	import ColorKeyTable from '$stylist/color/component/organism/color-key-table/index.svelte';
	import ColorNoteTable from '$stylist/color/component/organism/color-note-table/index.svelte';
	import ColorRules from '$stylist/color/component/organism/color-rules/index.svelte';
	import ColorTopic from '$stylist/color/component/organism/color-topic/index.svelte';
	import ColorVowelTable from '$stylist/color/component/organism/color-vowel-table/index.svelte';
	import createColorAtlasState from '$stylist/color/component/page/color-atlas/state.svelte';
	import { TOKEN_COLOR_HARMONY_AUTHOR } from '$stylist/color/const/array/color-harmony-author';
	import { TOKEN_COLOR_IMPRESSION_QUALITY } from '$stylist/color/const/array/color-impression-quality';
	import { TOKEN_COLOR_SCRIPT } from '$stylist/color/const/array/color-script';
	import { COLOR_ATLAS_MESSAGE } from '$stylist/color/const/record/color-atlas-message';
	import { COLOR_WORK } from '$stylist/color/const/record/color-work';
	import type { RecipeColorAtlas } from '$stylist/color/interface/recipe/color-atlas';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { selected = $bindable('scarlet'), class: className, ...rest }: RecipeColorAtlas = $props();

	const t = useMessage(COLOR_ATLAS_MESSAGE);
	const state = createColorAtlasState(() => ({ selected }));
</script>

<main {...rest} class={['c-color-atlas', className]}>
	<h1>{t('title')}</h1>

	<h2>{t('combine')}</h2>
	<ColorCombination bind:selected />
	<div class="c-color-atlas__pair">
		<ColorTopic topic="color-circle"><ColorCircle bind:selected /></ColorTopic>
		<ColorTopic topic="color-solid"><ColorSolid {selected} /></ColorTopic>
		<ColorTopic topic="color-character">
			<ColorCharacter />
			<ColorCharacter system="goethe" />
		</ColorTopic>
		<ColorTopic topic="color-impression">
			{#each TOKEN_COLOR_IMPRESSION_QUALITY as quality (quality)}
				<ColorImpression {quality} />
			{/each}
		</ColorTopic>
		<ColorTopic topic="color-mix-law">
			<div class="c-color-atlas__stack">
				<ColorMixLaw law={1} />
				<ColorMixLaw law={2} />
				<ColorMixLaw law={3} />
			</div>
		</ColorTopic>
		<div class="c-color-atlas__stack">
			<ColorTopic topic="chromaticity-diagram"><ChromaticityDiagram bind:selected /></ColorTopic>
			<ColorTopic topic="color-disc"><ColorDisc colors={state.palette} /></ColorTopic>
		</div>
	</div>
	<ColorTopic topic="color-row">
		<div class="c-color-atlas__stack">
			<ColorRow />
			<ColorRow palette="console" />
		</div>
	</ColorTopic>
	{#each TOKEN_COLOR_HARMONY_AUTHOR as author (author)}<ColorHarmony {author} />{/each}

	<h2>{t('music')}</h2>
	<ColorTopic topic="color-key-circle"><ColorKeyCircle /></ColorTopic>
	<ColorTopic topic="color-note-table"><ColorNoteTable /></ColorTopic>
	<ColorTopic topic="color-key-table"><ColorKeyTable /></ColorTopic>

	<h2>{t('writing')}</h2>
	<div class="c-color-atlas__pair">
		{#each TOKEN_COLOR_SCRIPT as script (script)}<ColorAlphabet {script} />{/each}
	</div>
	<ColorTopic topic="color-vowel-table"><ColorVowelTable /></ColorTopic>
	<ColorTopic topic="color-verse">
		<div class="c-color-atlas__stack">
			<ColorVerse text={COLOR_WORK['blok-twelve'].text ?? ''} />
			<ColorVerse text={COLOR_WORK['blok-azure'].text ?? ''} view="wave" />
		</div>
	</ColorTopic>
	<h3>{t('works')}</h3>
	<!-- The translation is ours. -->
	<ColorTranslation
		original={COLOR_WORK['blok-path'].text ?? ''}
		translation={'The road is open past free distance,\nbut take care, rushing far away,\nlest copper voices of the belfry\nturn over you their heavy sway.'}
	/>

	<h2>{t('rules')}</h2>
	<ColorRules />

	<h2>{t('compose')}</h2>
	<ColorComposer />
</main>

<style>
	.c-color-atlas {
		display: grid;
		gap: 2rem;
		min-width: 0;
		max-width: 76rem;
		margin-inline: auto;
		padding: 1.5rem;
		color: var(--color-text-primary);
	}

	.c-color-atlas > :global(*) {
		min-width: 0;
	}

	.c-color-atlas :is(h1, h2, h3) {
		margin: 0;
	}

	.c-color-atlas h2 {
		margin-top: 2rem;
	}

	.c-color-atlas__pair {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
		align-items: start;
		gap: 2.5rem;
	}

	.c-color-atlas__stack {
		display: grid;
		gap: 1.75rem;
	}
</style>
