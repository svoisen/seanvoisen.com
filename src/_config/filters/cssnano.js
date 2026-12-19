import postcss from "postcss";
import postCssImport from "postcss-import";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";

// Every page inlines its stylesheet, and almost every page inlines the same
// one, so the result is kept, keyed by the CSS itself: an edited stylesheet
// is a new key, never a stale hit. Without this the build ran the full
// PostCSS pass once per page, about 30ms each.
const cache = new Map();

export const postCssFilter = async (code) => {
  if (!cache.has(code)) {
    cache.set(code, postcss([
      postCssImport,
      autoprefixer,
      cssnano
    ]).process(code, { from: undefined }).then((result) => result.css));
  }

  return cache.get(code);
}
