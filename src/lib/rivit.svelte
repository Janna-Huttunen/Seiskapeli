<script lang="ts">
	let { iso, seiska, pie } = $props();
</script>

<div class="maa">
	<div class="vasen">
		{#each [...iso].reverse() as kortti (kortti.id)}
			<img class="kortti" src={kortti.image} alt="kortti" />
		{/each}
	</div>
	<div class="keskella">
		{#each seiska as kortti (kortti.id)}
			<img class="kortti" src={kortti.image} alt="kortti" />
		{/each}
	</div>
	<div class="oikea">
		{#each pie as kortti (kortti.id)}
			<img class="kortti" src={kortti.image} alt="kortti" />
		{/each}
	</div>
</div>
