export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/og.png");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource/ibm-plex-sans-arabic/files/*-{arabic,latin}-{400,500,600,700}-normal.woff2": "fonts",
  });
  // Tailwind writes the CSS straight into _site; reload the browser when it changes.
  eleventyConfig.setServerOptions({ watch: ["_site/css/*.css"] });

  return { dir: { input: "src" } };
}
