// Carte PNG 1080x1350 d'un jeu : téléchargement et partage
(() => {
	const W = 1080,
		H = 1350,
		F = '"Space Grotesk",system-ui,sans-serif';
	// Bandeau vif par édition
	const BANDE = {
		standard: ["#6f8cff", "#3550c8", "#fff"],
		gold: ["#ffe58a", "#d99a0b", "#201600"],
		ultimate: ["#ff3b5c", "#b30d32", "#fff"],
		definitive: ["#2fd18f", "#0d9963", "#00210f"],
		complete: ["#35c6e8", "#0b86aa", "#00212b"],
		goty: ["#ff9d3c", "#e05f08", "#241000"],
		celebration: ["#c56cf0", "#8a25b5", "#fff"],
		legacy: ["#eef2f6", "#aab4c0", "#11161d"],
	};
	// Police du titre par série
	const POLICES = [
		[/assassin|tomb raider/i, "Cinzel", 700],
		[/grand theft/i, "Anton", 400],
		[/call of duty/i, "Black Ops One", 400],
		[/watch.dogs/i, "Share Tech Mono", 400],
		[/hollow knight/i, "IM Fell English", 400],
		[/red dead/i, "Rye", 400],
		[/naruto/i, "Permanent Marker", 400],
	];
	const police = (g) => POLICES.find(([r]) => r.test(g.title));
	const link = Object.assign(document.createElement("link"), {
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Anton&family=Black+Ops+One&family=Cinzel:wght@700&family=IM+Fell+English&family=Permanent+Marker&family=Rye&family=Share+Tech+Mono&display=swap",
	});
	const styles = new Promise((ok) => (link.onload = link.onerror = ok));
	document.head.append(link);
	// Icônes officielles (Simple Icons, CC0) : WhatsApp, Telegram
	const ICONES = [
		"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
		"M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
	];
	const load = (src) =>
		new Promise((ok) => {
			const i = new Image();
			i.crossOrigin = "anonymous";
			i.onload = () => ok(i);
			i.onerror = () => ok(null);
			i.src = src || "";
		});
	const cover = (c, i, x, y, w, h) => {
		const s = Math.max(w / i.width, h / i.height);
		c.drawImage(
			i,
			(w / s - i.width) / -2,
			(h / s - i.height) / -2,
			w / s,
			h / s,
			x,
			y,
			w,
			h,
		);
	};
	function lines(c, text, max) {
		const out = [""];
		text.split(" ").forEach((w) => {
			const t = (out.at(-1) + " " + w).trim();
			if (c.measureText(t).width > max && out.at(-1)) out.push(w);
			else out[out.length - 1] = t;
		});
		return out;
	}

	function draw(g, img, logo) {
		const cv = Object.assign(document.createElement("canvas"), {
			width: W,
			height: H,
		}),
			c = cv.getContext("2d");
		const bg = c.createLinearGradient(0, 0, W, H);
		bg.addColorStop(0, "#181818");
		bg.addColorStop(1, "#080808");
		c.fillStyle = bg;
		c.fillRect(0, 0, W, H);
		if (img) {
			c.save();
			c.globalAlpha = 0.5;
			c.filter = "blur(12px)";
			cover(c, img, -30, -30, W + 60, H + 60);
			c.restore();
		}
		const shade = c.createLinearGradient(0, H * 0.35, 0, H);
		shade.addColorStop(0, "#0000");
		shade.addColorStop(1, "#000c");
		c.fillStyle = shade;
		c.fillRect(0, 0, W, H);
		c.fillStyle = "#fff";
		c.font = `700 46px ${F}`;
		if (logo) c.drawImage(logo, 64, 44, 330, 72);
		c.fillStyle = "#fff";
		c.textAlign = "right";
		c.font = `400 30px ${F}`;
		c.fillText("Jeux PC · Cotonou", W - 64, 92);
		c.textAlign = "left";
		const ih = img ? Math.min(470, (952 * img.height) / img.width) : 445;
		c.save();
		c.beginPath();
		c.roundRect(64, 140, 952, ih, 28);
		c.clip();
		if (img) cover(c, img, 64, 140, 952, ih);
		else {
			c.fillStyle = "#ffffff18";
			c.fillRect(64, 140, 952, ih);
			c.fillStyle = "#fff";
			c.font = `700 180px ${F}`;
			c.textAlign = "center";
			c.fillText(initials(g.title), W / 2, 425);
		}
		c.restore();
		c.textAlign = "left";
		const cle = editionKey(g.edition?.offered),
			bande = BANDE[cle] || BANDE.standard,
			nom = (g.edition?.offered || "Standard Edition").toUpperCase();
		const bas = 140 + ih;
		{
			const grad = c.createLinearGradient(64, 0, 1016, 0);
			grad.addColorStop(0, bande[0]);
			grad.addColorStop(1, bande[1]);
			c.fillStyle = grad;
			c.beginPath();
			c.roundRect(64, bas + 20, 952, 80, 16);
			c.fill();
			c.fillStyle = bande[2];
			c.textAlign = "center";
			let t = 44;
			c.font = `700 ${t}px ${F}`;
			while (c.measureText(nom).width > 900 && t > 28)
				c.font = `700 ${(t -= 2)}px ${F}`;
			c.fillText(nom, W / 2, bas + 60 + t * 0.35);
			c.textAlign = "left";
		}
		c.fillStyle = "#fff";
		let y = bas + 185,
			size = 70;
		const [, famille, poids] = police(g) || [];
		const fonte = (px) =>
			famille ? `${poids} ${px}px "${famille}",${F}` : `700 ${px}px ${F}`;
		c.font = fonte(size);
		while (lines(c, g.title, 952).length > 2 && size > 42)
			c.font = fonte((size -= 4));
		lines(c, g.title, 952).forEach((l) => {
			c.fillText(l, 64, y);
			y += size * 1.1;
		});
		// Taille, histoire et PEGI : trois grandes cases à la couleur de l’édition
		const duree = String(g.play_time || "").split("|")[0];
		const cases = [
			["TAILLE", g.tailleGo && g.tailleGo + " Go"],
			["HISTOIRE", duree && duree + " h"],
			["PEGI", g.age && String(g.age)],
		].filter(([, v]) => v);
		const large = (952 - 16 * (cases.length - 1)) / cases.length;
		cases.forEach(([titre, valeur], n) => {
			const x = 64 + n * (large + 16),
				haut = y - 20;
			// Verre dépoli : le décor derrière la case, flouté et légèrement assombri
			c.save();
			c.beginPath();
			c.roundRect(x, haut, large, 112, 18);
			c.clip();
			c.filter = "blur(16px)";
			c.drawImage(cv, 0, 0);
			c.filter = "none";
			c.fillStyle = "#0007";
			c.fillRect(x, haut, large, 112);
			c.restore();
			c.textAlign = "center";
			c.fillStyle = "#fff";
			c.font = `700 32px ${F}`;
			c.fillText(titre, x + large / 2, haut + 42, large - 18);
			c.fillStyle = bande[0];
			let valueSize = 56;
			c.font = `700 ${valueSize}px ${F}`;
			while (c.measureText(valeur).width > large - 24 && valueSize > 38)
				c.font = `700 ${(valueSize -= 2)}px ${F}`;
			c.fillText(valeur, x + large / 2, haut + 96, large - 24);
		});
		c.textAlign = "left";
		// Prix masqué sur la carte : décommente la ligne suivante pour le réafficher.
		// c.fillStyle = "#fff"; c.font = `700 100px ${F}`; c.fillText(prix(g) ? formatPrice(prix(g)) : "Gratuit", 64, H - 340);
		c.textAlign = "center";
		c.fillStyle = "#fff";
		c.font = `700 34px ${F}`;
		// Boutons de contact : même padding réduit autour du contenu
		const PAD = 18,
			BOUTON = 58 + 2 * PAD;
		c.font = `700 40px ${F}`;
		c.textAlign = "left";
		const boutons = [
			[ICONES[0], "+229 01 45 74 08 16", "#25d366"],
			[ICONES[1], "@senadalmeida", "#229ed9"],
		].map(([icone, contact, fond]) => ({
			icone,
			contact,
			fond,
			large: PAD + 58 + 14 + c.measureText(contact).width + PAD + 6,
		}));
		let x = (W - boutons[0].large - boutons[1].large - 110) / 2;
		boutons.forEach(({ icone, contact, fond, large }) => {
			const top = H - 158;
			c.fillStyle = fond;
			c.beginPath();
			c.roundRect(x, top, large, BOUTON, BOUTON / 2);
			c.fill();
			c.fillStyle = "#fff";
			c.save();
			c.translate(x + PAD, top + PAD);
			c.scale(58 / 24, 58 / 24);
			c.fill(new Path2D(icone));
			c.restore();
			c.font = `700 40px ${F}`;
			c.fillText(contact, x + PAD + 72, top + PAD + 45);
			x += large + 110;
		});
		return cv;
	}
	function drawEdition(g, img, logo) {
		const cle = editionKey(g.edition?.offered),
			bande = BANDE[cle] || BANDE.standard,
			nom = g.edition?.offered || "Standard Edition";
		const cv = Object.assign(document.createElement("canvas"), {
			width: W,
			height: H,
		});
		const c = cv.getContext("2d");
		const bg = c.createLinearGradient(0, 0, W, H);
		bg.addColorStop(0, "#181818");
		bg.addColorStop(1, "#080808");
		c.fillStyle = bg;
		c.fillRect(0, 0, W, H);
		if (img) {
			c.save();
			c.globalAlpha = 0.5;
			c.filter = "blur(12px)";
			cover(c, img, -30, -30, W + 60, H + 60);
			c.restore();
		}
		const shade = c.createLinearGradient(0, H * 0.35, 0, H);
		shade.addColorStop(0, "#0000");
		shade.addColorStop(1, "#000c");
		c.fillStyle = shade;
		c.fillRect(0, 0, W, H);

		const duration = String(g.play_time || "").split("|");
		const sections = [
			{ title: "L’HISTOIRE", items: [g.synopsis || "Synopsis non renseigné."] },
			{
				title: "DURÉE ESTIMÉE",
				items:
					duration.length === 3
						? [
							`Histoire principale : ${duration[0]} h`,
							`Avec les contenus secondaires : ${duration[1]} h`,
							`Complétion : ${duration[2]} h`,
						]
						: [g.play_time || "Durée non renseignée"],
			},
			{
				title: `ÉDITION DE BASE · ${g.edition?.reference || "Standard Edition"}`,
				items: [`Jeu de base : ${g.title}`],
			},
			{
				title: `INCLUS DANS · ${nom}`,
				items: g.edition?.included?.length
					? g.edition.included
					: ["Jeu de base"],
			},
		];
		if (g.edition?.differences)
			sections.push({ title: "À SAVOIR", items: [g.edition.differences] });

		const pages = [[]];
		let used = 0;
		const measureFont = 34;
		const lineHeight = 58;
		c.font = `700 54px ${F}`;
		const contentStart = 110 + lines(c, g.title, 952).length * 62 + 62;
		const available = H - 100 - contentStart - 14;
		c.font = `500 ${measureFont}px ${F}`;
		const nextPage = () => {
			pages.push([]);
			used = 0;
		};
		for (const section of sections) {
			const headingHeight = 70;
			if (used + headingHeight > available && pages.at(-1).length) nextPage();
			pages.at(-1).push({ title: section.title, heading: true });
			used += headingHeight;
			for (const item of section.items) {
				const wrapped = lines(c, String(item), 820);
				for (const [index, line] of wrapped.entries()) {
					if (used + lineHeight > available && pages.at(-1).length) {
						nextPage();
					}
					pages.at(-1).push({ line, bullet: index === 0 });
					used += lineHeight;
				}
			}
		}

		return pages.map((page, pageIndex) => {
			const out = Object.assign(document.createElement("canvas"), {
				width: W,
				height: H,
			});
			const p = out.getContext("2d");
			p.drawImage(cv, 0, 0);
			p.textAlign = "right";
			p.textAlign = "left";
			p.fillStyle = "#fff";
			p.font = `700 54px ${F}`;
			const gameTitle = lines(p, g.title, 952);
			let y = 110;
			gameTitle.forEach((line) => {
				p.fillText(line, 64, y);
				y += 62;
			});
			p.fillStyle = bande[0];
			p.font = `700 30px ${F}`;
			p.fillText(nom.toUpperCase(), 64, y + 5);
			y += 62;
			const contentHeight =
				page.reduce(
					(sum, entry) => sum + (entry.heading ? 70 : lineHeight),
					0,
				) + 44;
			p.fillStyle = "#0005";
			p.beginPath();
			p.roundRect(64, y - 30, 952, contentHeight, 18);
			p.fill();
			page.forEach((entry) => {
				if (entry.heading) {
					p.fillStyle = bande[0];
					p.font = `700 32px ${F}`;
					p.fillText(entry.title, 88, y + 8);
					y += 70;
					return;
				}
				if (entry.bullet) {
					p.fillStyle = bande[0];
					p.beginPath();
					p.arc(96, y - 9, 5, 0, Math.PI * 2);
					p.fill();
				}
				p.fillStyle = "#fff";
				p.font = `500 ${measureFont}px ${F}`;
				p.fillText(entry.line, 116, y);
				y += lineHeight;
			});
			p.fillStyle = "#ffffffdc";
			p.font = `500 30px ${F}`;
			p.textAlign = "center";
			p.fillText(
				"WhatsApp  +229 01 45 74 08 16   ·   Telegram  @senadalmeida",
				W / 2,
				H - 55,
				952,
			);
			return out;
		});
	}
	const toBlob = (cv) =>
		new Promise((ok, ko) => {
			try {
				cv.toBlob((b) => (b ? ok(b) : ko()), "image/png");
			} catch (e) {
				ko(e);
			}
		});
	async function make(g, editionCard = false) {
		await styles;
		const p = police(g);
		if (p) await document.fonts.load(`${p[2]} 76px "${p[1]}"`).catch(() => { });
		await document.fonts?.ready;
		const img = await load(coverUrl(g));
		const logo = await load("assets/logo.svg");
		try {
			if (editionCard)
				return {
					blobs: await Promise.all(drawEdition(g, img, logo).map(toBlob)),
				};
			return { blob: await toBlob(draw(g, img, logo)) };
		} catch {
			if (editionCard)
				return {
					blobs: await Promise.all(drawEdition(g, null, logo).map(toBlob)),
				};
			return { blob: await toBlob(draw(g, null, logo)) };
		}
	}
	const save = (blob, name) => {
		const a = Object.assign(document.createElement("a"), {
			href: URL.createObjectURL(blob),
			download: name,
		});
		a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 2000);
	};
	const zipStore = async (files) => {
		const encoder = new TextEncoder();
		const crcTable = Array.from({ length: 256 }, (_, n) => {
			let value = n;
			for (let bit = 0; bit < 8; bit++)
				value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
			return value >>> 0;
		});
		const crc32 = (bytes) => {
			let crc = 0xffffffff;
			for (const byte of bytes)
				crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
			return (crc ^ 0xffffffff) >>> 0;
		};
		const local = [],
			central = [];
		let offset = 0;
		for (const file of files) {
			const name = encoder.encode(file.name),
				data = new Uint8Array(await file.blob.arrayBuffer()),
				crc = crc32(data);
			const header = new Uint8Array(30 + name.length),
				view = new DataView(header.buffer);
			view.setUint32(0, 0x04034b50, true);
			view.setUint16(4, 20, true);
			view.setUint16(6, 0x0800, true);
			view.setUint16(8, 0, true);
			view.setUint16(10, 0, true);
			view.setUint16(12, 0x21, true);
			view.setUint32(14, crc, true);
			view.setUint32(18, data.length, true);
			view.setUint32(22, data.length, true);
			view.setUint16(26, name.length, true);
			view.setUint16(28, 0, true);
			header.set(name, 30);
			local.push(header, data);

			const directory = new Uint8Array(46 + name.length),
				directoryView = new DataView(directory.buffer);
			directoryView.setUint32(0, 0x02014b50, true);
			directoryView.setUint16(4, 20, true);
			directoryView.setUint16(6, 20, true);
			directoryView.setUint16(8, 0x0800, true);
			directoryView.setUint16(10, 0, true);
			directoryView.setUint16(12, 0, true);
			directoryView.setUint16(14, 0x21, true);
			directoryView.setUint32(16, crc, true);
			directoryView.setUint32(20, data.length, true);
			directoryView.setUint32(24, data.length, true);
			directoryView.setUint16(28, name.length, true);
			directoryView.setUint16(30, 0, true);
			directoryView.setUint16(32, 0, true);
			directoryView.setUint16(34, 0, true);
			directoryView.setUint16(36, 0, true);
			directoryView.setUint32(38, 0, true);
			directoryView.setUint32(42, offset, true);
			directory.set(name, 46);
			central.push(directory);
			offset += header.length + data.length;
		}
		const centralSize = central.reduce((sum, part) => sum + part.length, 0);
		const end = new Uint8Array(22),
			endView = new DataView(end.buffer);
		endView.setUint32(0, 0x06054b50, true);
		endView.setUint16(4, 0, true);
		endView.setUint16(6, 0, true);
		endView.setUint16(8, files.length, true);
		endView.setUint16(10, files.length, true);
		endView.setUint32(12, centralSize, true);
		endView.setUint32(16, offset, true);
		endView.setUint16(20, 0, true);
		return new Blob([...local, ...central, end], { type: "application/zip" });
	};

	const detail = document.querySelector("#detail");
	async function coverFile(g) {
		const img = await load(coverUrl(g));
		if (!img) throw new Error("Jaquette indisponible");
		const canvas = Object.assign(document.createElement("canvas"), {
			width: 600,
			height: 900,
		});
		cover(canvas.getContext("2d"), img, 0, 0, canvas.width, canvas.height);
		return new File([await toBlob(canvas)], `${g.slug}-jaquette.png`, {
			type: "image/png",
		});
	}
	detail.addEventListener("click", async (event) => {
		const link = event.target.closest("a.contact.whatsapp, a.contact.telegram");
		if (!link || !navigator.share) return;
		const hero = detail.querySelector(".g-hero");
		const g = hero && games.find((game) => `fiche-${game.slug}` === hero.id);
		if (!g) return;
		event.preventDefault();
		try {
			const file = await coverFile(g);
			const data = { title: g.title, text: contactMessage(g), files: [file] };
			if (!navigator.canShare?.({ files: data.files })) {
				window.location.assign(link.href);
				return;
			}
			await navigator.share(data);
		} catch (error) {
			if (error?.name !== "AbortError") window.location.assign(link.href);
		}
	});
	function buttons() {
		const hero = detail.querySelector(".g-hero"),
			g = hero && games.find((x) => "fiche-" + x.slug === hero.id);
		if (!g || detail.querySelector(".carte-btn")) return;
		const box = detail.querySelector(".tech-actions");
		if (!box) return;
		hero.after(box); // rangée de boutons juste sous la jaquette
		const b = Object.assign(document.createElement("button"), {
			type: "button",
			className: "carte-btn",
			textContent: "Télécharger les cartes (.zip)",
		});
		b.onclick = async () => {
			b.disabled = true;
			b.textContent = "Préparation du ZIP…";
			try {
				const detailPages = await make(g, true);
				const totalPages = detailPages.blobs.length + 1;
				const main = await make(g);
				const files = [
					{ name: `${g.slug}-fiche-1-sur-${totalPages}.png`, blob: main.blob },
					...detailPages.blobs.map((blob, index) => ({
						name: `${g.slug}-fiche-${index + 2}-sur-${totalPages}.png`,
						blob,
					})),
				];
				save(await zipStore(files), `${g.slug}-cartes.zip`);
				b.textContent = "Télécharger les cartes (.zip)";
			} catch {
				b.textContent = "Échec, réessayer";
			}
			b.disabled = false;
		};
		box.append(b);
	}
	new MutationObserver(buttons).observe(detail, { childList: true });
	buttons();
})();
