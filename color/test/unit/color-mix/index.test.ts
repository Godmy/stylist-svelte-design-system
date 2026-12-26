import { describe, expect, it } from 'vitest';
import { createColorMixture } from '$stylist/color/function/create/color-mixture';
import { createColorRingSegment } from '$stylist/color/function/create/color-ring-segment';
import { createSpectrumGradient } from '$stylist/color/function/create/spectrum-gradient';
import { mergeColorAdditive } from '$stylist/color/function/merge/color-additive';
import { mergeColorSubtractive } from '$stylist/color/function/merge/color-subtractive';
import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';
import { transformWavelengthToHex } from '$stylist/color/function/transform/wavelength-to-hex';

describe('color mixing', () => {
	it('adds light up to white', () => {
		expect(createColorMixture(['#ff0000', '#00ff00', '#0000ff'], mergeColorAdditive)).toEqual({
			firstSecond: '#ffff00',
			secondThird: '#00ffff',
			thirdFirst: '#ff00ff',
			all: '#ffffff'
		});
	});

	it('takes light away down to black', () => {
		expect(createColorMixture(['#00ffff', '#ff00ff', '#ffff00'], mergeColorSubtractive)).toEqual({
			firstSecond: '#0000ff',
			secondThird: '#ff0000',
			thirdFirst: '#00ff00',
			all: '#000000'
		});
	});

	it('keeps a colour mixed with nothing: darkness for light, white for paint', () => {
		expect(mergeColorAdditive(['#5fbb46', '#000000'])).toBe('#5fbb46');
		expect(mergeColorSubtractive(['#5fbb46', '#ffffff'])).toBe('#5fbb46');
	});

	it('reads short and long hex and rejects other text', () => {
		expect(transformRgbToHex(transformHexToRgb('#0Af'))).toBe('#00aaff');
		expect(() => transformHexToRgb('red')).toThrow(TypeError);
		expect(() => transformHexToRgb('#12345')).toThrow(TypeError);
	});
});

describe('spectrum', () => {
	it('gives blue, green and red light and black outside the visible range', () => {
		expect(transformWavelengthToHex(460)).toMatch(/^#00..ff$/);
		expect(transformWavelengthToHex(510)).toBe('#00ff00');
		expect(transformWavelengthToHex(660)).toBe('#ff0000');
		expect(transformWavelengthToHex(379)).toBe('#000000');
		expect(transformWavelengthToHex(781)).toBe('#000000');
	});

	it('divides the range into areas by the inner marks', () => {
		const gradient = createSpectrumGradient(400, 800, [400, 500, 600, 900]);
		expect(gradient.match(/#[\da-f]{6}/g)).toHaveLength(3);
		expect(gradient).toContain('0% 25%');
		expect(gradient).toContain('50% 100%');
	});

	it('centres the first ring segment at the top', () => {
		expect(createColorRingSegment(0, 4, 0, 10)).toMatch(
			/^M-7\.071 -7\.071A10 10 0 0 1 7\.071 -7\.071/
		);
	});
});
