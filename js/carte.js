// Carte PNG 1080x1350 d'un jeu : téléchargement et partage
(() => {
	const W = 1080,
		H = 1350,
		F = '"Space Grotesk",system-ui,sans-serif';
	const COL = {
		standard: ["#1f2a5c", "#11163a"],
		gold: ["#7a5a0c", "#3a2a04"],
		ultimate: ["#8e1535", "#3a0514"],
		definitive: ["#0f6b4c", "#042a1d"],
		complete: ["#0b6076", "#042632"],
		goty: ["#a8480f", "#401902"],
		celebration: ["#6b1f86", "#27052f"],
		legacy: ["#4a5563", "#1b1f26"],
	};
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

	function draw(g, img) {
		const cv = Object.assign(document.createElement("canvas"), {
			width: W,
			height: H,
		}),
			c = cv.getContext("2d");
		const [c1, c2] = COL[editionKey(g.edition?.offered)] || COL.standard;
		const bg = c.createLinearGradient(0, 0, W, H);
		bg.addColorStop(0, c1);
		bg.addColorStop(1, c2);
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
		c.fillText("OrdiGame", 64, 96);
		c.textAlign = "right";
		c.font = `400 28px ${F}`;
		c.fillText("Jeux PC · Cotonou", W - 64, 92);
		c.textAlign = "left";
		const ih = img ? Math.min(560, (952 * img.height) / img.width) : 445;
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
		c.fillStyle = "#fff";
		let y = 140 + ih + 100,
			size = 76;
		c.font = `700 ${size}px ${F}`;
		while (lines(c, g.title, 952).length > 2 && size > 46)
			c.font = `700 ${(size -= 4)}px ${F}`;
		lines(c, g.title, 952).forEach((l) => {
			c.fillText(l, 64, y);
			y += size * 1.1;
		});
		c.font = `700 36px ${F}`;
		c.fillStyle = "#ffffffcc";
		c.fillText(
			(g.edition?.offered || "Standard Edition").toUpperCase(),
			64,
			y + 10,
		);
		c.font = `400 30px ${F}`;
		c.fillText(
			[g.tailleGo && g.tailleGo + " Go", g.play_modes, g.age && "PEGI " + g.age]
				.filter(Boolean)
				.join("  ·  "),
			64,
			y + 66,
		);
		// Prix masqué sur la carte : décommente la ligne suivante pour le réafficher.
		// c.fillStyle = "#fff"; c.font = `700 100px ${F}`; c.fillText(prix(g) ? formatPrice(prix(g)) : "Gratuit", 64, H - 340);
		c.textAlign = "center";
		c.fillStyle = "#fff";
		c.font = `700 34px ${F}`;
		c.fillText("Commander", W / 2, H - 230);
		[
			[ICONES[0], "+229 01 45 74 08 16", "#25d366"],
			[ICONES[1], "@senadalmeida", "#229ed9"],
		].forEach(([icone, contact, fond], n) => {
			const x = 64 + n * 486,
				top = H - 190;
			c.fillStyle = fond;
			c.beginPath();
			c.roundRect(x, top, 466, 108, 54);
			c.fill();
			c.font = `700 30px ${F}`;
			c.textAlign = "left";
			const debut = x + (466 - (52 + 16 + c.measureText(contact).width)) / 2;
			c.fillStyle = "#fff";
			c.save();
			c.translate(debut, top + 28);
			c.scale(52 / 24, 52 / 24);
			c.fill(new Path2D(icone));
			c.restore();
			c.fillText(contact, debut + 68, top + 65);
		});
		return cv;
	}
	const toBlob = (cv) =>
		new Promise((ok, ko) => {
			try {
				cv.toBlob((b) => (b ? ok(b) : ko()), "image/png");
			} catch (e) {
				ko(e);
			}
		});
	async function make(g) {
		await document.fonts?.ready;
		const img = await load(coverUrl(g));
		try {
			return { blob: await toBlob(draw(g, img)), art: !!img };
		} catch {
			return { blob: await toBlob(draw(g, null)), art: false };
		} // image protégée (ouverture en file://)
	}
	const save = (blob, name) => {
		const a = Object.assign(document.createElement("a"), {
			href: URL.createObjectURL(blob),
			download: name,
		});
		a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 2000);
	};

	const detail = document.querySelector("#detail");
	function buttons() {
		const hero = detail.querySelector(".g-hero"),
			g = hero && games.find((x) => "fiche-" + x.slug === hero.id);
		if (!g || detail.querySelector(".carte-btn")) return;
		const box = detail.querySelector(".tech-actions");
		if (!box) return;
		hero.after(box); // rangée de boutons juste sous la jaquette
		const add = (label, share) => {
			const b = Object.assign(document.createElement("button"), {
				type: "button",
				className: "carte-btn",
				textContent: label,
			});
			b.onclick = async () => {
				b.disabled = true;
				b.textContent = "Préparation…";
				try {
					const { blob } = await make(g),
						name = g.slug + ".png",
						file = new File([blob], name, { type: "image/png" });
					if (share && navigator.canShare?.({ files: [file] }))
						await navigator.share({ files: [file], title: g.title });
					else save(blob, name);
					b.textContent = label;
				} catch (e) {
					b.textContent = e?.name === "AbortError" ? label : "Échec, réessayer";
				}
				b.disabled = false;
			};
			box.append(b);
		};
		add("Obtenir la carte", false);
		if (navigator.canShare) add("Partager", true);
	}
	new MutationObserver(buttons).observe(detail, { childList: true });
	buttons();
})();
