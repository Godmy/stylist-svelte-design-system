import StoryComponent from '$stylist/color/component/organism/color-key-circle/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorKeyCircle } from '$stylist/color/interface/recipe/color-key-circle';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorKeyCircle',
	description:
		'Twenty-four keys by fifths with their chords; a minor key shares the colour of its relative major.',
	args: { tonic: 'scarlet', mode: 'major' },
	controls: {
		tonic: { type: 'select', options: TOKEN_COLOR_SCALE_STEP },
		mode: { type: 'select', options: ['major', 'minor'] }
	},
	presets: { flat: { tonic: 'yellow-green' }, minor: { tonic: 'violet', mode: 'minor' } }
} satisfies ContractStory<RecipeColorKeyCircle>;
