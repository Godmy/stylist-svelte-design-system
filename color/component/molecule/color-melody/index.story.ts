import StoryComponent from '$stylist/color/component/molecule/color-melody/index.svelte';
import { COLOR_SCORE_SAMPLE } from '$stylist/color/const/value/color-score-sample';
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
	presets: {
		voices: {
			notes: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices[0],
			voices: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices.slice(1),
			metre: { count: 4, unit: 4 }
		},
		bars: {
			notes: transformNotationToMelody('4/4 G4 | (C5 B4:0.5 A4:0.5) G4:2 | E4:1.5 F4:0.5 G4:2')
				.notes,
			metre: { count: 4, unit: 4, upbeat: 1 }
		}
	},
	controls: { active: { type: 'number', min: 0 } }
} satisfies ContractStory<RecipeColorMelody>;
