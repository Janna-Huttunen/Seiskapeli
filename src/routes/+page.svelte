<script lang="ts">
	import './app.css';
	import { peli } from '$lib/pelisetup.svelte';
	import {
		aloita,
		bottiVuoro,
		otaKortti,
		pelaaKortti,
		PitaakoNostaa,
		pelattava,
		voitto
	} from '$lib/pelaamis';
	import Rivit from '$lib/rivit.svelte';
	import Modal from '$lib/Modal.svelte';
	import Saannot from '$lib/saannot.svelte';
	let ohjeet = $state(false);
	import Koira from '$lib/koira.svelte';
</script>

<div class="container">
	<Koira class="Oikea" />
	<Koira class="Vasen" />
	{#if peli.alkuRuutu}
		<Modal>
			<header class="alku">Seiska peli</header>
			<footer class="alku">Voitat pelin jos saat kätesi tyhjäksi</footer>
			<input class="alkuinput" type="text" bind:value={peli.nimi} />
			<button
				class="alkuNappi"
				onclick={() => {
					aloita();
					peli.alkuRuutu = false;
				}}
			>
				Aloita peli</button
			>
		</Modal>
	{/if}
	{#if peli.wincon}
		<Modal>
			<header class="alku">PELI OHI</header>
			<footer class="alku">{voitto()}</footer>
			<button
				class="alkuNappi"
				onclick={() => {
					aloita();
				}}
			>
				Aloita uusi Peli?</button
			>
		</Modal>
	{/if}

	<div class="poyta">
		<Rivit iso={peli.poytaHerttaIso} seiska={peli.poytaHerttaSeiska} pie={peli.poytaHerttaPie} />

		<Rivit iso={peli.poytaPataIso} seiska={peli.poytaPataSeiska} pie={peli.poytaPataPie} />
		<Rivit iso={peli.poytaRuutuIso} seiska={peli.poytaRuutuSeiska} pie={peli.poytaRuutuPie} />
		<Rivit iso={peli.poytaRistiIso} seiska={peli.poytaRistiSeiska} pie={peli.poytaRistiPie} />
	</div>
	<!-- ei pelata korttia jos se ei ole pelattavissa (vuoro ei vaihdu)-->
	<div class="kasiKortti">
		<h2>{peli.nimi}</h2>

		<p><strong>Kortteja {peli.pelaajaKasi.length}</strong></p>
	</div>
	<button
		class="nappi"
		disabled={PitaakoNostaa(peli.pelaajaKasi) || !peli.vuoro}
		onclick={() => {
			otaKortti(peli.pelaajaKasi, peli.bottiKaksi);
		}}>Nosta</button
	>
	<button class="nappi" disabled={peli.vuoro} onclick={() => bottiVuoro()}>Päätä vuoro </button>

	<div class="kasi">
		{#each peli.pelaajaKasi as kortti (kortti.id)}
			<button
				class="kortti"
				disabled={!peli.vuoro}
				onclick={() => {
					if (pelattava(kortti) !== null) {
						pelaaKortti(kortti, peli.pelaajaKasi);
					}
				}}
			>
				<img class="kortti" src={kortti.image} alt="kortti" />
			</button>
		{/each}
	</div>
	<div class="bottiyksi">
		<h3>Heimo</h3>

		<p><strong>Kortteja {peli.bottiYksi.length}</strong></p>
		{#each peli.bottiYksi as kortti (kortti.id)}
			<img class="bottikortti" src="/taka.png" alt="kortti" />
		{/each}
	</div>
	<div class="bottikaksi">
		<h3>Peppi</h3>
		<p><strong>Kortteja {peli.bottiKaksi.length}</strong></p>
		{#each peli.bottiYksi as kortti (kortti.id)}
			<img class="bottikortti" src="/takaValko.png" alt="kortti" />
		{/each}
	</div>

	<button class="ohje" onclick={() => (ohjeet = true)}> ? </button>
	{#if ohjeet}
		<Modal>
			<header class="alku">OHJEET</header>
			<Saannot></Saannot>
			<button
				class="alkuNappi"
				onclick={() => {
					ohjeet = false;
				}}
			>
				Sulje</button
			>
		</Modal>
	{/if}
</div>
