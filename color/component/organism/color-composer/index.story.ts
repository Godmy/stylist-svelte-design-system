import StoryComponent from '$stylist/color/component/organism/color-composer/index.svelte';
import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorComposer',
	description: 'Compose colour music from a verse or on the keyboard, see it and hear it.',
	args: { text: 'Белый снег идёт с утрА, засыпАет гОрод.', tempo: 120 },
	controls: {
		text: { type: 'text' },
		notation: { type: 'text' },
		tempo: { type: 'range', min: 40, max: 240, step: 5 },
		key: { type: 'select', options: ['', ...TOKEN_COLOR_KEY] }
	},
	presets: {
		scale: { notation: 'C4 D4 E4 F4 G4 A4 B4 C5:2', key: 'c' },
		chords: { notation: 'C4+E4+G4:2 F4+A4+C5:2 G4+B4+D5:2 C4+E4+G4+C5:4', key: 'c' }
	}
} satisfies ContractStory<RecipeColorComposer>;
