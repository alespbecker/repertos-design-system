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
  const response = await fetch("./icons/catalog.json");
  if (!response.ok) throw Error("Catalog unavailable");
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
        use.setAttribute("href", "./icons/" + sprite + "#r-" + id);
        svg.append(use);
        const text = element("div", icon.en);
        text.append(element("code", id));
        tile.append(svg, text);
        list.append(tile);
        count++;
      }
      section.append(element("h3", group.en), list);
      fragment.append(section);
    }
    gallery.replaceChildren(fragment);
    result.textContent = count === 0 ? "No icons found." : count + (count === 1 ? " icon" : " icons");
  };
  query.addEventListener("input", render);
  size.addEventListener("change", render);
  render();
} catch {
  result.textContent = "Could not load the icons. Please refresh the page.";
}

// Show the same token pairs and thresholds as the verification script.
async function showContrast() {
  const read = async file => {
    const r = await fetch("./tokens/" + file);
    if (!r.ok) throw new Error("Token data unavailable");
    return r.json();
  };
  const [pairs,{theme:themes}] = await Promise.all([read("contrast-pairs.json"),read("repertos.tokens.json")]);
  const lum = color => color.components.reduce((sum,c,i) =>
    sum + [0.2126,0.7152,0.0722][i] * (c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4), 0);
  const table = element("table");
  table.setAttribute("aria-label","Contrast ratios by theme");
  const head = table.createTHead().insertRow();
  for(const label of ["Color pair","Min.","Light","Dark"]) {
    const th=element("th",label);
    th.scope="col";
    head.append(th);
  }
  const rows=table.createTBody();
  let passed=0;
  for(const {foreground, background, minimum} of pairs) {
    const row=rows.insertRow();
    const label=element("th",foreground+" / "+background);
    label.scope="row";
    row.append(label,element("td",minimum+":1"));
    for(const mode of ["light","dark"]) {
      const colors=themes[mode];
      const a=lum(colors[foreground].$value), b=lum(colors[background].$value);
      const ratio=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
      const pass=ratio>=minimum;
      if(pass) passed++;
      const cell=element("td",ratio.toFixed(2)+":1"+(pass?"":" (failed)"));
      cell.dataset.pass=String(pass);
      row.append(cell);
    }
  }
  document.getElementById("ratios").replaceChildren(table);
  document.getElementById("checks").textContent=passed+" of "+(pairs.length*2)+" checks passed · View ratios";
}
showContrast().catch(()=>{document.getElementById("checks").textContent="Results unavailable. See the test script.";});
