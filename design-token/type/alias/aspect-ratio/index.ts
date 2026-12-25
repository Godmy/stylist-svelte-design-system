import type { TOKEN_ASPECT_RATIO } from '$stylist/design-token/const/map/aspect-ratio';

export type TokenAspectRatio = (typeof TOKEN_ASPECT_RATIO)[keyof typeof TOKEN_ASPECT_RATIO];
