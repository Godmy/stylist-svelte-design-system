import StoryComponent from '$stylist/color/component/molecule/color-staff/index.svelte';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorStaff',
	description: 'Staff with a coloured band for every semitone; a black column is a rest.',
	args: { notes: transformNotationToMelody(COLOR_WORK['ave-maria'].notation ?? '').notes },
	controls: { active: { type: 'number', min: 0, max: 5 } },
	presets: {
		blessing: { notes: transformNotationToMelody(COLOR_WORK.blessing.notation ?? '').notes }
	}
} satisfies ContractStory<RecipeColorStaff>;
