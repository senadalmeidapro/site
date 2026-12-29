const prix = (g) =>
  g.gratuit
    ? 0
    : g.tailleGo
      ? tarifs.baseXof +
      tarifs.pasXof * (Math.ceil(g.tailleGo / tarifs.trancheGo) - 1)
      : null;
function factTiles(g) {
  const tiles = [
    [
      "En français",
      !g.langues_interface
        ? ""
        : g.langues_voix?.startsWith("Français")
          ? "Interface et voix"
          : "Interface",
    ],
    ["Manettes", g.manettes?.join(", ")],
    [
      "Histoire principale",
      /^\d/.test(g.play_time) && g.play_time.split("|")[0] + " h",
    ],
  ].filter(([, v]) => v);
  if (!tiles.length) return "";
  return (
    '<ul class="g-wide facts">' +
    tiles
      .map(([k, v]) => "<li><b>" + v + "</b><span>" + k + "</span></li>")
      .join("") +
    "</ul>"
  );
}
function listCard(card, title, list, cls = "g-wide") {
  if (!list?.length) return "";
  return card(
    cls,
    title,
    "<ul>" + list.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>",
  );
}
// Icônes Lucide (licence ISC)
const ICONS = { "jeu": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\" /></svg>", "histoire": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v16\" /><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /></svg>", "duree": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" /></svg>", "video": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /></svg>", "Système": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" /></svg>", "Processeur": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 20v2\" /><path d=\"M12 2v2\" /><path d=\"M17 20v2\" /><path d=\"M17 2v2\" /><path d=\"M2 12h2\" /><path d=\"M2 17h2\" /><path d=\"M2 7h2\" /><path d=\"M20 12h2\" /><path d=\"M20 17h2\" /><path d=\"M20 7h2\" /><path d=\"M7 20v2\" /><path d=\"M7 2v2\" /><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\" /><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\" /></svg>", "Mémoire": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 12v-2\" /><path d=\"M12 18v-2\" /><path d=\"M16 12v-2\" /><path d=\"M16 18v-2\" /><path d=\"M2 11h1.5\" /><path d=\"M20 18v-2\" /><path d=\"M20.5 11H22\" /><path d=\"M4 18v-2\" /><path d=\"M8 12v-2\" /><path d=\"M8 18v-2\" /><rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\" /></svg>", "Graphique": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2\" /><path d=\"M2 21V3\" /><path d=\"M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3\" /><circle cx=\"16\" cy=\"11\" r=\"2\" /><circle cx=\"8\" cy=\"11\" r=\"2\" /></svg>", "Stockage": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 16h.01\" /><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\" /><path d=\"M21.946 12.013H2.054\" /><path d=\"M6 16h.01\" /></svg>", "manette": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><line x1=\"6\" x2=\"10\" y1=\"12\" y2=\"12\" /><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\" /><line x1=\"15\" x2=\"15.01\" y1=\"13\" y2=\"13\" /><line x1=\"18\" x2=\"18.01\" y1=\"11\" y2=\"11\" /><rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\" /></svg>", "langues": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5 8 6 6\" /><path d=\"m4 14 6-6 2-3\" /><path d=\"M2 5h12\" /><path d=\"M7 2h1\" /><path d=\"m22 22-5-10-5 10\" /><path d=\"M14 18h6\" /></svg>", "joueurs": "<svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /></svg>" };
const badges = (icon, list) =>
  `<ul class="badges">${list.map((x) => `<li>${ICONS[icon]}${esc(x.trim())}</li>`).join("")}</ul>`;
