<script lang="ts">
	import { TOKEN_COLOR_NOTE_AUTHOR } from '$stylist/color/const/array/color-note-author';
	import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
	import { COLOR_NOTE_ASSOCIATION } from '$stylist/color/const/record/color-note-association';
	import { COLOR_NOTE_TABLE_MESSAGE } from '$stylist/color/const/record/color-note-table-message';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import type { RecipeColorNoteTable } from '$stylist/color/interface/recipe/color-note-table';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		authors = TOKEN_COLOR_NOTE_AUTHOR,
		class: className,
		...rest
	}: RecipeColorNoteTable = $props();

	const t = useMessage(COLOR_NOTE_TABLE_MESSAGE);
</script>

<table {...rest} class={['c-color-note-table', className]}>
	<caption>{t('caption')}</caption>
	<thead>
		<tr>
			<th scope="col">{t('author')}</th>
			{#each TOKEN_COLOR_SCALE_STEP as step (step)}<th scope="col">{COLOR_SCALE[step].note}</th
				>{/each}
		</tr>
	</thead>
	<tbody>
		{#each authors as author (author)}
			<tr>
				<th scope="row">{t(author)}</th>
				{#each TOKEN_COLOR_SCALE_STEP as step (step)}
					{@const hex =
						author === 'yuryev' ? COLOR_SCALE[step].hex : COLOR_NOTE_ASSOCIATION[author][step]}
					<td style:background-color={hex}>
						<span class="c-color-note-table__value">{hex ?? t('missing')}</span>
					</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.c-color-note-table {
		border-collapse: collapse;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-color-note-table caption {
		padding-bottom: 0.75rem;
		font-weight: 600;
	}

	.c-color-note-table th,
	.c-color-note-table td {
		min-width: 2rem;
		height: 2.25rem;
		padding: 0 0.5rem;
		border: 1px solid var(--color-border-primary);
	}

	.c-color-note-table tbody th {
		font-weight: 400;
		text-align: start;
	}

	.c-color-note-table__value {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
</style>
