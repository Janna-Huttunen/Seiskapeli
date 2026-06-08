import {
	peli,
	type Maa,
	type Numero,
	type Kohde,
	type Kortti,
	siivous
} from './pelisetup.svelte.ts';

export function aloita() {
	siivous(); //pelin tilaan asettaminen pelin alkuun
	const maat: Maa[] = ['hertta', 'ruutu', 'risti', 'pata'];
	const numerot: Numero[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
	//luodaan kädet ja pakka

	for (const maa of maat) {
		for (const numero of numerot) {
			peli.pakka.push({ numero, maa, image: `/${maa}-${numero}.png`, id: `${maa}-${numero}` });
		} //pakan luonti,korttien id:een antaminen ja kuvan liittäminen. avuksi renderöintiin
	}
	peli.pakka.sort(() => Math.random() - 0.5);
	//pakan jakaminen
	for (let i = 0; i < peli.pakka.length; i++) {
		const kortti = peli.pakka[i];
		if (!kortti) continue; //katotaan onko korttia olemassa typescriptin mieliksi
		if (i % 3 === 0) {
			peli.pelaajaKasi.push(kortti);
		} else if (i % 3 === 1) {
			peli.bottiYksi.push(kortti);
		} else {
			peli.bottiKaksi.push(kortti);
		}
	}
}
//hässäkkä siivoa myöhemmin
export function pelattava(kortti: Kortti): Kohde {
	if (kortti.numero === 7) {
		return `${kortti.maa}-seiska` as Kohde;
	}
	if (peli.herttaAuki && kortti.maa === 'hertta') {
		if (kortti.numero > 7) {
			if (kortti.numero === peli.poytaHerttaIso.length + 8) {
				return 'hertta-iso';
			}
		} else if (kortti.numero === 7 - peli.poytaHerttaPie.length - 1) {
			return 'hertta-pieni';
		}
	}
	if (peli.ristiAuki && kortti.maa === 'risti') {
		if (kortti.numero > 7) {
			if (kortti.numero === peli.poytaRistiIso.length + 8) {
				return 'risti-iso';
			}
		} else if (kortti.numero === 7 - peli.poytaRistiPie.length - 1) {
			return 'risti-pieni';
		}
	}
	if (peli.pataAuki && kortti.maa === 'pata') {
		if (kortti.numero > 7) {
			if (kortti.numero === peli.poytaPataIso.length + 8) {
				return 'pata-iso';
			}
		} else if (kortti.numero === 7 - peli.poytaPataPie.length - 1) {
			return 'pata-pieni';
		}
	}
	if (peli.ruutuAuki && kortti.maa === 'ruutu') {
		if (kortti.numero > 7) {
			if (kortti.numero === peli.poytaRuutuIso.length + 8) {
				return 'ruutu-iso';
			}
		} else if (kortti.numero === 7 - peli.poytaRuutuPie.length - 1) {
			return 'ruutu-pieni';
		}
	}

	return null;
}

export function pelaaKortti(kortti: Kortti, kasi: Kortti[]) {
	const kohde = pelattava(kortti);
	if (kohde !== null) {
		//katsotaan onko kortti pelattava
		peli.kohteet[kohde].push(kortti); //pelattava palauttaa stringin jonka avulla tiedetään oikea pakka
		const sijainti = kasi.indexOf(kortti);
		if (sijainti !== -1) {
			//pelattavan kortin pitäis kyllä olla olemassa mut katsotaan silti
			kasi.splice(sijainti, 1); //poistetaan kortti kädestä
		}
	}
	if (kortti.numero === 7) {
		//katsotaan onko 7 auki
		if (kortti.maa === 'hertta') peli.herttaAuki = true;
		if (kortti.maa === 'risti') peli.ristiAuki = true;
		if (kortti.maa === 'pata') peli.pataAuki = true;
		if (kortti.maa === 'ruutu') peli.ruutuAuki = true;
	}
	if (kasi.length === 0) {
		//katsotaan voittoehto
		peli.wincon = true;
	}
	peli.vuoro = false; //päättää vuoron
}

export function otaKortti(oma: Kortti[], otettava: Kortti[]) {
	//ottaa käden viimeisimmän kortin botilta ja antaa omaan käteen
	const otettu = otettava.pop();
	console.log(otettu);
	if (otettu !== undefined) {
		oma.push(otettu);
	}
	if (otettava.length === 0) {
		peli.wincon = true;
	}
	peli.vuoro = false; //päättää vuoron
}
//käy käden läpi ja palauttaa true jos on ehdon täyttävä alkio
export function PitaakoNostaa(kasi: Kortti[]): boolean {
	return kasi.some((kortti) => pelattava(kortti) !== null);
}
// katsotaan onko pelattavia kortteja
export function bottiVuoro(): void {
	//find palauttaa kädestä ekan kortin josta pelattava ei palauta nullia
	if (PitaakoNostaa(peli.bottiYksi) === true) {
		const pelaa = peli.bottiYksi.find((kortti) => pelattava(kortti) !== null);
		if (pelaa) {
			pelaaKortti(pelaa, peli.bottiYksi);
		}
	} else {
		// jos ei niin nostetaan
		otaKortti(peli.bottiYksi, peli.pelaajaKasi);
	}
	if (peli.wincon) {
		// katsotaan voittaako botti 1, Jolla estetään samanaikainen voitto case molemmilta boteilta
		return;
	}
	if (PitaakoNostaa(peli.bottiKaksi) === true) {
		const pelaa = peli.bottiKaksi.find((kortti) => pelattava(kortti) !== null);
		if (pelaa) {
			pelaaKortti(pelaa, peli.bottiKaksi);
		}
	} else {
		otaKortti(peli.bottiKaksi, peli.bottiYksi);
	}

	peli.vuoro = true;
}
export function voitto(): string {
	//voittajan katsominen
	if (peli.pelaajaKasi.length === 0) {
		return `Voitit pelin ${peli.nimi} !`;
	}
	if (peli.bottiYksi.length === 0) {
		return 'Peppi voitti pelin! ';
	} else return 'Heimo voitti pelin!';
}
