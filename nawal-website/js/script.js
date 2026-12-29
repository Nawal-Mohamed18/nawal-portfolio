/* Used on every page: menu, headlines, contact details, form and the Work section. */

const ICONS = {
  ArrowRight: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
  ArrowUpRight: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>',
  Play: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path></svg>',
  Mail: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>',
  MessageCircle: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path></svg>',
  Globe: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>',
  Send: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"></path><path d="M20.7 3.3 9.34 14.66"></path></svg>',
  ZoomIn: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line><line x1="11" x2="11" y1="8" y2="14"></line><line x1="8" x2="14" y1="11" y2="11"></line></svg>',
  ZoomOut: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line><line x1="8" x2="14" y1="11" y2="11"></line></svg>',
};
const SMALL_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Makes text safe to place inside HTML. */
function safe(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/* ---------- Phone menu ---------- */
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.documentElement.style.overflow = open ? "hidden" : "";
}
menuButton.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuButton.focus(); } });
window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setMenu(false));

/* ---------- Mark the section you are looking at ---------- */
const sections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll(".nav a")];

function markSection() {
  let current = document.body.dataset.page || "";
  for (const section of sections) if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
  for (const link of navLinks) {
    if (link.hash === "#" + current) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", markSection, { passive: true });
markSection();

/* ---------- Headlines that rise word by word ---------- */
const watcher = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("seen"); watcher.unobserve(entry.target); }
}, { rootMargin: "0px 0px -8% 0px" });

function splitWords(headline) {
  let count = 0;
  let word = null;
  const result = document.createDocumentFragment();
  const add = (node) => {
    if (!word) {
      const outer = document.createElement("span");
      outer.className = "word";
      word = document.createElement("span");
      word.style.setProperty("--i", count++);
      outer.append(word);
      result.append(outer);
    }
    word.append(node);
  };
  for (const node of [...headline.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE) { add(node); continue; }
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { word = null; result.append(" "); } else add(part);
    });
  }
  headline.replaceChildren(result);
  headline.classList.add("words");
  requestAnimationFrame(() => requestAnimationFrame(() => watcher.observe(headline)));
}
document.querySelectorAll("[data-words]").forEach(splitWords);
document.querySelectorAll(".steps").forEach((el) => watcher.observe(el));

/* ---------- Contact details from config.js ---------- */
const CHANNELS = [
  ["email", "Email", "Mail"], ["whatsapp", "WhatsApp", "MessageCircle"], ["linkedin", "LinkedIn", "Globe"],
  ["instagram", "Instagram", "Send"], ["behance", "Behance", "Globe"],
];
const whatsappLink = (text = "") => `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}${text ? "?text=" + encodeURIComponent(text) : ""}`;

