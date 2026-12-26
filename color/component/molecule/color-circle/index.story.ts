import StoryComponent from '$stylist/color/component/molecule/color-circle/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorCircle } from '$stylist/color/interface/recipe/color-circle';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorCircle',
	description: 'Colour circle: choose a segment to see its complementary colour opposite.',
	args: { selected: 'scarlet', order: 'chromatic', mark: 'none' },
	controls: {
		selected: { type: 'select', options: TOKEN_COLOR_SCALE_STEP },
		order: { type: 'select', options: ['chromatic', 'fifths'] },
		mark: { type: 'select', options: ['none', 'sign', 'note'] }
	},
	presets: { fifths: { order: 'fifths', mark: 'note' }, signs: { mark: 'sign' } }
} satisfies ContractStory<RecipeColorCircle>;
