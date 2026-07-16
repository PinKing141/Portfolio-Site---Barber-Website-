/* Crown & Fade — concept barber website
   Navigation, gallery lightbox and simulated booking form. */

(function () {
  "use strict";

  /* ===== Mobile navigation ===== */

  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Close the menu when a link is chosen or when focus/clicks leave it.
  navMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("open") &&
      !e.target.closest(".nav")
    ) {
      closeMenu();
    }
  });

  function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  /* ===== Scroll spy — highlight the section in view ===== */

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === "#" + entry.target.id;
            link.toggleAttribute("aria-current", matches);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ===== Gallery lightbox ===== */

  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const btnClose = lightbox.querySelector(".lightbox-close");
  const btnPrev = lightbox.querySelector(".lightbox-prev");
  const btnNext = lightbox.querySelector(".lightbox-next");

  let currentIndex = -1;
  let lastFocused = null;

  function openLightbox(index) {
    lastFocused = document.activeElement;
    currentIndex = index;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
    renderLightbox();
  }

  function renderLightbox() {
    const item = galleryItems[currentIndex];
    const img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || "";
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener("click", () => openLightbox(i));
  });

  btnClose.addEventListener("click", closeLightbox);
  btnPrev.addEventListener("click", () => step(-1));
  btnNext.addEventListener("click", () => step(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);

    // Keep tab focus inside the dialog.
    if (e.key === "Tab") {
      const focusable = [btnClose, btnPrev, btnNext];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ===== Booking form ===== */

  const form = document.getElementById("booking-form");
  const dateInput = document.getElementById("date");
  const timeSelect = document.getElementById("time");
  const submitBtn = document.getElementById("booking-submit");
  const formStatus = document.getElementById("form-status");

  // Date range: today to 6 weeks ahead.
  const today = new Date();
  dateInput.min = toISODate(today);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 42);
  dateInput.max = toISODate(maxDate);

  function toISODate(d) {
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  // Opening hours: Mon–Fri 9–19, Sat 9–17, Sun closed.
  function slotsForDate(dateStr) {
    const date = new Date(dateStr + "T00:00:00");
    const day = date.getDay();
    if (day === 0) return null; // Sunday — closed

    const closeHour = day === 6 ? 17 : 19;
    const slots = [];
    for (let h = 9; h < closeHour; h++) {
      slots.push(`${String(h).padStart(2, "0")}:00`);
      slots.push(`${String(h).padStart(2, "0")}:30`);
    }

    // For today, drop slots that have already passed.
    if (dateStr === toISODate(new Date())) {
      const now = new Date();
      return slots.filter((slot) => {
        const [h, m] = slot.split(":").map(Number);
        return h > now.getHours() || (h === now.getHours() && m > now.getMinutes());
      });
    }
    return slots;
  }

  dateInput.addEventListener("change", () => {
    clearFieldError(dateInput);
    timeSelect.innerHTML = "";

    if (!dateInput.value) {
      timeSelect.disabled = true;
      timeSelect.append(new Option("Choose a date first", ""));
      return;
    }

    const slots = slotsForDate(dateInput.value);

    if (slots === null) {
      timeSelect.disabled = true;
      timeSelect.append(new Option("Closed on Sundays — pick another day", ""));
      setFieldError(dateInput, "We're closed on Sundays. Please choose Monday–Saturday.");
      return;
    }

    if (slots.length === 0) {
      timeSelect.disabled = true;
      timeSelect.append(new Option("No slots left today — try tomorrow", ""));
      return;
    }

    timeSelect.disabled = false;
    timeSelect.append(new Option("Select a time", ""));
    // Simulate a realistic booking sheet: mark a few slots as taken.
    slots.forEach((slot, i) => {
      const taken = (i * 7 + dateInput.value.length) % 5 === 0;
      const option = new Option(taken ? slot + " — unavailable" : slot, slot);
      option.disabled = taken;
      timeSelect.append(option);
    });
  });

  /* --- Validation --- */

  const validators = {
    service: (v) => (v ? "" : "Please choose a service."),
    barber: () => "", // "Any barber" is a valid choice
    date: (v) => {
      if (!v) return "Please pick a date.";
      if (slotsForDate(v) === null) return "We're closed on Sundays. Please choose Monday–Saturday.";
      return "";
    },
    time: (v) => (v ? "" : "Please choose a time."),
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name."),
    phone: (v) =>
      /^[+()\d][\d\s()-]{8,16}$/.test(v.trim())
        ? ""
        : "Please enter a valid phone number.",
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
        ? ""
        : "Please enter a valid email address.",
  };

  function fieldWrap(el) {
    return el.closest(".form-field");
  }

  function setFieldError(el, message) {
    const wrap = fieldWrap(el);
    wrap.classList.add("invalid");
    wrap.querySelector(".field-error").textContent = message;
    el.setAttribute("aria-invalid", "true");
  }

  function clearFieldError(el) {
    const wrap = fieldWrap(el);
    wrap.classList.remove("invalid");
    const errorEl = wrap.querySelector(".field-error");
    if (errorEl) errorEl.textContent = "";
    el.removeAttribute("aria-invalid");
  }

  function validateField(el) {
    const check = validators[el.name];
    if (!check) return true;
    const message = check(el.value);
    if (message) {
      setFieldError(el, message);
      return false;
    }
    clearFieldError(el);
    return true;
  }

  // Validate as the user leaves each field; clear errors while typing.
  form.querySelectorAll("input, select").forEach((el) => {
    el.addEventListener("blur", () => {
      if (el.value) validateField(el);
    });
    el.addEventListener("input", () => clearFieldError(el));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fields = [...form.querySelectorAll("input[required], select[required]")];
    let firstInvalid = null;

    fields.forEach((el) => {
      if (!validateField(el) && !firstInvalid) firstInvalid = el;
    });

    if (firstInvalid) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please fix the highlighted fields and try again.";
      firstInvalid.focus();
      return;
    }

    // Simulated submission with a loading state.
    formStatus.className = "form-status";
    formStatus.textContent = "";
    submitBtn.classList.add("loading");
    submitBtn.querySelector(".btn-label").textContent = "Booking…";
    submitBtn.setAttribute("aria-disabled", "true");

    setTimeout(() => {
      submitBtn.classList.remove("loading");
      submitBtn.querySelector(".btn-label").textContent = "Confirm Booking";
      submitBtn.removeAttribute("aria-disabled");

      const service = form.service.options[form.service.selectedIndex].text;
      const when = new Date(form.date.value + "T00:00:00").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });

      formStatus.className = "form-status success";
      formStatus.textContent =
        `Request received — ${service} on ${when} at ${form.time.value}. ` +
        "This is a demonstration booking form. No appointment has been created.";

      form.reset();
      timeSelect.disabled = true;
      timeSelect.innerHTML = "";
      timeSelect.append(new Option("Choose a date first", ""));
    }, 900);
  });
})();
