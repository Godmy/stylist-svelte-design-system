import StoryComponent from '$stylist/color/component/molecule/chromaticity-diagram/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeChromaticityDiagram } from '$stylist/color/interface/recipe/chromaticity-diagram';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ChromaticityDiagram',
	description:
		'Colour graph with the twelve steps: a mixture of two colours lies on the line between them.',
	args: { selected: 'blue' },
	controls: { selected: { type: 'select', options: TOKEN_COLOR_SCALE_STEP } }
} satisfies ContractStory<RecipeChromaticityDiagram>;
