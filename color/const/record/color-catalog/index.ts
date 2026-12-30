import { COLOR_WORK_BIRTHDAY } from '$stylist/color/const/record/color-work-birthday';
import { COLOR_WORK_DISCOVERY } from '$stylist/color/const/record/color-work-discovery';
import { COLOR_WORK_NEW_YEAR } from '$stylist/color/const/record/color-work-new-year';
import type { ColorCatalog } from '$stylist/color/type/alias/color-catalog';
import type { ColorWork } from '$stylist/color/type/object/color-work';

/** Pieces of every catalogue. */
export const COLOR_CATALOG: Readonly<Record<ColorCatalog, Readonly<Record<string, ColorWork>>>> = {
	winter: COLOR_WORK_NEW_YEAR,
	birthday: COLOR_WORK_BIRTHDAY,
	discovery: COLOR_WORK_DISCOVERY
};
