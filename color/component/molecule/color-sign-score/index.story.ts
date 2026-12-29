import StoryComponent from '$stylist/color/component/molecule/color-sign-score/index.svelte';
import { COLOR_SCORE_SAMPLE } from '$stylist/color/const/value/color-score-sample';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import type { RecipeColorSignScore } from '$stylist/color/interface/recipe/color-sign-score';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorSignScore',
	description: 'Colour melody without colour: the signs of the colours in rows of octaves.',
	args: {
		notes: transformNotationToMelody(COLOR_WORK.kimigayo.notation ?? '').notes,
		metre: { count: 4, unit: 4 }
	},
	controls: { active: { type: 'number', min: 0, max: 15 } },
	presets: {
		voices: {
			notes: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices[0],
			voices: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices.slice(1),
			metre: { count: 4, unit: 4 }
		},
		chords: { notes: transformNotationToMelody('C4+E4+G4:2 - F4+A4+C5:0.5 G4+B4+D5').notes }
	}
} satisfies ContractStory<RecipeColorSignScore>;
