const homeCount = document.querySelector("#home-game-count");
const featuredRoot = document.querySelector("#home-featured");
const categoriesRoot = document.querySelector("#home-categories");

if (homeCount) homeCount.textContent = games.length;

const featuredGames = (infos.une || [])
	.map((slug) => games.find((game) => game.slug === slug))
	.filter(Boolean);
const featuredPrice = (game) => {
	if (game.gratuit) return "Gratuit";
	if (!game.tailleGo) return "Gratuit";
	const amount = tarifs.baseXof + tarifs.pasXof * (Math.ceil(game.tailleGo / tarifs.trancheGo) - 1);
	return `${new Intl.NumberFormat("fr-FR").format(amount).replace(/[\u202f\u00a0]/g, " ")} XOF`;
};

featuredRoot.innerHTML = featuredGames
	.map((game) => {
		const cover = game.coverUrl || game.coverFallbackUrl || "";
		return `<a class="une-card" href="jeu.html?slug=${encodeURIComponent(game.slug)}"><img src="${cover}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${game.coverFallbackUrl || ""}'"><span><b>${game.title}</b>${featuredPrice(game)}</span></a>`;
	})
	.join("");

const categories = [...new Set(games.map((game) => game.category))].sort((a, b) =>
	a.localeCompare(b, "fr"),
);
categoriesRoot.innerHTML = categories
	.map(
		(category) =>
			`<a href="catalogue.html?categorie=${encodeURIComponent(category)}">${category}</a>`,
	)
	.join("");
