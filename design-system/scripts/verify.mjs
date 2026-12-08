import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const json = async (path) => JSON.parse(await read(path));
const base = "design-system/";
const tokens = await json(base + "tokens/repertos.tokens.json");
const pairs = await json(base + "tokens/contrast-pairs.json");
const css = await read(base + "tokens/repertos.css");

function luminance({ components, colorSpace, alpha }) {
  assert.equal(colorSpace, "srgb");
  assert.equal(alpha, 1);
  const weights = [0.2126, 0.7152, 0.0722];
  return components.reduce((sum, value, i) => {
    assert.ok(value >= 0 && value <= 1);
    const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    return sum + linear * weights[i];
  }, 0);
}
for (const [name, theme] of Object.entries(tokens.theme)) {
  for (const { foreground, background, minimum } of pairs) {
    const a = luminance(theme[foreground].$value);
    const b = luminance(theme[background].$value);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert.ok(ratio >= minimum, name + " " + foreground + "/" + background + " " + ratio);
  }
  for (const [key, token] of Object.entries(theme).filter(([key]) => !key.startsWith("$"))) {
    const prop = key.replace(/[A-Z]/g, (char) => "-" + char.toLowerCase());
    assert.ok(css.includes("--r-" + prop + ": " + token.$value.hex + ";"), "Missing CSS value " + key);
  }
}

const catalog = (await json(base + "icons/catalog.json")).flatMap((group) => group.icons);
const regular = await read(base + "icons/repertos-icons.svg");
const compact = await read(base + "icons/repertos-icons-16.svg");
const ids = catalog.map(({id}) => id);
assert.equal(new Set(ids).size, 85);
const symbols = (xml, size) => [...xml.matchAll(/<symbol id="r-([^"]+)" viewBox="0 0 (\d+) (\d+)">/g)].map((m) => {
  assert.equal(Number(m[2]), size);
  assert.equal(Number(m[3]), size);
  return m[1];
});
assert.deepEqual(symbols(regular, 24), ids);
assert.deepEqual(symbols(compact, 16), ["play","pause","close","add","check","more"].map(id => id + "-16"));
for (const icon of catalog) assert.ok(icon.pt && icon.en && (icon.path || icon.fill));

const docs = ["README.md", base + "README.md", base + "brand/README.md",
  ...((await readdir(new URL(base + "wiki/", root))).map((file) => base + "wiki/" + file))];
let links = 0;
for (const path of docs) {
  const markdown = await read(path);
  for (const [, href] of markdown.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^(https?:|#)/.test(href)) continue;
    await stat(new URL(href, new URL(path, root)));
    links++;
  }
}
console.log(`OK: ${pairs.length * 2} contrast checks, ${ids.length} master icons, six compact variants and ${links} local links.`);
