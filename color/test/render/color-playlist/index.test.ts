import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import ColorPlaylist from '$stylist/color/component/page/color-playlist/index.svelte';
import { COLOR_WORK_NEW_YEAR } from '$stylist/color/const/record/color-work-new-year';

afterEach(cleanup);

describe('ColorPlaylist', () => {
	it('opens the chosen piece in the composer', async () => {
		const { container } = render(ColorPlaylist);
		const pieces = () => [...container.querySelectorAll('button[aria-pressed]')].slice(0, 5);
		const pressed = () => pieces().map((piece) => piece.getAttribute('aria-pressed'));
		expect(pressed()).toEqual(['true', 'false', 'false', 'false', 'false']);
		await fireEvent.click(screen.getByRole('button', { name: /Snow Waltz/ }));
		expect(pressed()).toEqual(['false', 'true', 'false', 'false', 'false']);
		const fields = [...container.querySelectorAll('textarea')].map((field) => field.value);
		expect(fields).toContain(COLOR_WORK_NEW_YEAR.waltz.notation);
	});
});
