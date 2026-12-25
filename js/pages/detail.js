const p = PACKAGES.find(x => x.id === new URLSearchParams(location.search).get("id"));
if (!p) render('<section class="wrap"><h1>Package not found</h1><p>Choose a trip from the <a href="packages.html">package list</a>.</p></section>');
else {
  document.title = `${p.name} | Annapurna Horizon`;
  const [altitude, season, start, highlights] = FACTS[p.id];
  const list = items => `<ul class="list">${items.map(i=>`<li>${i}</li>`).join("")}</ul>`;
  render(`<section class="wrap">
    <nav class="meta" aria-label="Breadcrumb"><a href="packages.html">Packages</a> / ${p.name}</nav>
    ${photo(p.id, p.name, "banner", 1920)}
    <h1>${p.name}</h1><p>${p.about}</p>
    <dl class="facts">${[["Duration",days(p.days)],["Difficulty",p.level],["Highest point",altitude],["Best season",season],["Start and end",start]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <div class="split"><div>
      <h2>Highlights</h2>${list(highlights)}
      <h2>Trip outline</h2>${p.plan.map((t,i)=>`<details${i?"":" open"}><summary>Stage ${i+1}</summary><p>${t}</p></details>`).join("")}
      <h2>Included</h2>${list(["Guide and local transport","Required permits", ...(p.days>1?["Accommodation"]:[])])}
      <h2>Not included</h2>${list(["International flights and visa","Travel insurance and tips"])}
      <h2>Sample departures</h2>${list(p.days > 2 ? DEPARTURES : ["Daily, on request"])}
      <h2>Common questions</h2>${faqList()}
    </div>
    <aside class="panel sticky"><p class="price">From US$${p.price} per person</p>
      <table><caption>Sample group prices</caption><tr><th>Travellers</th><th>Each</th></tr>${[["1",1.1],["2 to 5",1.05],["6 or more",1]].map(([n,m])=>`<tr><td>${n}</td><td>US$${Math.round(p.price*m)}</td></tr>`).join("")}</table>
      <a class="btn" href="contact.html?trip=${p.id}">Ask about this trip</a></aside></div></section>
    <section class="wrap">${head("You may also like","packages.html","All packages")}${grid(PACKAGES.filter(x=>x!==p).sort((a,b)=>(b.type===p.type)-(a.type===p.type)).slice(0,4), packageCard)}</section>`);
}