const splitLang = (v) => String(v || "").replace(/\s*\(.*\)/, "").split(",").filter(Boolean);
function preferredLanguages(value) {
  const languages = String(value || "")
    .replace(/\s*\(.*\)/, "")
    .split(",")
    .map(normalized);
  const shown = [];
  if (languages.some((language) => language.includes("francais") || language.includes("french")))
    shown.push("Français");
  if (languages.some((language) => language.includes("anglais") || language.includes("english")))
    shown.push("anglais");
  return shown.join(", ");
}
function renderSpecs(g) {
  const parse = (text) => {
    const html = renderReq(text, g.tailleGo);
    const rows = [...html.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)];
    return rows.length ? Object.fromEntries(rows.map((m) => [m[1], m[2]])) : null;
  };
  const min = parse(g.minimum_requirements);
  const rec = parse(g.recommended_requirements);
  if (!min || (g.recommended_requirements && !rec))
    return [["Minimum", g.minimum_requirements], ["Recommandée", g.recommended_requirements]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div class="spec"><h4>${k}</h4>${renderReq(v, g.tailleGo)}</div>`)
      .join("");
  const keys = [...new Set([...Object.keys(min), ...Object.keys(rec || {})])];
  return `<table class="spec-table"><thead><tr><th scope="col">Composant</th><th scope="col">Minimum</th>${rec ? '<th scope="col">Recommandée</th>' : ""}</tr></thead><tbody>${keys
    .map((k) => `<tr><th scope="row">${ICONS[k] || ""}${k}</th><td data-l="Minimum">${min[k] || "—"}</td>${rec ? `<td data-l="Recommandée">${rec[k] || "—"}</td>` : ""}</tr>`)
    .join("")}</tbody></table>`;
}
const groupLabels = {
  "Assassin’s Creed": "Action historique",
  "Call of Duty": "Tir à la première personne",
  "Grand Theft Auto": "Monde ouvert",
  "Hollow Knight": "Aventure 2D",
  "Tomb Raider": "Action et exploration",
  "Jeux de course": "Course",
  "Action et aventure": "Action et aventure",
  Naruto: "Aventure ninja",
  "Mods et patchs": "Mods et patchs",
};
let selectedId = gameFromHash()?.id ?? games[0]?.id ?? null;
let queryTimer;
let coverCarouselTimer;
const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
function initials(title) {
  return title
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => x[0])
    .join("")
    .toUpperCase();
}
function normalized(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}
const localCoverSlugs = new Set([
  "watch-dogs",
  "assassins-creed-iii-remastered",
  "call-of-duty-black-ops-ii",
  "call-of-duty-black-ops-iii",
  "grand-theft-auto-iv",
  "grand-theft-auto-v",
  "hollow-knight",
  "hollow-knight-silksong",
  "rise-of-the-tomb-raider",
  "shadow-of-the-tomb-raider",
  "tomb-raider",
  "watch-dogs-2",
  "assassins-creed-brotherhood",
  "red-dead-redemption-ii",
  "call-of-duty-modern-warfare",
]);
function coverUrl(g) {
  if (g.coverUrls?.length) return g.coverUrls[0];
  return localCoverSlugs.has(g.slug)
    ? `assets/covers/hd/${g.slug}.webp`
    : g.coverUrl;
}
/* Optional remote artwork: removed on failure so the typographic fallback underneath stays visible. */
function coverImg(g, alt) {
  const src = coverUrl(g);
  return src
    ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`
    : "";
}
function splitRelease(r) {
  const i = r.search(/ \(|;/);
  return i < 0 ? [r, ""] : [r.slice(0, i), r.slice(i).replace(/^;\s*/, "")];
}
function formatPrice(value) {
  if (!value) return "";
  return `${new Intl.NumberFormat("fr-FR").format(Number(value)).replace(/[\u202f\u00a0]/g, " ")} XOF`;
}
function contactMessage(g) {
  const price = prix(g) ? formatPrice(prix(g)) : "prix à convenir";
  return `Bonjour, je suis intéressé par « ${g.title} » (${price}). Je souhaite le commander. Merci.`;
}
function renderReferences(g) {
  const links = (g.documentation?.sources || [])
    .map(
      (u, n) =>
        '<li><a href="' +
        esc(u) +
        '" target="_blank" rel="noopener noreferrer">Source ' +
        (n + 1) +
        "</a></li>",
    )
    .join("");
  return links
    ? '<section class="section"><div><h3>Sources</h3></div><div><ul>' +
    links +
    "</ul></div></section>"
    : "";
}
function renderContact(g) {
  const text = encodeURIComponent(contactMessage(g));
  return `<a class="contact whatsapp" href="https://wa.me/2290145740816?text=${text}" target="_blank" rel="noopener noreferrer" aria-label="Contacter par WhatsApp au sujet de ${esc(g.title)}">WhatsApp</a><a class="contact telegram" href="https://t.me/senadalmeida?text=${text}" target="_blank" rel="noopener noreferrer" aria-label="Contacter par Telegram au sujet de ${esc(g.title)}">Telegram</a>`;
}
function gameFromHash() {
  try {
    const raw = decodeURIComponent(location.hash.replace(/^#(jeu|fiche)-/, ""));
    return games.find((g) => g.slug === raw) || null;
  } catch (e) {
    return null;
  }
}
function setHashFor(g) {
  if (!g) return;
  const hash = `#jeu-${encodeURIComponent(g.slug)}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
}
function showWelcome(show) {
  const welcome = $("#welcome");
  if (!welcome) return;
  welcome.hidden = !show;
  document.body.classList.toggle("welcome-open", show);
  if (show)
    requestAnimationFrame(() =>
      $("#enter-catalogue").focus({ preventScroll: true }),
    );
}
function enterCatalogue() {
  const welcome = $("#welcome");
  if (!welcome || welcome.hidden) return;
  welcome.hidden = true;
  document.body.classList.remove("welcome-open");
  $("#search").focus({ preventScroll: true });
}
function goHome() {
  history.replaceState(null, "", location.href.split("#")[0]);
  $("#search").value = "";
  $("#category").value = "";
  renderList();
  showWelcome(true);
}
function buildWelcome() {
  const categories = [...new Set(games.map((g) => g.category))].sort((a, b) =>
    a.localeCompare(b, "fr"),
  );
  const priced = games.filter((g) => Number(prix(g)) > 0).length;
  const videos = Object.keys(gameVideos).filter((slug) =>
    games.some((g) => g.slug === slug),
  ).length;
  $("#welcome-stats").innerHTML =
    `<div><b>${games.length}</b><span>jeux</span></div><div><b>${categories.length}</b><span>catégories</span></div><div><b>${formatPrice(tarifs.baseXof)}</b><span>à partir de</span></div>`;
  $("#welcome-categories").innerHTML = categories
    .map(
      (c) =>
        `<button class="welcome-chip" type="button" data-welcome-category="${esc(c)}">${esc(groupLabels[c] || c)}</button>`,
    )
    .join("");
  $("#welcome-covers").innerHTML = games
    .slice(0, 8)
    .map(
      (g) =>
        `<span class="welcome-cover">${esc(initials(g.title))}${coverImg(g, "")}<img class="pc-watermark" src="pc-gaming-emblem.png" alt="" aria-hidden="true"></span>`,
    )
    .join("");
}
/* Play time: only split when sentences are clearly delimited; "Libellé : valeur" becomes a row, anything else stays as written. */
function renderTimes(t) {
  const v = String(t || "").split("|");
  const rows =
    v.length === 3
      ? [
        ["Histoire principale", v[0]],
        ["Histoire et contenus secondaires", v[1]],
        ["Complétion", v[2]],
      ].map(([k, h]) => [k, h + " h"])
      : [["Durée", "Illimitée (matchs et compétitions)"]];
  return (
    "<dl>" +
    rows
      .map(([k, h]) => "<div><dt>" + k + "</dt><dd>" + h + "</dd></div>")
      .join("") +
    "</dl>"
  );
}

const REQ_NOTE = /\s*>\s*Requirements above are[\s\S]*$/;
function renderReq(text, tailleGo) {
  let body = String(text || "")
    .replace(REQ_NOTE, "")
    .trim();
  if (body && tailleGo)
    body = body.replace(/\.$/, "") + "; " + tailleGo + " Go d’espace disque";
  if (!body) return "";
  const segs = body
    .split(/;\s*/)
    .map((s) => s.replace(/\.$/, "").trim())
    .filter(Boolean);
  if (segs.length < 4 || segs.some((s) => s.length > 110 || /\.\s/.test(s)))
    return `<p>${esc(body)}</p>`;
  const kind = (s) =>
    /DirectX/i.test(s)
      ? "DirectX"
      : /\bRAM\b/.test(s)
        ? "Mémoire"
        : /storage|disque/i.test(s)
          ? "Stockage"
          : /Windows|Vista|\bXP\b/.test(s)
            ? "Système"
            : /GeForce|GTX|RTX|Radeon|Arc A|Shader|\bGT \d/.test(s)
              ? "Graphique"
              : /Core|Ryzen|Athlon|Phenom|\bFX\b|Pentium|Intel|AMD/.test(s)
                ? "Processeur"
                : "Autre";
  return `<dl>${segs.map((s) => `<div><dt>${kind(s)}</dt><dd>${esc(s)}</dd></div>`).join("")}</dl>`;
}
function renderVideo(id, label, gameTitle) {
  if (!id) return "";
  const watch = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  return `<figure class="video"><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" title="${esc(`${gameTitle} — ${label}`)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption><span>${esc(label)}</span></figcaption></figure>`;
}
function videoSection(g) {
  const v = gameVideos[g.slug];
  if (!v) return "";
  const note = "";
  return `<section class="section" aria-labelledby="s-video"><div><h3 id="s-video">${ICONS.video}Vidéos</h3></div><div>${note}<div class="videos">${renderVideo(v.trailer, "Bande-annonce", g.title)}${renderVideo(v.gameplay, "Gameplay", g.title)}</div></div></section>`;
}
function renderList() {
  const q = normalized($("#search").value.trim());
  const cat = $("#category").value;
  const items = games.filter((g) => {
    const text = normalized(
      [g.title, g.developer, g.publisher, g.genre, g.category].join(" "),
    );
    return (!cat || g.category === cat) && (!q || text.includes(q));
  });
  $("#match-count").textContent =
    `${items.length} résultat${items.length === 1 ? "" : "s"}`;
  $("#game-list").innerHTML = items.length
    ? items
      .map(
        (g) =>
          `<button class="row" type="button" id="jeu-${esc(g.slug)}" data-id="${g.id}" data-group="${esc(g.category)}" data-game="g${g.id}" aria-current="${g.id === selectedId}"><span class="thumb" aria-hidden="true">${esc(initials(g.title))}${coverImg(g, "")}</span><span class="row-heading"><span class="row-title">${esc(g.title)}</span><span class="row-edition">${esc(g.edition?.offered || "Standard Edition")}</span></span></button>`,
      )
      .join("")
    : '<p class="empty">Aucun jeu ne correspond à cette recherche. Essayez un autre terme ou une autre catégorie.</p>';
  const activeStillVisible = items.some((g) => g.id === selectedId);
  if (!activeStillVisible) {
    selectedId = items[0]?.id ?? null;
    if (selectedId) {
      const active = games.find((g) => g.id === selectedId);
      setHashFor(active);
      renderDetail(active);
    } else
      $("#detail").innerHTML =
        '<div class="error-card"><h2>Aucun titre affiché</h2><p>Modifiez la recherche ou le filtre pour choisir une fiche.</p></div>';
  }
}

function editionKey(e) {
  const t = String(e || "").toLowerCase();
  return (
    [
      ["game of the year", "goty"],
      ["celebration", "celebration"],
      ["ultimate", "ultimate"],
      ["gold", "gold"],
      ["remastered", "remastered"],
      ["definitive", "definitive"],
      ["complete", "complete"],
      ["legacy", "legacy"],
    ].find(([m]) => t.includes(m))?.[1] || "standard"
  );
}
function renderDetail(g) {
  clearInterval(coverCarouselTimer);
  coverCarouselTimer = null;
  if (!g) return;
  const label = groupLabels[g.category] || g.category;
  const type = g.item_type === "patch" ? "Patch de contenu" : "Jeu";
  const [rel, relNote] = splitRelease(g.release);
  const hasRec = !!g.recommended_requirements;
  const cover = coverUrl(g);
  const covers = g.coverUrls?.length ? g.coverUrls : cover ? [cover] : [];
  $("#detail").innerHTML = (() => {
    const e = g.edition || {},
      gb = g.tailleGo,
      full = window.ESPACE === "proprietaire";
    const dl = (rows) =>
      "<dl>" +
      rows
        .filter(([, v]) => v)
        .map(([k, v]) => "<div><dt>" + k + "</dt><dd>" + esc(v) + "</dd></div>")
        .join("") +
      "</dl>";
    const card = (cls, title, html, edition) =>
      '<section class="g-card ' +
      cls +
      '"' +
      (edition ? ' data-edition="' + editionKey(edition) + '"' : "") +
      '><h3>' +
      title +
      "</h3>" +
      html +
      "</section>";
    const items = /^Standard/.test(e.offered || "") ? [] : e.included || [];
    const priceLabel = g.gratuit
      ? "Gratuit"
      : prix(g)
        ? formatPrice(prix(g))
        : "Prix à convenir";
    const hero = `<header class="sheet-head g-hero enter" id="fiche-${esc(g.slug)}" data-group="${esc(g.category)}" data-game="g${g.id}" data-edition="${editionKey(e.offered)}">${covers.map((url, i) => `<img class="g-cover-bg${i === 0 ? " is-active" : ""}" src="${esc(url)}" alt="" aria-hidden="true" onerror="this.remove()">`).join("")}<span class="price-ribbon">${esc(priceLabel)}</span></header><section class="game-summary"><p class="g-kicker">${esc(groupLabels[g.category] || g.category)}</p></section>`;
    const officialLink = g.officialUrl
      ? `<a class="official" href="${esc(g.officialUrl)}" target="_blank" rel="noopener noreferrer">Site officiel</a>`
      : "";
    const techDetails =
      dl([
        ["Jeu", g.title],
        ["Édition", e.offered],
        ["Genre", g.genre],
        ["Sortie", splitRelease(g.release)[0]],
        ["Studio", g.developer],
        ["Éditeur", g.publisher],
        ["Série", g.serie],
        ["Personnages", g.heros],
        ["Taille", g.tailleGo && g.tailleGo + " Go"],
      ]) +
      `<div class="head-actions tech-actions">${renderContact(g)}${officialLink}</div>` +
      `<details class="tech-more"><summary><span class="show-more">Afficher le reste</span><span class="show-less">Masquer le reste</span></summary>${dl([
        ["Modes de jeu", g.play_modes],
        ["Manettes", g.manettes?.join(", ")],
        ["Interface", preferredLanguages(g.langues_interface)],
        ["Voix", preferredLanguages(g.langues_voix)],
        ["Âge", g.age && "PEGI " + g.age],
        ["Contenu sensible", g.content],
      ])}</details>`;
    const video = videoSection(g);
    return (
      hero +
      '<div class="g-grid enter">' +
      card(
        "g-half",
        "Fiche technique",
        techDetails,
        e.offered,
      ) +
      card(
        "g-wide",
        ICONS.histoire + "Histoire",
        '<details class="story"><summary>Afficher le synopsis</summary><p class="story-text">' +
        esc(g.synopsis) +
        "</p></details>",
      ) +
      card("g-wide g-time", ICONS.duree + "Durée de jeu", renderTimes(g.play_time)) +
      (items.length
        ? card(
          "g-wide",
          "Inclus dans l’édition",
          "<ul>" +
          items.map((x) => "<li>" + esc(x) + "</li>").join("") +
          "</ul>",
        )
        : "") +
      card(
        "g-wide",
        "Configuration PC",
        '<div class="specs">' + renderSpecs(g) + "</div>",
      ) +
      (video ? '<div class="g-wide">' + video + "</div>" : "") +
      (full ? '<div class="g-wide">' + renderReferences(g) + "</div>" : "") +
      "</div>" +
      `<a class="order-bar" href="https://wa.me/2290145740816?text=${encodeURIComponent(contactMessage(g))}" target="_blank" rel="noopener noreferrer">Commander · ${prix(g) ? esc(formatPrice(prix(g))) : "Gratuit"}</a>`
    );
  })();
  if (covers.length > 1) {
    let activeCover = 0;
    coverCarouselTimer = setInterval(() => {
      const slides = [...document.querySelectorAll("#detail .g-cover-bg")];
      if (slides.length < 2) return;
      slides[activeCover]?.classList.remove("is-active");
      activeCover = (activeCover + 1) % slides.length;
      slides[activeCover]?.classList.add("is-active");
    }, 4000);
  }
  $("#detail").setAttribute("aria-busy", "false");
}
let shuffled = [],
  laneCount = 0;
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}
function buildReel() {
  const n = innerWidth > 900 ? 3 : innerWidth > 640 ? 2 : 1;
  if (n === laneCount) return;
  laneCount = n;
  const card = (g, dup) =>
    `<button class="card" type="button" tabindex="-1" data-open="${g.id}" data-group="${esc(g.category)}" data-game="g${g.id}"${dup ? ' data-dup="1"' : ""}><span class="art"><span>${esc(initials(g.title))}</span>${coverImg(g, "")}<img class="pc-watermark" src="pc-gaming-emblem.png" alt="" aria-hidden="true"></span><span class="name">${esc(g.title)}</span></button>`;
  $("#reel").innerHTML = Array.from({ length: n }, (_, i) => {
    const items = shuffled.filter((_, k) => k % n === i);
    const html =
      items.map((g) => card(g)).join("") +
      items.map((g) => card(g, true)).join("");
    return `<div class="lane" style="--t:${items.length * (n === 1 ? 5 : 7) + i * 9}s;--d:-${Math.floor(Math.random() * items.length * 4)}s">${html}</div>`;
  }).join("");
}
function openGame(id) {
  $("#search").value = "";
  $("#category").value = "";
  selectGame(id);
  $("#detail").scrollIntoView({ behavior: "smooth", block: "start" });
}
function initialize() {
  const fromHash = !!gameFromHash();
  $("#total").textContent = games.length;
  $("#db-label").innerHTML =
    `<span class="lg">Collection locale · </span>${games.length} fiches`;
  const categories = [...new Set(games.map((g) => g.category))].sort((a, b) =>
    a.localeCompare(b, "fr"),
  );
  $("#category").innerHTML =
    '<option value="">Toutes les catégories</option>' +
    categories
      .map(
        (c) => `<option value="${esc(c)}">${esc(groupLabels[c] || c)}</option>`,
      )
      .join("");
  shuffled = shuffle(games);
  buildReel();
  renderList();
  const active = games.find((g) => g.id === selectedId);
  renderDetail(active);
  buildWelcome();
  showWelcome(!fromHash);
}
function selectGame(id, focusId, keepHash) {
  const game = games.find((g) => g.id === id);
  if (!game) return;
  selectedId = id;
  if (!keepHash) setHashFor(game);
  renderList();
  renderDetail(game);
  if (focusId) {
    const b = document.querySelector(`[data-id="${id}"]`);
    b && b.focus();
  }
}
$("#game-list").addEventListener("click", (event) => {
  const row = event.target.closest("[data-id]");
  if (!row) return;
  selectGame(Number(row.dataset.id));
  if (matchMedia("(max-width:900px)").matches)
    $("#detail").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#game-list").addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  const rows = [...document.querySelectorAll(".row")],
    i = rows.indexOf(document.activeElement);
  if (i < 0) return;
  event.preventDefault();
  rows[
    Math.max(
      0,
      Math.min(rows.length - 1, i + (event.key === "ArrowDown" ? 1 : -1)),
    )
  ].focus();
});
$("#search").addEventListener("input", () => {
  clearTimeout(queryTimer);
  queryTimer = setTimeout(renderList, 120);
});
$("#category").addEventListener("change", renderList);
$("#reel").addEventListener("click", (e) => {
  const c = e.target.closest("[data-open]");
  if (c) openGame(Number(c.dataset.open));
});
$("#surprise").addEventListener("click", () => {
  const pool = games.filter((g) => g.id !== selectedId);
  const g = pool[Math.floor(Math.random() * pool.length)];
  openGame(g.id);
  $("#pick-status").textContent = `Fiche ouverte : ${g.title}`;
});
let rz;
addEventListener("resize", () => {
  clearTimeout(rz);
  rz = setTimeout(buildReel, 150);
});
$("#print").addEventListener("click", () => window.print());
$("#enter-catalogue").addEventListener("click", enterCatalogue);
$("#home").addEventListener("click", goHome);
$("#welcome-categories").addEventListener("click", (event) => {
  const chip = event.target.closest("[data-welcome-category]");
  if (!chip) return;
  $("#category").value = chip.dataset.welcomeCategory;
  renderList();
  enterCatalogue();
});
addEventListener("keydown", (event) => {
  if ($("#welcome").hidden) return;
  if (
    event.key === "Escape" ||
    (event.key === "Enter" && event.target.tagName !== "BUTTON")
  ) {
    event.preventDefault();
    enterCatalogue();
  }
});
addEventListener("hashchange", () => {
  const game = gameFromHash();
  if (game) {
    showWelcome(false);
    if (game.id !== selectedId) selectGame(game.id, false, true);
  } else {
    showWelcome(true);
  }
});
initialize();

(() => {
  const cat = document.querySelector("#category");
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest(".row") && innerWidth <= 800)
        requestAnimationFrame(() =>
          document.querySelector("#detail").scrollIntoView({ block: "start" }),
        );
      setTimeout(sync);
    },
    true,
  );
  const chips = Object.assign(document.createElement("div"), {
    className: "chips",
  });
  const sync = () =>
    [...chips.children].forEach((c) =>
      c.setAttribute("aria-pressed", c.dataset.v === cat.value),
    );
  [...cat.options].forEach((o) => {
    const c = Object.assign(document.createElement("button"), {
      type: "button",
      className: "chip",
      textContent: o.textContent,
    });
    c.dataset.v = o.value;
    c.onclick = () => {
      cat.value = o.value;
      cat.dispatchEvent(new Event("input", { bubbles: true }));
      cat.dispatchEvent(new Event("change", { bubbles: true }));
    };
    chips.append(c);
  });
  cat.after(chips);
  sync();
})();

// Grille des tarifs, générée depuis data/tarifs.js
document.querySelector("#grille-tarifs").innerHTML = Array.from(
  { length: 12 },
  (_, i) => {
    const min = i ? i * tarifs.trancheGo + 1 : 0;
    return (
      "<li><span>" +
      min +
      " – " +
      (i + 1) * tarifs.trancheGo +
      " Go</span><strong>" +
      formatPrice(tarifs.baseXof + i * tarifs.pasXof) +
      "</strong></li>"
    );
  },
).join("");
document.querySelector("#regle-tarifs").textContent =
  "Au-delà de " +
  12 * tarifs.trancheGo +
  " Go : + " +
  formatPrice(tarifs.pasXof) +
  " par tranche de " +
  tarifs.trancheGo +
  " Go.";
