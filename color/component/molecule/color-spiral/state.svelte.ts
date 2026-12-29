import { createScoreLayout } from '$stylist/color/function/create/score-layout';
import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { resolveScoreLayers } from '$stylist/color/function/resolve/score-layers';
import { serializeMelodyNames } from '$stylist/color/function/serialize/melody-names';
import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';

/**
 * Beads of ColorSpiral on an Archimedean spiral, at equal distances along it. A bead holds all that
 * sounds together, so several voices get a new one whenever any of them changes.
 */
export function createColorSpiralState(getProps: () => RecipeColorSpiral) {
	const props = $derived(getProps());
	const voices = $derived([props.notes, ...(props.voices ?? [])]);
	const slices = $derived(createScoreSlices(voices));
	const beads = $derived.by(() => {
		let angle = Math.PI * 1.5;
		const active = typeof props.active === 'number' ? [props.active] : (props.active ?? []);
		return slices.map((slice) => {
			const layers = resolveScoreLayers(voices, slice.notes, props.system);
			const distance = (angle * 34) / (2 * Math.PI);
			const bead = {
				angle,
				x: distance * Math.sin(angle),
				y: -distance * Math.cos(angle),
				// Long notes are bigger; a rest is a small black bead.
				radius: layers.length ? Math.min(8 + slice.beats * 1.5, 12) : 4,
				colors: layers.length ? layers.toReversed() : [{ hex: '#231f20', stripe: undefined }],
				fermata: slice.length > slice.beats,
				active: active.length > 0 && active.every((note, voice) => slice.notes[voice] === note)
			};
			angle += 25 / distance;
			return bead;
		});
	});
	const layout = $derived(createScoreLayout(voices, 0, props.metre));
	const bars = $derived(
		layout.bars.flatMap((bar) => {
			const index = slices.findLastIndex((slice) => slice.start < bar + 0.01);
			const bead = beads[index];
			if (!bead) return [];
			// A bead takes the way between the middles of the gaps around it.
			const half = 12.5 / ((bead.angle * 34) / (2 * Math.PI));
			const share = (bar - slices[index].start) / slices[index].beats;
			const angle = bead.angle + half * (2 * Math.max(share, 0) - 1);
			const distance = (angle * 34) / (2 * Math.PI);
			return [
				{
					x1: (distance - 14) * Math.sin(angle),
					y1: -(distance - 14) * Math.cos(angle),
					x2: (distance + 14) * Math.sin(angle),
					y2: -(distance + 14) * Math.cos(angle)
				}
			];
		})
	);
	return {
		get bars() {
			return bars;
		},
		/** Lines that link the beads under a slur. */
		get slurs() {
			return layout.voices.flatMap(({ slurs }, voice) =>
				slurs.map(({ from, to }) =>
					beads
						.filter((_, index) => {
							const note = slices[index].notes[voice];
							return note >= from && note <= to;
						})
						.map((bead) => `${bead.x.toFixed(1)},${bead.y.toFixed(1)}`)
						.join(' ')
				)
			);
		},
		get beads() {
			return beads;
		},
		get path() {
			return beads.map((bead) => `${bead.x.toFixed(1)},${bead.y.toFixed(1)}`).join(' ');
		},
		get size() {
			return 18 + Math.max(24, ...beads.map((bead) => Math.hypot(bead.x, bead.y)));
		},
		/** Notes in turn for assistive technology. */
		names(word: Parameters<typeof serializeMelodyNames>[1]) {
			return serializeMelodyNames(voices, word, props.metre);
		}
	};
}
export default createColorSpiralState;
