(() => {
    if (!document.querySelector(".w-hero")) return;
    const el = (tag, cls, html) =>
        Object.assign(document.createElement(tag), {
            className: cls,
            innerHTML: html,
        });

    // 1. Jeux à la une
    const picks = infos.une
        .map((s) => games.find((g) => g.slug === s))
        .filter(Boolean);
    const list = picks.length ? picks : games.slice(0, 4);
    const une = el("section", "une", "<h2>À la une</h2><div></div>");
    list.forEach((g) => {
        const b = el(
            "button",
            "une-card",
            `<img src="${esc(coverUrl(g) || "")}" alt="" loading="lazy" onerror="this.remove()"><span><b>${esc(g.title)}</b>${prix(g) ? esc(formatPrice(prix(g))) : "Gratuit"}</span>`,
        );
        b.type = "button";
        b.onclick = () => {
            document.querySelector("#enter-catalogue").click();
            setTimeout(() => document.getElementById("jeu-" + g.slug)?.click(), 50);
        };
        une.lastChild.append(b);
    });
    document.querySelector(".w-hero")?.after(une);

    // 3 et 4. Confiance et contact
    const tmp = el("div", "", renderContact(games[0]));
    const wa = "https://wa.me/2290145740816",
        tg = tmp
            .querySelector('a[href*="t.me"]')
            ?.getAttribute("href")
            ?.split("?")[0];
    const steps = [
        [
            "Choisis",
            "Parcours le catalogue et compare la configuration avec ton PC.",
        ],
        ["Écris-nous", "Envoie le nom du jeu par WhatsApp ou Telegram."],
        ["Paiement", infos.paiement],
        ["Livraison", infos.livraison],
        ["Délai", infos.delai],
        ["Installation", infos.installation],
    ].filter(([, v]) => v);
    const faq = [
        [
            "Comment le prix est-il calculé ?",
            "Selon la taille du jeu : la grille « Nos tarifs » donne le montant de chaque tranche.",
        ],
        [
            "Mon PC peut-il lancer le jeu ?",
            "Compare-le à la configuration indiquée sur la fiche, ou envoie-nous ses caractéristiques.",
        ],
        ["Comment commander ?", "Avec le bouton WhatsApp ou Telegram de la fiche."],
    ];
    const aide = el(
        "section",
        "aide",
        `<h2>Comment ça marche</h2><ol>${steps.map(([k, v]) => `<li><b>${k}</b>${esc(v)}</li>`).join("")}</ol><h2>Questions fréquentes</h2>${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}`,
    );
    const foot = document.querySelector(".foot");
    foot.before(aide);
    foot.prepend(
        el(
            "p",
            "foot-contact",
            `<a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>${tg ? `<a href="${esc(tg)}" target="_blank" rel="noopener">Telegram</a>` : ""}<span>${esc([infos.ville, infos.horaires].filter(Boolean).join(" · "))}</span>`,
        ),
    );

    // 2. Galerie avec agrandissement
    const zoom = document.body.appendChild(
        el(
            "dialog",
            "zoom",
            '<img alt="Capture agrandie"><form method="dialog"><button>Fermer</button></form>',
        ),
    );
    zoom.onclick = (e) => {
        if (e.target === zoom) zoom.close();
    };
    function gallery() {
        const grid = document.querySelector("#detail .g-grid"),
            hero = document.querySelector("#detail .g-hero");
        const shots = hero && captures[hero.id.replace("fiche-", "")];
        if (!grid || !shots?.length || grid.querySelector(".shots")) return;
        const s = el(
            "section",
            "g-card g-wide",
            '<h3>Captures d’écran</h3><div class="shots"></div>',
        );
        shots.forEach((src, n) => {
            const b = el(
                "button",
                "shot",
                `<img src="${esc(src)}" alt="Capture ${n + 1}" loading="lazy">`,
            );
            b.type = "button";
            b.onclick = () => {
                zoom.querySelector("img").src = src;
                zoom.showModal();
            };
            s.lastChild.append(b);
        });
        grid.append(s);
    }
    new MutationObserver(gallery).observe(document.querySelector("#detail"), {
        childList: true,
    });
    gallery();
})();

// Filigrane : l'édition en diagonale sur la fiche technique
(() => {
    const detail = document.querySelector("#detail");
    const fit = new ResizeObserver((entries) =>
        entries.forEach(({ target: card }) => {
            const mark = card.querySelector(".watermark"),
                w = card.clientWidth,
                h = card.clientHeight;
            if (!mark) return;
            const diag = Math.hypot(w, h);
            mark.style.fontSize = "100px";
            mark.style.fontSize =
                Math.min(
                    (100 * diag * 0.72) / mark.offsetWidth,
                    Math.min(w, h) * 0.28,
                ) + "px";
            mark.style.transform = `translate(-50%,-50%) rotate(${-Math.atan2(h, w)}rad)`;
        }),
    );
    function watermark() {
        fit.disconnect();
        const hero = detail.querySelector(".g-hero");
        const card = [...detail.querySelectorAll(".g-card")].find((c) =>
            /fiche technique/i.test(c.querySelector("h3")?.textContent),
        );
        const game = hero && games.find((g) => "fiche-" + g.slug === hero.id);
        if (!card || !game?.edition?.offered) return;
        if (card.querySelector(".watermark")) {
            fit.observe(card);
            return;
        } // déjà fait
        card.classList.add("has-mark");
        card.querySelector("h3").after(
            Object.assign(document.createElement("p"), {
                className: "tech-title",
                textContent: game.title,
            }),
        );
        card.prepend(
            Object.assign(document.createElement("span"), {
                className: "watermark",
                textContent: game.edition.offered,
                ariaHidden: "true",
            }),
        );
        fit.observe(card);
    }
    new MutationObserver(watermark).observe(detail, { childList: true });
    watermark();
})();
