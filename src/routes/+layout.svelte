<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/layouts/Navbar.svelte';
	import Footer from '$lib/components/layouts/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<Navbar/>
</header>

<main class="pt-14">
	{@render children()}
	{@render children()}
	{@render children()}
	{@render children()}
	{@render children()}
</main>

<Footer/>