render(`<section class="wrap"><h1>Travel packages</h1>
  <div class="filters">
    <label>Search by name or place<input id="q" type="search"></label>
    <label>Trip type<select id="type"><option value="">All types</option>${[...new Set(PACKAGES.map(p=>p.type))].map(t=>`<option>${t}</option>`).join("")}</select></label>
    <label>Difficulty<select id="level"><option value="">Any level</option><option>Easy</option><option>Moderate</option><option>Hard</option></select></label>
    <label>Sort by<select id="sort"><option value="">Recommended</option><option value="price">Lowest price</option><option value="days">Shortest first</option></select></label>
  </div>
  <p id="count" role="status"></p><div class="grid" id="results"></div></section>`);
const q = document.getElementById("q"), type = document.getElementById("type");
const level = document.getElementById("level"), sort = document.getElementById("sort");
type.value = new URLSearchParams(location.search).get("type") || "";
if (type.selectedIndex < 0) type.value = "";
q.value = new URLSearchParams(location.search).get("q") || "";
function filter() {
  const term = q.value.trim().toLowerCase();
  const found = PACKAGES.filter(p => (!type.value || p.type === type.value) && (!level.value || p.level === level.value) && `${p.name} ${p.place}`.toLowerCase().includes(term));
  if (sort.value) found.sort((a,b) => a[sort.value] - b[sort.value]);
  document.getElementById("count").textContent = found.length ? `${found.length} ${found.length===1?"trip":"trips"} found` : "No trips match. Try another word or clear a filter.";
  document.getElementById("results").innerHTML = found.map(packageCard).join("");
}
q.oninput = type.onchange = level.onchange = sort.onchange = filter;
filter();
