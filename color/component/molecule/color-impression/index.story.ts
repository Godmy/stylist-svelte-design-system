import StoryComponent from '$stylist/color/component/molecule/color-impression/index.svelte';
import { TOKEN_COLOR_IMPRESSION_QUALITY } from '$stylist/color/const/array/color-impression-quality';
import type { RecipeColorImpression } from '$stylist/color/interface/recipe/color-impression';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorImpression',
	description: 'Warm and cold, near and far, light and heavy colours.',
	args: { quality: 'temperature' },
	controls: { quality: { type: 'select', options: TOKEN_COLOR_IMPRESSION_QUALITY } },
	presets: { distance: { quality: 'distance' }, weight: { quality: 'weight' } }
} satisfies ContractStory<RecipeColorImpression>;
