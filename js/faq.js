const priceList = document.querySelector("#grille-tarifs");
const priceRule = document.querySelector("#regle-tarifs");
const formatXof = (value) =>
	`${new Intl.NumberFormat("fr-FR").format(value).replace(/[\u202f\u00a0]/g, " ")} XOF`;

priceList.innerHTML = Array.from({ length: 12 }, (_, index) => {
	const minimum = index ? index * tarifs.trancheGo + 1 : 0;
	const maximum = (index + 1) * tarifs.trancheGo;
	const amount = tarifs.baseXof + index * tarifs.pasXof;
	return `<li><span>${minimum} – ${maximum} Go</span><strong>${formatXof(amount)}</strong></li>`;
}).join("");
priceRule.textContent = `Au-delà de ${12 * tarifs.trancheGo} Go : + ${formatXof(tarifs.pasXof)} par tranche de ${tarifs.trancheGo} Go.`;
