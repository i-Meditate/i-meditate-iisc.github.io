/* =====================================================================
   i-Meditate Club IISc — PAGE LOGIC
   ---------------------------------------------------------------------
   You normally do NOT need to edit this file. All text, photos and
   links live in js/content.js.

   Sections of this file:
     1. Small helpers
     2. Tab navigation (Home / Events / Forms / Articles / Coordinators)
     3. Home page (hero slideshow, about, updates, testimonials)
     4. Events page (local photos OR Google Drive folders)
     5. Forms, Articles, Coordinators
     6. Photo viewer (lightbox)
     7. Visitor counter
     8. Start-up
   ===================================================================== */


/* ---------- 1. Small helpers ---------- */

const $ = (id) => document.getElementById(id);

/** Escape text before putting it into HTML (keeps the page safe). */
function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/** "1 World Meditation Day" → "World Meditation Day" (number prefix only orders tabs). */
function cleanFolderName(name) {
  return name.replace(/^\s*\d+[\s.\-_)]*/, "").trim();
}

/** "World Meditation Day" → "world-meditation-day" (used in web addresses). */
function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** Shows a friendly message in an empty list. */
function emptyNote(message) {
  return `<p class="empty-note">${esc(message)}</p>`;
}


/* ---------- 2. Tab navigation ----------
   The address bar decides which tab is shown:
     #home, #events, #events/outdoor-programs, #forms, ...           */

const PAGES = ["home", "events", "forms", "articles", "coordinators"];

function showPageFromAddress() {
  const [page, sub] = location.hash.replace("#", "").split("/");
  const current = PAGES.includes(page) ? page : "home";

  document.querySelectorAll(".page").forEach((el) =>
    el.classList.toggle("active", el.id === `page-${current}`));
  document.querySelectorAll(".main-nav a").forEach((a) =>
    a.classList.toggle("active", a.dataset.page === current));

  $("main-nav").classList.remove("open");
  $("menu-toggle").setAttribute("aria-expanded", "false");

  if (current === "events") Events.show(sub);
  window.scrollTo({ top: 0 });
}

function setUpNavigation() {
  window.addEventListener("hashchange", showPageFromAddress);
  $("menu-toggle").addEventListener("click", () => {
    const open = $("main-nav").classList.toggle("open");
    $("menu-toggle").setAttribute("aria-expanded", String(open));
  });
}


/* ---------- 3. Home page ---------- */

function renderHome() {
  const { club } = SITE;
  document.title = `${club.fullName}`;
  $("logo").textContent = club.name;
  $("footer-logo").textContent = club.name;
  $("hero-fullname").textContent = club.fullName;
  $("hero-motto").textContent = club.motto;
  $("hero-intro").textContent = SITE.shortIntro;
  $("footer-motto").textContent = club.motto;
  $("footer-copy").innerHTML =
    `© ${new Date().getFullYear()} ${esc(club.fullName)}` +
    (club.email ? ` · <a href="mailto:${esc(club.email)}">${esc(club.email)}</a>` : "");

  renderHeroSlideshow(SITE.heroPhotos);

  $("about-text").innerHTML = SITE.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("offerings").innerHTML = SITE.offerings.map((o) => `
    <div class="offering">
      <span class="offering-icon" aria-hidden="true">${o.icon}</span>
      <div><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></div>
    </div>`).join("");
  $("closing-line").textContent = SITE.closingLine;

  $("updates").innerHTML = SITE.updates.map((u) => `
    <li class="update">
      <span class="update-date">${esc(u.date)}</span>
      <div>
        <h3>${esc(u.title)}</h3>
        <p>${esc(u.text)}</p>
        ${u.event ? `<a class="text-link" href="#events/${esc(u.event)}">See photos →</a>` : ""}
      </div>
    </li>`).join("");

  renderTestimonials();
}

function renderHeroSlideshow(photos) {
  $("hero-slides").innerHTML = photos.map((p, i) =>
    `<img src="${esc(p.src)}" alt="${esc(p.caption)}" class="${i === 0 ? "active" : ""}"
          ${i === 0 ? "" : 'loading="lazy"'}>`).join("");
  const slides = [...$("hero-slides").children];
  let index = 0;
  const show = (i) => {
    slides[index].classList.remove("active");
    index = i % slides.length;
    slides[index].classList.add("active");
    $("hero-caption").textContent = photos[index].caption;
  };
  show(0);
  if (slides.length > 1) setInterval(() => show(index + 1), 6000);
}

