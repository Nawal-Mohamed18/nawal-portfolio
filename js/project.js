/* Builds the page of one project from projects.js. */

const page = document.querySelector("main");
const place = PROJECTS.findIndex((p) => p.id === new URLSearchParams(location.search).get("name"));
const project = PROJECTS[place];

if (!project) {
  document.title = "Project not found | Nawal Mohamed Hassan";
  page.innerHTML = `<div class="wrap page-top"><h1 class="display page-title">This project does not exist.</h1><p class="lead">The link may have a typo, or the project may have been moved.</p><p class="buttons"><a class="btn" href="work.html">See all work</a></p></div>`;
} else {
  const p = project;
  const [cover, ...others] = p.images;
  const next = PROJECTS[(place + 1) % PROJECTS.length];
  document.title = `${p.title} | Nawal Mohamed Hassan`;
  document.querySelector('meta[name="description"]').content = p.description;

  // Long words get smaller type, so the title always fits.
  const longest = Math.max(...p.title.split(" ").map((w) => w.length));
  const fit = (room) => (room / (0.72 * longest)).toFixed(2) + "vw";
  const title = `<a class="link" href="work.html">All work</a><h1 class="display project-title" data-words style="--fit:${fit(p.video ? 54 : 66)};--fit-phone:${fit(90)}">${safe(p.title)}</h1>`;

  const facts = [["Categories", p.categories.join(", ")], ["Year", p.year], ["Client or organization", p.client], ["My role", p.role], ["Software", p.software]]
    .filter(([, value]) => value).map(([name, value]) => `<div><dt>${name}</dt><dd>${safe(value)}</dd></div>`).join("");
  const frame = (image, color) => `<div class="frame ${color}"><figure class="${shapeOf(image)}"><button class="zoom" type="button" data-image="${p.images.indexOf(image)}" aria-label="View larger: ${safe(image.alt)}">${picture({ ...image, alt: "" })}</button>${image.caption ? `<figcaption>${safe(image.caption)}</figcaption>` : ""}</figure></div>`;
  const process = p.process ? `<h2 class="display title">Creative process</h2><ol>${p.process.map((step, i) => `<li><b>${i + 1}</b><span>${safe(step)}</span></li>`).join("")}</ol>` : "";

  const top = p.video
    ? `<div class="film-page"><div class="wrap">
        <div class="film-text"><div>${title}<p class="lead">${safe(p.description)}</p></div><dl class="facts">${facts}</dl></div>
        <div><div class="player" style="--ratio:${cover.width / cover.height}">${picture(cover)}<button class="play" type="button" aria-label="Play ${safe(p.title)}"><span>${ICONS.Play}</span></button></div></div>
      </div></div>`
    : `<div class="project-head wrap">${title.replace("<h1", '<div class="row"><h1')}<p class="lead">${safe(p.description)}</p></div></div>
       <div class="ivory"><div class="wrap cover">${frame(cover, "soft")}</div>`;

  page.innerHTML = `${top}${p.video ? '<div class="ivory">' : ""}
    <div class="wrap story">${p.video ? "" : `<dl class="facts">${facts}</dl>`}<div><p class="story-text">${safe(p.about)}</p>${process}</div></div>
    ${p.colors ? `<div class="wrap"><h2 class="display head">Colors in this piece</h2><ul class="colors">${p.colors.map((c, i) => `<li style="background:${safe(c)};flex-grow:${5 - i * 0.8}"><span>${safe(c)}</span></li>`).join("")}</ul></div>` : ""}
    ${p.closeUp && !p.video && !others.length ? `<div class="details" aria-hidden="true"><div class="close-up">${closeUp(cover, p.closeUp)}</div><div class="royal"><div class="close-up">${picture({ ...cover, alt: "" })}</div></div></div>` : ""}
    ${others.length ? `<div class="wrap more-images">${others.map((image, i) => frame(image, i % 2 ? "royal" : "soft")).join("")}</div>` : ""}
    </div>
    <a class="next" href="${projectLink(next)}"><div class="next-text"><span class="lead quiet">Next project</span><strong class="display">${safe(next.title)}</strong></div>${plate(next, "royal", false)}</a>`;
  page.querySelectorAll("[data-words]").forEach(splitWords);
  previewVideos(page);

  /* Video: nothing loads until Play is pressed. */
  const player = page.querySelector(".player");
  const start = () => {
    const link = p.video;
    const youtube = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]+)/);
    const vimeo = link.match(/vimeo\.com\/(\d+)/);
    if (youtube || vimeo) {
      player.innerHTML = `<iframe title="${safe(p.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="${youtube ? `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0` : `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`}"></iframe>`;
      return;
    }
    player.innerHTML = `<video src="${safe(link)}" poster="${safe(cover.file)}" controls playsinline></video>`;
    const video = player.firstChild;
    video.addEventListener("loadedmetadata", () => { video.loop = video.duration < 8; });
    video.addEventListener("error", () => { player.innerHTML = `<p class="note">This video could not be played.</p>`; });
    video.focus();
    video.play().catch(() => {});
  };
  page.querySelector(".play")?.addEventListener("click", start);

  /* Image viewer */
  const viewer = document.querySelector(".viewer");
  const stage = viewer.querySelector(".stage");
  let shown = 0;
  let zoomed = false;
  const draw = () => {
    const image = p.images[shown];
    stage.classList.toggle("zoomed", zoomed);
    stage.innerHTML = `<img src="${safe(zoomed ? image.original || image.file : image.file)}" alt="${safe(image.alt)}">`;
    viewer.querySelector(".count").textContent = `${shown + 1} of ${p.images.length}`;
    viewer.querySelector(".caption").innerHTML = `${safe(image.caption || p.title)} <a href="${safe(image.original || image.file)}" target="_blank" rel="noopener">Open original file</a>`;
    const zoomButton = viewer.querySelector(".zoom-button");
    zoomButton.innerHTML = zoomed ? ICONS.ZoomOut : ICONS.ZoomIn;
    zoomButton.setAttribute("aria-label", zoomed ? "Fit to screen" : "View at full size");
  };
  const zoom = (on) => { zoomed = on; draw(); };
  const step = (by) => { shown = (shown + by + p.images.length) % p.images.length; zoom(false); };
  viewer.querySelectorAll("[data-step]").forEach((b) => { b.style.visibility = p.images.length > 1 ? "" : "hidden"; b.addEventListener("click", () => step(Number(b.dataset.step))); });
  viewer.querySelector(".zoom-button").addEventListener("click", () => zoom(!zoomed));
  viewer.querySelector(".close-button").addEventListener("click", () => viewer.close());
  stage.addEventListener("click", (e) => { if (e.target.tagName === "IMG") zoom(!zoomed); });
  viewer.addEventListener("keydown", (e) => { if (zoomed || p.images.length < 2) return; if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  viewer.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
  page.addEventListener("click", (e) => {
    const button = e.target.closest(".zoom");
    if (!button) return;
    shown = Number(button.dataset.image);
    zoom(false);
    document.documentElement.style.overflow = "hidden";
    viewer.showModal();
  });
}
