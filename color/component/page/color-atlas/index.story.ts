import StoryComponent from '$stylist/color/component/page/color-atlas/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorAtlas } from '$stylist/color/interface/recipe/color-atlas';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorAtlas',
	description: 'Everything about colour in one page: combinations, music, writing and composing.',
	args: { selected: 'sky' },
	controls: { selected: { type: 'select', options: TOKEN_COLOR_SCALE_STEP } },
	layout: 'fullscreen'
} satisfies ContractStory<RecipeColorAtlas>;
