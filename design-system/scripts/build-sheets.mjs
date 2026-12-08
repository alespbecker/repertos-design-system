import { readFile, writeFile } from "node:fs/promises";
const icons = new URL("../icons/", import.meta.url);
const catalog = JSON.parse(await readFile(new URL("catalog.json", icons), "utf8"));
const sprite = await readFile(new URL("repertos-icons.svg", icons), "utf8");
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const pages = [];
for (const [index, group] of catalog.entries()) {
  const name = "family-" + (index + 1) + ".svg";
  const height = 54 + Math.ceil(group.icons.length / 3) * 50;
  const artwork = group.icons.map(({ id }, i) => {
    const x = 20 + (i % 3) * 238;
    const y = 54 + Math.floor(i / 3) * 50;
    const symbol = sprite.match(new RegExp('<symbol id="r-' + id + '"[^>]*>(.*?)</symbol>'))?.[1];
    if (!symbol) throw Error("Missing artwork " + id);
    return `<g transform="translate(${x} ${y})"><rect width="222" height="42" rx="8" fill="#eeeee9"/><g transform="translate(10 9)">${symbol}</g><text x="45" y="26" font-family="monospace" font-size="12">${id}</text></g>`;
  }).join("\n");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="734" height="${height}" viewBox="0 0 734 ${height}" role="img"><title>${escape(group.pt)} · RepertOS</title><rect width="734" height="${height}" rx="12" fill="#f7f7f5"/><text x="20" y="33" fill="#1c1c1a" font-family="system-ui,sans-serif" font-size="17" font-weight="600">${escape(group.pt)} · ${escape(group.en)}</text><g fill="#1c1c1a" color="#1c1c1a">${artwork}</g></svg>\n`;
  await writeFile(new URL(name, icons), svg);
  const names = group.icons.map((icon) => "`" + icon.id + "`").join(" · ");
  pages.push(`## ${group.pt}\n\n![Ícones de ${group.pt.toLowerCase()}](${name})\n\n${names}\n`);
}
const intro = "# Catálogo de ícones · RepertOS\n\n85 mestres em 24 px. Para consultar por nome em português ou inglês, use o [inventário](catalog.json) ou o [catálogo interativo](../README.md). As seis [variantes ópticas de 16 px](repertos-icons-16.svg) são add, check, close, more, pause e play.\n\n";
await writeFile(new URL("README.md", icons), intro + pages.join("\n"));
