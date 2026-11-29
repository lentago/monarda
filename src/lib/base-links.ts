// Markdown pages link to each other as "/donate/" or "/about/". On a project
// Pages site the whole site lives under "/your-repo-name/", so this prefixes
// `base` onto every root-relative link and image at build time. Links that
// already carry the base, protocol-relative links ("//host"), and full URLs are
// left alone.
//
// It is a plugin for Sätteri, Astro's Markdown processor: it visits every
// <a> and <img> in the page's HTML tree once Markdown has been converted.
import { defineHastPlugin } from "satteri";

export function baseLinks(base: string) {
  const prefix = base.endsWith("/") ? base : `${base}/`;
  const fix = (value: unknown) =>
    typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.startsWith(prefix)
      ? prefix + value.slice(1)
      : value;

  return defineHastPlugin({
    name: "base-links",
    element: {
      filter: ["a", "img"],
      visit(node, ctx) {
        const key = node.tagName === "a" ? "href" : "src";
        const value = node.properties?.[key];
        const fixed = fix(value);
        if (fixed !== value) ctx.setProperty(node, key, fixed);
      },
    },
  });
}
