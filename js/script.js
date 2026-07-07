/* =========================================================
   script.js
   Shared behaviour across every page:
   - mobile nav toggle
   - scroll-reveal animation
   - woven skill-bar fill on view
   - practical page code tabs
   - gallery filter tabs
   - contact form validation
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- mobile nav toggle ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  /* ---------- reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- woven skill bars ---------- */
  const looms = document.querySelectorAll(".loom");
  if (looms.length && "IntersectionObserver" in window) {
    const skillIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const loom = entry.target;
            const pct = loom.getAttribute("data-percent") || "0";
            loom.style.setProperty("--p", pct + "%");
            loom.classList.add("filled");
            skillIo.unobserve(loom);
          }
        });
      },
      { threshold: 0.4 }
    );
    looms.forEach((loom) => skillIo.observe(loom));
  } else {
    looms.forEach((loom) => {
      loom.style.setProperty("--p", (loom.getAttribute("data-percent") || "0") + "%");
    });
  }

  /* ---------- generic tabs (practical.html) ---------- */
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  if (tabButtons.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.closest("[data-tab-group]");
        const targetId = btn.getAttribute("data-tab-target");
        group.querySelectorAll("[data-tab-target]").forEach((b) => b.classList.remove("active"));
        group.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(targetId).classList.add("active");
      });
    });
  }

  /* ---------- gallery filters (gallery.html) ---------- */
  const filterButtons = document.querySelectorAll("[data-filter]");
  if (filterButtons.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        document.querySelectorAll(".gallery-item").forEach((item) => {
          const cat = item.getAttribute("data-category");
          item.classList.toggle("hide", filter !== "all" && filter !== cat);
        });
      });
    });
  }

  /* ---------- contact form validation ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: "name", check: (v) => v.trim().length > 1, msg: "Please enter your name." },
        {
          id: "email",
          check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
          msg: "Please enter a valid email address."
        },
        { id: "message", check: (v) => v.trim().length > 8, msg: "Message should be at least 8 characters." }
      ];

      fields.forEach(({ id, check, msg }) => {
        const input = document.getElementById(id);
        const group = input.closest(".form-group");
        const errorEl = group.querySelector(".form-error");
        if (!check(input.value)) {
          group.classList.add("error");
          errorEl.textContent = msg;
          valid = false;
        } else {
          group.classList.remove("error");
        }
      });

      const status = document.getElementById("form-status");
      if (valid) {
        status.textContent = "Thanks! Your message has been noted — I'll reply over email soon.";
        status.classList.add("show");
        form.reset();
      } else {
        status.textContent = "Please fix the highlighted fields and try again.";
        status.classList.add("show");
      }
    });
  }

  /* ---------- active nav link based on current path ---------- */
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href").split("/").pop();
    if (href === currentFile) a.classList.add("active");
  });
});
