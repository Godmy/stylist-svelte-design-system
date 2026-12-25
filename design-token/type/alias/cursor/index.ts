import type { TOKEN_CURSOR } from '$stylist/design-token/const/map/cursor';

export type TokenCursor = (typeof TOKEN_CURSOR)[keyof typeof TOKEN_CURSOR];
