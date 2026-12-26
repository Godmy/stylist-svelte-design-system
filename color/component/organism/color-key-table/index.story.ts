import StoryComponent from '$stylist/color/component/organism/color-key-table/index.svelte';
import type { RecipeColorKeyTable } from '$stylist/color/interface/recipe/color-key-table';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorKeyTable',
	description: 'Colours that five musicians associated with the major keys.',
	args: {},
	controls: {
		authors: { type: 'json', example: ['scriabin', 'yuryev'] },
		keys: { type: 'json', example: ['c', 'g', 'd'] }
	},
	presets: { pair: { authors: ['scriabin', 'rimsky-korsakov'] } }
} satisfies ContractStory<RecipeColorKeyTable>;
