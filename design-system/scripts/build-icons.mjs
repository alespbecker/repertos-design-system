import { readFile, mkdir, writeFile } from "node:fs/promises";

const here = new URL("../icons/", import.meta.url);
const catalog = JSON.parse(await readFile(new URL("catalog.json", here), "utf8"));
const wantsFiles = process.argv.includes("--individual");
const dir = new URL("individual/", here);
if (wantsFiles) await mkdir(dir, { recursive: true });

function artwork({ path, fill }) {
  const stroke = path
    ? `<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${path}"/>`
    : "";
  return stroke + (fill ? `<g fill="currentColor">${fill}</g>` : "");
}

const xml = 'xmlns="http://www.w3.org/2000/svg"';
const viewBox = 'viewBox="0 0 24 24"';
const symbols = [];
for (const group of catalog) {
  for (const icon of group.icons) {
    const glyph = artwork(icon);
    symbols.push(`  <symbol id="r-${icon.id}" ${viewBox}>${glyph}</symbol>`);
    if (wantsFiles) {
      const svg = `<svg ${xml} ${viewBox} width="24" height="24">${glyph}</svg>\n`;
      await writeFile(new URL(icon.id + ".svg", dir), svg);
    }
  }
}

const sprite = `<svg ${xml}>\n${symbols.join("\n")}\n</svg>\n`;
await writeFile(new URL("repertos-icons.svg", here), sprite);
console.log(`${symbols.length} RepertOS glyphs generated.`);
