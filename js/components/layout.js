(() => {
  const here = document.body.dataset.page;
  const links = [["index","Home"],["packages","Packages"],["services","Services"],["about","About"],["contact","Contact"]];
  const active = here === "package" ? "packages" : here;
  document.getElementById("site-header").innerHTML = `
    <nav class="wrap nav" aria-label="Main">
      <a class="logo" href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#2451a6"/><circle cx="28" cy="12" r="4" fill="#ffb627"/><path d="M5 31L16 14l6 9 4-5 9 13z" fill="#fff"/></svg><span>Annapurna Horizon<small>Travels, Treks and Expeditions</small></span></a>
      <button class="btn toggle" aria-expanded="false" aria-controls="menu">Menu</button>
      <ul id="menu">${links.map(([f,t]) => `<li><a href="${f}.html"${f===active?' aria-current="page"':''}>${t}</a></li>`).join("")}<li class="mobile-cta"><a href="contact.html">Plan my trip</a></li></ul>
      <a class="btn sun cta-link" href="contact.html">Plan my trip</a>
    </nav>`;
  const btn = document.querySelector(".toggle"), menu = document.getElementById("menu");
  const setMenu = open => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.onclick = () => setMenu(!menu.classList.contains("open"));
  addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); btn.focus(); } });
  document.getElementById("site-footer").innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="footer-logo" href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#2451a6"/><circle cx="28" cy="12" r="4" fill="#ffb627"/><path d="M5 31L16 14l6 9 4-5 9 13z" fill="#fff"/></svg><span>Annapurna Horizon</span></a>
          <p>Plan your next journey across Nepal.</p>
        </div>
        <div>
          <h3>Contact</h3>
          <ul class="footer-links">
            <li><a href="tel:+977${CONTACT.phone}">+977 ${CONTACT.phone}</a></li>
            <li><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
            <li><span>${CONTACT.address}</span></li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          <ul class="footer-links">${links.map(([f,t]) => `<li><a href="${f}.html">${t}</a></li>`).join("")}</ul>
        </nav>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} Annapurna Horizon</span>
        <a href="credits.html">Photo credits</a>
        <a href="#main">Back to top</a>
      </div>
    </div>`;
})();
