import StoryComponent from '$stylist/color/component/molecule/prism-dispersion/index.svelte';
import type { RecipePrismDispersion } from '$stylist/color/interface/recipe/prism-dispersion';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PrismDispersion',
	description: 'White light split by a prism; the angles follow Snell’s law.',
	args: { spread: 6 },
	controls: { spread: { type: 'range', min: 1, max: 10, step: 1 } },
	presets: { glass: { spread: 1 } }
} satisfies ContractStory<RecipePrismDispersion>;
