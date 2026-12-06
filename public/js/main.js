(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const iconMap = {
    scalpel: "✚",
    heart: "♥",
    tooth: "🦷",
    scan: "◉",
    shield: "✓",
    flask: "⚗"
  };

  async function loadContent() {
    const res = await fetch("data/content.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Unable to load site content");
    return res.json();
  }

  function renderServices(data) {
    const grid = $("#servicesGrid");
    grid.innerHTML = data.services
      .map(
        (s) => `
        <article class="card">
          <div class="card-icon" aria-hidden="true">${iconMap[s.icon] || "•"}</div>
          <h3>${s.title}</h3>
          <p>${s.description}</p>
        </article>`
      )
      .join("");
  }

  function renderTeam(data) {
    const grid = $("#teamGrid");
    grid.innerHTML = data.team
      .map(
        (t) => `
        <article class="card team-card">
          <span class="team-role">${t.role}</span>
          <h3>${t.name}</h3>
          <p>${t.bio}</p>
        </article>`
      )
      .join("");
  }

  function renderTestimonials(data) {
    const grid = $("#testimonialsGrid");
    grid.innerHTML = data.testimonials
      .map(
        (t) => `
        <blockquote class="quote-card">
          “${t.quote}”
          <footer>— ${t.author}</footer>
        </blockquote>`
      )
      .join("");
  }

  function renderContact(data) {
    const card = $("#contactCard");
    const addr = data.address;
    card.innerHTML = `
      <div class="contact-row"><span>📍</span><span>${addr.street}<br>${addr.city}, ${addr.state} ${addr.zip}</span></div>
      <div class="contact-row"><span>📞</span><a href="${data.phoneHref}">${data.phone}</a></div>
      <div class="contact-row"><span>✉️</span><a href="mailto:${data.email}">${data.email}</a></div>
      <div class="contact-row"><span>🕘</span><span>${data.hours.map(h => `${h.days}: ${h.time}`).join("<br>")}</span></div>
      <div class="contact-row"><span>🔗</span><span><a href="${data.social.facebook}" target="_blank" rel="noopener">Facebook</a> · <a href="${data.social.instagram}" target="_blank" rel="noopener">Instagram</a></span></div>`;

    $("#footerLinks").innerHTML = `
      <a href="${data.bookingUrl}" target="_blank" rel="noopener">Book Appointment</a>
      <a href="${data.social.facebook}" target="_blank" rel="noopener">Facebook</a>
      <a href="${data.social.instagram}" target="_blank" rel="noopener">Instagram</a>
      <a href="admin.html">Admin</a>`;
  }

  function renderStats(data) {
    const row = $("#statRow");
    const stats = [
      { value: "6", label: "Core service areas" },
      { value: "M–F", label: "9am – 6pm" },
      { value: "Miami", label: "Midtown / Wynwood" }
    ];
    row.innerHTML = stats
      .map((s) => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`)
      .join("");
  }

  function wireNav() {
    const toggle = $("#menuToggle");
    const links = $("#navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      $$("a", links).forEach((a) =>
        a.addEventListener("click", () => {
          links.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }
  }

  function wireBooking(data) {
    ["#navBook", "#heroBook", "#ctaBook"].forEach((sel) => {
      const el = $(sel);
      if (el) el.href = data.bookingUrl;
    });
    const call = $("#heroCall");
    if (call) call.href = data.phoneHref;
    const meta = $("#heroMeta");
    if (meta) {
      meta.innerHTML = `
        <span>📍 ${data.address.street}, ${data.address.city}</span>
        <span>🕘 Mon–Fri, 9am–6pm</span>
        <span>📞 <a href="${data.phoneHref}" style="color:inherit">${data.phone}</a></span>`;
    }
    $("#year").textContent = new Date().getFullYear();
  }

  loadContent()
    .then((data) => {
      renderServices(data);
      renderTeam(data);
      renderTestimonials(data);
      renderContact(data);
      renderStats(data);
      wireBooking(data);
      wireNav();
      document.title = `${data.clientName} — ${data.tagline}`;
    })
    .catch((err) => {
      console.error(err);
      const grid = $("#servicesGrid");
      if (grid) grid.innerHTML = `<p>We’re updating our site. Please call ${"(786) 401-6303"}.</p>`;
    });
})();
