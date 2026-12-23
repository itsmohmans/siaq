export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/{og,apple-touch-icon}.png");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource/ibm-plex-sans-arabic/files/*-{arabic,latin}-{400,500,700}-normal.woff2": "fonts",
    "node_modules/@fontsource/alexandria/files/*-{arabic,latin}-{700,800}-normal.woff2": "fonts",
    "node_modules/@fontsource/ibm-plex-mono/files/*-latin-400-normal.woff2": "fonts",
  });
  // Tailwind writes the CSS straight into _site; reload the browser when it changes.
  eleventyConfig.setServerOptions({ watch: ["_site/css/*.css"] });

  return { dir: { input: "src" } };
}
