(function () {
  "use strict";

  const BACKEND_URL = "https://tamalhossain-backend.vercel.app";
  const API_BASE = `${BACKEND_URL}/api`;

  // Section: profile data
  const DEFAULT_PROFILE = {
    name: "Md. Tamal Hossain",
    badgeText: "- I AM MD. TAMAL HOSSAIN",
    typingTitles:
      "Front-End Developer, WordPress Specialist, Full-Stack Developer, UI/UX Designer",
    heroTagline:
      "Crafting high-performance modern web applications, scalable WordPress architectures, and conversion-focused digital experiences.",
    btnSayHelloLink: "#contact",
    btnPortfolioLink: "#portfolio",
    aboutBio:
      "I am a passionate Front-End Developer & WordPress Specialist with proven expertise in building modern, ultra-fast web platforms. Specializing in high-converting landing pages, custom WooCommerce development, and scalable backend API integrations.\n\nWhether architecting headless CMS solutions, developing custom plugins, or optimizing Core Web Vitals for sub-second speeds, I focus on engineering clean, scalable solutions that drive measurable business growth.",
    email: "tamalhossain908@gmail.com",
    phone: "+880 1730048626",
    address: "Dhaka, Bangladesh",
    profileImage: "assets/img/profile-pic.png",
    skills: [
      { name: "HTML5 & CSS3 / SCSS", percentage: 95 },
      { name: "JavaScript (ES6+) & React.js", percentage: 90 },
      { name: "WordPress & WooCommerce", percentage: 95 },
      { name: "Node.js & Express / REST APIs", percentage: 85 },
      { name: "UI/UX Design & Tailwind / Bootstrap", percentage: 90 },
    ],
    services: [
      {
        title: "Front-End Development",
        icon: "fa-solid fa-code",
        desc: "Modern, responsive, pixel-perfect web interfaces built with clean HTML5, CSS3, JavaScript and React.",
      },
      {
        title: "WordPress & WooCommerce",
        icon: "fa-brands fa-wordpress",
        desc: "Custom themes, performance tuning, plugin configurations, and seamless checkout optimization.",
      },
      {
        title: "Full-Stack Web Apps",
        icon: "fa-solid fa-server",
        desc: "Scalable backend API development with Node.js, Express, MongoDB, and headless CMS integrations.",
      },
    ],
    funfacts: [
      {
        number: "50+",
        label: "Projects Completed",
        icon: "fa-solid fa-laptop-code",
      },
      {
        number: "4+",
        label: "Years Experience",
        icon: "fa-solid fa-calendar-check",
      },
      {
        number: "100%",
        label: "Client Satisfaction",
        icon: "fa-solid fa-heart",
      },
      {
        number: "24/7",
        label: "Dedicated Support",
        icon: "fa-solid fa-headset",
      },
    ],
    projectCategories: ["Website", "WordPress", "Graphic", "UI/UX"],
  };
  // End: profile data

  // Section: utilities
  function resolveImageUrl(imgUrl) {
    if (!imgUrl) return "assets/img/profile-pic.png";
    if (
      imgUrl.startsWith("http://") ||
      imgUrl.startsWith("https://") ||
      imgUrl.startsWith("data:") ||
      imgUrl.startsWith("./") ||
      imgUrl.startsWith("assets/")
    ) {
      return imgUrl;
    }
    return `${BACKEND_URL}${imgUrl.startsWith("/") ? "" : "/"}${imgUrl}`;
  }
  // End: utilities

  // Section: preloader
  let preloaderDismissed = false;
  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.style.transition = "opacity 0.4s ease";
      preloader.style.opacity = "0";
      setTimeout(() => {
        preloader.style.display = "none";
      }, 400);
    }
  }
  const fallbackTimer = setTimeout(dismissPreloader, 1500);
  // End: preloader

  // Section: navbar
  let navTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (navTicking) return;
      navTicking = true;
      requestAnimationFrame(function () {
        const navbar = document.getElementById("navbar");
        if (navbar) navbar.classList.toggle("nav-sticky", window.scrollY >= 50);
        navTicking = false;
      });
    },
    { passive: true },
  );
  // End: navbar

  // Section: typewriter
  let typewriterTimeout = null;
  let typewriterToken = 0;
  function runTypewriter(titles) {
    const myToken = ++typewriterToken;
    let wrap = document.querySelector("#typewriteHeading .wrap");
    if (!wrap) {
      const heading = document.getElementById("typewriteHeading");
      if (heading) {
        heading.innerHTML = '<span class="wrap"></span>';
        wrap = heading.querySelector(".wrap");
      }
    }
    if (!wrap || !titles || titles.length === 0) return;

    if (typewriterTimeout) clearTimeout(typewriterTimeout);
    wrap.innerHTML = "";
    let loopNum = 0;
    let isDeleting = false;
    let txt = "";

    function tick() {
      if (myToken !== typewriterToken) return;
      let i = loopNum % titles.length;
      let fullTxt = titles[i];

      if (isDeleting) {
        txt = fullTxt.substring(0, txt.length - 1);
      } else {
        txt = fullTxt.substring(0, txt.length + 1);
      }

      wrap.innerHTML = txt;

      let delta = 140 - Math.random() * 40;
      if (isDeleting) delta /= 2;

      if (!isDeleting && txt === fullTxt) {
        delta = 2000;
        isDeleting = true;
      } else if (isDeleting && txt === "") {
        isDeleting = false;
        loopNum++;
        delta = 350;
      }

      typewriterTimeout = setTimeout(tick, delta);
    }
    tick();
  }
  // End: typewriter

  // Section: skills animation
  window.triggerSkillsAnimation = function () {
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      return;
    }
    const skillsSection = document.getElementById("skills");
    if (!skillsSection) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".skill-progress-fill")
              .forEach((bar) => {
                bar.style.width =
                  (bar.getAttribute("data-percent") || "0") + "%";
              });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(skillsSection);
  };
  // End: skills animation

  let techMarqueeTween = null;
  function initTechMarquee(container) {
    const track = container.querySelector(".tech-marquee-track");
    if (!track) return;
    if (techMarqueeTween) {
      techMarqueeTween.kill();
      techMarqueeTween = null;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;
    if (typeof gsap !== "undefined") {
      techMarqueeTween = gsap.to(track, {
        xPercent: -50,
        duration: 32,
        ease: "none",
        repeat: -1,
      });
      container.onmouseenter = function () {
        gsap.to(techMarqueeTween, { timeScale: 0.15, duration: 0.6, ease: "power2.out" });
      };
      container.onmouseleave = function () {
        gsap.to(techMarqueeTween, { timeScale: 1, duration: 0.8, ease: "power2.out" });
      };
    } else {
      track.classList.add("tech-marquee-css");
    }
  }

  // Section: profile renderer
  function applyProfileToDOM(prof) {
    if (!prof) return;

    if (prof.siteLogo) {
      const navLogo = document.getElementById("dynNavLogo");
      if (navLogo) navLogo.src = resolveImageUrl(prof.siteLogo);
    }
    if (prof.siteFavicon) {
      const fav = document.getElementById("dynFavicon");
      if (fav) fav.href = resolveImageUrl(prof.siteFavicon);
    }

    const sub = document.getElementById("dynSubtitle");
    if (sub) sub.innerText = prof.badgeText || DEFAULT_PROFILE.badgeText;

    const hName = document.getElementById("dynHeroName");
    if (hName) hName.innerText = prof.name || DEFAULT_PROFILE.name;

    const chatName = document.getElementById("dynChatName");
    if (chatName) chatName.innerText = prof.name || DEFAULT_PROFILE.name;

    const bio = document.getElementById("dynHeroBio");
    if (bio) bio.innerText = prof.heroTagline || DEFAULT_PROFILE.heroTagline;

    const b1 = document.getElementById("dynBtnSayHello");
    if (b1) b1.href = prof.btnSayHelloLink || "#contact";

    const b2 = document.getElementById("dynBtnPortfolio");
    if (b2) b2.href = prof.btnPortfolioLink || "#portfolio";

    const titlesStr = prof.typingTitles || DEFAULT_PROFILE.typingTitles;
    if (titlesStr) {
      const titlesArr = titlesStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      runTypewriter(titlesArr);
    }

    const socials =
      prof.socialLinks && prof.socialLinks.length > 0
        ? prof.socialLinks
        : [
            {
              name: "LinkedIn",
              icon: "fa-brands fa-linkedin-in",
              url: "https://linkedin.com",
            },
            {
              name: "GitHub",
              icon: "fa-brands fa-github",
              url: "https://github.com",
            },
            {
              name: "WhatsApp",
              icon: "fa-brands fa-whatsapp",
              url: "https://wa.me/8801730048626",
            },
          ];

    const socialHtml = socials
      .map(
        (s) => `
            <a target="_blank" href="${s.url}" class="social-dock-btn" aria-label="${s.name}">
                <i class="${s.icon}"></i>
                <span>${s.name}</span>
            </a>
        `,
      )
      .join("");

    const hDock = document.getElementById("dynHeroSocialDock");
    const cDock = document.getElementById("dynContactSocialDock");
    if (hDock) hDock.innerHTML = socialHtml;
    if (cDock) cDock.innerHTML = socialHtml;

    const pImg = document.getElementById("dynProfileImg");
    if (pImg)
      pImg.src = resolveImageUrl(
        prof.profileImage || DEFAULT_PROFILE.profileImage,
      );

    const chatAv = document.getElementById("dynChatAvatar");
    if (chatAv)
      chatAv.src = resolveImageUrl(
        prof.profileImage || DEFAULT_PROFILE.profileImage,
      );

    const introTitle = document.getElementById("dynIntroTitle");
    if (introTitle) {
      const primaryRole = (prof.typingTitles || DEFAULT_PROFILE.typingTitles)
        .split(",")[0]
        .trim();
      introTitle.innerHTML = `<span class="about-name-highlight">${prof.name || DEFAULT_PROFILE.name}</span> <span class="about-divider">-</span> <span class="about-role-highlight">${primaryRole}</span>`;
    }

    const aBio = document.getElementById("dynAboutBio");
    if (aBio) {
      const bioText = prof.aboutBio || DEFAULT_PROFILE.aboutBio;
      const paras = bioText.split("\n\n").filter(Boolean);
      aBio.innerHTML = paras.map((p) => `<p>${p}</p>`).join("");
    }

    if (prof.resumeFile && prof.resumeFile !== "#") {
      const resBtn = document.getElementById("dynResumeBtn");
      if (resBtn) {
        if (prof.resumeFile.startsWith("data:")) {
          resBtn.href = "javascript:void(0)";
          resBtn.onclick = function (e) {
            e.preventDefault();
            const link = document.createElement("a");
            link.href = prof.resumeFile;
            link.download = "Md_Tamal_Hossain_Resume.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          };
        } else {
          resBtn.href = resolveImageUrl(prof.resumeFile);
          resBtn.target = "_blank";
        }
        resBtn.style.display = "inline-flex";
      }
    }

    const skillsData =
      prof.skills && prof.skills.length > 0
        ? prof.skills
        : DEFAULT_PROFILE.skills;
    const sContainer = document.getElementById("dynSkillsList");
    if (sContainer) {
      sContainer.innerHTML = skillsData
        .map(
          (s) => `
                <div class="skill-item">
                    <div class="skill-info">
                        <span class="skill-name">${s.name}</span>
                        <span class="skill-percent">${s.percentage}%</span>
                    </div>
                    <div class="skill-progress-track">
                        <div class="skill-progress-fill" data-percent="${s.percentage}" style="width: 0%;"></div>
                    </div>
                </div>
            `,
        )
        .join("");
      window.triggerSkillsAnimation();
    }

    const servicesData =
      prof.services && prof.services.length > 0
        ? prof.services
        : DEFAULT_PROFILE.services;
    const servContainer = document.getElementById("dynServicesList");
    if (servContainer) {
      servContainer.innerHTML = servicesData
        .map(
          (s, idx) => `
                <div class="col-lg-4 col-md-6 col-sm-12 mb-4" data-aos="zoom-in" data-aos-delay="${(idx + 1) * 100}">
                    <div class="serviceBox">
                        <div class="service-icon"><span class="${s.icon}"></span></div>
                        <h3 class="title">${s.title}</h3>
                        <p class="description">${s.desc}</p>
                    </div>
                </div>
            `,
        )
        .join("");
    }

    const funData =
      prof.funfacts && prof.funfacts.length > 0
        ? prof.funfacts
        : DEFAULT_PROFILE.funfacts;
    const funContainer = document.getElementById("dynFunfactsList");
    if (funContainer) {
      funContainer.innerHTML = funData
        .map(
          (f, idx) => `
                <div class="col-lg-3 col-sm-6 col-12 mb-4" data-aos="zoom-in" data-aos-delay="${(idx + 1) * 100}">
                    <div class="sp">
                        <h2 class="counter-num">${f.number}</h2>
                        <h3>${f.label}</h3>
                    </div>
                </div>
            `,
        )
        .join("");
    }

    if (prof.technologies && prof.technologies.length > 0) {
      const techContainer = document.getElementById("dynTechGrid");
      if (techContainer) {
        const itemHTML = (t) => `
                    <div class="tech-marquee-item">
                        <img src="${resolveImageUrl(t.logo)}" alt="${t.name}" loading="lazy" decoding="async" />
                        <span>${t.name}</span>
                        <i class="tech-marquee-dot"></i>
                    </div>
                `;
        const oneSet = prof.technologies.map(itemHTML).join("");
        techContainer.innerHTML = `<div class="tech-marquee-track">${oneSet}${oneSet}</div>`;
        initTechMarquee(techContainer);
      }
    }

    if (prof.education && prof.education.length > 0) {
      const eduContainer = document.getElementById("dynEduContainer");
      if (eduContainer) {
        eduContainer.innerHTML = prof.education
          .map(
            (e) => `
                    <div class="timeline-item">
                        <div class="timeline-dot"></div>
                        <div class="timeline-card">
                            <div class="timeline-card-header">
                                <h4 class="timeline-role">${e.degree}</h4>
                                <span class="timeline-badge">${e.year}</span>
                            </div>
                            <h5 class="timeline-company"><i class="fa-solid fa-award me-2"></i>${e.institute}</h5>
                        </div>
                    </div>
                `,
          )
          .join("");
      }
    }

    if (prof.experience && prof.experience.length > 0) {
      const expContainer = document.getElementById("dynExpContainer");
      if (expContainer) {
        expContainer.innerHTML = prof.experience
          .map(
            (x) => `
                    <div class="timeline-item">
                        <div class="timeline-dot"></div>
                        <div class="timeline-card">
                            <div class="timeline-card-header">
                                <h4 class="timeline-role">${x.role}</h4>
                                <span class="timeline-badge">${x.duration}</span>
                            </div>
                            <h5 class="timeline-company"><i class="fa-regular fa-building me-2"></i>${x.company}</h5>
                            <p class="timeline-desc">${x.description}</p>
                        </div>
                    </div>
                `,
          )
          .join("");
      }
    }

    const em = document.getElementById("dynContactEmail");
    if (em) em.innerText = prof.email || DEFAULT_PROFILE.email;

    const ph = document.getElementById("dynContactPhone");
    if (ph) ph.innerText = prof.phone || DEFAULT_PROFILE.phone;

    const ad = document.getElementById("dynContactAddress");
    if (ad) ad.innerText = prof.address || DEFAULT_PROFILE.address;
  }
  // End: profile renderer

  // Section: portfolio
  const PORTFOLIO_FIRST_BATCH = 6;
  const PORTFOLIO_BATCH_STEP = 12;
  let portfolioVisibleCount = PORTFOLIO_FIRST_BATCH;
  let portfolioCurrentFilter = "all";

  function createCategorySlug(text) {
    return (text || "website")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-");
  }

  function matchesPortfolioFilter(card, filterValue) {
    if (!filterValue || filterValue === "all" || filterValue === "*") {
      return true;
    }
    const cleanFilter = filterValue.replace(/^\./, "").toLowerCase().trim();
    const cardCat = (card.getAttribute("data-category") || "").toLowerCase().trim();
    return cardCat === cleanFilter || card.classList.contains(cleanFilter);
  }

  function syncPortfolioGridVisibility() {
    const grid = document.getElementById("dynPortfolioGrid");
    if (!grid) return;

    const cards = Array.from(grid.children);
    const matchingCards = [];
    const nonMatchingCards = [];

    cards.forEach((card) => {
      if (matchesPortfolioFilter(card, portfolioCurrentFilter)) {
        matchingCards.push(card);
      } else {
        nonMatchingCards.push(card);
      }
    });

    nonMatchingCards.forEach((card) => {
      card.style.display = "none";
    });

    const totalMatching = matchingCards.length;

    matchingCards.forEach((card, index) => {
      if (index < portfolioVisibleCount) {
        const wasHidden = card.style.display === "none";
        card.style.display = "";
        const img = card.querySelector("img[data-src]");
        if (img) {
          img.src = img.getAttribute("data-src");
          img.removeAttribute("data-src");
        }
        if (wasHidden) {
          if (typeof gsap !== "undefined") {
            gsap.fromTo(
              card,
              { y: 26, opacity: 0, scale: 0.985 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.85,
                ease: "power3.out",
                delay: Math.min(index % PORTFOLIO_BATCH_STEP, 8) * 0.07,
                clearProps: "transform,opacity",
              },
            );
          } else {
            card.classList.remove("card-in");
            void card.offsetWidth;
            card.style.animationDelay = `${Math.min(index % PORTFOLIO_BATCH_STEP, 8) * 70}ms`;
            card.classList.add("card-in");
          }
        }
      } else {
        card.style.display = "none";
      }
    });

    let toggleWrap = document.getElementById("portfolioViewMoreWrap");
    let toggleBtn = document.getElementById("portfolioViewMoreBtn");

    if (!toggleWrap && grid.parentElement) {
      toggleWrap = document.createElement("div");
      toggleWrap.id = "portfolioViewMoreWrap";
      toggleWrap.className = "row mt-4 justify-content-center text-center";
      toggleWrap.innerHTML = `
        <div class="col-12 text-center">
          <button type="button" id="portfolioViewMoreBtn" class="btn-sub portfolio-view-more-btn">
            <span>View More</span> <i class="fa-solid fa-chevron-down ms-2"></i>
          </button>
        </div>
      `;
      grid.parentElement.appendChild(toggleWrap);
      toggleBtn = document.getElementById("portfolioViewMoreBtn");
      if (toggleBtn) {
        toggleBtn.onclick = function () {
          if (portfolioVisibleCount >= totalMatching) {
            portfolioVisibleCount = PORTFOLIO_FIRST_BATCH;
          } else {
            portfolioVisibleCount += PORTFOLIO_BATCH_STEP;
          }
          animateGridChange(syncPortfolioGridVisibility, false);
        };
      }
    }

    if (toggleBtn) {
      toggleBtn.onclick = function () {
        if (portfolioVisibleCount >= totalMatching) {
          portfolioVisibleCount = PORTFOLIO_FIRST_BATCH;
        } else {
          portfolioVisibleCount += PORTFOLIO_BATCH_STEP;
        }
        syncPortfolioGridVisibility();
      };
    }

    if (toggleWrap && toggleBtn) {
      if (totalMatching > PORTFOLIO_FIRST_BATCH) {
        toggleWrap.style.display = "flex";
        toggleWrap.style.justifyContent = "center";
        toggleBtn.innerHTML =
          portfolioVisibleCount >= totalMatching
            ? '<span>Hide Projects</span> <i class="fa-solid fa-chevron-up ms-2"></i>'
            : '<span>View More</span> <i class="fa-solid fa-chevron-down ms-2"></i>';
      } else {
        toggleWrap.style.display = "none";
      }
    }
  }
  // End: portfolio

  // Section: filters
  function applyFiltersToDOM(projects, categories = []) {
    const filterList = document.getElementById("dynFilterList");
    if (!filterList) return;

    let finalCategories = [];
    if (categories && categories.length > 0) {
      finalCategories = categories;
    } else if (projects && projects.length > 0) {
      finalCategories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
    }

    const totalCount = projects ? projects.length : 0;
    let filterHTML = `<li class="filter active" data-filter="all">All Work<sup class="filter-count">${totalCount}</sup></li>`;

    finalCategories.forEach((cat) => {
      const slug = createCategorySlug(cat);
      const count = projects
        ? projects.filter((p) => createCategorySlug(p.category) === slug).length
        : 0;
      filterHTML += `<li class="filter" data-filter=".${slug}">${cat}<sup class="filter-count">${count}</sup></li>`;
    });

    filterList.innerHTML = filterHTML;
    setupPortfolioFilterActions();
  }

  let gridAnimTimer = null;
  function animateGridChange(changeFn, fadeOut) {
    const grid = document.getElementById("dynPortfolioGrid");
    if (!grid) {
      changeFn();
      return;
    }
    const startHeight = grid.offsetHeight;
    const applyChange = () => {
      grid.style.height = `${startHeight}px`;
      grid.style.overflow = "hidden";
      changeFn();
      const endHeight = grid.scrollHeight;
      requestAnimationFrame(() => {
        grid.style.transition = "height 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
        grid.style.height = `${endHeight}px`;
        clearTimeout(gridAnimTimer);
        gridAnimTimer = setTimeout(() => {
          grid.style.height = "";
          grid.style.overflow = "";
          grid.style.transition = "";
        }, 680);
      });
    };
    if (fadeOut) {
      grid.classList.add("grid-fading");
      setTimeout(() => {
        applyChange();
        requestAnimationFrame(() => grid.classList.remove("grid-fading"));
      }, 260);
    } else {
      applyChange();
    }
  }

  function setupPortfolioFilterActions() {
    const filterItems = document.querySelectorAll("#dynFilterList .filter");

    filterItems.forEach((btn) => {
      btn.onclick = function () {
        filterItems.forEach((item) => item.classList.remove("active"));
        this.classList.add("active");

        portfolioCurrentFilter = this.getAttribute("data-filter") || "all";
        portfolioVisibleCount = PORTFOLIO_FIRST_BATCH;
        animateGridChange(syncPortfolioGridVisibility, true);
      };
    });
  }

  function setupPortfolioViewMoreButton() {
    const toggleBtn = document.getElementById("portfolioViewMoreBtn");
    if (toggleBtn) {
      toggleBtn.onclick = function () {
        const grid = document.getElementById("dynPortfolioGrid");
        const total = grid
          ? Array.from(grid.children).filter((card) =>
              matchesPortfolioFilter(card, portfolioCurrentFilter),
            ).length
          : 0;
        if (portfolioVisibleCount >= total) {
          portfolioVisibleCount = PORTFOLIO_FIRST_BATCH;
        } else {
          portfolioVisibleCount += PORTFOLIO_BATCH_STEP;
        }
        animateGridChange(syncPortfolioGridVisibility, false);
      };
    }
  }

  function applyProjectsToDOM(projects, categories = []) {
    const grid = document.getElementById("dynPortfolioGrid");
    if (!grid || !projects || projects.length === 0) return;

    portfolioVisibleCount = PORTFOLIO_FIRST_BATCH;
    portfolioCurrentFilter = "all";

    grid.innerHTML = projects
      .map((p, index) => {
        const isScroll = p.scrollMode === "scroll";
        const isLightbox = p.actionType === "lightbox";
        const catSlug = createCategorySlug(p.category);
        const safeTitle = (p.title || "").replace(/'/g, "\\'");
        const projectImg = resolveImageUrl(p.image);

        return `
          <div class="col-lg-4 col-md-6 col-12 mix ${catSlug} mb-4" data-category="${catSlug}">
              <div class="portfolio-card">
                  <div class="browser-bar">
                      <span class="dot dot-red"></span>
                      <span class="dot dot-yellow"></span>
                      <span class="dot dot-green"></span>
                      <span class="browser-title">${p.title}</span>
                  </div>
                  <div class="${isScroll ? "card-screen-scroll" : "card-screen-graphic"}">
                      <img data-src="${projectImg}" alt="${p.title}" loading="lazy" decoding="async" />
                      ${
                        isLightbox
                          ? `
                          <button type="button" class="graphic-zoom-overlay" onclick="openLightbox('${projectImg}', '${safeTitle}')" title="Zoom Preview">
                              <i class="fa-solid fa-magnifying-glass-plus"></i>
                          </button>
                      `
                          : ""
                      }
                  </div>
                  <div class="card-meta">
                      <div class="meta-text">
                          <span class="meta-cat">${p.category}</span>
                          <h3 class="title">${p.title}</h3>
                          <p class="desc">${p.description || ""}</p>
                      </div>
                      <div class="meta-action">
                          ${
                            p.liveUrl && !isLightbox
                              ? `
                              <a href="${p.liveUrl}" target="_blank" class="port-btn" title="Live Preview">
                                  <i class="fa fa-link"></i>
                              </a>
                          `
                              : `
                              <button type="button" onclick="openLightbox('${projectImg}', '${safeTitle}')" class="port-btn" title="Zoom Preview">
                                  <i class="fa-solid fa-eye"></i>
                              </button>
                          `
                          }
                      </div>
                  </div>
              </div>
          </div>
        `;
      })
      .join("");

    applyFiltersToDOM(projects, categories);
    setupPortfolioViewMoreButton();
    syncPortfolioGridVisibility();
  }
  // End: filters

  // Section: backend sync
  function projectsSignature(projects) {
    if (!projects || !projects.length) return "";
    return (
      projects.length +
      ":" +
      projects.map((p) => p._id || p.title || "").join(",")
    );
  }

  function idbProjects(mode, value) {
    return new Promise((resolve) => {
      try {
        const openReq = indexedDB.open("tamal-portfolio", 1);
        openReq.onupgradeneeded = function () {
          openReq.result.createObjectStore("cache");
        };
        openReq.onerror = function () {
          resolve(null);
        };
        openReq.onsuccess = function () {
          const db = openReq.result;
          const tx = db.transaction("cache", mode === "put" ? "readwrite" : "readonly");
          const store = tx.objectStore("cache");
          const req = mode === "put" ? store.put(value, "projects") : store.get("projects");
          req.onsuccess = function () {
            resolve(mode === "put" ? true : req.result || null);
            db.close();
          };
          req.onerror = function () {
            resolve(null);
            db.close();
          };
        };
      } catch (e) {
        resolve(null);
      }
    });
  }

  async function syncPortfolioWithBackend() {
    let renderedProjectsSig = "";
    let currentCategories = DEFAULT_PROFILE.projectCategories;

    try {
      const cachedProf = localStorage.getItem("portfolio_cached_profile");
      const parsedProf = cachedProf ? JSON.parse(cachedProf) : DEFAULT_PROFILE;
      if (parsedProf.projectCategories && parsedProf.projectCategories.length > 0) {
        currentCategories = parsedProf.projectCategories;
      }
      applyProfileToDOM(parsedProf);

      const cachedProj = localStorage.getItem("portfolio_cached_projects");
      if (cachedProj) {
        const parsed = JSON.parse(cachedProj);
        applyProjectsToDOM(parsed, currentCategories);
        renderedProjectsSig = projectsSignature(parsed);
      }
    } catch (e) {
      applyProfileToDOM(DEFAULT_PROFILE);
    }

    if (!renderedProjectsSig) {
      const idbCached = await idbProjects("get");
      if (idbCached && idbCached.length) {
        applyProjectsToDOM(idbCached, currentCategories);
        renderedProjectsSig = projectsSignature(idbCached);
      }
    }
    if (renderedProjectsSig) {
      clearTimeout(fallbackTimer);
      dismissPreloader();
    }

    try {
      const [profRes, projRes] = await Promise.all([
        fetch(`${API_BASE}/profile`).catch(() => null),
        fetch(`${API_BASE}/projects`).catch(() => null),
      ]);

      let freshProfile = null;
      if (profRes && profRes.ok) {
        freshProfile = await profRes.json();
        if (freshProfile && Object.keys(freshProfile).length > 0) {
          if (freshProfile.projectCategories && freshProfile.projectCategories.length > 0) {
            currentCategories = freshProfile.projectCategories;
          }
          applyProfileToDOM(freshProfile);
          try {
            localStorage.setItem(
              "portfolio_cached_profile",
              JSON.stringify(freshProfile),
            );
          } catch (e) {}
        }
      }

      if (projRes && projRes.ok) {
        const freshProjects = await projRes.json();
        if (freshProjects && freshProjects.length > 0) {
          if (projectsSignature(freshProjects) !== renderedProjectsSig) {
            applyProjectsToDOM(freshProjects, currentCategories);
          }
          idbProjects("put", freshProjects);
          try {
            localStorage.setItem(
              "portfolio_cached_projects",
              JSON.stringify(freshProjects),
            );
          } catch (e) {}
        }
      }
    } catch (err) {
      console.log("Running on cached/fallback content:", err);
    } finally {
      clearTimeout(fallbackTimer);
      dismissPreloader();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncPortfolioWithBackend);
  } else {
    syncPortfolioWithBackend();
  }
  // End: backend sync

  // Section: interactions
  window.openLightbox = function (imageSrc, title) {
    const modal = document.getElementById("imageLightbox");
    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxTitle");
    if (!modal || !img) return;
    img.src = imageSrc || "";
    if (caption) caption.innerText = title || "";
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  window.closeLightbox = function () {
    const modal = document.getElementById("imageLightbox");
    if (modal) modal.classList.remove("active");
    document.body.style.overflow = "";
  };

  window.handleLightboxBackdrop = function (e) {
    if (e && e.target && e.target.id === "imageLightbox")
      window.closeLightbox();
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") window.closeLightbox();
  });

  const form = document.getElementById("contactForm");
  const popup = document.getElementById("thankYouPopup");
  const submitBtn = document.getElementById("submitBtn");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const originalText = submitBtn.innerText;
      submitBtn.innerText = "Sending...";
      submitBtn.disabled = true;

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      })
        .then((res) => {
          if (res.ok) {
            if (popup) popup.style.display = "flex";
            form.reset();
          } else {
            alert("Something went wrong, please try again.");
          }
        })
        .catch(() => alert("Network error, please try again."))
        .finally(() => {
          submitBtn.innerText = originalText;
          submitBtn.disabled = false;
        });
    });
  }

  window.closePopup = function () {
    if (popup) popup.style.display = "none";
  };

  window.toggleLiveChat = function () {
    const chatBox = document.getElementById("liveChatBox");
    if (!chatBox) return;
    const isOpen =
      chatBox.classList.contains("open") || chatBox.style.display === "flex";
    chatBox.classList.toggle("open", !isOpen);
    chatBox.style.display = isOpen ? "none" : "flex";
  };

  window.sendLiveMessage = function (e) {
    e.preventDefault();
    const input = document.getElementById("liveUserMessage");
    const msg = input ? input.value.trim() : "";
    if (!msg) return;

    const chatBody = document.getElementById("liveChatBody");
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    if (chatBody) {
      chatBody.innerHTML += `
                <div class="chat-msg chat-outgoing">
                    <p>${msg}</p>
                    <span class="chat-msg-time">${time}</span>
                </div>
            `;
      chatBody.scrollTop = chatBody.scrollHeight;
    }
    if (input) input.value = "";
  };
  // End: interactions
})();

