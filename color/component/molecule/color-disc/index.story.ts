import StoryComponent from '$stylist/color/component/molecule/color-disc/index.svelte';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import type { RecipeColorDisc } from '$stylist/color/interface/recipe/color-disc';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorDisc',
	description: 'Maxwell’s disc: sectors of different colours melt into one when it spins.',
	args: { colors: [COLOR_SCALE.yellow.hex, COLOR_SCALE.blue.hex], shares: [35, 65] },
	controls: {
		colors: { type: 'json', example: ['#ee1c25', '#2aaae1', '#ffcb06'] },
		shares: { type: 'json', example: [1, 2, 1] },
		spinning: { type: 'boolean' }
	},
	presets: {
		key: {
			colors: resolveKeyScale('scarlet').map((step) => COLOR_SCALE[step].hex),
			shares: undefined
		}
	}
} satisfies ContractStory<RecipeColorDisc>;
