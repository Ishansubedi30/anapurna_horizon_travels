(() => {
  const here = document.body.dataset.page;
  const links = [["index","Home"],["packages","Packages"],["services","Services"],["about","About"],["contact","Contact"]];
  const active = here === "package" ? "packages" : here;
  document.getElementById("site-header").innerHTML = `
    <nav class="wrap nav" aria-label="Main">
      <a class="logo" href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#2451a6"/><circle cx="28" cy="12" r="4" fill="#ffb627"/><path d="M5 31L16 14l6 9 4-5 9 13z" fill="#fff"/></svg><span>Annapurna Horizon<small>Travels, Treks and Expeditions</small></span></a>
      <button class="btn toggle" aria-expanded="false" aria-controls="menu">Menu</button>
      <ul id="menu">${links.map(([f,t]) => `<li><a href="${f}.html"${f===active?' aria-current="page"':''}>${t}</a></li>`).join("")}</ul>
      <a class="btn sun cta-link" href="contact.html">Plan my trip</a>
    </nav>`;
  const btn = document.querySelector(".toggle"), menu = document.getElementById("menu");
  const setMenu = open => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.onclick = () => setMenu(!menu.classList.contains("open"));
  addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); btn.focus(); } });
  document.getElementById("site-footer").innerHTML = `
    <div class="wrap grid">
      <div><h3>Annapurna Horizon Travels, Treks and Expeditions Pvt. Ltd</h3><p>Demo website. All content is sample data.</p><p><a href="credits.html">Photo credits</a></p></div>
      <div><h3>Contact</h3><p><a href="tel:${CONTACT.phone}">${CONTACT.phone}</a></p><p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p><p>${CONTACT.address}</p></div>
      <div><h3>Explore</h3>${links.map(([f,t]) => `<p><a href="${f}.html">${t}</a></p>`).join("")}</div>
    </div>`;
})();
