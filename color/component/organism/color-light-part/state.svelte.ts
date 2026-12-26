import { transformLightStrand } from '$stylist/color/function/transform/light-strand';
import type { RecipeColorLightPart } from '$stylist/color/interface/recipe/color-light-part';

/** Rows of ColorLightPart and the place where its light is now, in parts of a bar. */
export function createColorLightPartState(getProps: () => RecipeColorLightPart) {
	const props = $derived(getProps());
	let position = $state(0);
	let playing = $state(false);
	const division = $derived(props.division ?? 1);
	const width = $derived((props.columns ?? 20) * division);
	const strands = $derived(props.strands.map((strand) => transformLightStrand(strand, width)));
	const length = $derived(
		Math.max(0, ...strands.map((runs) => (runs.at(-1)?.start ?? 0) + (runs.at(-1)?.length ?? 0)))
	);
	const rows = $derived(
		Array.from({ length: Math.ceil(length / width) }, (_, row) => {
			const start = row * width;
			const inside = (place: number) => place >= start && place < start + width;
			return {
				start,
				lights: strands.map((runs) => runs.filter((run) => inside(run.start))),
				remarks: (props.remarks ?? []).filter((remark) => inside((remark.bar - 1) * division))
			};
		})
	);
	const bar = $derived(Math.floor(position / division) + 1);
	$effect(() => {
		if (!playing) return;
		const timer = setInterval(
			() => {
				if (position < length - 1) position += 1;
				else playing = false;
			},
			60000 / (Math.min(Math.max(props.tempo || 30, 5), 60) * division)
		);
		return () => clearInterval(timer);
	});
	return {
		get rows() {
			return rows;
		},
		get width() {
			return width;
		},
		get division() {
			return division;
		},
		get bars() {
			return Math.ceil(length / division);
		},
		get bar() {
			return bar;
		},
		/** Moving to a bar does not stop the light. */
		set bar(value) {
			position = (value - 1) * division;
		},
		get position() {
			return position;
		},
		get playing() {
			return playing;
		},
		/** Colours of the lights at the current place. */
		get lights() {
			return strands.map((runs) => {
				const run = runs.find((item) => position < item.start + item.length);
				return props.palette[run?.code ?? ''] ?? '#000000';
			});
		},
		/** The latest remark before the current place. */
		get remark() {
			return props.remarks?.findLast((remark) => remark.bar <= bar);
		},
		toggle() {
			if (!playing && position >= length - 1) position = 0;
			playing = !playing;
		}
	};
}
export default createColorLightPartState;
