<script lang="ts">
	import type { Snippet } from 'svelte';
	interface Props {
		children: Snippet;
		header?: Snippet;
		footer?: Snippet;
	}
	let { children, header, footer }: Props = $props();
</script>

<div class="backdrop"></div>
<div class="modal">
	<header>
		{@render header?.()}
		<!-- tänne header-osan elementit -->
	</header>

	<!-- tänne komponentin suorat jälkeläiset -->
	{@render children()}
	<footer>
		{@render footer?.()}

		<!-- tänne footer-osan elementit -->
	</footer>
</div>

<style>
	.backdrop {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100vh;
		background: rgba(0, 0, 0, 0.75);
		z-index: 10;
	}

	.modal {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 1rem;
		position: fixed;
		top: 10vh;
		left: 10vw;
		width: 80%;
		max-height: 80vh;
		background: rgb(0, 0, 0);
		border-radius: 5px;
		z-index: 100;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
		border: 5px solid rgb(255, 255, 255);
	}
</style>
