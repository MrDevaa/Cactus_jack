/**
 * Cactus — main script (loaded with `defer`).
 * Classic script rather than an ES module so the page also works when
 * index.html is opened directly from disk (file://).
 * No dependencies: ScrollReveal is replaced by IntersectionObserver.
 */
"use strict";

(() => {
  const DESKTOP_QUERY = window.matchMedia("(min-width: 1150px)");
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* =============== MOBILE MENU =============== */
  function initMenu() {
    const menu = document.getElementById("nav-menu");
    const toggle = document.getElementById("nav-toggle");
    const close = document.getElementById("nav-close");
    if (!menu || !toggle || !close) return;

    const isOpen = () => menu.classList.contains("is-open");

    const setOpen = (open, { restoreFocus = false } = {}) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

      if (open) {
        menu.querySelector(".nav__link")?.focus();
      } else if (restoreFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    close.addEventListener("click", () => setOpen(false, { restoreFocus: true }));

    // Close after choosing a section
    menu.addEventListener("click", (event) => {
      if (event.target.closest(".nav__link")) setOpen(false);
    });

    // Close with Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) setOpen(false, { restoreFocus: true });
    });

    // Close when clicking outside the panel
    document.addEventListener("click", (event) => {
      if (isOpen() && !menu.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    // Reset state when switching to the desktop layout
    DESKTOP_QUERY.addEventListener("change", (event) => {
      if (event.matches) setOpen(false);
    });
  }

  /* =============== HEADER BLUR + SCROLL-UP BUTTON =============== */
  function initScrollState() {
    const header = document.getElementById("header");
    const scrollUp = document.getElementById("scroll-up");

    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", y >= 50);
      scrollUp?.classList.toggle("is-visible", y >= 350);
      ticking = false;
    };

    // Throttle to one update per animation frame
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );

    update(); // correct state on load (e.g. page reloaded mid-scroll)
  }

  /* =============== ACTIVE NAV LINK =============== */
  function initActiveLink() {
    const links = new Map(
      [...document.querySelectorAll(".nav__link")].map((link) => [
        link.getAttribute("href").slice(1),
        link,
      ]),
    );
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const setActive = (id) => {
      links.forEach((link, linkId) => {
        const active = linkId === id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    // A section is "current" when it crosses the middle line of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* =============== SCROLL REVEAL =============== */
  function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    const revealAll = () => items.forEach((el) => el.classList.add("is-revealed"));

    if (REDUCED_MOTION.matches || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    // Base delay from data-reveal-delay="200" (ms)
    items.forEach((el) => {
      const delay = Number(el.dataset.revealDelay) || 0;
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    });

    // Stagger children of a group (cards appear one after another)
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      group.querySelectorAll(":scope > [data-reveal]").forEach((el, index) => {
        el.style.setProperty("--reveal-delay", `${index * 120}ms`);
      });
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target); // animate once
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );

    items.forEach((el) => observer.observe(el));
  }

  /* =============== CART (front-end only demo) =============== */
  function initCart() {
    const count = document.getElementById("cart-count");
    const link = document.getElementById("cart-link");
    const status = document.getElementById("cart-status");
    if (!count || !link) return;

    let items = 0;

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add-to-cart]");
      if (!button) return;

      items += 1;
      const label = `Cart, ${items} item${items > 1 ? "s" : ""}`;

      count.textContent = String(items);
      count.hidden = false;
      link.setAttribute("aria-label", label);

      // Replay the bump animation
      count.classList.remove("is-bumped");
      void count.offsetWidth;
      count.classList.add("is-bumped");

      if (status) status.textContent = `${button.dataset.addToCart} added to cart. ${label}.`;
    });
  }

  /* =============== FOOTER YEAR =============== */
  function initYear() {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* =============== INIT =============== */
  initMenu();
  initScrollState();
  initActiveLink();
  initReveal();
  initCart();
  initYear();
})();
