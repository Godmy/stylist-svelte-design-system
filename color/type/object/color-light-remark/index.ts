import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/** Remark of a score at a bar; bars are counted from 1. */
export type ColorLightRemark = { readonly bar: number; readonly text: LocalizedText };
