(() => {
	const P = {
		game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M6 12h4M8 10v4M16 11h.01M18 14h.01"/>',
		book: '<path d="M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zv14"/>',
		clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
		play: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
		monitor:
			'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
		cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
		ram: '<rect x="2" y="7" width="20" height="9" rx="1"/><path d="M6 10v3M10 10v3M14 10v3M18 10v3M5 16v3M19 16v3"/>',
		gpu: '<rect x="3" y="6" width="19" height="11" rx="2"/><circle cx="14" cy="11.5" r="3"/><path d="M3 3v18M7 9v5"/>',
		disk: '<path d="M4 5h16l2 8v6H2v-6zM2 13h20M6 16h.01M10 16h.01"/>',
		globe:
			'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18"/>',
		star: '<path d="M12 3l3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L3 10l6-1z"/>',
	};
	const icon = (n) =>
		`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
	const pick = (t) =>
		[
			[/syst/i, "monitor"],
			[/process/i, "cpu"],
			[/m[ée]moire/i, "ram"],
			[/graph/i, "gpu"],
			[/stockage|taille/i, "disk"],
			[/config|directx/i, "monitor"],
			[/dur[ée]e/i, "clock"],
			[/histoire/i, "book"],
			[/vid[ée]o/i, "play"],
			[/langue|interface|voix/i, "globe"],
			[/jou|jeu|manette|mode/i, "game"],
			[/points|fiche/i, "star"],
		].find(([r]) => r.test(t))?.[1];
	const FR = {
		"Open-world action-adventure": "Action-aventure en monde ouvert",
		"Historical action-adventure": "Action-aventure historique",
		"Action-adventure": "Action-aventure",
		"2D action-adventure": "Action-aventure 2D",
		"First-person shooter": "Tir à la première personne",
		FPS: "Tir à la première personne",
		"open world": "monde ouvert",
		stealth: "infiltration",
		"third-person shooter": "tir à la troisième personne",
		"military science fiction": "science-fiction militaire",
		"science fiction": "science-fiction",
		"crime drama": "drame criminel",
		"crime satire": "satire criminelle",
		exploration: "exploration",
		survival: "survie",
		"Kart racing": "course de karts",
		"open-world racing": "course en monde ouvert",
		"party game": "jeu festif",
		hacking: "piratage informatique",
		"Football patch": "Patch football",
		"PES 2017 mod": "mod de PES 2017",
		"Arcade racing": "Course arcade",
	};
	const MONTHS =
		"January:janvier February:février March:mars April:avril May:mai June:juin July:juillet August:août September:septembre October:octobre November:novembre December:décembre"
			.split(" ")
			.map((m) => m.split(":"));
	const dates = (el) =>
		MONTHS.forEach(([en, fr]) => {
			if (el.textContent.includes(en))
				el.textContent = el.textContent.replaceAll(en, fr);
		});
	const badges = (dd) => {
		const v = dd.textContent.split(/,\s*(?![^(]*\))/);
		dd.innerHTML = "";
		v.forEach((t) => {
			const b = document.createElement("span");
			b.className = "badge";
			b.textContent = t;
			dd.append(b);
		});
	};
	const local = (src, done) => {
		const i = new Image();
		i.onload = () => done(src);
		i.src = src;
	};
	function enhance() {
		const root = document.querySelector("#detail"),
			hero = root.querySelector(".g-hero");
		if (!hero || hero.dataset.done) return;
		hero.dataset.done = "1"; // évite de traiter deux fois la même fiche
		root.querySelectorAll("h3").forEach((h) => {
			const n = pick(h.textContent);
			if (n && !h.querySelector("svg"))
				h.insertAdjacentHTML("afterbegin", icon(n));
		});
		root.querySelectorAll("dl > div").forEach((r) => {
			const dt = r.querySelector("dt"),
				dd = r.querySelector("dd");
			if (!dt || !dd) return;
			const k = dt.textContent;
			if (/manette|interface|voix/i.test(k)) badges(dd);
			if (/^genre/i.test(k))
				dd.textContent = dd.textContent
					.split(/;\s*/)
					.map((x) => FR[x] || x)
					.join(" · ");
			if (/sortie/i.test(k)) dates(dd);
			const n = pick(k);
			if (n) dt.insertAdjacentHTML("afterbegin", icon(n));
		});
		const slug = hero.id.replace("fiche-", ""),
			cover = hero.querySelector(".cover");
		local(`assets/heroes/${slug}.webp`, (src) => {
			hero.style.setProperty("--art", `url("${src}")`);
			hero.classList.add("has-art");
		});
	}
	new MutationObserver(enhance).observe(document.querySelector("#detail"), {
		childList: true,
	});
	const list = document.querySelector("#game-list"),
		meta = () => list.querySelectorAll(".row-meta").forEach(dates);
	new MutationObserver(meta).observe(list, { childList: true });
	meta();
	enhance();
})();
