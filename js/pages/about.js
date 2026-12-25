const values = [["Local guides","We are a sample company based in Pokhara, working with guides who know each route."],["Safety first","Itineraries allow time to adjust to altitude, and plans change when conditions require."],["Fair to communities","We favour locally run lodges and reasonable porter loads."]];
render(`${hero("About Annapurna Horizon","Treks, tours and expeditions arranged from Pokhara.","mustang")}
  <section class="wrap"><h2>How we work</h2><div class="grid three">${values.map(serviceCard).join("")}</div></section>
  <section class="wrap"><h2>Sample reviews</h2><div class="grid three">${REVIEWS.map(reviewCard).join("")}</div></section>
  ${cta()}`);