function contactLink(key) {
  const value = CONTACT[key].trim();
  if (key === "email") return { href: "mailto:" + value, text: value };
  if (key === "whatsapp") return { href: whatsappLink(), text: value };
  return { href: /^https?:\/\//.test(value) ? value : "https://" + value, text: value.replace(/^https?:\/\/(www\.)?|\/$/g, "") };
}

const filled = CHANNELS.filter(([key]) => CONTACT[key].trim());
const channelList = document.querySelector(".channels");
if (channelList) {
  channelList.innerHTML = filled.map(([key, label, icon]) => {
    const link = contactLink(key);
    return `<li><a href="${safe(link.href)}"${key === "email" ? "" : ' target="_blank" rel="noopener"'}><span class="badge">${ICONS[icon]}</span><span><small>${label}</small>${safe(link.text)}</span><span class="round">${ICONS.ArrowUpRight}</span></a></li>`;
  }).join("");
}
document.querySelector(".footer-links").insertAdjacentHTML("beforeend", filled.map(([key, label]) => `<li><a href="${safe(contactLink(key).href)}">${label}</a></li>`).join(""));
document.querySelector(".this-year").textContent = new Date().getFullYear();

const askButton = document.querySelector(".ask .btn");
if (askButton && CONTACT.whatsapp.trim()) { askButton.href = whatsappLink(); askButton.textContent = "Message me on WhatsApp"; }

/* ---------- Contact form ---------- */
const form = document.querySelector(".form");
if (form) {
  const status = form.querySelector("[role=status]");
  const button = form.querySelector("button");
  const rules = {
    name: (v) => (v.length < 2 ? "Enter your name." : ""),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com."),
    type: (v) => (v ? "" : "Choose a project type."),
    message: (v) => (v.length < 10 ? "Write at least a sentence about the project." : ""),
  };
  const check = (name) => {
    const field = form.elements[name];
    const problem = rules[name](field.value.trim());
    field.setAttribute("aria-invalid", Boolean(problem));
    document.getElementById(name + "-error").textContent = problem;
    return !problem;
  };
  for (const name in rules) form.elements[name].addEventListener("input", () => { if (form.elements[name].getAttribute("aria-invalid") === "true") check(name); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    const wrong = Object.keys(rules).filter((name) => !check(name));
    if (wrong.length) { form.elements[wrong[0]].focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return; // a hidden field that only robots fill in
    delete data.website;
    const text = `Name: ${data.name}\nEmail: ${data.email}\nProject type: ${data.type}\n\n${data.message}`;

    if (CONTACT.formAddress.trim()) {
      button.disabled = true;
      button.textContent = "Sending message";
      try {
        const answer = await fetch(CONTACT.formAddress.trim(), { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!answer.ok) throw new Error(answer.status);
        form.reset();
        status.textContent = "Message sent. Nawal will reply to your email address.";
      } catch {
        status.textContent = "The message was not sent. Check your connection and try again.";
      }
      button.disabled = false;
      button.textContent = "Send message";
    } else if (CONTACT.whatsapp.trim()) {
      window.open(whatsappLink(text), "_blank", "noopener");
      status.textContent = "WhatsApp is opening with your message. Press send there to finish.";
    } else if (CONTACT.email.trim()) {
      location.href = `mailto:${CONTACT.email.trim()}?subject=${encodeURIComponent(data.type + " project")}&body=${encodeURIComponent(text)}`;
      status.textContent = "Your email app is opening with the message. Press send there to finish.";
    } else {
      status.textContent = "Your message was not sent, because this form is not connected to an inbox yet.";
    }
  });
}

/* ---------- Project pictures ---------- */
const projectLink = (p) => "project.html?name=" + encodeURIComponent(p.id);
const shapeOf = (image) => { const r = image.width / image.height; return r > 1.2 ? "wide" : r > 0.9 ? "square" : ""; };
const isFile = (video) => /\.(mp4|webm|m4v|mov)$/i.test(video || "");

function picture(image, extra = "") {
  return `<img src="${safe(image.file)}" alt="${safe(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" ${extra}>`;
}
function closeUp(image, at = "50% 40%") {
  return picture({ ...image, alt: "" }, `style="object-position:${safe(at)};transform-origin:${safe(at)}"`);
}

/* A colored plate with the piece on it. Big plates also show a second image or an enlarged detail. */
function plate(p, color, big) {
  const [cover, second] = p.images;
  const pair = big && !p.video;
  let side = "";
  if (pair) side = second ? `<div class="detail second">${picture({ ...second, alt: "" })}</div>` : `<div class="detail close-up">${closeUp(cover, p.closeUp)}</div>`;
  return `<div class="plate ${color} ${big ? "big" : ""} ${pair ? "pair" : ""}">${side}<div class="piece ${shapeOf(cover)} ${p.video ? "film" : ""}"><div>${picture(cover)}${isFile(p.video) ? `<video data-src="${safe(p.video)}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : ""}</div></div></div>`;
}

/* Videos play silently while a mouse points at the card. Nothing loads before that. */
function previewVideos(area) {
  if (SMALL_MOTION) return;
  area.querySelectorAll("video[data-src]").forEach((video) => {
    const card = video.closest("a");
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      if (!video.src) video.src = video.dataset.src;
      video.play().then(() => video.classList.add("on")).catch(() => {});
    });
    card.addEventListener("pointerleave", () => { video.pause(); video.classList.remove("on"); });
  });
}

/* ---------- Work section with filters ---------- */
const workArea = document.querySelector(".work-area");
if (workArea) {
  const COLORS = ["soft", "royal", "navy-plate", "royal"];
  const ROWS = [[8, 4], [4, 4, 4], [4, 8], [6, 6]];
  const has = (name) => PROJECTS.filter((p) => name === "All" || p.categories.includes(name));
  const names = ["All", ...CATEGORIES.filter((name) => has(name).length)];

  workArea.innerHTML = `<div class="filters" role="group" aria-label="Filter projects by category">${names.map((n) => `<button type="button" data-name="${safe(n)}">${safe(n)} <small>${has(n).length}</small></button>`).join("")}</div><p class="sr-only" role="status"></p><div class="work-list"></div>`;
  const list = workArea.querySelector(".work-list");

  const show = (name) => {
    const projects = has(name);
    // Every row is full. Wide and narrow cards take turns.
    const widths = [];
    for (let row = 0; widths.length < projects.length; row++) {
      const left = projects.length - widths.length;
      let split = ROWS[row % ROWS.length];
      if (left === 1) split = [12];
      else if (split.length === 3 && (left === 2 || left === 4)) split = [6, 6];
      else if (split.length === 2 && left === 3) split = [4, 4, 4];
      widths.push(...split);
    }
    list.innerHTML = `<div class="work-grid">${projects.map((p, i) => `
      <a class="work-card card span-${widths[i]}" href="${projectLink(p)}">
        <div class="plate-area" style="position:relative">${plate(p, COLORS[i % 4], widths[i] >= 6)}<span class="tag">${p.video ? ICONS.Play : ""}${safe(p.categories[0])}</span></div>
        <div class="work-info"><div><h3 class="display title">${safe(p.title)}</h3><p>${safe(p.description)}</p></div><span class="round">${ICONS.ArrowRight}</span></div>
      </a>`).join("")}</div>`;
    workArea.querySelectorAll(".filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.name === name));
    workArea.querySelector("[role=status]").textContent = `${projects.length} projects shown`;
    previewVideos(list);
  };
  workArea.querySelector(".filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.name); });
  const wanted = new URLSearchParams(location.search).get("category");
  show(names.includes(wanted) ? wanted : "All");
}
document.querySelectorAll(".project-count").forEach((el) => { el.textContent = PROJECTS.length; });
