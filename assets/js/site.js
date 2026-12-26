(() => {
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // Active nav link
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const target = (link.getAttribute("data-nav") || "").toLowerCase();
    const isActive = target === page || (target === "index.html" && page === "");
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
  });

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.querySelector(".mobile-panel");
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        panel.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Update filters (Updates page)
  const filterWrap = document.querySelector("[data-filters]");
  if (filterWrap) {
    const buttons = filterWrap.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-update]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        cards.forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-update") === filter;
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }

  // Version sync — keeps every version label current with the download manifest.
  fetch("assets/data/versions.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      document.querySelectorAll("[data-version]").forEach((el) => {
        const key = el.getAttribute("data-version");
        if (data[key]) el.textContent = data[key];
      });
    })
    .catch(() => {});

  // Set current year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
