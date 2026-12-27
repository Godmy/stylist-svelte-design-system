import StoryComponent from '$stylist/color/component/organism/color-combination/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorCombination } from '$stylist/color/interface/recipe/color-combination';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorCombination',
	description: 'Choose a colour and see what goes with it by each rule of the filmstrip.',
	args: { selected: 'sky' },
	controls: { selected: { type: 'select', options: TOKEN_COLOR_SCALE_STEP } }
} satisfies ContractStory<RecipeColorCombination>;
