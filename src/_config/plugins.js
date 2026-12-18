import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import rss from "@11ty/eleventy-plugin-rss";
import { markdownLib } from "./plugins/markdown.js";
import wordStats from "@photogabble/eleventy-plugin-word-stats";

export default { markdownLib, rss, eleventyImageTransformPlugin, wordStats };


