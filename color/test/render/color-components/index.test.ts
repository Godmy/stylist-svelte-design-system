import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import ColorHatch from '$stylist/color/component/atom/color-hatch/index.svelte';
import ColorSign from '$stylist/color/component/atom/color-sign/index.svelte';
import ColorCircle from '$stylist/color/component/molecule/color-circle/index.svelte';
import ColorMixAdditive from '$stylist/color/component/molecule/color-mix-additive/index.svelte';
import ColorMixSubtractive from '$stylist/color/component/molecule/color-mix-subtractive/index.svelte';
import ColorScale from '$stylist/color/component/molecule/color-scale/index.svelte';
import SpectrumBand from '$stylist/color/component/molecule/spectrum-band/index.svelte';
import ColorKeyTable from '$stylist/color/component/organism/color-key-table/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('color components', () => {
	it('names hatches and signs, keeps pattern ids unique and hides decorative ones', () => {
		const first = render(ColorHatch, { props: { step: 'sky' }, context: ru() });
		const second = render(ColorHatch, { props: { step: 'sky' }, context: ru() });
		expect(screen.getAllByRole('img', { name: 'голубой' })).toHaveLength(2);
		const id = (view: typeof first) => view.container.querySelector('pattern')!.id;
		expect(id(first)).not.toBe(id(second));
		cleanup();
		render(ColorSign, { props: { step: 'sky', decorative: true } });
		expect(screen.queryByRole('img')).toBeNull();
	});

	it('shows the chosen designations of the scale', async () => {
		const view = render(ColorScale, { props: { layers: ['note', 'hatch'] }, context: ru() });
		expect(screen.getAllByRole('listitem')).toHaveLength(12);
		expect(view.container.querySelectorAll('pattern')).toHaveLength(12);
		expect(screen.getByText('F♯')).toBeTruthy();
		expect(screen.getByText('изумрудный')).toBeTruthy();
		await view.rerender({ layers: ['wavelength'], achromatic: true });
		expect(screen.getAllByRole('listitem')).toHaveLength(15);
		expect(screen.getByText('−570 нм')).toBeTruthy();
		expect(screen.queryByText('F♯')).toBeNull();
	});

	it('labels the spectrum with its range and only the marks inside it', () => {
		render(SpectrumBand, { props: { min: 500, max: 600 } });
		expect(screen.getByRole('img', { name: 'Visible spectrum from 500 to 600 nm' })).toBeTruthy();
		expect(screen.getByText('510')).toBeTruthy();
		expect(screen.queryByText('620')).toBeNull();
	});

	it('selects a complementary pair with the mouse and the keyboard', async () => {
		render(ColorCircle, { props: { order: 'fifths' } });
		await fireEvent.click(screen.getByRole('button', { name: 'blue' }));
		expect(screen.getByText('Complementary colors: blue and yellow')).toBeTruthy();
		await fireEvent.keyDown(screen.getByRole('button', { name: 'green' }), { key: 'Enter' });
		expect(screen.getByText('Complementary colors: green and pink')).toBeTruthy();
		expect(screen.getByRole('button', { name: 'green' }).getAttribute('aria-pressed')).toBe('true');
	});

	it('orders neighbours by fifths', () => {
		render(ColorCircle, { props: { order: 'fifths' } });
		const names = screen.getAllByRole('button').map((node) => node.getAttribute('aria-label'));
		expect(names.slice(0, 3)).toEqual(['scarlet', 'sky blue', 'yellow']);
		expect(new Set(names).size).toBe(12);
	});

	it('tells the result of mixing', () => {
		render(ColorMixAdditive);
		expect(screen.getByRole('img').getAttribute('aria-label')).toContain('add up to #ffffff');
		cleanup();
		render(ColorMixSubtractive, { props: { colors: ['#0ff', '#f0f', '#ff0'] }, context: ru() });
		expect(screen.getByRole('img').getAttribute('aria-label')).toContain('смешиваются в #000000');
	});

	it('tabulates keys by author and says where data is missing', () => {
		render(ColorKeyTable, { props: { authors: ['mozart', 'scriabin'] }, context: ru() });
		expect(screen.getAllByRole('row')).toHaveLength(13);
		expect(screen.getByRole('columnheader', { name: 'А. Н. Скрябин' })).toBeTruthy();
		expect(screen.getAllByRole('img', { name: 'нет данных' })).toHaveLength(9);
	});
});