const TESTIMONIALS_SHOWN_FIRST = 6;

function renderTestimonials() {
  const card = (t) => `
    <figure class="testimonial">
      <blockquote>“${esc(t.text)}”</blockquote>
      <figcaption><span class="avatar">${esc(t.name.replace("Dr. ", "")[0])}</span>${esc(t.name)}</figcaption>
    </figure>`;
  const all = SITE.testimonials;
  $("testimonials").innerHTML = all.slice(0, TESTIMONIALS_SHOWN_FIRST).map(card).join("");

  const button = $("show-all-testimonials");
  if (all.length <= TESTIMONIALS_SHOWN_FIRST) button.hidden = true;
  button.addEventListener("click", () => {
    $("testimonials").innerHTML = all.map(card).join("");
    button.hidden = true;
  });

  const posters = SITE.testimonialPosters.map((src, i) => ({ src, caption: "Experience sharing" }));
  if (posters.length) {
    $("poster-links").innerHTML = `<a href="#" class="text-link" id="open-posters">View the original experience-sharing posters</a>`;
    $("open-posters").addEventListener("click", (e) => { e.preventDefault(); Lightbox.open(posters, 0); });
  }
}


/* ---------- 4. Events page ----------
   Data shape used by both sources:
     category = { id, title, description, sections: [ { title, photos: [{src, caption}] } ] }
   - Local source: built from SITE.events (photos grouped by caption).
   - Drive source: built from Google Drive folders (see DriveGallery below). */

const Events = {
  categories: null,     // filled on first visit to the Events tab
  loading: null,

  async show(categoryId) {
    if (!this.categories) {
      $("event-body").innerHTML = emptyNote("Loading photos…");
      this.loading ??= this.load();
      this.categories = await this.loading;
    }
    const cats = this.categories;
    if (!cats.length) { $("event-tabs").innerHTML = ""; $("event-body").innerHTML = emptyNote("No events yet."); return; }

    const active = cats.find((c) => c.id === categoryId) || cats[0];
    $("event-tabs").innerHTML = cats.map((c) => `
      <a href="#events/${esc(c.id)}" role="tab" class="event-tab ${c === active ? "active" : ""}"
         aria-selected="${c === active}">${esc(c.title)}</a>`).join("");
    await this.renderCategory(active);
  },

  async load() {
    if (DriveGallery.isConfigured()) {
      try { return await DriveGallery.loadCategories(); }
      catch (err) { console.warn("Google Drive gallery failed, using local photos instead.", err); }
    }
    return SITE.events.map((e) => ({
      id: e.id, title: e.title, description: e.description,
      sections: groupByCaption(e.photos),
    }));
  },

  async renderCategory(category) {
    const body = $("event-body");
    body.innerHTML = `<p class="category-desc">${esc(category.description || "")}</p>` + emptyNote("Loading photos…");
    if (category.loadSections) {             // Drive categories load their photos on demand
      category.sections = await category.loadSections();
      category.loadSections = null;
    }
    const sections = category.sections || [];
    body.innerHTML = `<p class="category-desc">${esc(category.description || "")}</p>` +
      (sections.length ? sections.map((s, i) => `
        <section class="gallery-section">
          <h2>${esc(s.title)} <span class="count">${s.photos.length} photo${s.photos.length === 1 ? "" : "s"}</span></h2>
          <div class="gallery">
            ${s.photos.map((p, j) => `
              <button class="gallery-item" data-section="${i}" data-index="${j}">
                <img src="${esc(p.thumb || p.src)}" alt="${esc(p.caption)}" loading="lazy"
                     ${p.fallback ? `onerror="this.onerror=null;this.src='${esc(p.fallback)}'"` : ""}>
              </button>`).join("")}
          </div>
        </section>`).join("") : emptyNote("Photos coming soon."));

    body.querySelectorAll(".gallery-item").forEach((btn) =>
      btn.addEventListener("click", () =>
        Lightbox.open(sections[btn.dataset.section].photos, Number(btn.dataset.index))));
  },
};

