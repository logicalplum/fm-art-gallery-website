import LightningCSS from "@11tyrocks/eleventy-plugin-lightningcss";

export default function (eleventyConfig) {
  eleventyConfig.setLiquidOptions({
    dynamicPartials: false,
    jsTruthy: true,
  });
  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setOutputDirectory("dist");
  eleventyConfig.addPlugin(LightningCSS);
  eleventyConfig.addPassthroughCopy({
    "src/assets/fonts": "assets/fonts",
  });
  eleventyConfig.addPassthroughCopy({
    "src/assets/images": "assets/images",
  });
}
