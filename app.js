// FocusDesk 0.1.0 Launch Website Interactions
(() => {
  // Configurable release URL: defaults to bundled ./release/FocusDesk_0.1.0_x64-setup.exe
  // When deploying to GitHub Pages + GitHub Releases, update RELEASE_DOWNLOAD_URL below.
  const RELEASE_DOWNLOAD_URL = "https://github.com/RudraJadaun1/focusDesk0/releases/download/v0.1.0/FocusDesk_0.1.0_x64-setup.exe";
  const INSTALLER_SHA256 = "dcb61c541be8478c99a342b2cde74ac75957ba7433ddac964fcf4475f24ef4f9";

  // Bind all download links to the configured installer URL
  document.querySelectorAll("[data-download-link]").forEach((el) => {
    el.setAttribute("href", RELEASE_DOWNLOAD_URL);
  });

  // Mobile navigation drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Product Showcase tabs
  const showcaseData = {
    today: {
      src: "./screenshots/01-main-today-dark.webp",
      alt: "FocusDesk Today workspace in dark mode showing smart lists, 4-metric stats bar, tasks with Pomodoro dots, and floating mini-timer",
      title: "Today Workspace & Smart Lists",
      desc: "See estimated time, remaining tasks, elapsed focus time, and completed count at a glance—with a floating mini-timer always within reach.",
    },
    focus: {
      src: "./screenshots/03-focus-mode-ring-night-peaks.webp",
      alt: "FocusDesk fullscreen Focus Mode showing the Minimal Ring clock over the Night Peaks starry wallpaper with Rain ambient audio",
      title: "Distraction-Free Focus Mode",
      desc: "Press F or click the mini-timer to enter fullscreen focus with cycle tracking, Rain/Noise ambient audio, and a compact mini-window toggle.",
    },
    customizer: {
      src: "./screenshots/04-focus-mode-flip-customizer.webp",
      alt: "FocusDesk Customize Focus Screen panel showing 4 clock faces, 10 built-in wallpapers and gradients, custom upload, and background dim slider",
      title: "Live Focus Screen Customizer",
      desc: "Switch between 4 clock faces, 10 built-in wallpapers and gradients, upload your own background, and tune the dim level in real time.",
    },
    events: {
      src: "./screenshots/07-events-calendar.webp",
      alt: "FocusDesk Events calendar view with monthly grid, colored event and task dots, upcoming events list, and day agenda",
      title: "Events Calendar & Day Agenda",
      desc: "Schedule timed or all-day events alongside tasks due that day—with color-coded dots on the monthly grid and an upcoming agenda.",
    },
    stats: {
      src: "./screenshots/08-focus-statistics.webp",
      alt: "FocusDesk Focus Statistics modal showing daily goal progress, 7-day bar chart, 24-hour peak active hours, and 12-week activity heatmap",
      title: "Focus Statistics & 12-Week Heatmap",
      desc: "Track daily goals, 7/14/30-day totals, 24-hour peak focus windows, time-of-day splits, a 12-week heatmap, and per-project breakdowns.",
    },
    drawer: {
      src: "./screenshots/02-task-detail-drawer.webp",
      alt: "FocusDesk Task Detail Drawer showing task notes, due date chips, priority selector, repeat schedule, Pomodoro stepper, and subtasks checklist",
      title: "Task Detail Drawer & Subtasks",
      desc: "Click any task to add notes, set priority and recurring schedules, adjust Pomodoro estimates, and check off subtasks.",
    },
  };

  const showcaseImg = document.getElementById("showcase-img");
  const showcaseTitle = document.getElementById("showcase-title");
  const showcaseDesc = document.getElementById("showcase-desc");

  document.querySelectorAll(".showcase-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.tab;
      const item = showcaseData[key];
      if (!item || !showcaseImg) return;
      document.querySelectorAll(".showcase-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      showcaseImg.style.opacity = "0.35";
      setTimeout(() => {
        showcaseImg.src = item.src;
        showcaseImg.alt = item.alt;
        showcaseImg.dataset.lightboxCaption = `${item.title} — ${item.desc}`;
        if (showcaseTitle) showcaseTitle.textContent = item.title;
        if (showcaseDesc) showcaseDesc.textContent = item.desc;
        showcaseImg.style.opacity = "1";
      }, 110);
    });
  });

  // Focus Mode 4 Clock Faces interactive switcher
  const clockData = {
    ring: {
      src: "./screenshots/03-focus-mode-ring-night-peaks.webp",
      alt: "Minimal Ring clock face over Night Peaks wallpaper in FocusDesk Focus Mode",
      caption: "Minimal Ring — Progress arc over Night Peaks wallpaper with Rain ambient audio",
    },
    flip: {
      src: "./screenshots/04-focus-mode-flip-customizer.webp",
      alt: "Flip Clock face over Aurora Sky wallpaper with Customize Focus Screen panel open",
      caption: "Flip Clock — Matte split-flap digits over Aurora Sky wallpaper with live customizer",
    },
    analog: {
      src: "./screenshots/05-focus-mode-analog-rainy.webp",
      alt: "Analog Dial clock face over Rainy Night wallpaper in FocusDesk Focus Mode",
      caption: "Analog Dial — Classic radial dial paired with digital readout over Rainy Night",
    },
    minimal: {
      src: "./screenshots/06-focus-mode-minimal-pines.webp",
      alt: "Bold Minimal clock face over Misty Pines wallpaper in FocusDesk Focus Mode",
      caption: "Bold Minimal — Oversized light-weight numerals and progress bar over Misty Pines",
    },
  };

  const clockImg = document.getElementById("clock-preview-img");
  document.querySelectorAll(".clock-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.clock;
      const item = clockData[key];
      if (!item || !clockImg) return;
      document.querySelectorAll(".clock-option").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      clockImg.src = item.src;
      clockImg.alt = item.alt;
      clockImg.dataset.lightboxCaption = item.caption;
    });
  });

  // Copy SHA-256 checksum button
  const copyBtn = document.getElementById("copy-sha-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(INSTALLER_SHA256);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied SHA-256!";
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2000);
      } catch {
        const range = document.createRange();
        const codeEl = document.getElementById("sha-value");
        if (codeEl) {
          range.selectNodeContents(codeEl);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    });
  }

  // Lightbox for full-size screenshot inspection
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = caption || alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-zoomable]").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.src, img.alt, img.dataset.lightboxCaption || img.alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Subtle scroll reveal respecting prefers-reduced-motion
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  }
})();
