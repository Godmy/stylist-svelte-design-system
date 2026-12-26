import type { HTMLAttributes } from 'svelte/elements';
import type { ColorTopicKey } from '$stylist/color/type/alias/color-topic';
import type { SlotChildren } from '$stylist/theme/interface/slot/children';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorTopic extends ComputeIntersectAll<
	[HTMLAttributes<HTMLElement>, SlotChildren]
> {
	/** Figure described; the figure itself is passed as children. */
	topic: ColorTopicKey;
}
