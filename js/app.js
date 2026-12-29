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
/* Optional remote artwork: removed on failure so the typographic fallback underneath stays visible. */
function coverImg(g, alt) {
  return g.coverUrl
    ? `<img src="${esc(g.coverUrl)}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`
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
  return `<section class="section" aria-labelledby="s-video"><div><h3 id="s-video">Vidéos</h3></div><div>${note}<div class="videos">${renderVideo(v.trailer, "Bande-annonce", g.title)}${renderVideo(v.gameplay, "Gameplay", g.title)}</div></div></section>`;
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
            `<button class="row" type="button" id="jeu-${esc(g.slug)}" data-id="${g.id}" data-group="${esc(g.category)}" data-game="g${g.id}" aria-current="${g.id === selectedId}"><span class="thumb" aria-hidden="true">${esc(initials(g.title))}${coverImg(g, "")}<img class="pc-watermark" src="pc-gaming-emblem.png" alt="" aria-hidden="true"></span><span><span class="row-heading"><span class="row-title">${esc(g.title)}</span>${prix(g) ? `<span class="row-price">${esc(formatPrice(prix(g)))}</span>` : ""}</span><span class="row-meta">${esc(g.release.split(" (")[0])} · ${esc(g.publisher)}</span></span></button>`,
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
      ["definitive", "definitive"],
      ["complete", "complete"],
      ["legacy", "legacy"],
    ].find(([m]) => t.includes(m))?.[1] || "standard"
  );
}
function renderDetail(g) {
  if (!g) return;
  const label = groupLabels[g.category] || g.category;
  const type = g.item_type === "patch" ? "Patch de contenu" : "Jeu";
  const [rel, relNote] = splitRelease(g.release);
  const hasRec = !!g.recommended_requirements;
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
    const card = (cls, title, html) =>
      '<section class="g-card ' +
      cls +
      '"><h3>' +
      title +
      "</h3>" +
      html +
      "</section>";
    const items = /^Standard/.test(e.offered || "") ? [] : e.included || [];
    const hero = `<header class="sheet-head g-hero enter" id="fiche-${esc(g.slug)}" data-group="${esc(g.category)}" data-game="g${g.id}" data-edition="${editionKey(e.offered)}"><div class="cover"><span aria-hidden="true">${esc(initials(g.title))}</span>${g.coverUrl ? `<img id="game-cover" src="${esc(g.coverUrl)}" data-fallback="${esc(g.coverFallbackUrl)}" alt="Jaquette de ${esc(g.title)}" referrerpolicy="no-referrer">` : ""}</div><div class="g-id"><p class="g-kicker">${esc(groupLabels[g.category] || g.category)}${g.age ? " · PEGI " + g.age : ""}</p><h2>${esc(g.title)}</h2><p class="g-edition">${esc(e.offered)}${gb ? " · " + gb + " Go installés" : ""}</p><p class="g-price">${prix(g) ? esc(formatPrice(prix(g))) : "Gratuit"}</p><div class="head-actions">${renderContact(g)}${g.officialUrl ? `<a class="official" href="${esc(g.officialUrl)}" target="_blank" rel="noopener noreferrer">Site officiel</a>` : ""}</div><span class="sr" id="cover-status" aria-live="polite"></span></div></header>`;
    const video = videoSection(g);
    return (
      hero +
      '<div class="g-grid enter">' +
      factTiles(g) +
      listCard(card, "Points forts", g.highlights, "g-half") +
      card(
        "g-half",
        "Jouer",
        dl([
          ["Modes", g.play_modes],
          ["Manettes compatibles", g.manettes?.join(", ")],
        ]),
      ) +
      card(
        "g-half",
        "Fiche technique",
        dl([
          ["Genre", g.genre],
          ["Sortie", splitRelease(g.release)[0]],
          ["Studio", g.developer],
          ["Éditeur", g.publisher],
          ["Série", g.serie],
          ["Personnages", g.heros],
          ["Taille", g.tailleGo && g.tailleGo + " Go"],
        ]),
      ) +
      (g.langues_interface || g.content || g.age
        ? card(
            "g-half",
            "Langues et âge",
            dl([
              ["Interface et textes", g.langues_interface],
              ["Voix", g.langues_voix],
              ["Âge", g.age && "PEGI " + g.age],
              ["Contenu sensible", g.content],
            ]),
          )
        : "") +
      card(
        "g-wide",
        "Histoire",
        '<details class="story"><summary>Afficher le synopsis</summary><p class="story-text">' +
          esc(g.synopsis) +
          "</p></details>",
      ) +
      card("g-wide g-time", "Durée de jeu", renderTimes(g.play_time)) +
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
        '<div class="specs"><div class="spec"><h4>Minimum</h4>' +
          renderReq(g.minimum_requirements, g.tailleGo) +
          "</div>" +
          (g.recommended_requirements
            ? '<div class="spec rec"><h4>Recommandée</h4>' +
              renderReq(g.recommended_requirements, g.tailleGo) +
              "</div>"
            : "") +
          "</div>",
      ) +
      (video ? '<div class="g-wide">' + video + "</div>" : "") +
      (full ? '<div class="g-wide">' + renderReferences(g) + "</div>" : "") +
      "</div>"
    );
  })();
  const image = $("#game-cover");
  const head = $(".sheet-head");
  const status = $("#cover-status");
  if (image) {
    image.addEventListener(
      "load",
      () => {
        status.textContent = `Jaquette officielle · ${g.coverProvider}`;
      },
      { once: true },
    );
    image.addEventListener("error", () => {
      if (image.dataset.fallback && !image.dataset.fallbackTried) {
        image.dataset.fallbackTried = "true";
        image.src = image.dataset.fallback;
        return;
      }
      image.remove();
      status.textContent = navigator.onLine
        ? "Image indisponible · visuel de secours"
        : "Hors connexion · visuel de secours";
    });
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