/** Turns a flat photo list into sections: photos with the same caption share a section. */
function groupByCaption(photos) {
  const sections = [];
  for (const photo of photos) {
    let section = sections.find((s) => s.title === photo.caption);
    if (!section) sections.push(section = { title: photo.caption, photos: [] });
    section.photos.push(photo);
  }
  return sections;
}


/* ---------- 4b. Google Drive gallery ----------
   Reads the shared "Events" folder with the Google Drive API.
   Folders inside "Events" → tabs; folders inside those → sections;
   images → photos. Photos placed directly in a tab folder appear in
   a section with the tab's own name. Results are cached for 10 minutes. */

const DriveGallery = {
  API: "https://www.googleapis.com/drive/v3/files",
  FOLDER: "application/vnd.google-apps.folder",
  CACHE_MINUTES: 10,

  isConfigured() {
    const g = SITE.driveGallery || {};
    return Boolean(g.apiKey && g.eventsFolderId);
  },

  /** Lists everything directly inside one Drive folder (handles long lists). */
  async listFolder(folderId) {
    const cacheKey = `drive:${folderId}`;
    const cached = readCache(cacheKey, this.CACHE_MINUTES);
    if (cached) return cached;

    const files = [];
    let pageToken = "";
    do {
      const params = new URLSearchParams({
        q: `'${folderId}' in parents and trashed = false`,
        fields: "nextPageToken, files(id, name, mimeType, createdTime)",
        orderBy: "name",
        pageSize: "1000",
        key: SITE.driveGallery.apiKey,
      });
      if (pageToken) params.set("pageToken", pageToken);
      const response = await fetch(`${this.API}?${params}`);
      if (!response.ok) throw new Error(`Drive API error ${response.status}`);
      const data = await response.json();
      files.push(...data.files);
      pageToken = data.nextPageToken;
    } while (pageToken);

    writeCache(cacheKey, files);
    return files;
  },

  toPhoto(file, caption) {
    return {
      src: `https://lh3.googleusercontent.com/d/${file.id}=w1600`,
      thumb: `https://lh3.googleusercontent.com/d/${file.id}=w600`,
      fallback: `https://drive.google.com/thumbnail?id=${file.id}&sz=w600`,
      caption,
    };
  },

  async loadCategories() {
    const items = await this.listFolder(SITE.driveGallery.eventsFolderId);
    return items
      .filter((f) => f.mimeType === this.FOLDER)
      .map((folder) => {
        const title = cleanFolderName(folder.name);
        const local = SITE.events.find((e) => e.title.toLowerCase() === title.toLowerCase());
        return {
          id: slugify(title),
          title,
          description: local ? local.description : "",
          loadSections: () => this.loadSections(folder.id, title),
        };
      });
  },

  /** Sub-folders become sections, newest first; loose images go in a section named after the tab. */
  async loadSections(categoryFolderId, categoryTitle) {
    const items = await this.listFolder(categoryFolderId);
    const isImage = (f) => f.mimeType.startsWith("image/");
    const subFolders = items
      .filter((f) => f.mimeType === this.FOLDER)
      .sort((a, b) => b.createdTime.localeCompare(a.createdTime));

    const sections = await Promise.all(subFolders.map(async (folder) => {
      const title = cleanFolderName(folder.name);
      const files = await this.listFolder(folder.id);
      return { title, photos: files.filter(isImage).map((f) => this.toPhoto(f, title)) };
    }));

    const loose = items.filter(isImage);
    if (loose.length) sections.push({ title: categoryTitle, photos: loose.map((f) => this.toPhoto(f, categoryTitle)) });
    return sections.filter((s) => s.photos.length);
  },
};

/** Tiny cache in the visitor's browser so Drive isn't asked on every click. */
function readCache(key, maxMinutes) {
  try {
    const { time, value } = JSON.parse(sessionStorage.getItem(key));
    return Date.now() - time < maxMinutes * 60000 ? value : null;
  } catch { return null; }
}
function writeCache(key, value) {
  try { sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), value })); } catch { /* storage full or blocked */ }
}


/* ---------- 5. Forms, Articles, Coordinators ---------- */

