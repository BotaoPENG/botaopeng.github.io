const nav = document.querySelector("#site-nav");
const navToggle = nav.querySelector("button");
const visibleLinks = nav.querySelector(".visible-links");
const overflowLinks = document.querySelector("#more-navigation");
const navItems = Array.from(visibleLinks.children);

function setNavOpen(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.classList.toggle("close", open);
  overflowLinks.classList.toggle("hidden", !open);
}

function fitNavigation() {
  const wasOpen = navToggle.getAttribute("aria-expanded") === "true";
  visibleLinks.replaceChildren(...navItems);
  navToggle.classList.remove("hidden");

  // Reserve the space occupied by the overflow button and its gap.
  const availableWidth = nav.clientWidth - navToggle.offsetWidth - 14;
  while (visibleLinks.offsetWidth > availableWidth && visibleLinks.children.length > 1) {
    overflowLinks.prepend(visibleLinks.lastElementChild);
  }

  const hasOverflow = overflowLinks.children.length > 0;
  navToggle.classList.toggle("hidden", !hasOverflow);
  setNavOpen(wasOpen && hasOverflow);
}

navToggle.addEventListener("click", () => {
  setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

overflowLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setNavOpen(false);
  }
});

const profileToggle = document.querySelector(".author__urls-wrapper button");

function setProfileOpen(open) {
  profileToggle.setAttribute("aria-expanded", String(open));
  profileToggle.classList.toggle("open", open);
}

profileToggle.addEventListener("click", () => {
  setProfileOpen(profileToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (profileToggle.getAttribute("aria-expanded") === "true") {
    setProfileOpen(false);
    profileToggle.focus();
  } else if (navToggle.getAttribute("aria-expanded") === "true") {
    setNavOpen(false);
    navToggle.focus();
  }
});

fitNavigation();
new ResizeObserver(fitNavigation).observe(nav);

function renderProfile(profile) {
  const { name, position = "", institution = "", location = "", photo, email, scholar, updated = "" } = profile;
  document.title = name;
  document.querySelectorAll('meta[property="og:title"], meta[property="og:site_name"]')
    .forEach(meta => meta.content = name);
  document.querySelector('link[rel="alternate"]').title = name + " Feed";
  const schema = document.querySelector('script[type="application/ld+json"]');
  schema.textContent = JSON.stringify({ ...JSON.parse(schema.textContent), name });
  navItems[0].querySelector("a").textContent = name;
  document.querySelector(".author__name").textContent = name;
  document.querySelector(".author__bio").textContent = position;
  document.querySelector(".author__bio + p").textContent = institution;
  document.querySelector(".author__desktop i").nextSibling.textContent = location;
  const avatar = document.querySelector("img.author__avatar");
  if (photo) avatar.src = photo;
  avatar.alt = name;
  const [contact, google] = document.querySelectorAll("#author-links a");
  for (const [link, url] of [[contact, email], [google, scholar]]) {
    const href = link === contact && url && !url.includes(":") ? "mailto:" + url : url;
    const valid = /^(https?:\/\/|mailto:)/i.test(href);
    link.parentElement.hidden = !valid;
    if (valid) link.href = href;
  }
  document.querySelector("#copyright").textContent = updated.slice(0, 4) + " " + name;
  document.querySelector("#updated").textContent = updated ? "Site last updated " + updated : "";
}

async function loadHomepage() {
  const response = await fetch("/_pages/about.md", { cache: "no-cache" });
  if (!response.ok) throw new Error("about.md: " + response.status);
  const source = (await response.text()).replace(/\r\n?/g, "\n");
  const parts = source.match(/^---\n([\s\S]*?)\n---[ \t]*\n([\s\S]*)$/);
  if (!parts) throw new Error("Expected profile between two --- lines in about.md");
  const [, fields, body] = parts;
  // The profile uses one plain key/value per line. URLs may contain colons.
  const profile = Object.fromEntries(fields.trim().split("\n").map(line => {
    const colon = line.indexOf(":");
    return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
  }));

  if (!profile.name) throw new Error("Missing name in about.md");
  const article = document.createElement("article");
  article.innerHTML = markdownit({ html: false }).render(body);
  const firstHeading = article.querySelector("h1");
  if (!firstHeading) throw new Error("Missing homepage sections");
  const intro = document.querySelector(".home-hero__intro");
  while (article.firstChild !== firstHeading) intro.append(article.firstChild);

  renderProfile(profile);
  for (const heading of article.querySelectorAll("h1, h2")) {
    const explicit = heading.textContent.match(/\s*\{#([\w-]+)\}$/);
    if (explicit) heading.textContent = heading.textContent.slice(0, -explicit[0].length);
    const title = heading.textContent;
    heading.id = explicit ? explicit[1] : title.toLowerCase().replace(/\s+/g, "-");
    if (heading.tagName === "H1") {
      const item = document.createElement("li");
      item.className = "masthead__menu-item";
      const link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = title === "Projects and fundings" ? "Projects" : title;
      item.append(link);
      navItems.push(item);
    }
  }
  document.querySelector(".home-reading").replaceChildren(...article.childNodes);
  fitNavigation();
  // The browser may have tried to follow the fragment before Markdown arrived.
  document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
}

loadHomepage().catch(error => console.error("Unable to load homepage", error));
