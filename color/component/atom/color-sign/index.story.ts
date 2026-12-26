import StoryComponent from '$stylist/color/component/atom/color-sign/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorSign } from '$stylist/color/interface/recipe/color-sign';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorSign',
	description: 'Geometric sign that stands for a colour of the scale.',
	args: { step: 'scarlet' },
	controls: { step: { type: 'select', options: TOKEN_COLOR_SCALE_STEP } }
} satisfies ContractStory<RecipeColorSign>;