function renderForms() {
  $("forms-list").innerHTML = SITE.forms.map((f) => `
    <article class="card">
      <h2>${esc(f.title)}</h2>
      <p>${esc(f.description)}</p>
      <a class="btn btn-primary" href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.button)} ↗</a>
    </article>`).join("");
}

function renderArticles() {
  $("articles-list").innerHTML = SITE.articles.length
    ? SITE.articles.map((a) => `
      <article class="card">
        <p class="card-meta">${esc([a.author, a.date].filter(Boolean).join(" · "))}</p>
        <h2>${esc(a.title)}</h2>
        <p>${esc(a.summary)}</p>
        ${a.url ? `<a class="text-link" href="${esc(a.url)}" target="_blank" rel="noopener">Read article →</a>` : ""}
      </article>`).join("")
    : emptyNote("Articles by our members will appear here soon.");
}

function renderCoordinators() {
  $("coordinators-list").innerHTML = SITE.coordinators.length
    ? SITE.coordinators.map((c) => `
      <div class="person">
        ${c.photo ? `<img src="${esc(c.photo)}" alt="${esc(c.name)}">`
                  : `<span class="avatar avatar-lg">${esc(c.name.replace("Dr. ", "")[0])}</span>`}
        <h2>${esc(c.name)}</h2>
        <p class="person-role">${esc(c.role)}</p>
        ${c.department ? `<p class="small">${esc(c.department)}</p>` : ""}
        ${c.email ? `<a class="text-link small" href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ""}
      </div>`).join("")
    : emptyNote("Coordinator details coming soon.");
}


/* ---------- 6. Photo viewer (lightbox) ---------- */

const Lightbox = {
  photos: [], index: 0,

  open(photos, index) {
    this.photos = photos;
    this.show(index);
    $("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
  },
  close() {
    $("lightbox").hidden = true;
    document.body.style.overflow = "";
  },
  show(i) {
    this.index = (i + this.photos.length) % this.photos.length;
    const p = this.photos[this.index];
    const img = $("lb-img");
    img.onerror = p.fallback ? () => { img.onerror = null; img.src = p.fallback.replace("w600", "w1600"); } : null;
    img.src = p.src;
    img.alt = p.caption;
    $("lb-caption").textContent = `${p.caption}  (${this.index + 1} / ${this.photos.length})`;
    const many = this.photos.length > 1;
    $("lb-prev").hidden = !many; $("lb-next").hidden = !many;
  },
  setUp() {
    $("lb-close").addEventListener("click", () => this.close());
    $("lb-prev").addEventListener("click", () => this.show(this.index - 1));
    $("lb-next").addEventListener("click", () => this.show(this.index + 1));
    $("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") this.close(); });
    document.addEventListener("keydown", (e) => {
      if ($("lightbox").hidden) return;
      if (e.key === "Escape") this.close();
      if (e.key === "ArrowLeft") this.show(this.index - 1);
      if (e.key === "ArrowRight") this.show(this.index + 1);
    });
  },
};


/* ---------- 7. Visitor counter ----------
   Counts one visit per browser session using counterapi.dev.
   Shows "—" until it is configured in content.js or if the service can't be reached. */

async function setUpVisitorCounter() {
  const { workspace, counterName } = SITE.visitorCounter || {};
  if (!workspace) return;

  const base = `https://api.counterapi.dev/v2/${encodeURIComponent(workspace)}/${encodeURIComponent(counterName)}`;
  const alreadyCounted = (() => { try { return sessionStorage.getItem("counted") === "1"; } catch { return false; } })();

  try {
    const response = await fetch(alreadyCounted ? `${base}/` : `${base}/up`);
    if (!response.ok) throw new Error(response.status);
    const json = await response.json();
    const d = json.data ?? json;
    const count = d.up_count ?? d.count ?? d.value;
    if (typeof count !== "number") throw new Error("Unexpected counter response");
    try { sessionStorage.setItem("counted", "1"); } catch { /* ignore */ }
    $("counter-value").textContent = count.toLocaleString("en-IN");
  } catch (err) {
    console.warn("Visitor counter unavailable:", err);
  }
}


/* ---------- 8. Start-up ---------- */

renderHome();
renderForms();
renderArticles();
renderCoordinators();
Lightbox.setUp();
setUpNavigation();
showPageFromAddress();
setUpVisitorCounter();
