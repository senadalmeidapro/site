const games = require("../data/jeux.js");

const escapeHtml = (value) =>
	String(value ?? "").replace(
		/[&<>"']/g,
		(char) =>
			({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
			char
			],
	);

module.exports = (req, res) => {
	const slug = String(req.query.slug || "");
	const game = games.find((entry) => entry.slug === slug);
	if (!game) {
		res.statusCode = 404;
		res.setHeader("Content-Type", "text/plain; charset=utf-8");
		res.end("Jeu introuvable");
		return;
	}

	const protocol = String(req.headers["x-forwarded-proto"] || "https").split(
		",",
	)[0];
	const origin = `${protocol}://${req.headers.host}`;
	const shareUrl = `${origin}/partage/${encodeURIComponent(game.slug)}`;
	const gameUrl = `${origin}/#jeu-${encodeURIComponent(game.slug)}`;
	const imageValue =
		game.ogImageUrl || game.coverUrl || game.coverFallbackUrl || game.coverUrls?.[0] || "";
	const image = /^https?:\/\//i.test(imageValue)
		? imageValue
		: new URL(imageValue, `${origin}/`).href;
	const imageType = /\.webp(?:$|\?)/i.test(image) ? "image/webp" : "image/jpeg";
	const description = String(
		game.synopsis || `Découvre ${game.title} dans le catalogue OrdiGame.`,
	).slice(0, 260);

	res.setHeader("Content-Type", "text/html; charset=utf-8");
	res.setHeader(
		"Cache-Control",
		"public, s-maxage=3600, stale-while-revalidate=86400",
	);
	res.end(`<!doctype html>
<html lang="fr">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width,initial-scale=1">
	<title>${escapeHtml(game.title)} · OrdiGame</title>
	<meta name="description" content="${escapeHtml(description)}">
	<meta property="og:type" content="website">
	<meta property="og:url" content="${escapeHtml(shareUrl)}">
	<meta property="og:title" content="${escapeHtml(game.title)} · OrdiGame">
	<meta property="og:description" content="${escapeHtml(description)}">
	<meta property="og:image" content="${escapeHtml(image)}">
	<meta property="og:image:type" content="${imageType}">
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta property="og:image:alt" content="Jaquette de ${escapeHtml(game.title)}">
	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:image" content="${escapeHtml(image)}">
</head>
<body>
	<main>
		<img src="${escapeHtml(image)}" alt="Jaquette de ${escapeHtml(game.title)}" style="display:block;width:min(100%,420px);height:auto;margin:2rem auto;border-radius:18px">
		<h1>${escapeHtml(game.title)}</h1>
		<p>${escapeHtml(description)}</p>
		<p><a href="${escapeHtml(gameUrl)}">Ouvrir la fiche du jeu</a></p>
	</main>
</body>
</html>`);
};
