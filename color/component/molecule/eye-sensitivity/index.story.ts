import StoryComponent from '$stylist/color/component/molecule/eye-sensitivity/index.svelte';
import type { RecipeEyeSensitivity } from '$stylist/color/interface/recipe/eye-sensitivity';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'EyeSensitivity',
	description: 'Sensitivity of the eye to the colours of the spectrum by day and in twilight.',
	args: { vision: 'both' },
	controls: { vision: { type: 'select', options: ['both', 'photopic', 'scotopic'] } }
} satisfies ContractStory<RecipeEyeSensitivity>;
