import StoryComponent from '$stylist/color/component/molecule/color-spiral/index.svelte';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorSpiral',
	description: 'Colour melody wound into a spiral from the centre, as in frame 71.',
	args: { notes: transformTextToMelody(COLOR_WORK.mayakovsky.text ?? '') },
	controls: { active: { type: 'number', min: 0, max: 30 } }
} satisfies ContractStory<RecipeColorSpiral>;
