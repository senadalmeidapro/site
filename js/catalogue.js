const searchInput = document.querySelector("#catalogue-search");
const categorySelect = document.querySelector("#catalogue-category");
const countLabel = document.querySelector("#catalogue-count");
const results = document.querySelector("#catalogue-results");

const categories = [...new Set(games.map((game) => game.category))].sort((a, b) =>
	a.localeCompare(b, "fr"),
);
categories.forEach((category) => {
	const option = document.createElement("option");
	option.value = category;
	option.textContent = category;
	categorySelect.append(option);
});

const initialCategory = new URLSearchParams(location.search).get("categorie");
if (initialCategory && categories.includes(initialCategory))
	categorySelect.value = initialCategory;

function normalize(text) {
	return String(text || "")
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLocaleLowerCase("fr");
}

function renderCatalogue() {
	const query = normalize(searchInput.value.trim());
	const category = categorySelect.value;
	const filtered = games.filter((game) => {
		const searchable = normalize(
			[game.title, game.developer, game.publisher, game.genre, game.category].join(" "),
		);
		return (!category || game.category === category) && (!query || searchable.includes(query));
	});

	countLabel.textContent = `${filtered.length} jeu${filtered.length === 1 ? "" : "x"}`;
	results.innerHTML = filtered.length
		? filtered
			.map((game) => {
				const cover = game.coverUrl || game.coverFallbackUrl || "";
				return `<a class="catalogue-card" href="jeu.html?slug=${encodeURIComponent(game.slug)}"><img src="${cover}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${game.coverFallbackUrl || ""}'"><span><strong>${game.title}</strong><small>${game.edition?.offered || "Standard Edition"}</small></span></a>`;
			})
			.join("")
		: '<p class="empty-results">Aucun jeu ne correspond à ta recherche.</p>';
}

searchInput.addEventListener("input", renderCatalogue);
categorySelect.addEventListener("change", renderCatalogue);
renderCatalogue();
