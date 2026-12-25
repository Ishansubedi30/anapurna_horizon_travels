const days = n => `${n} ${n === 1 ? "day" : "days"}`;
const packageCard = p => `
  <a class="card" href="package.html?id=${p.id}">
    ${photo(p.photo, p.name)}
    <span class="badge">${p.type}</span>
    <div><h3>${p.name}</h3><p class="meta">${p.place}, ${days(p.days)}, ${p.level.toLowerCase()}</p><p class="price">From US$${priceFor(p, startCity())} <span class="meta">per person, from ${CITIES[startCity()]}</span></p></div>
  </a>`;
const serviceCard = ([name, text]) => `<article class="card service"><div><h3>${name}</h3><p>${text}</p></div></article>`;
const reviewCard = ([name, trip, text, stars]) => `
  <figure class="card"><div><p class="stars" role="img" aria-label="${stars} out of 5 stars">${"★".repeat(stars)}${"☆".repeat(5-stars)}</p>
  <blockquote>${text}</blockquote><figcaption class="meta">${name}, ${trip}</figcaption></div></figure>`;
const section = (title, html) => `<section class="wrap"><h2>${title}</h2>${html}</section>`;
const grid = (items, card) => `<div class="grid${items.length === 4 ? " four" : ""}">${items.map(card).join("")}</div>`;
const render = html => document.getElementById("main").innerHTML = html;
const faqList = () => `<div class="faqs">${FAQS.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
const head = (title, href, link) => `<div class="head"><h2>${title}</h2><a href="${href}">${link}</a></div>`;
const cta = () => `<section class="wrap"><div class="cta"><div><h2>Not sure which trip fits?</h2><p>Tell us your dates and fitness level.</p></div><a class="btn sun" href="contact.html">Plan my trip</a></div></section>`;
const hero = (title, text, key="hero") => `<div class="hero small">${photo(key,"","bg",1920)}<div class="wrap"><h1>${title}</h1><p>${text}</p></div></div>`;
