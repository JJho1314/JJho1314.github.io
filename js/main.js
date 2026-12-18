/**
 * Minimalist Academic Homepage Renderer
 * Zero external dependencies; works on GitHub Pages and local file:// preview.
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    email:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>',
    cv: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>',
    github:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M20 4l-6.768 6.768"></path></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M8.5 10v6M8.5 7.5v.01M12 10h2a3 3 0 0 1 0 6h-2v-6z"></path></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyToClipboard(text, targetEl, defaultLabel) {
    const onSuccess = () => {
      targetEl.textContent = "Copied!";
      window.setTimeout(() => {
        targetEl.textContent = defaultLabel;
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      // Ignore copy failure
    }
    document.body.removeChild(textarea);
  }

  /* 1. Profile / Hero */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — Academic Homepage`;

    document.getElementById("nav-brand").textContent = p.name;

    document.getElementById("profile-name").innerHTML =
      escapeHtml(p.name) +
      (p.nativeName
        ? `<span class="author-name-native">${escapeHtml(p.nativeName)}</span>`
        : "");

    document.getElementById("profile-role").textContent = p.role || "";
    document.getElementById("profile-affiliation").textContent =
      p.affiliation || "";

    const avatarEl = document.getElementById("profile-avatar");
    if (p.avatar) {
      avatarEl.src = p.avatar;
      avatarEl.alt = `${p.name} portrait`;
    }

    document.getElementById("profile-bio").innerHTML = (p.bio || [])
      .map((para) => `<p>${para}</p>`)
      .join("");

    const interestsEl = document.getElementById("research-interests");
    if (p.interests && p.interests.length > 0) {
      interestsEl.innerHTML =
        '<span class="interests-label">Interests:</span>' +
        p.interests
          .map((item) => `<span class="interest-tag">${escapeHtml(item)}</span>`)
          .join("");
    } else {
      interestsEl.classList.add("hidden");
    }

    const socialsEl = document.getElementById("social-links");
    socialsEl.innerHTML = "";
    (p.socials || []).forEach((s) => {
      const icon = ICONS[s.type] || ICONS.link;
      if (s.type === "email") {
        const emailAddr = s.value || p.email;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "social-pill";
        btn.title = `Click to copy ${emailAddr}`;
        btn.innerHTML = `${icon}<span>${escapeHtml(s.label || "Email")}</span>`;
        btn.addEventListener("click", () => {
          const span = btn.querySelector("span");
          copyToClipboard(emailAddr, span, s.label || "Email");
        });
        socialsEl.appendChild(btn);
      } else {
        const a = document.createElement("a");
        a.className = "social-pill";
        a.href = s.url;
        if (s.url && !s.url.startsWith("#")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = `${icon}<span>${escapeHtml(s.label)}</span>`;
        socialsEl.appendChild(a);
      }
    });
  }

  /* 2. News */
  function renderNews() {
    const newsData = data.news || { items: [] };
    const items = newsData.items || [];
    const section = document.getElementById("news");
    const navLink = document.querySelector('.site-nav a[href="#news"]');
    if (items.length === 0) {
      section.classList.add("hidden");
      if (navLink) navLink.classList.add("hidden");
      return;
    }

    const listEl = document.getElementById("news-list");
    const toggleBtn = document.getElementById("news-toggle");
    const limit = newsData.initialVisible || 5;
    let expanded = false;

    function draw() {
      const visibleItems = expanded ? items : items.slice(0, limit);
      listEl.innerHTML = visibleItems
        .map(
          (item) => `
          <li class="news-item">
            <span class="news-date">${escapeHtml(item.date)}</span>
            <span class="news-text">${item.text}</span>
          </li>`
        )
        .join("");

      if (items.length > limit) {
        toggleBtn.classList.remove("hidden");
        toggleBtn.textContent = expanded
          ? "Show less"
          : `Show all (${items.length})`;
      } else {
        toggleBtn.classList.add("hidden");
      }
    }

    toggleBtn.addEventListener("click", () => {
      expanded = !expanded;
      draw();
    });

    draw();
  }

  /* 3. Publications (supports empty placeholder linking to Google Scholar) */
  function renderPublications() {
    const pubData = data.publications || { items: [] };
    const items = pubData.items || [];
    const section = document.getElementById("publications");
    const noteEl = document.getElementById("pub-note");
    const filterContainer = document.getElementById("pub-filters");
    const placeholderEl = document.getElementById("pub-placeholder");
    const listEl = document.getElementById("pub-list");
    const navLink = document.querySelector('.site-nav a[href="#publications"]');

    if (items.length === 0) {
      filterContainer.classList.add("hidden");
      noteEl.classList.add("hidden");
      listEl.classList.add("hidden");
      if (pubData.emptyMessage) {
        placeholderEl.innerHTML = pubData.emptyMessage;
        placeholderEl.classList.remove("hidden");
      } else {
        section.classList.add("hidden");
        if (navLink) navLink.classList.add("hidden");
      }
      return;
    }

    placeholderEl.classList.add("hidden");
    listEl.classList.remove("hidden");

    if (pubData.note) {
      noteEl.textContent = pubData.note;
    } else {
      noteEl.classList.add("hidden");
    }

    const selfName = (pubData.selfName || data.profile.name || "").trim();
    const hasSelected = items.some((p) => p.selected);
    const hasNonSelected = items.some((p) => !p.selected);

    let currentFilter = hasSelected && hasNonSelected ? "selected" : "all";
    if (!hasSelected || !hasNonSelected) {
      filterContainer.classList.add("hidden");
    }

    function formatAuthors(authors) {
      return (authors || [])
        .map((author) => {
          const clean = author.replace(/[*†‡]/g, "").trim();
          const escaped = escapeHtml(author);
          if (selfName && clean.toLowerCase() === selfName.toLowerCase()) {
            return `<span class="author-self">${escaped}</span>`;
          }
          return escaped;
        })
        .join(", ");
    }

    function draw() {
      const filtered =
        currentFilter === "selected"
          ? items.filter((p) => p.selected)
          : items;

      listEl.innerHTML = "";

      filtered.forEach((pub, idx) => {
        const li = document.createElement("li");
        li.className = `pub-item${pub.thumbnail ? " has-thumb" : ""}`;

        const primaryUrl =
          pub.links && pub.links.length > 0 ? pub.links[0].url : "";
        const titleHtml =
          primaryUrl && primaryUrl !== "#"
            ? `<a href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
            : escapeHtml(pub.title);

        const thumbHtml = pub.thumbnail
          ? `<img class="pub-thumb" src="${escapeHtml(pub.thumbnail)}" alt="${escapeHtml(pub.title)} preview" loading="lazy" />`
          : "";

        const awardHtml = pub.award
          ? `<span class="pub-award">${escapeHtml(pub.award)}</span>`
          : "";

        const externalBtns = (pub.links || [])
          .map((link) => {
            const attrs =
              link.url && !link.url.startsWith("#")
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";
            return `<a class="pub-btn" href="${escapeHtml(link.url)}"${attrs}>${escapeHtml(link.label)}</a>`;
          })
          .join("");

        const absId = `pub-abs-${idx}`;
        const bibId = `pub-bib-${idx}`;

        const toggleBtns = [
          pub.abstract
            ? `<button type="button" class="pub-btn" data-toggle="${absId}" aria-expanded="false">Abstract</button>`
            : "",
          pub.bibtex
            ? `<button type="button" class="pub-btn" data-toggle="${bibId}" aria-expanded="false">BibTeX</button>`
            : "",
        ].join("");

        const absDrawer = pub.abstract
          ? `<div class="pub-drawer hidden" id="${absId}">${escapeHtml(pub.abstract)}</div>`
          : "";

        const bibDrawer = pub.bibtex
          ? `<div class="pub-drawer hidden" id="${bibId}">
              <div class="bibtex-header">
                <span class="bibtex-label">BibTeX</span>
                <button type="button" class="copy-btn" data-copy-bib="${idx}">Copy</button>
              </div>
              <pre class="bibtex-code">${escapeHtml(pub.bibtex)}</pre>
            </div>`
          : "";

        li.innerHTML = `
          ${thumbHtml}
          <div class="pub-body">
            <div class="pub-title">${titleHtml}</div>
            <div class="pub-authors">${formatAuthors(pub.authors)}</div>
            <div class="pub-venue-row">
              <span class="pub-venue">${escapeHtml(pub.venue)}${pub.year ? `, ${escapeHtml(pub.year)}` : ""}</span>
              ${awardHtml}
            </div>
            <div class="pub-actions">
              ${externalBtns}
              ${toggleBtns}
            </div>
            ${absDrawer}
            ${bibDrawer}
          </div>
        `;

        li.querySelectorAll("[data-toggle]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-toggle");
            const drawer = li.querySelector(`#${targetId}`);
            if (!drawer) return;
            const willOpen = drawer.classList.contains("hidden");

            li.querySelectorAll(".pub-drawer").forEach((d) =>
              d.classList.add("hidden")
            );
            li.querySelectorAll("[data-toggle]").forEach((b) =>
              b.setAttribute("aria-expanded", "false")
            );

            if (willOpen) {
              drawer.classList.remove("hidden");
              btn.setAttribute("aria-expanded", "true");
            }
          });
        });

        const copyBtn = li.querySelector("[data-copy-bib]");
        if (copyBtn && pub.bibtex) {
          copyBtn.addEventListener("click", () => {
            copyToClipboard(pub.bibtex, copyBtn, "Copy");
          });
        }

        listEl.appendChild(li);
      });
    }

    filterContainer.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        currentFilter = tab.getAttribute("data-filter");
        filterContainer.querySelectorAll(".filter-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        draw();
      });
    });

    draw();
  }

  /* 4. Research & Competition Projects */
  function renderProjects() {
    const projects = data.projects || [];
    const section = document.getElementById("projects");
    if (projects.length === 0) {
      section.classList.add("hidden");
      return;
    }

    const selfName = (
      (data.publications && data.publications.selfName) ||
      (data.profile && data.profile.name) ||
      ""
    ).trim();

    const hasEqualContrib = projects.some((p) =>
      (p.authors || []).some((a) => a.includes("*"))
    );
    const noteEl = document.getElementById("projects-note");
    if (noteEl) {
      if (hasEqualContrib) {
        noteEl.textContent = "* indicates equal contribution.";
        noteEl.classList.remove("hidden");
      } else {
        noteEl.classList.add("hidden");
      }
    }

    function formatProjectAuthors(authors) {
      return (authors || [])
        .map((author) => {
          if (author.toLowerCase() === "et al.") {
            return '<span class="author-etal">et al.</span>';
          }
          const clean = author.replace(/[*†‡]/g, "").trim();
          const escaped = escapeHtml(author);
          if (selfName && clean.toLowerCase() === selfName.toLowerCase()) {
            return `<span class="author-self">${escaped}</span>`;
          }
          return escaped;
        })
        .join(", ");
    }

    const gridEl = document.getElementById("project-grid");
    gridEl.innerHTML = projects
      .map((proj) => {
        const linksHtml = (proj.links || [])
          .map((l) => {
            const attrs =
              l.url && !l.url.startsWith("#")
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";
            return `<a href="${escapeHtml(l.url)}"${attrs}>${escapeHtml(l.label)}</a>`;
          })
          .join("");

        const authorsHtml =
          proj.authors && proj.authors.length > 0
            ? `<div class="project-authors">${formatProjectAuthors(proj.authors)}</div>`
            : "";

        const metaHtml = proj.meta
          ? `<div class="project-meta">${escapeHtml(proj.meta)}</div>`
          : "";

        const tagsHtml = (proj.tags || [])
          .map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`)
          .join("");

        const titleUrl =
          proj.url || (proj.links && proj.links.length > 0 ? proj.links[0].url : "");
        const titleHtml =
          titleUrl && !titleUrl.startsWith("#")
            ? `<a href="${escapeHtml(titleUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.title)}</a>`
            : escapeHtml(proj.title);

        return `
          <article class="project-card">
            <div>
              <div class="project-top">
                <h3 class="project-title">${titleHtml}</h3>
                ${linksHtml ? `<div class="project-links">${linksHtml}</div>` : ""}
              </div>
              ${authorsHtml}
              ${metaHtml}
              <p class="project-desc">${escapeHtml(proj.description)}</p>
            </div>
            <div class="project-tags">${tagsHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  /* 5. Education & Experience */
  function renderTimeline(listId, items) {
    const listEl = document.getElementById(listId);
    listEl.innerHTML = (items || [])
      .map(
        (item) => `
        <li class="timeline-item">
          <div class="timeline-main">
            <div class="timeline-org">${escapeHtml(item.org)}</div>
            <div class="timeline-role">${escapeHtml(item.role)}</div>
            ${item.detail ? `<div class="timeline-detail">${escapeHtml(item.detail)}</div>` : ""}
          </div>
          <div class="timeline-meta">
            <div class="timeline-period">${escapeHtml(item.period || "")}</div>
            ${item.location ? `<div class="timeline-location">${escapeHtml(item.location)}</div>` : ""}
          </div>
        </li>`
      )
      .join("");
  }

  function renderEducationAndExperience() {
    const edu = data.education || [];
    const exp = data.experience || [];
    const section = document.getElementById("experience");

    if (edu.length === 0 && exp.length === 0) {
      section.classList.add("hidden");
      return;
    }

    renderTimeline("education-list", edu);

    const expWrapper = document.getElementById("experience-wrapper");
    if (exp.length > 0) {
      renderTimeline("experience-list", exp);
    } else {
      expWrapper.classList.add("hidden");
    }
  }

  /* 6. Honors & Skills */
  function renderHonorsAndSkills() {
    const honors = data.honors || [];
    const skills = data.skills || [];
    const section = document.getElementById("honors");
    const navLink = document.querySelector('.site-nav a[href="#honors"]');

    if (honors.length === 0 && skills.length === 0) {
      section.classList.add("hidden");
      if (navLink) navLink.classList.add("hidden");
      return;
    }

    const honorsCol = document.getElementById("honors-col");
    if (honors.length > 0) {
      document.getElementById("honors-list").innerHTML = honors
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join("");
    } else {
      honorsCol.classList.add("hidden");
    }

    const skillsCol = document.getElementById("skills-col");
    if (skills.length > 0) {
      document.getElementById("skills-list").innerHTML = skills
        .map(
          (s) => `
          <div class="skill-row">
            <dt>${escapeHtml(s.label)}</dt>
            <dd>${escapeHtml(s.value)}</dd>
          </div>`
        )
        .join("");
    } else {
      skillsCol.classList.add("hidden");
    }
  }

  /* 7. Footer */
  function renderFooter() {
    const year = new Date().getFullYear();
    const name = data.profile ? data.profile.name : "";
    document.getElementById(
      "footer-copyright"
    ).textContent = `© ${year} ${name}`;

    const updated = data.footer && data.footer.lastUpdated;
    document.getElementById("footer-updated").textContent = updated
      ? `Last updated: ${updated}`
      : "";
  }

  /* 8. Theme Toggle */
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const root = document.documentElement;
      const isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
      }
    });
  }

  /* 9. Subtle Active Section Indicator */
  function initScrollSpy() {
    const navLinks = Array.from(
      document.querySelectorAll('.site-nav a[href^="#"]')
    );
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Initialize everything
  renderProfile();
  renderNews();
  renderPublications();
  renderProjects();
  renderEducationAndExperience();
  renderHonorsAndSkills();
  renderFooter();

  // Remove bottom border from the last visible section to avoid double line above footer
  const visibleSections = document.querySelectorAll("main .section:not(.hidden)");
  if (visibleSections.length > 0) {
    visibleSections[visibleSections.length - 1].classList.add("is-last-section");
  }

  initThemeToggle();
  initScrollSpy();
})();
