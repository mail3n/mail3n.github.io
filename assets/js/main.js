(() => {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const archive = Array.isArray(window.PORTFOLIO_ARCHIVE) ? window.PORTFOLIO_ARCHIVE : [];
  const projectGrid = document.querySelector("#project-grid");
  const archiveGrid = document.querySelector("#archive-grid");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const lightboxCount = document.querySelector("#lightbox-count");
  let imageSet = [];
  let imageIndex = 0;
  let opener = null;

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  function renderProjects(filter = "all") {
    if (!projectGrid) return;
    const visible = projects.filter(project => filter === "all" || project.kind === filter || project.category === filter);
    projectGrid.innerHTML = visible.map(project => {
      const images = (project.images?.length ? project.images : [{ src: project.image, alt: project.imageAlt }]);
      const imagesJSON = escapeHTML(JSON.stringify(images));
      const tags = (project.tools || []).map(tool => `<span class="tool-tag">${escapeHTML(tool)}</span>`).join("");
      const projectLink = project.link ? `<a class="project-link" href="${escapeHTML(project.link)}" target="_blank" rel="noreferrer" aria-label="View ${escapeHTML(project.title)} link">↗</a>` : "";
      return `<article class="project-card" data-kind="${escapeHTML(project.kind || "environment")}" data-category="${escapeHTML(project.category || "")}">
        <button class="project-image-button" type="button" data-images="${imagesJSON}" data-title="${escapeHTML(project.title)}" aria-label="Open ${escapeHTML(project.title)} images">
          <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || project.title)}" loading="lazy">
        </button>
        <div class="project-meta-top"><span>${escapeHTML(project.subtitle || project.kind || "Project")}</span><span>${escapeHTML(project.year || "")}</span></div>
        <div class="project-title-row"><h3 class="project-title">${escapeHTML(project.title)}</h3>${projectLink}</div>
        <p class="project-description">${escapeHTML(project.description || "Add a short project description in assets/data/projects.js.")}</p>
        <div class="tool-tags" aria-label="Tools used">${tags}</div>
      </article>`;
    }).join("");
    document.querySelectorAll(".filter-button").forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function renderArchive() {
    if (!archiveGrid) return;
    archiveGrid.innerHTML = archive.map(item => `<button class="archive-card" type="button" data-images='${escapeHTML(JSON.stringify([{ src: item.image, alt: item.alt }]))}' data-title="${escapeHTML(item.title)}" aria-label="View ${escapeHTML(item.title)} image">
      <span class="archive-card-image"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy"></span>
      <span class="archive-card-title">${escapeHTML(item.title)}</span><span class="archive-card-type">${escapeHTML(item.type || "Study")}</span>
    </button>`).join("");
  }

  function openLightbox(items, title, trigger) {
    if (!lightbox || !items?.length) return;
    imageSet = items;
    imageIndex = 0;
    opener = trigger;
    lightbox.dataset.title = title || "Project image";
    updateLightbox();
    lightbox.showModal();
  }

  function updateLightbox() {
    const item = imageSet[imageIndex];
    if (!item) return;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt || "Project image";
    lightboxCaption.textContent = `${lightbox.dataset.title || "Project"} — ${item.alt || "Project image"}`;
    lightboxCount.textContent = `${String(imageIndex + 1).padStart(2, "0")} / ${String(imageSet.length).padStart(2, "0")}`;
    const multi = imageSet.length > 1;
    lightbox.querySelector(".lightbox-prev").hidden = !multi;
    lightbox.querySelector(".lightbox-next").hidden = !multi;
  }

  function moveImage(direction) {
    if (imageSet.length < 2) return;
    imageIndex = (imageIndex + direction + imageSet.length) % imageSet.length;
    updateLightbox();
  }

  projectGrid?.addEventListener("click", event => {
    const button = event.target.closest(".project-image-button");
    if (!button) return;
    try { openLightbox(JSON.parse(button.dataset.images), button.dataset.title, button); } catch { /* Ignore malformed editor data. */ }
  });
  archiveGrid?.addEventListener("click", event => {
    const button = event.target.closest(".archive-card");
    if (!button) return;
    try { openLightbox(JSON.parse(button.dataset.images), button.dataset.title, button); } catch { /* Ignore malformed editor data. */ }
  });
  document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => renderProjects(button.dataset.filter)));
  document.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
  document.querySelector(".lightbox-prev")?.addEventListener("click", () => moveImage(-1));
  document.querySelector(".lightbox-next")?.addEventListener("click", () => moveImage(1));
  lightbox?.addEventListener("close", () => opener?.focus());
  lightbox?.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
  lightbox?.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") moveImage(1);
    if (event.key === "ArrowLeft") moveImage(-1);
  });

  const menuToggle = document.querySelector("#menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav?.classList.toggle("is-open", !isOpen);
  });
  siteNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  }));

  const header = document.querySelector(".site-header");
  const setHeaderState = () => header?.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();

  function youtubeEmbed(url) {
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtu.be")) return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(parsed.pathname.slice(1))}`;
      if (parsed.hostname.includes("youtube.com")) {
        const id = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).pop();
        if (id && /^[\w-]+$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
      }
      if (parsed.hostname.includes("vimeo.com")) {
        const id = parsed.pathname.split("/").filter(Boolean).pop();
        if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
      }
    } catch { return ""; }
    return "";
  }

  const videoProjects = projects.filter(project => project.videoUrl && youtubeEmbed(project.videoUrl));
  const videoFeature = document.querySelector("#video-feature");
  const videoList = document.querySelector("#video-list");
  if (videoProjects.length && videoFeature) {
    const featured = videoProjects[0];
    videoFeature.innerHTML = `<div class="responsive-video"><iframe src="${youtubeEmbed(featured.videoUrl)}" title="${escapeHTML(featured.videoTitle || `${featured.title} walkthrough`)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div class="video-caption"><div><span class="micro-label">FEATURED WALKTHROUGH</span><h3>${escapeHTML(featured.videoTitle || featured.title)}</h3></div><p>${escapeHTML(featured.videoDescription || featured.description || "Project walkthrough")}</p></div>`;
    if (videoProjects.length > 1 && videoList) {
      videoList.hidden = false;
      videoList.innerHTML = videoProjects.slice(1).map(project => `<article><div class="responsive-video"><iframe src="${youtubeEmbed(project.videoUrl)}" title="${escapeHTML(project.videoTitle || `${project.title} video`)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><h3 class="video-card-title">${escapeHTML(project.videoTitle || project.title)}</h3></article>`).join("");
    }
  }

  renderProjects();
  renderArchive();
  document.querySelector("#year").textContent = new Date().getFullYear();

  const preloader = document.querySelector("#preloader");
  const enterButton = document.querySelector("#enter-button");
  const loadValue = document.querySelector("#load-value");
  const loaderFill = document.querySelector("#loader-fill");
  document.body.classList.add("is-loading");
  let progress = 0;
  const ticker = window.setInterval(() => {
    progress = Math.min(progress + Math.ceil(Math.random() * 9), 94);
    loadValue.textContent = String(progress).padStart(2, "0");
    loaderFill.style.width = `${progress}%`;
  }, 75);
  const enter = () => {
    if (!preloader || preloader.classList.contains("is-hidden")) return;
    clearInterval(ticker);
    loadValue.textContent = "100";
    loaderFill.style.width = "100%";
    preloader.classList.add("is-hidden");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => preloader.remove(), 750);
  };
  enterButton?.addEventListener("click", enter);
  window.addEventListener("load", () => {
    clearInterval(ticker);
    progress = 100;
    loadValue.textContent = "100";
    loaderFill.style.width = "100%";
    window.setTimeout(() => { enterButton.hidden = false; enterButton.focus(); }, 450);
    window.setTimeout(enter, 2200);
  }, { once: true });
  window.setTimeout(() => { if (preloader && !preloader.classList.contains("is-hidden")) enterButton.hidden = false; }, 4500);
})();
