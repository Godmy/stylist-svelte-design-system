import StoryComponent from '$stylist/color/component/molecule/color-character/index.svelte';
import { TOKEN_COLOR_CHARACTER_SYSTEM } from '$stylist/color/const/array/color-character-system';
import type { RecipeColorCharacter } from '$stylist/color/interface/recipe/color-character';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorCharacter',
	description: 'Circle of the characters of colour: opposite places have opposite characters.',
	args: { system: 'yuryev', selected: 1 },
	controls: {
		system: { type: 'select', options: TOKEN_COLOR_CHARACTER_SYSTEM },
		selected: { type: 'number', min: 0, max: 7 }
	},
	presets: { goethe: { system: 'goethe', selected: 0 } }
} satisfies ContractStory<RecipeColorCharacter>;
