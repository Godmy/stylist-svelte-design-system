<script lang="ts">
	import { TOKEN_COLOR_VOWEL_AUTHOR } from '$stylist/color/const/array/color-vowel-author';
	import { TOKEN_COLOR_VOWEL_SWATCH } from '$stylist/color/const/array/color-vowel-swatch';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { COLOR_VOWEL_ASSOCIATION } from '$stylist/color/const/record/color-vowel-association';
	import { COLOR_VOWEL_TABLE_MESSAGE } from '$stylist/color/const/record/color-vowel-table-message';
	import { COLOR_BROWN } from '$stylist/color/const/value/color-brown';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import type { RecipeColorVowelTable } from '$stylist/color/interface/recipe/color-vowel-table';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		authors = TOKEN_COLOR_VOWEL_AUTHOR,
		class: className,
		...rest
	}: RecipeColorVowelTable = $props();

	const t = useMessage(COLOR_VOWEL_TABLE_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
</script>

<table {...rest} class={['c-color-vowel-table', className]}>
	<caption>{t('caption')}</caption>
	<thead>
		<tr>
			<th scope="col">{t('author')}</th>
			{#each TOKEN_COLOR_VOWEL_SWATCH as swatch (swatch)}
				<th scope="col" class="c-color-vowel-table__color"
					>{swatch === 'brown' ? t('brown') : name(swatch)}</th
				>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each authors as author (author)}
			<tr>
				<th scope="row">{t(author)}</th>
				{#each TOKEN_COLOR_VOWEL_SWATCH as swatch (swatch)}
					{@const letters = COLOR_VOWEL_ASSOCIATION[author][swatch]}
					{@const hex = swatch === 'brown' ? COLOR_BROWN : COLOR_SCALE[swatch].hex}
					<td
						style:background-color={letters && hex}
						style:color={letters && resolveColorContrast(hex)}>{letters ?? ''}</td
					>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.c-color-vowel-table {
		border-collapse: collapse;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-color-vowel-table caption {
		padding-bottom: 0.75rem;
		font-weight: 600;
	}

	.c-color-vowel-table th,
	.c-color-vowel-table td {
		min-width: 1.75rem;
		height: 2.25rem;
		padding: 0.25rem;
		border: 1px solid var(--color-border-primary);
		text-align: center;
	}

	.c-color-vowel-table td {
		font-size: 1rem;
		font-weight: 700;
	}

	.c-color-vowel-table tbody th {
		padding-inline: 0.5rem;
		font-weight: 400;
		text-align: start;
	}

	.c-color-vowel-table .c-color-vowel-table__color {
		font-weight: 400;
		box-sizing: border-box;
		height: 6.5rem;
		padding-block: 0.375rem;
		white-space: nowrap;
		writing-mode: vertical-rl;
		transform: rotate(180deg);
		text-align: start;
	}
</style>
