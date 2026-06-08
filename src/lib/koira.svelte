<script lang="ts">
	import { onMount } from 'svelte';

	interface Nimi {
		fileSizeBytes: number;
		url: string;
	}
	let kuvaUrl = $state('');

	onMount(async () => {
		const response = await fetch('https://random.dog/woof.json');

		if (!response.ok) {
			throw new Error(`ei koiraa`);
		}
		const data: Nimi = await response.json();
		// tuloste konsoliin urlista
		console.log(data.url);
		if (data.url.endsWith('.jpg')) {
			kuvaUrl = data.url;
		} else {
			kuvaUrl = `/kissakuva.jpg`;
		}
		console.log(kuvaUrl);
	});
	//jos fetch palauttaa mp4 filun, niin laitetaan kissakuva sen tilalle
	let { class: luokka = '' } = $props();
</script>

<img class={`koira${luokka}`} src={kuvaUrl} alt="koira" />

<style>
</style>
