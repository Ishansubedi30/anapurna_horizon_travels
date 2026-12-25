const steps = [
  ["1. Tell us what you want","Share your travel dates, group size, interests and trekking experience."],
  ["2. Review the details","Ask us to confirm the daily route, transport, accommodation, permits, inclusions and any altitude days."],
  ["3. Confirm before paying","Get the final price, availability, cancellation terms and payment instructions in writing."]
];
render(`${hero("Plan your Nepal trip with clarity","Compare routes, then confirm the details that matter before you book.","mustang")}
  <section class="wrap"><h2>A clear planning process</h2><div class="grid three">${steps.map(([name,text])=>`<article class="card service"><div><h3>${name}</h3><p>${text}</p></div></article>`).join("")}</div></section>
  <section class="wrap"><h2>Before you book</h2><div class="panel"><ul class="list"><li>Check the route, walking hours, elevation gain and highest sleeping altitude.</li><li>Confirm what the quoted price includes, such as transport, permits, meals, lodging and guide services.</li><li>Review cancellation terms, payment method and travel insurance requirements.</li><li>Ask whether the listed departure is available for your dates and group size.</li></ul></div></section>
  <section class="wrap"><h2>Traveler reviews</h2><div class="grid three">${REVIEWS.map(reviewCard).join("")}</div></section>
  ${cta()}`);
