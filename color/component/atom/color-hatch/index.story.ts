import StoryComponent from '$stylist/color/component/atom/color-hatch/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorHatch } from '$stylist/color/interface/recipe/color-hatch';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorHatch',
	description: 'Hatching that stands for a colour where colour itself is not available.',
	args: { step: 'scarlet', tinted: false },
	controls: {
		step: { type: 'select', options: TOKEN_COLOR_SCALE_STEP },
		tinted: { type: 'boolean' }
	}
} satisfies ContractStory<RecipeColorHatch>;
