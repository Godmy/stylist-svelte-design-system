import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { TOKEN_SPECTRAL_LOCUS } from '$stylist/color/const/array/spectral-locus';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { transformHexToChromaticity } from '$stylist/color/function/transform/hex-to-chromaticity';
import type { RecipeChromaticityDiagram } from '$stylist/color/interface/recipe/chromaticity-diagram';
import type { ColorPoint } from '$stylist/color/type/object/color-point';

/** Drawing of ChromaticityDiagram: 40 units are a tenth of x and 42 of y. */
export function createChromaticityDiagramState(getProps: () => RecipeChromaticityDiagram) {
	const props = $derived(getProps());
	const place = ({ x, y }: ColorPoint) => ({ x: x * 400, y: 384 - y * 420 });
	const draw = (points: readonly ColorPoint[]) =>
		`M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;
	const selected = $derived(props.selected ?? 'blue');
	const complement = $derived(resolveColorComplement(selected));
	const points = TOKEN_COLOR_SCALE_STEP.map((step) => ({
		step,
		hex: COLOR_SCALE[step].hex,
		...place(transformHexToChromaticity(COLOR_SCALE[step].hex))
	}));
	return {
		points,
		white: place(transformHexToChromaticity('#ffffff')),
		locus: `${draw(TOKEN_SPECTRAL_LOCUS.map(([, x, y]) => place({ x, y })))}Z`,
		/** Triangle of the colours that an ordinary screen can show. */
		screen: `${draw(['#ff0000', '#00ff00', '#0000ff'].map((hex) => place(transformHexToChromaticity(hex))))}Z`,
		marks: TOKEN_SPECTRAL_LOCUS.filter(([wavelength]) =>
			[460, 480, 500, 520, 540, 560, 580, 600, 700].includes(wavelength)
		).map(([wavelength, x, y]) => {
			const point = place({ x, y });
			const left = wavelength < 510;
			return {
				wavelength,
				x: point.x + (left ? -5 : 6),
				// Under the green part the curve runs down to the right: labels go below it.
				y: point.y + (wavelength === 520 ? -8 : wavelength < 490 ? 7 : -4),
				// The left edge of the drawing is close to the green part of the curve.
				anchor: left && point.x > 30 ? ('end' as const) : ('start' as const)
			};
		}),
		ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((value) => ({
			value: value / 10,
			...place({ x: value / 10, y: value / 10 })
		})),
		get selected() {
			return selected;
		},
		get complement() {
			return complement;
		},
		get line() {
			return draw(points.filter(({ step }) => step === selected || step === complement));
		}
	};
}
export default createChromaticityDiagramState;