// Section: background sparkles
const canvas = document.getElementById("bgCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let stars = [];
  const starCount = window.innerWidth < 768 ? 30 : 45;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  let sparkleResizeTimer = null;
  window.addEventListener(
    "resize",
    function () {
      clearTimeout(sparkleResizeTimer);
      sparkleResizeTimer = setTimeout(resizeCanvas, 200);
    },
    { passive: true },
  );

  class SparklingStar {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.6;

      this.vx = (Math.random() - 0.5) * 1.2;
      this.vy = (Math.random() - 0.5) * 1.2;

      this.sparklePhase = Math.random() * Math.PI * 2;
      this.isDiamond = Math.random() > 0.75;
    }
    draw() {
      this.sparklePhase += 0.02;
      const brightness = (Math.sin(this.sparklePhase) + 1) / 2;
      const alpha = 0.2 + brightness * 0.7;

      ctx.save();
      ctx.translate(this.x, this.y);
      if (this.isDiamond) {
        ctx.fillStyle = `rgba(240, 187, 98, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, -this.size * 2.5);
        ctx.lineTo(this.size * 0.6, -this.size * 0.6);
        ctx.lineTo(this.size * 2.5, 0);
        ctx.lineTo(this.size * 0.6, this.size * 0.6);
        ctx.lineTo(0, this.size * 2.5);
        ctx.lineTo(-this.size * 0.6, this.size * 0.6);
        ctx.lineTo(-this.size * 2.5, 0);
        ctx.lineTo(-this.size * 0.6, -this.size * 0.6);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
      this.draw();
    }
  }

  for (let i = 0; i < starCount; i++) stars.push(new SparklingStar());

  let sparklesRunning = false;
  let lastSparkleFrame = 0;
  function animateSparkles(now) {
    if (document.hidden) {
      sparklesRunning = false;
      return;
    }
    requestAnimationFrame(animateSparkles);
    if (now - lastSparkleFrame < 33) return;
    lastSparkleFrame = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => star.update());
  }
  function startSparkles() {
    if (sparklesRunning) return;
    sparklesRunning = true;
    requestAnimationFrame(animateSparkles);
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) startSparkles();
  });
  startSparkles();
}
// End: background sparkles

// Section: GSAP motion + Lenis smooth scroll
document.addEventListener("DOMContentLoaded", function () {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const hasGsap = typeof gsap !== "undefined";
  const hasST = hasGsap && typeof ScrollTrigger !== "undefined";
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  // Lenis smooth scroll, driven by GSAP ticker for one shared frame loop
  let lenis = null;
  if (!reduceMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (hasGsap) {
      lenis.on("scroll", function () {
        if (hasST) ScrollTrigger.update();
      });
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
    window.__lenis = lenis;
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -70, duration: 1.25 });
      } else {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
  });

  if (!hasGsap || reduceMotion) return;

  // Hero entrance: soft staggered rise
  const heroParts = gsap.utils.toArray(
    ".hero-badge, .hero-name, .hero-typing-box, .hero-bio, .hero-btn-group, .hero-social-wrapper",
  );
  if (heroParts.length) {
    gsap.fromTo(
      heroParts,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.11,
        delay: 0.15,
        clearProps: "transform",
      },
    );
  }

  // Section reveals (replaces AOS zoom-in with a softer rise)
  if (hasST) {
    const revealEls = gsap.utils.toArray("[data-aos]:not(.hero-content)");
    revealEls.forEach(function (el) {
      gsap.fromTo(
        el,
        { y: 42, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });

    // Skill bars fill softly when the section arrives
    ScrollTrigger.create({
      trigger: "#skills",
      start: "top 78%",
      once: true,
      onEnter: function () {
        document.querySelectorAll(".skill-progress-fill").forEach(function (bar, i) {
          const pct = parseFloat(bar.getAttribute("data-percent") || "0");
          gsap.fromTo(
            bar,
            { width: "0%" },
            {
              width: pct + "%",
              duration: 1.5,
              ease: "power3.out",
              delay: i * 0.1,
            },
          );
        });
      },
    });

    // Funfact counters count up
    ScrollTrigger.create({
      trigger: "#funfact",
      start: "top 85%",
      once: true,
      onEnter: function () {
        document.querySelectorAll(".counter-num").forEach(function (el) {
          const raw = (el.textContent || "").trim();
          const match = raw.match(/^(\d+)(.*)$/);
          if (!match || raw.includes("/")) return;
          const end = parseInt(match[1], 10);
          const suffix = match[2] || "";
          const obj = { val: 0 };
          gsap.to(obj, {
            val: end,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: function () {
              el.textContent = Math.round(obj.val) + suffix;
            },
          });
        });
      },
    });

    // Recalculate trigger positions once CMS content settles
    setTimeout(function () {
      ScrollTrigger.refresh();
    }, 1200);
    window.addEventListener("load", function () {
      ScrollTrigger.refresh();
    });
  }
});
// End: GSAP motion + Lenis smooth scroll
