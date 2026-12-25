render(`${hero("Talk through your trip","Share your dates, group size and the kind of experience you’re looking for.","kathmandu")}<section class="wrap"><div class="split even"><div>
  <form id="form" class="panel" novalidate>
    <label>Name<input name="name" autocomplete="name" required><span class="error"></span></label>
    <label>Email<input name="email" type="email" autocomplete="email" required><span class="error"></span></label>
    <label>Trip<select name="trip"><option value="">Not sure yet</option>${PACKAGES.map(p=>`<option value="${p.id}">${p.name}</option>`).join("")}</select></label>
    <label>Dates and message<textarea name="message" rows="5" placeholder="When would you like to travel? How many people are in your group?" required></textarea><span class="error"></span></label>
    <button class="btn">Prepare enquiry email</button>
    <p id="status" class="form-status" role="status" aria-live="polite"></p>
  </form></div>
  <aside class="panel"><h2>Get in touch</h2><p>Based in ${CONTACT.address}</p><p><a href="tel:+977${CONTACT.phone}">+977 ${CONTACT.phone}</a></p><p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
    <figure class="contact-map">
      <svg viewBox="0 0 640 360" role="img" aria-labelledby="map-title">
        <title id="map-title">Map illustration of Lakeside, Pokhara near Phewa Lake</title>
        <rect width="640" height="360" fill="#eaf1e9"/>
        <path d="M0 204c75-22 115-4 172-19s102-30 157-8 117 29 175 9 92-12 136 3v171H0Z" fill="#b9dce2"/>
        <path d="M0 204c75-22 115-4 172-19s102-30 157-8 117 29 175 9 92-12 136 3" fill="none" stroke="#fff" stroke-width="8"/>
        <g fill="#d2e3cd">
          <path d="M46 39h102v50H46zM181 28h68v45h-68zM495 35h102v58H495zM73 116h69v50H73zM512 127h84v48h-84zM263 34h80v39h-80z"/>
          <circle cx="221" cy="127" r="20"/><circle cx="455" cy="72" r="17"/><circle cx="566" cy="225" r="22"/>
        </g>
        <g fill="none" stroke="#d7d0bc" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-20 107c109 4 184 35 270 18s196-44 418-18"/>
          <path d="M115-20c13 82 12 126 36 197s79 119 95 203"/>
          <path d="M354-20c-11 65 8 103 42 152s72 90 83 248"/>
          <path d="M-20 174c128-10 207 21 310 6s234-39 372-16"/>
          <path d="M273-20c-8 80 7 125 48 174s102 99 112 226"/>
        </g>
        <g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-20 107c109 4 184 35 270 18s196-44 418-18"/>
          <path d="M115-20c13 82 12 126 36 197s79 119 95 203"/>
          <path d="M354-20c-11 65 8 103 42 152s72 90 83 248"/>
          <path d="M-20 174c128-10 207 21 310 6s234-39 372-16"/>
          <path d="M273-20c-8 80 7 125 48 174s102 99 112 226"/>
        </g>
        <text x="54" y="276" fill="#326c78" font-size="17" font-weight="600" letter-spacing="2">PHEWA LAKE</text>
        <path d="M399 121c-20 0-36 16-36 36 0 27 36 67 36 67s36-40 36-67c0-20-16-36-36-36Z" fill="#c2412d" stroke="#fff" stroke-width="6"/>
        <circle cx="399" cy="157" r="11" fill="#fff"/>
        <rect x="444" y="132" width="120" height="38" rx="10" fill="#fff"/>
        <text x="458" y="157" fill="#17213f" font-size="16" font-weight="700">Lakeside</text>
      </svg>
      <figcaption><strong>Lakeside, Pokhara</strong><span>Near Phewa Lake</span></figcaption>
    </figure>
  </aside></div></section><section class="wrap"><h2>Common questions</h2>${faqList()}</section>`);
const form = document.getElementById("form");
form.elements.trip.value = new URLSearchParams(location.search).get("trip") || "";
if (form.elements.trip.selectedIndex < 0) form.elements.trip.value = "";
form.onsubmit = e => {
  e.preventDefault();
  let first;
  form.querySelectorAll("[required]").forEach(f => {
    const msg = !f.value.trim() ? `Enter your ${f.name}.` : !f.validity.valid ? "Enter an email like name@example.com." : "";
    f.nextElementSibling.textContent = msg;
    f.setAttribute("aria-invalid", !!msg);
    if (msg) first ||= f;
  });
  const status = document.getElementById("status");
  status.replaceChildren();
  if (first) {
    first.focus();
    return;
  }
  const trip = PACKAGES.find(p => p.id === form.elements.trip.value);
  const subject = `Nepal trip enquiry${trip ? ` - ${trip.name}` : ""}`;
  const body = [
    `Name: ${form.elements.name.value.trim()}`,
    `Email: ${form.elements.email.value.trim()}`,
    `Trip: ${trip ? trip.name : "Not sure yet"}`,
    "",
    form.elements.message.value.trim()
  ].join("\n");
  const link = document.createElement("a");
  link.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.textContent = "Open your email app to review and send";
  status.append("Your message is ready. It will only be sent after you choose Send in your email app. ", link);
};
