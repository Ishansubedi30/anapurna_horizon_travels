render(`
  <div class="hero home">${photo("hero","","bg",1920)}<div class="wrap">
    <h1>See the Himalaya with people who know the trail</h1>
    <p>Treks, tours and expeditions across Nepal, planned around your time and fitness.</p>
  </div></div>
  <form class="search wrap" action="packages.html">
    <label>What kind of trip?<select name="type"><option value="">All trips</option>${[...new Set(PACKAGES.map(p=>p.type))].map(t=>`<option>${t}</option>`).join("")}</select></label>
    <label>Starting city<select name="from">${cityOptions()}</select></label>
    <button class="btn sun">Find trips</button>
  </form>
  <div class="wrap stats">${[[PACKAGES.length,"trips to choose from"],[new Set(PACKAGES.map(p=>p.place)).size,"places"],[SERVICES.length,"travel services"],[Object.keys(CITIES).length,"starting cities"]].map(([n,t])=>`<p><strong>${n}</strong>${t}</p>`).join("")}</div>
  <section class="wrap">${head("Popular trips","packages.html","View all trips")}<div class="grid four">${PACKAGES.slice(0,8).map(packageCard).join("")}</div></section>
  <section class="wrap"><h2>Where to go</h2><div class="grid four">${DESTINATIONS.map(([k,place])=>{const n=PACKAGES.filter(p=>p.place===place).length;return `<a class="card tile" href="packages.html?q=${place}">${photo(k,"")}<div><h3>${place}</h3><p class="meta">${n} ${n===1?"trip":"trips"}</p></div></a>`}).join("")}</div></section>
  <section class="wrap">${head("What we arrange","services.html","All services")}${grid(SERVICES.slice(0,4), serviceCard)}</section>
  <section class="wrap">${head("Sample reviews","about.html","All reviews")}<div class="grid three">${REVIEWS.slice(0,6).map(reviewCard).join("")}</div></section>
  <section class="wrap"><h2>Common questions</h2>${faqList()}</section>
  ${cta()}`);
