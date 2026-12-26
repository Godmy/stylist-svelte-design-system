import StoryComponent from '$stylist/color/component/molecule/color-key-scale/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorKeyScale } from '$stylist/color/interface/recipe/color-key-scale';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorKeyScale',
	description: 'Seven colours of a key and its general colour.',
	args: { tonic: 'scarlet', mode: 'major' },
	controls: {
		tonic: { type: 'select', options: TOKEN_COLOR_SCALE_STEP },
		mode: { type: 'select', options: ['major', 'minor'] }
	}
} satisfies ContractStory<RecipeColorKeyScale>;
