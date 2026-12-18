import { w3Date, htmlDate, monthYear, monthDay, projectDate } from "./filters/dates.js";
import { head, filter, groupByYear } from "./filters/collections.js";
import { postCssFilter } from "./filters/cssnano.js";
import { titlecase } from "./filters/strings.js";
import { navigationItems, directoryItems, getDescription } from "./filters/directory.js";
import { genRSSId } from "./filters/rssId.js";

export default { w3Date, htmlDate, monthYear, monthDay, projectDate, head, filter, groupByYear, postCssFilter, titlecase, navigationItems, directoryItems, getDescription, genRSSId };
