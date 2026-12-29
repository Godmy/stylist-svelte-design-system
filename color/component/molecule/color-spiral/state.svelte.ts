import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { serializeMelodyNames } from '$stylist/color/function/serialize/melody-names';
import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';

/** Beads of ColorSpiral on an Archimedean spiral, at equal distances along it. */
export function createColorSpiralState(getProps: () => RecipeColorSpiral) {
	const props = $derived(getProps());
	const beads = $derived.by(() => {
		let angle = Math.PI * 1.5;
		return props.notes.map((note) => {
			const distance = (angle * 34) / (2 * Math.PI);
			const bead = {
				angle,
				x: distance * Math.sin(angle),
				y: -distance * Math.cos(angle),
				// Long notes are bigger; a rest is a small black bead.
				radius: note.tone ? Math.min(8 + note.beats * 1.5, 12) : 4,
				colors: note.tone
					? resolveNoteLayers(note, props.system)
							.map((layer) => layer.hex)
							.toReversed()
					: ['#231f20']
			};
			angle += 25 / distance;
			return bead;
		});
	});
	const layout = $derived(createMelodyColumns(props.notes, 0, props.metre));
	const bars = $derived(
		layout.bars.flatMap((bar) => {
			const index = layout.columns.findLastIndex((column) => column.start < bar + 0.01);
			const bead = beads[index];
			if (!bead) return [];
			// A bead takes the way between the middles of the gaps around it.
			const half = 12.5 / ((bead.angle * 34) / (2 * Math.PI));
			const share = (bar - layout.columns[index].start) / layout.columns[index].note.beats;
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
			return layout.slurs.map(({ from, to }) =>
				beads
					.slice(from, to + 1)
					.map((bead) => `${bead.x.toFixed(1)},${bead.y.toFixed(1)}`)
					.join(' ')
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
		names(rest: string) {
			return serializeMelodyNames(props.notes, rest, props.metre);
		}
	};
}
export default createColorSpiralState;
