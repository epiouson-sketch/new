/* ==========================================================================
   ERIN PIOUSON — PORTFOLIO INTERACTIVITY (Vanilla JavaScript ES6+)
   Works directly via file:// or any static web host.
   ========================================================================== */

(() => {
  "use strict";

  const PORTFOLIO_CONFIG = {
    recipientEmail: "erinpiouson109@gmail.com",
    typingRoles: [
      "Aspiring Software Developer",
      "Web Developer",
      "Programming Enthusiast",
      "Technology Learner"
    ]
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. NAVIGATION BAR & MOBILE HAMBURGER MENU
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const navToggle = document.getElementById("nav-toggle");
    const primaryNav = document.getElementById("primary-nav");
    const navLinks = Array.from(document.querySelectorAll(".navbar__link"));

    if (!navbar || !navToggle || !primaryNav) return;

    const updateNavbarScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    const setMenuOpen = (isOpen) => {
      primaryNav.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (primaryNav.classList.contains("is-open") && !navbar.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("scroll", updateNavbarScroll, { passive: true });
    updateNavbarScroll();
  }

  /* ------------------------------------------------------------------------
     2. ACTIVE SECTION HIGHLIGHTING
     ------------------------------------------------------------------------ */
  function initActiveSectionObserver() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".navbar__link"));
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (sectionId) => {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("data-nav") === sectionId;
        link.classList.toggle("active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. HERO TYPING ANIMATION
     ------------------------------------------------------------------------ */
  function initTypingAnimation() {
    const target = document.getElementById("typing-text");
    const roles = PORTFOLIO_CONFIG.typingRoles;
    if (!target || !roles.length) return;

    if (prefersReducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = currentRole.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 42);
      } else {
        charIndex += 1;
        target.textContent = currentRole.slice(0, charIndex);

        if (charIndex === currentRole.length) {
          isDeleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 75);
      }
    };

    window.setTimeout(tick, 1600);
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealElements = Array.from(document.querySelectorAll(".reveal"));
    if (!revealElements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. BACK-TO-TOP BUTTONS
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const floatingBtn = document.getElementById("back-to-top");
    const footerBtn = document.getElementById("footer-back-to-top");

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    };

    if (floatingBtn) {
      const toggleVisibility = () => {
        floatingBtn.classList.toggle("is-visible", window.scrollY > 420);
      };
      window.addEventListener("scroll", toggleVisibility, { passive: true });
      toggleVisibility();
      floatingBtn.addEventListener("click", scrollToTop);
    }

    if (footerBtn) {
      footerBtn.addEventListener("click", scrollToTop);
    }
  }

  /* ------------------------------------------------------------------------
     6. EDITABLE PLACEHOLDER LINK DIALOG (FOR UNSUPPLIED PROJECT / SOCIAL URLS)
     ------------------------------------------------------------------------ */
  function initPlaceholderLinksModal() {
    const modal = document.getElementById("placeholder-modal");
    if (!modal) return;

    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalNote = document.getElementById("modal-note");
    const closeTargets = modal.querySelectorAll("[data-modal-close]");
    let lastFocusedTrigger = null;

    const openModal = (title, desc, note, triggerEl) => {
      lastFocusedTrigger = triggerEl;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modalNote.innerHTML = note;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = modal.querySelector(".modal__close");
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
      }
    };

    document.querySelectorAll("[data-placeholder-project]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#placeholder-")) {
          event.preventDefault();
          const project = link.dataset.placeholderProject;
          const linkType = link.dataset.placeholderType;
          openModal(
            `${linkType} Placeholder`,
            `No ${linkType.toLowerCase()} URL has been supplied yet for "${project}".`,
            `To activate this button, open <code>index.html</code> and replace <code>href="${href}"</code> with your actual ${linkType.toLowerCase()} URL.`,
            link
          );
        }
      });
    });

    document.querySelectorAll("[data-placeholder-social]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#placeholder-")) {
          event.preventDefault();
          const platform = link.dataset.placeholderSocial;
          openModal(
            `${platform} Profile Placeholder`,
            `Your ${platform} profile URL has not been provided yet.`,
            `To link your ${platform} account, open <code>index.html</code> and replace <code>href="${href}"</code> with your real ${platform} profile URL.`,
            link
          );
        }
      });
    });

    closeTargets.forEach((el) => el.addEventListener("click", closeModal));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. COPY EMAIL BUTTON
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      const textToCopy = copyBtn.dataset.copy || PORTFOLIO_CONFIG.recipientEmail;
      try {
        await navigator.clipboard.writeText(textToCopy);
        copyBtn.textContent = "Copied!";
        window.setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        window.prompt("Copy email address:", textToCopy);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. CONTACT FORM VALIDATION & STATIC MAILTO WORKFLOW
     ------------------------------------------------------------------------
     To connect an external form service later (e.g., Formspree or Web3Forms):
     1. Create a form endpoint on Formspree (https://formspree.io) or Web3Forms.
     2. Replace the mailto block below with:
          fetch("https://formspree.io/f/YOUR_FORM_ID", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, subject, message })
          })
     3. Handle response.ok to display success or error feedback in #form-status.
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    if (!form || !statusBox) return;

    const fields = {
      name: {
        input: document.getElementById("contact-name"),
        error: document.getElementById("error-name"),
        validate: (val) =>
          val.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters)."
      },
      email: {
        input: document.getElementById("contact-email"),
        error: document.getElementById("error-email"),
        validate: (val) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
            ? ""
            : "Please enter a valid email address."
      },
      subject: {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("error-subject"),
        validate: (val) =>
          val.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters)."
      },
      message: {
        input: document.getElementById("contact-message"),
        error: document.getElementById("error-message"),
        validate: (val) =>
          val.trim().length >= 10
            ? ""
            : "Please write a message of at least 10 characters."
      }
    };

    const setFieldError = (fieldKey, message) => {
      const { input, error } = fields[fieldKey];
      if (!input || !error) return;
      error.textContent = message;
      input.classList.toggle("is-invalid", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
    };

    Object.keys(fields).forEach((key) => {
      const { input } = fields[key];
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          setFieldError(key, fields[key].validate(input.value));
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusBox.hidden = true;
      statusBox.className = "form-status";

      let firstInvalidInput = null;
      let hasErrors = false;

      Object.keys(fields).forEach((key) => {
        const { input, validate } = fields[key];
        const errorMsg = validate(input.value);
        setFieldError(key, errorMsg);
        if (errorMsg) {
          hasErrors = true;
          if (!firstInvalidInput) firstInvalidInput = input;
        }
      });

      if (hasErrors) {
        statusBox.hidden = false;
        statusBox.classList.add("form-status--error");
        statusBox.textContent = "Please correct the highlighted fields before sending.";
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      const name = fields.name.input.value.trim();
      const email = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const bodyText = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailtoHref =
        `mailto:${encodeURIComponent(PORTFOLIO_CONFIG.recipientEmail)}` +
        `?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}` +
        `&body=${encodeURIComponent(bodyText)}`;

      window.location.href = mailtoHref;

      statusBox.hidden = false;
      statusBox.classList.add("form-status--success");
      statusBox.innerHTML =
        `Message validated! Your default email client should open with a pre-filled draft to ` +
        `<strong>${PORTFOLIO_CONFIG.recipientEmail}</strong>. ` +
        `If it didn't open, <a href="${mailtoHref}">click here to open the email draft</a>.`;
    });
  }

  /* ------------------------------------------------------------------------
     9. FOOTER COPYRIGHT YEAR
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initActiveSectionObserver();
    initTypingAnimation();
    initScrollReveal();
    initBackToTop();
    initPlaceholderLinksModal();
    initCopyEmail();
    initContactForm();
    initFooterYear();
  });
})();
