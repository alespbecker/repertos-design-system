const query = document.querySelector("#query");
const size = document.querySelector("#size");
const theme = document.querySelector("#theme");
const result = document.querySelector("#result");
const gallery = document.querySelector("#gallery");
const compact = new Set(["play", "pause", "close", "add", "check", "more"]);
const ns = "http://www.w3.org/2000/svg";

theme.addEventListener("change", () => {
  if (theme.value === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme.value;
});

function element(tag, content) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  return node;
}

const normalize = (str) => str.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

try {
  const response = await fetch("../icons/catalog.json");
  if (!response.ok) throw Error("Falha ao carregar inventário");
  const catalog = await response.json();
  const render = () => {
    const term = normalize(query.value.trim());
    const small = size.value === "16";
    const sprite = small ? "repertos-icons-16.svg" : "repertos-icons.svg";
    const fragment = document.createDocumentFragment();
    let count = 0;
    for (const group of catalog) {
      const matches = group.icons.filter((icon) =>
        (!small || compact.has(icon.id)) && normalize([icon.pt, icon.en, icon.id].join(" ")).includes(term),
      );
      if (!matches.length) continue;
      const section = element("section");
      section.className = "icon-group";
      const list = element("ul");
      list.className = "grid";
      for (const icon of matches) {
        const tile = element("li");
        tile.className = "tile";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("width", size.value);
        svg.setAttribute("height", size.value);
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        const use = document.createElementNS(ns, "use");
        const id = icon.id + (small ? "-16" : "");
        use.setAttribute("href", "../icons/" + sprite + "#r-" + id);
        svg.append(use);
        const text = element("div", icon.pt);
        text.append(element("code", id));
        tile.append(svg, text);
        list.append(tile);
        count++;
      }
      section.append(element("h3", group.pt), list);
      fragment.append(section);
    }
    gallery.replaceChildren(fragment);
    result.textContent = count === 0 ? "Nenhum ícone encontrado." : count + (count === 1 ? " ícone" : " ícones");
  };
  query.addEventListener("input", render);
  size.addEventListener("change", render);
  render();
} catch {
  result.textContent = "Não foi possível carregar os ícones. Abra o catálogo pelo servidor local descrito no README.";
}
