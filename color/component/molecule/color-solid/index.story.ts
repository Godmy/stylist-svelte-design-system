import StoryComponent from '$stylist/color/component/molecule/color-solid/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorSolid } from '$stylist/color/interface/recipe/color-solid';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorSolid',
	description:
		'Slice of a colour solid like Munsell’s atlas: a hue and its complement by lightness and saturation.',
	args: { selected: 'blue' },
	controls: { selected: { type: 'select', options: TOKEN_COLOR_SCALE_STEP } }
} satisfies ContractStory<RecipeColorSolid>;
