import { describe, expect, it } from 'vitest';
import { TOKEN_ELECTROMAGNETIC_BAND } from '$stylist/color/const/array/electromagnetic-band';
import { COLOR_TOPIC } from '$stylist/color/const/record/color-topic';
import { ELECTROMAGNETIC_RANGE } from '$stylist/color/const/record/electromagnetic-range';
import { EYE_SENSITIVITY } from '$stylist/color/const/record/eye-sensitivity';
import { createPrismRay } from '$stylist/color/function/create/prism-ray';
import { createSmoothPath } from '$stylist/color/function/create/smooth-path';
import { resolveGlassIndex } from '$stylist/color/function/resolve/glass-index';
import { resolveRefraction } from '$stylist/color/function/resolve/refraction';

describe('refraction', () => {
	it('follows Snell’s law and reports total reflection', () => {
		expect(resolveRefraction(Math.PI / 6, 1, 1.5)).toBeCloseTo(Math.asin(1 / 3));
		expect(resolveRefraction(Math.PI / 3, 1.5, 1)).toBeUndefined();
	});

	it('gives the published indices of BK7', () => {
		expect(resolveGlassIndex(587.6)).toBeCloseTo(1.5168, 3);
		expect(resolveGlassIndex(486.1)).toBeCloseTo(1.5224, 3);
	});

	it('bends violet more than red at any spread and keeps every ray inside the face', () => {
		for (const spread of [1, 6, 10]) {
			const red = createPrismRay(700, spread, 450)!;
			const violet = createPrismRay(400, spread, 450)!;
			expect(violet.end.y).toBeGreaterThan(red.end.y);
			for (const { exit } of [red, violet]) {
				expect(exit.x).toBeGreaterThan(200);
				expect(exit.x).toBeLessThan(280);
				// The exit point lies on the right face.
				expect((exit.y - 40) / (exit.x - 200)).toBeCloseTo(Math.sqrt(3));
			}
			expect(violet.end.y).toBeLessThan(230);
		}
	});
});

describe('light and vision data', () => {
	it('covers the electromagnetic scale without gaps', () => {
		const ranges = TOKEN_ELECTROMAGNETIC_BAND.map((band) => ELECTROMAGNETIC_RANGE[band]);
		ranges.slice(1).forEach(([min], index) => expect(min).toBe(ranges[index][1]));
	});

	it('peaks at 555 nm by day and at 507 nm in twilight', () => {
		const peak = (kind: 'photopic' | 'scotopic') =>
			EYE_SENSITIVITY[kind].find(([, value]) => value === 1)?.[0];
		expect(peak('photopic')).toBe(555);
		expect(peak('scotopic')).toBe(507);
	});

	it('draws a smooth path without overshooting the points', () => {
		const path = createSmoothPath([
			{ x: 0, y: 0 },
			{ x: 10, y: 10 },
			{ x: 20, y: 0 }
		]);
		const heights = [...path.matchAll(/[\d.-]+ ([\d.-]+)/g)].map((match) => Number(match[1]));
		expect(Math.max(...heights)).toBe(10);
		expect(Math.min(...heights)).toBe(0);
		expect(createSmoothPath([])).toBe('');
	});

	it('describes every figure in English and Russian', () => {
		for (const entry of Object.values(COLOR_TOPIC))
			for (const text of [entry.title, entry.text, entry.note, entry.source]) {
				expect(text.en).toBeTruthy();
				expect(text.ru).toMatch(/[а-яё]/i);
			}
	});
});
