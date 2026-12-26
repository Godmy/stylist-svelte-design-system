import StoryComponent from '$stylist/color/component/molecule/color-text/index.svelte';
import type { RecipeColorText } from '$stylist/color/interface/recipe/color-text';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorText',
	description: 'Text with coloured vowels or syllables.',
	args: { text: 'Белый снег идёт с утрА, засыпАет гОрод.', mode: 'vowels' },
	controls: { text: { type: 'text' }, mode: { type: 'select', options: ['vowels', 'syllables'] } },
	presets: { syllables: { mode: 'syllables' } }
} satisfies ContractStory<RecipeColorText>;
