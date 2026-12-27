import StoryComponent from '$stylist/color/component/molecule/color-translation/index.svelte';
import type { RecipeColorTranslation } from '$stylist/color/interface/recipe/color-translation';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorTranslation',
	description: 'Translation painted with the vowels of the original, so that its sound is seen.',
	args: {
		original: 'Открытый пУть за дАлью вОльной,\nно берегИтесь, вдАль стремЯсь',
		translation: 'The road is open past free distance,\nbut take care, rushing far away'
	},
	controls: { original: { type: 'text' }, translation: { type: 'text' } }
} satisfies ContractStory<RecipeColorTranslation>;
