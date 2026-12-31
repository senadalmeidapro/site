const detailRoot = document.querySelector("#detail");
const routeSlug = new URLSearchParams(location.search).get("slug") ||
	decodeURIComponent(location.pathname.split("/").filter(Boolean).at(-1) || "");
const selectedGame = games.find((game) => game.slug === routeSlug);

if (!selectedGame) {
	detailRoot.innerHTML = '<div class="error-card"><h2>Jeu introuvable</h2><p>Choisis un jeu dans le catalogue pour ouvrir sa fiche.</p><a class="page-cta" href="catalogue.html">Retour au catalogue</a></div>';
	detailRoot.setAttribute("aria-busy", "false");
} else {
	document.title = `${selectedGame.title} · Fiche de jeu · OrdiGame`;
	document.querySelector('meta[name="description"]').content = selectedGame.synopsis || `Découvre la fiche de ${selectedGame.title} sur OrdiGame.`;
	document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${selectedGame.title} · OrdiGame`);
	document.querySelector('meta[property="og:image"]')?.setAttribute("content", new URL(selectedGame.ogImageUrl || selectedGame.coverUrl, document.baseURI).href);
	renderGameDetail(selectedGame);
}
