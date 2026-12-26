import { describe, expect, it } from 'vitest';
import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_HATCH_PATH } from '$stylist/color/const/record/color-hatch-path';
import { COLOR_KEY_ASSOCIATION } from '$stylist/color/const/record/color-key-association';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { COLOR_SIGN_PATH } from '$stylist/color/const/record/color-sign-path';
import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';

describe('color scale', () => {
	it('follows the chromatic octave and gives every step its own hatch and sign', () => {
		expect(TOKEN_COLOR_SCALE_STEP.map((step) => COLOR_SCALE[step].note)).toEqual(
			'C C♯ D D♯ E F F♯ G G♯ A A♯ B'.split(' ')
		);
		expect(new Set(Object.values(COLOR_HATCH_PATH)).size).toBe(12);
		expect(new Set(Object.values(COLOR_SIGN_PATH)).size).toBe(12);
	});

	it('pairs the complementary colours of frame 44', () => {
		expect(resolveColorComplement('blue')).toBe('yellow');
		expect(resolveColorComplement('sky')).toBe('orange');
		expect(resolveColorComplement('green')).toBe('pink');
		expect(resolveColorComplement('yellow-green')).toBe('violet');
		for (const step of TOKEN_COLOR_SCALE_STEP)
			expect(resolveColorComplement(resolveColorComplement(step))).toBe(step);
	});

	it('holds valid colours, complete for every author but Mozart', () => {
		const colors = [
			...Object.values(COLOR_SCALE).map((entry) => entry.hex),
			...Object.values(COLOR_KEY_ASSOCIATION).flatMap((keys) => Object.values(keys))
		];
		for (const hex of colors) expect(() => transformHexToRgb(hex)).not.toThrow();
		const { mozart, ...complete } = COLOR_KEY_ASSOCIATION;
		expect(Object.keys(mozart)).toHaveLength(3);
		for (const keys of Object.values(complete))
			expect(Object.keys(keys).sort()).toEqual([...TOKEN_COLOR_KEY].sort());
	});

	it('chooses a readable ink', () => {
		expect(resolveColorContrast('#ffcb06')).toBe('#000000');
		expect(resolveColorContrast('#3e59a8')).toBe('#ffffff');
	});
});
