import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import ChromaticityDiagram from '$stylist/color/component/molecule/chromaticity-diagram/index.svelte';
import ColorAlphabet from '$stylist/color/component/molecule/color-alphabet/index.svelte';
import ColorCharacter from '$stylist/color/component/molecule/color-character/index.svelte';
import ColorDisc from '$stylist/color/component/molecule/color-disc/index.svelte';
import ColorSignScore from '$stylist/color/component/molecule/color-sign-score/index.svelte';
import ColorSpiral from '$stylist/color/component/molecule/color-spiral/index.svelte';
import ColorStaff from '$stylist/color/component/molecule/color-staff/index.svelte';
import ColorText from '$stylist/color/component/molecule/color-text/index.svelte';
import ColorTranslation from '$stylist/color/component/molecule/color-translation/index.svelte';
import ColorComposer from '$stylist/color/component/organism/color-composer/index.svelte';
import ColorKeyCircle from '$stylist/color/component/organism/color-key-circle/index.svelte';
import ColorVowelTable from '$stylist/color/component/organism/color-vowel-table/index.svelte';
import ColorAtlas from '$stylist/color/component/page/color-atlas/index.svelte';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);
const { notes } = transformNotationToMelody('C4+E4[ла] - G4:2');

describe('harmony components', () => {
	it('chooses one of twenty-four keys', async () => {
		const onkey = vi.fn();
		render(ColorKeyCircle, { props: { onkey }, context: ru() });
		expect(screen.getAllByRole('button')).toHaveLength(24);
		await fireEvent.click(screen.getByRole('button', { name: 'Ля минор' }));
		expect(onkey).toHaveBeenCalledWith('violet', 'minor');
		expect(screen.getByText('Ля минор')).toBeTruthy();
	});

	it('names the opposite character', async () => {
		const view = render(ColorCharacter, { context: ru() });
		await fireEvent.click(screen.getByRole('button', { name: 'тёплый' }));
		expect(screen.getByText('тёплый — напротив: холодный')).toBeTruthy();
		await view.rerender({ system: 'goethe', selected: 7 });
		expect(screen.getAllByRole('button')).toHaveLength(6);
	});

	it('describes every way to write a melody', () => {
		for (const Component of [ColorStaff, ColorSignScore, ColorSpiral]) {
			render(Component, { props: { notes, active: 0 } });
			expect(screen.getByRole('img').getAttribute('aria-label')).toContain('E4+C4, rest, G4');
			cleanup();
		}
	});

	it('spins the disc and joins complements on the graph', async () => {
		render(ColorDisc, { props: { colors: ['#ffffff', '#000000'] } });
		expect(screen.getByRole('img').getAttribute('aria-label')).toContain('#bcbcbc');
		await fireEvent.click(screen.getByRole('button', { name: 'Spin' }));
		expect(screen.getByRole('button', { name: 'Stop' })).toBeTruthy();
		cleanup();
		render(ChromaticityDiagram, { context: ru() });
		await fireEvent.click(screen.getByRole('button', { name: 'алый' }));
		expect(screen.getByRole('group').getAttribute('aria-label')).toContain('алый и изумрудный');
	});

	it('shows scripts, authors and translations of letters', async () => {
		render(ColorAlphabet, { props: { script: 'katakana' } });
		expect(screen.getByText('ア')).toBeTruthy();
		cleanup();
		const view = render(ColorText, { props: { text: 'Ein Baum', language: 'de' } });
		expect(view.container.querySelector('p')!.textContent).toBe('Ein Baum');
		expect(view.container.querySelectorAll('.c-color-text__mark')).toHaveLength(3);
		await view.rerender({ text: 'жара', author: 'bely', language: undefined });
		expect(view.container.querySelectorAll('.c-color-text__mark')).toHaveLength(2);
		cleanup();
		render(ColorTranslation, { props: { original: 'дом', translation: 'house' } });
		expect(screen.getByText('house')).toBeTruthy();
		cleanup();
		render(ColorVowelTable, { props: { authors: ['rimbaud'] }, context: ru() });
		expect(screen.getAllByRole('columnheader')).toHaveLength(17);
	});

	it('changes the view, the author and the loudness in the composer', async () => {
		render(ColorComposer, { props: { notation: 'C4 E4' }, context: ru() });
		const choose = (name: string, value: string) =>
			fireEvent.change(screen.getByRole('combobox', { name }), { target: { value } });
		await choose('Показать как', 'staff');
		expect(screen.getByRole('img', { name: 'Цветной нотный стан: C4, E4' })).toBeTruthy();
		await choose('Цвета нот', 'scriabin');
		expect(screen.queryByRole('combobox', { name: 'Октавы' })).toBeNull();
		await choose('Лад', 'minor');
		expect(screen.getByRole('option', { name: 'Ля минор' })).toBeTruthy();
		await choose('Пример', 'heine-pine');
		const field = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Ноты' });
		expect(field.value).toMatch(/^D4\[Ein\]/);
	});

	it('renders the whole atlas', () => {
		render(ColorAtlas, { context: ru() });
		expect(screen.getByRole('heading', { level: 1, name: 'Атлас цвета' })).toBeTruthy();
	});
});
