const p = PACKAGES.find(x => x.id === new URLSearchParams(location.search).get("id"));
const list = items => `<ul class="list">${items.map(i=>`<li>${i}</li>`).join("")}</ul>`;
const ADVICE = {
  Easy: "Suited to most people with ordinary fitness. Bring comfortable shoes and weather layers.",
  Moderate: "Expect active days. Regular walking or cardio for a month beforehand helps.",
  Hard: "Demanding. Train in advance, carry insurance that covers this activity and follow your guide's safety decisions."
};
function show() {
  const city = startCity(), group = [["1 traveller",1.1],["2 to 5",1.05],["6 or more",1]];
  render(`<div class="hero">${photo(p.photo,"","bg",1920)}<div class="wrap">
      <nav aria-label="Breadcrumb"><a href="packages.html">Packages</a> / ${p.type}</nav>
      <h1>${p.name}</h1><p>${p.about}</p></div></div>
    <dl class="facts wrap">${[["Duration",days(p.days)],["Difficulty",p.level],["Highest point",p.altitude],["Best season",p.season],["Operates from",CITIES[p.gateway]]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <section class="wrap"><div class="split"><div>
      <h2>Overview</h2><p>${p.about} ${p.details}</p><p>${ADVICE[p.level]}</p>
      <h2>Highlights</h2><ul class="chips">${p.highlights.map(h=>`<li>${h}</li>`).join("")}</ul>
      <h2>Itinerary</h2><div class="days">${p.plan.map((t,i)=>`<details${i?"":" open"}><summary>${p.plan.length===p.days?"Day":"Stage"} ${i+1}</summary><p>${t}</p></details>`).join("")}</div>
      <div class="two"><div class="panel"><h2>Included</h2>${list(["Guide or activity leader","Local transport and listed permits", ...(p.days>1?["Accommodation"]:[])])}</div>
      <div class="panel"><h2>Not included</h2>${list(["International flights and visa","Insurance, tips and personal expenses"])}</div></div>
      <h2>Common questions</h2>${faqList()}
    </div>
    <aside class="panel sticky"><label>Starting city<select id="from">${cityOptions()}</select></label>
      <p class="price big" role="status">From US$${priceFor(p,city)} <span class="meta">per person</span></p>
      <p class="meta">${p.market ? `Published prices seen in December 2026: ${p.market.replace(/^(from |about )?/, "$1US$")}. Inclusions and trip length vary by company.` : "Our sample estimate; no market range checked."}</p>
      <table><caption>Sample group prices</caption>${group.map(([n,m])=>`<tr><td>${n}</td><td>US$${Math.round(priceFor(p,city)*m)}</td></tr>`).join("")}</table>
      <a class="btn" href="contact.html?trip=${p.id}">Ask about this trip</a></aside></div></section>
    <section class="wrap">${head("You may also like","packages.html","All packages")}${grid(PACKAGES.filter(x=>x!==p).sort((a,b)=>(b.place===p.place)-(a.place===p.place)||(b.type===p.type)-(a.type===p.type)).slice(0,4), packageCard)}</section>`);
  const from = document.getElementById("from");
  from.onchange = () => { saveCity(from.value); history.replaceState(null, "", `?id=${p.id}&from=${from.value}`); show(); document.getElementById("from").focus(); };
}
if (p) { document.title = `${p.name} | Annapurna Horizon`; show(); }
else render('<section class="wrap"><h1>Package not found</h1><p>Choose a trip from the <a href="packages.html">package list</a>.</p></section>');
