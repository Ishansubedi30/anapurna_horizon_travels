render(`<section class="wrap"><h1>Contact us</h1><p class="intro">Fields for name, email and message are required.</p><div class="split"><div>
  <form id="form" class="panel" novalidate>
    <label>Name<input name="name" autocomplete="name" required><span class="error"></span></label>
    <label>Email<input name="email" type="email" autocomplete="email" required><span class="error"></span></label>
    <label>Trip<select name="trip"><option value="">Not sure yet</option>${PACKAGES.map(p=>`<option value="${p.id}">${p.name}</option>`).join("")}</select></label>
    <label>Message<textarea name="message" rows="4" required></textarea><span class="error"></span></label>
    <button class="btn">Send enquiry</button>
    <p id="status" role="status"></p>
  </form></div>
  <aside class="panel"><h2>Office</h2><p>${CONTACT.address}</p><p>${CONTACT.phone}</p><p>${CONTACT.email}</p><p>${CONTACT.hours}</p></aside></div></section>`);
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
  document.getElementById("status").textContent = first ? "" : "Your details look complete. This is a demo, so nothing was sent.";
  first?.focus();
};
