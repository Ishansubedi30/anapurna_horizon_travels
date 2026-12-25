render(`
  <div class="hero">${photo("hero","Annapurna mountains seen from base camp","bg",1920)}<div class="wrap"><div class="box">
    <h1>See the Himalaya with people who know the trail</h1>
    <p>Treks, tours and expeditions across Nepal, planned around your time and fitness.</p>
    <form class="search" action="packages.html">
      <label>What kind of trip?<select name="type"><option value="">All trips</option>${[...new Set(PACKAGES.map(p=>p.type))].map(t=>`<option>${t}</option>`).join("")}</select></label>
      <button class="btn sun">Find trips</button>
    </form>
  </div></div></div>
  <div class="wrap trust">${[["Local guides","Based in Pokhara"],["Private or group","Choose your pace"],["Permits handled","Less paperwork for you"],["Enquire first","Pay after confirmation"]].map(([a,b])=>`<p><strong>${a}</strong><br>${b}</p>`).join("")}</div>
  <section class="wrap">${head("Popular trips","packages.html","All packages")}${grid(PACKAGES.slice(0,4), packageCard)}</section>
  ${section("Destinations", `<div class="grid four">${DESTINATIONS.map(([k,place])=>`<a class="card" href="packages.html?q=${place}">${photo(k,place)}<div><h3>${place}</h3><p class="meta">${(n => n === 1 ? "1 trip" : n + " trips")(PACKAGES.filter(p=>p.place===place).length)}</p></div></a>`).join("")}</div>`)}
  <section class="wrap">${head("What we arrange","services.html","All services")}${grid(SERVICES.slice(0,4), serviceCard)}</section>
  ${section("Sample reviews", grid(REVIEWS.slice(0,6), reviewCard))}
  ${section("Common questions", faqList())}
  ${cta()}`);
