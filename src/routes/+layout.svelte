<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/layouts/Navbar.svelte';
	import Footer from '$lib/components/layouts/Footer.svelte';
	import CookieBanner from '$lib/components/cookies/CookieBanner.svelte';
	import { page } from '$app/stores';
	import { trackPageView } from '$lib/utils/analytics';

	let { children } = $props();

	// Trackear páginas vistas cuando cambia la ruta
	$effect(() => {
		if ($page.url.pathname) {
			trackPageView($page.url.pathname);
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<Navbar/>
</header>

<main class="pt-14">
	{@render children()}
</main>

<Footer/>

<CookieBanner/>