import StoryComponent from '$stylist/color/component/molecule/color-melody/index.svelte';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import type { RecipeColorMelody } from '$stylist/color/interface/recipe/color-melody';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorMelody',
	description: 'Melody as a strip: colour is pitch, width is duration, black is a rest.',
	args: {
		notes: transformNotationToMelody('C4 D4 E4 F4 G4:2 -:1 A4 B4 C5:2').notes,
		active: 4
	},
	controls: { active: { type: 'number', min: 0 } }
} satisfies ContractStory<RecipeColorMelody>;
