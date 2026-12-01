import LightningCSS from "@11tyrocks/eleventy-plugin-lightningcss";

export default function (eleventyConfig) {
  console.log(process.env.ELEVENTY_RUN_MODE);
  eleventyConfig.setLiquidOptions({
    dynamicPartials: false,
    jsTruthy: true,
  });
  eleventyConfig.setInputDirectory("src");
  if (process.env.ELEVENTY_RUN_MODE === "build") {
    eleventyConfig.setOutputDirectory("dist");
  }
  eleventyConfig.addPlugin(LightningCSS);
  eleventyConfig.addPassthroughCopy({
    "src/assets/fonts": "assets/fonts",
  });
  eleventyConfig.addPassthroughCopy({
    "src/assets/images": "assets/images",
  });
}
