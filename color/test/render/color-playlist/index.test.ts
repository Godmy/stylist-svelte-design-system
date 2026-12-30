import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/svelte';
import ColorPlaylist from '$stylist/color/component/page/color-playlist/index.svelte';
import { COLOR_CATALOG } from '$stylist/color/const/record/color-catalog';

afterEach(cleanup);

const pressed = () =>
	within(screen.getByRole('group', { name: 'Pieces' }))
		.getAllByRole('button')
		.map((piece) => piece.getAttribute('aria-pressed'));
const fields = (container: HTMLElement) =>
	[...container.querySelectorAll('textarea')].map((field) => field.value);

describe('ColorPlaylist', () => {
	it('opens the chosen piece in the composer', async () => {
		const { container } = render(ColorPlaylist);
		expect(pressed()).toEqual(['true', 'false', 'false', 'false', 'false']);
		await fireEvent.click(screen.getByRole('button', { name: /Snow Waltz/ }));
		expect(pressed()).toEqual(['false', 'true', 'false', 'false', 'false']);
		expect(fields(container)).toContain(COLOR_CATALOG.winter.waltz.notation);
	});

	it('begins another catalogue with its first piece', async () => {
		const { container } = render(ColorPlaylist);
		await fireEvent.click(screen.getByRole('button', { name: /Snow Waltz/ }));
		await fireEvent.click(screen.getByRole('button', { name: 'Birthday' }));
		expect(pressed()).toEqual(['true', 'false', 'false']);
		expect(fields(container)).toContain(COLOR_CATALOG.birthday.ode.notation);
		expect(screen.getByRole('button', { name: 'Voice 6: timpani' })).toBeTruthy();
	});

	it('shows given pieces without the catalogues', () => {
		render(ColorPlaylist, { props: { works: COLOR_CATALOG.birthday } });
		expect(screen.queryByRole('group', { name: 'Catalogs' })).toBeNull();
		expect(pressed()).toHaveLength(3);
	});
});
