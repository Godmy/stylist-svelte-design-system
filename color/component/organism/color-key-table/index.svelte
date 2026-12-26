<script lang="ts">
	import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
	import { TOKEN_COLOR_KEY_AUTHOR } from '$stylist/color/const/array/color-key-author';
	import { COLOR_KEY_ASSOCIATION } from '$stylist/color/const/record/color-key-association';
	import { COLOR_KEY_TABLE_MESSAGE } from '$stylist/color/const/record/color-key-table-message';
	import type { RecipeColorKeyTable } from '$stylist/color/interface/recipe/color-key-table';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		authors = TOKEN_COLOR_KEY_AUTHOR,
		keys = TOKEN_COLOR_KEY,
		class: className,
		...rest
	}: RecipeColorKeyTable = $props();

	const t = useMessage(COLOR_KEY_TABLE_MESSAGE);
</script>

<table {...rest} class={['c-color-key-table', className]}>
	<caption>{t('caption')}</caption>
	<thead>
		<tr>
			<th scope="col">{t('key')}</th>
			{#each authors as author (author)}<th scope="col">{t(author)}</th>{/each}
		</tr>
	</thead>
	<tbody>
		{#each keys as key (key)}
			<tr>
				<th scope="row">{t(key)}</th>
				{#each authors as author (author)}
					{@const hex = COLOR_KEY_ASSOCIATION[author][key]}
					<td>
						{#if hex}
							<span
								class="c-color-key-table__swatch"
								role="img"
								aria-label={hex}
								title={hex}
								style:background-color={hex}
							></span>
						{:else}
							<span class="c-color-key-table__missing" role="img" aria-label={t('missing')}>—</span>
						{/if}
					</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.c-color-key-table {
		border-collapse: collapse;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-color-key-table caption {
		padding-bottom: 0.75rem;
		font-weight: 600;
	}

	.c-color-key-table th,
	.c-color-key-table td {
		padding: 0.375rem 0.75rem;
		border: 1px solid var(--color-border-primary);
		text-align: center;
	}

	.c-color-key-table tbody th {
		font-weight: 400;
		text-align: start;
		white-space: nowrap;
	}

	.c-color-key-table__swatch {
		display: block;
		box-sizing: border-box;
		min-width: 3rem;
		height: 1.5rem;
		border: 1px solid var(--color-border-primary);
	}

	.c-color-key-table__missing {
		color: var(--color-text-secondary);
	}
</style>
