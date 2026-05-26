/**
 * Creator Construction — Main interactions (lightweight)
 */
(function () {
  "use strict";

  // WhatsApp — opens chat with Creator Construction (+91 8979940164)
  const WA_PHONE = "918979940164";
  const WA_MESSAGE =
    "Hello, I would like to inquire about a project with Creator Construction.";
  const WA_QUOTE_MESSAGE =
    "Hello, I would like to request a quotation from Creator Construction & Developers. Please share the details.";
  const WA_VISIT_MESSAGE =
    "Hello, I would like to book a FREE site visit and inspection with Creator Construction.";
  const WA_URL = `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(WA_MESSAGE)}`;
  const WA_QUOTE_URL = `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(WA_QUOTE_MESSAGE)}`;
  const WA_VISIT_URL = `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(WA_VISIT_MESSAGE)}`;

  document.querySelectorAll(".js-whatsapp").forEach((link) => {
    link.href = WA_URL;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll(".js-whatsapp-quote").forEach((link) => {
    link.href = WA_QUOTE_URL;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll(".js-whatsapp-visit").forEach((link) => {
    link.href = WA_VISIT_URL;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const yearEl = document.getElementById("year");
  const servicesSection = document.getElementById("services");
  const showMoreBtn = document.getElementById("showMoreServices");
  const testTrack = document.getElementById("testimonialTrack");
  const testPrev = document.getElementById("testPrev");
  const testNext = document.getElementById("testNext");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header scroll
  window.addEventListener(
    "scroll",
    () => header.classList.toggle("scrolled", window.scrollY > 40),
    { passive: true }
  );

  // Mobile nav
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open);
  });

  document.querySelectorAll(".nav__list a, .footer__col a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Show more services
  if (showMoreBtn && servicesSection) {
    showMoreBtn.addEventListener("click", () => {
      const expanded = servicesSection.classList.toggle("is-expanded");
      showMoreBtn.setAttribute("aria-expanded", expanded);
      showMoreBtn.textContent = expanded ? "Show Less" : "Show More Services";
    });
  }

  // Animated counters (runs once when visible)
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }

    requestAnimationFrame(tick);
  }

  const counters = document.querySelectorAll(".counter");
  if (counters.length && "IntersectionObserver" in window) {
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => counterObs.observe(c));
  }

  // Testimonials scroll
  function scrollTestimonials(dir) {
    if (!testTrack) return;
    const card = testTrack.querySelector(".testimonial-card");
    const amount = card ? card.offsetWidth + 20 : 400;
    testTrack.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  if (testPrev) testPrev.addEventListener("click", () => scrollTestimonials(-1));
  if (testNext) testNext.addEventListener("click", () => scrollTestimonials(1));

  // Contact form
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim(),
      service: document.getElementById("service").value,
      message: document.getElementById("message").value.trim(),
      timestamp: new Date().toISOString(),
      source: "contact_form",
    };

    try {
      const entries = JSON.parse(localStorage.getItem("cc_leads") || "[]");
      entries.push(data);
      localStorage.setItem("cc_leads", JSON.stringify(entries));
    } catch (_) {
      /* ignore */
    }

    contactForm.reset();
    formSuccess.hidden = false;
    setTimeout(() => {
      formSuccess.hidden = true;
    }, 5000);
  });

  // Light fade-in (fewer elements = faster)
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    document.querySelectorAll(".service-card, .client-card, .firm__card").forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
})();
