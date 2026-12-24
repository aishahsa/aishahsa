import { HtmlBasePlugin } from "@11ty/eleventy";
import { clock, roadmap, sprints } from "./src/_lib/figures.js";

import fs from "node:fs";
import { image, folder } from "./src/_lib/images.js";

// Natural size of a png/jpg/gif, read from the file header (videos are sized in the browser)
function imgSize(src) {
  try {
    const b = fs.readFileSync("." + decodeURIComponent(src));
    if (b[0] === 0x89 && b[1] === 0x50) return [b.readUInt32BE(16), b.readUInt32BE(20)];
    if (b[0] === 0x47 && b[1] === 0x49) return [b.readUInt16LE(6), b.readUInt16LE(8)];
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1], len = b.readUInt16BE(i + 2);
        if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
        i += 2 + len;
      }
    }
    if (b.toString("latin1", 4, 8) === "ftyp") {
      // mp4: width and height are the last 8 bytes of each track header (16.16 fixed point)
      for (let i = b.indexOf("tkhd"); i > 0; i = b.indexOf("tkhd", i + 4)) {
        const end = i - 4 + b.readUInt32BE(i - 4);
        const w = b.readUInt32BE(end - 8) / 65536, h = b.readUInt32BE(end - 4) / 65536;
        if (w && h) return [w, h];
      }
    }
  } catch (e) {}
  return null;
}

const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(",");
};

export default function (eleventyConfig) {
  // Lets links work when the site sits in a subfolder (name.github.io/repo/)
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Static files copied as-is
  eleventyConfig.addPassthroughCopy({ "assets/images": "assets/images" });
  eleventyConfig.addPassthroughCopy({ "files": "files" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ ".nojekyll": ".nojekyll" });
  eleventyConfig.addWatchTarget("content/");
  eleventyConfig.addWatchTarget("src/_lib/");

  // Drawings generated from data (rules 4.x, 8.x), never hand-placed
  eleventyConfig.addShortcode("clock", clock);
  eleventyConfig.addShortcode("roadmap", (d) => roadmap(d));
  eleventyConfig.addShortcode("sprints", (d) => sprints(d));

  // Case figures too bespoke for a data file are kept as HTML beside the case's JSON
  eleventyConfig.addShortcode("rawfile", (p) => fs.readFileSync(p, "utf8"));

  eleventyConfig.addFilter("rgb", hexToRgb);
  eleventyConfig.addFilter("image", image);
  eleventyConfig.addFilter("folder", folder);

  // Interlocking photo grid, three at a time in number order. Two landscapes and one portrait lock
  // together (landscapes stacked beside the portrait); any other mix is a row sharing one height.
  eleventyConfig.addFilter("mosaic", (figs) => {
    const all = figs.map((f) => { const d = imgSize(f.file); return { ...f, ar: d ? d[0] / d[1] : 1.5 }; });
    const blocks = [];
    while (all.length) {
      const items = all.splice(0, all.length === 4 ? 4 : 3);   // never leave one photo alone
      const tall = items.filter((f) => f.ar < 1), wide = items.filter((f) => f.ar >= 1);
      if (items.length === 3 && tall.length === 1) {
        // Widths that make the stacked pair exactly as tall as the portrait, gap included
        const s = 1 / wide[0].ar + 1 / wide[1].ar, t = 1 / tall[0].ar;
        blocks.push({ wide, tall: tall[0], tallFirst: items[0] === tall[0], k: t / (s + t), j: 1 / (s + t) });
      } else blocks.push({ items });
    }
    return blocks;
  });
  eleventyConfig.addWatchTarget("assets/images/");

  // Group figures into rows of 12 columns, and give each its natural aspect ratio (w / h).
  // Figures in a row are scaled to a shared height; nothing is cropped.
  eleventyConfig.addFilter("rows", (figs) => {
    const rows = []; let row = [], used = 0;
    for (const f of figs) {
      let ar = null;
      if (f.src) { const d = imgSize(f.src); if (d) ar = d[0] / d[1]; }
      if (!ar && !f.src && f.height) ar = (((1280 - 264) / 12) * f.span + (f.span - 1) * 24) / f.height;   // empty slot keeps its board size
      row.push({ ...f, ar }); used += f.span;
      if (used >= 12) { rows.push(row); row = []; used = 0; }
    }
    if (row.length) rows.push(row);
    return rows;
  });
  eleventyConfig.addFilter("ratio", (src) => { const d = src && imgSize(src); return d ? d[0] / d[1] : null; });
  // Page text colour: "light" = white text, "dark" = near-black text
  eleventyConfig.addFilter("ink", (t) => (t === "light" ? "#FFFFFF" : "#0A0A0A"));

  return {
    // GitHub serves this site from /aishahsa/ until aishahsa.com is connected. Set to "/" at that switch.
    pathPrefix: process.env.GITHUB_ACTIONS ? "/aishahsa/" : "/",
    dir: { input: "src", output: "_site", includes: "_includes", data: "../content" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
