const p = PACKAGES.find(x => x.id === new URLSearchParams(location.search).get("id"));
const list = items => `<ul class="list">${items.map(i=>`<li>${i}</li>`).join("")}</ul>`;
const routeStep = text => {
  const separator = text.indexOf(": ");
  return separator < 0
    ? { place:text, detail:"" }
    : { place:text.slice(0,separator), detail:text.slice(separator + 2) };
};
const ADVICE = {
  Easy: "Suited to most people with ordinary fitness. Bring comfortable shoes and weather layers.",
  Moderate: "Expect active days. Regular walking or cardio for a month beforehand helps.",
  Hard: "Demanding. Train in advance, carry insurance that covers this activity and follow your guide's safety decisions."
};
function show() {
  const city = startCity(), stepLabel = p.plan.length === p.days ? "Day" : "Stage";
  render(`<div class="hero">${photo(p.photo,"","bg",1920)}<div class="wrap">
      <nav aria-label="Breadcrumb"><a href="packages.html">Packages</a> / ${p.type}</nav>
      <h1>${p.name}</h1><p>${p.about}</p></div></div>
    <dl class="facts wrap">${[["Duration",days(p.days)],["Difficulty",p.level],["Highest point",p.altitude],["Typical season",p.season],["Route starts from",CITIES[p.gateway]]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <section class="wrap"><div class="split"><div>
      <h2>Overview</h2><p>${p.about} ${p.details}</p><p>${ADVICE[p.level]}</p>
      <h2>Highlights</h2><ul class="chips">${p.highlights.map(h=>`<li>${h}</li>`).join("")}</ul>
      <h2>Route outline</h2><ol class="days">${p.plan.map((t,i)=>{const step=routeStep(t);return `<li class="route-step"><div class="route-step-heading"><span>${stepLabel} ${i+1}</span><strong>${step.place}</strong></div>${step.detail?`<p>${step.detail}</p>`:""}</li>`}).join("")}</ol>
      <div class="two"><div class="panel"><h2>Confirm before booking</h2>${list(["What is included in the quoted price","Permits, transport, meals and accommodation","Guide or activity-leader arrangements","Cancellation terms and insurance requirements"])}</div></div>
      <h2>Common questions</h2>${faqList()}
    </div>
    <aside class="panel sticky booking-panel"><label class="booking-city">Starting city<select id="from">${cityOptions()}</select></label>
      <div class="booking-price"><p class="meta">Price per person</p><p class="price big" role="status">US$${priceFor(p,city)}</p><p class="meta">Starting in ${CITIES[city]}</p>${p.market ? `<p class="meta price-reference">Price reference: ${p.market.replace(/^(from |about )?/, "$1US$")}</p>` : ""}</div>
      <a class="btn" href="contact.html?trip=${p.id}">Ask about this trip</a></aside></div></section>
    <section class="wrap">${head("You may also like","packages.html","All packages")}${grid(PACKAGES.filter(x=>x!==p).sort((a,b)=>(b.place===p.place)-(a.place===p.place)||(b.type===p.type)-(a.type===p.type)).slice(0,4), packageCard)}</section>`);
  const from = document.getElementById("from");
  from.onchange = () => { saveCity(from.value); history.replaceState(null, "", `?id=${p.id}&from=${from.value}`); show(); document.getElementById("from").focus(); };
}
if (p) { document.title = `${p.name} | Annapurna Horizon`; show(); }
else render('<section class="wrap"><h1>Package not found</h1><p>Choose a trip from the <a href="packages.html">package list</a>.</p></section>');
