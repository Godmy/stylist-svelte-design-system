import StoryComponent from '$stylist/color/component/molecule/color-vision-model/index.svelte';
import type { RecipeColorVisionModel } from '$stylist/color/interface/recipe/color-vision-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorVisionModel',
	description:
		'Theories of colour vision: three components, opponent pairs and both stages together.',
	args: { model: 'staged' },
	controls: { model: { type: 'select', options: ['trichromatic', 'opponent', 'staged'] } },
	presets: { young: { model: 'trichromatic' }, hering: { model: 'opponent' } }
} satisfies ContractStory<RecipeColorVisionModel>;
