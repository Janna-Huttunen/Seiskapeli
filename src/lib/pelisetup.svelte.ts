export const peli = $state({
	pelaajaKasi: [] as Kortti[],
	bottiYksi: [] as Kortti[],
	bottiKaksi: [] as Kortti[],
	poytaHerttaSeiska: [] as Kortti[],
	poytaHerttaIso: [] as Kortti[],
	poytaHerttaPie: [] as Kortti[],

	poytaPataSeiska: [] as Kortti[],
	poytaPataIso: [] as Kortti[],
	poytaPataPie: [] as Kortti[],

	poytaRuutuSeiska: [] as Kortti[],
	poytaRuutuIso: [] as Kortti[],
	poytaRuutuPie: [] as Kortti[],

	poytaRistiSeiska: [] as Kortti[],
	poytaRistiIso: [] as Kortti[],
	poytaRistiPie: [] as Kortti[],

	pakka: [] as Kortti[],
	wincon: false,
	vuoro: true,
	herttaAuki: false,
	ristiAuki: false, //onko seiska pelattu
	pataAuki: false,
	ruutuAuki: false,
	alkuRuutu: true,
	nimi: 'Nimetön pelaaja',
	get kohteet() {
		//sanakirja pelaa funktiolle. getin avulla pysytään synkassa taulukoiden kanssa
		return {
			'hertta-seiska': this.poytaHerttaSeiska,
			'hertta-iso': this.poytaHerttaIso,
			'hertta-pieni': this.poytaHerttaPie,
			'risti-seiska': this.poytaRistiSeiska,
			'risti-iso': this.poytaRistiIso,
			'risti-pieni': this.poytaRistiPie,
			'pata-seiska': this.poytaPataSeiska,
			'pata-iso': this.poytaPataIso,
			'pata-pieni': this.poytaPataPie,
			'ruutu-seiska': this.poytaRuutuSeiska,
			'ruutu-iso': this.poytaRuutuIso,
			'ruutu-pieni': this.poytaRuutuPie
		} as const;
	}
});
export type Maa = 'hertta' | 'ruutu' | 'risti' | 'pata';

export type Numero = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

export type Kortti = {
	maa: Maa;
	numero: Numero;
	image: string;
	id: string;
};
export type Kohde =
	| 'hertta-seiska'
	| 'hertta-iso'
	| 'hertta-pieni'
	| 'risti-seiska'
	| 'risti-iso'
	| 'risti-pieni'
	| 'pata-seiska'
	| 'pata-iso'
	| 'pata-pieni'
	| 'ruutu-seiska'
	| 'ruutu-iso'
	| 'ruutu-pieni'
	| null; //kohde pelattava funktiolle

export function siivous() {
	//pelin tilaan relevanttien muuttujien asettaminen alkuun
	peli.pakka = [];
	peli.pelaajaKasi = [];
	peli.bottiYksi = [];
	peli.bottiKaksi = [];
	peli.vuoro = true;
	peli.wincon = false;

	peli.poytaHerttaIso = [];
	peli.poytaPataIso = [];
	peli.poytaRuutuIso = [];
	peli.poytaRistiIso = [];

	peli.poytaHerttaPie = [];
	peli.poytaPataPie = [];
	peli.poytaRuutuPie = [];
	peli.poytaRistiPie = [];

	peli.poytaHerttaSeiska = [];
	peli.poytaPataSeiska = [];
	peli.poytaRuutuSeiska = [];
	peli.poytaRistiSeiska = [];
}
