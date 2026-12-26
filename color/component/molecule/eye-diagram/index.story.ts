import StoryComponent from '$stylist/color/component/molecule/eye-diagram/index.svelte';
import type { RecipeEyeDiagram } from '$stylist/color/interface/recipe/eye-diagram';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'EyeDiagram',
	description: 'Section of the human eye with numbered parts.',
	args: {},
	controls: { parts: { type: 'json', example: ['cornea', 'lens', 'retina'] } },
	presets: { optics: { parts: ['cornea', 'lens', 'retina'] } }
} satisfies ContractStory<RecipeEyeDiagram>;
