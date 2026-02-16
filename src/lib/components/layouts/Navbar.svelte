<script lang="ts">
	import { pages } from '$lib/config/pages';
	import { menuOpen } from '$lib/stores/ui';
	import { afterNavigate } from '$app/navigation';
	import Dropdown from './Dropdown.svelte';

	function toggleMenu() {
		console.log($menuOpen);
		menuOpen.set(!$menuOpen);
	}

	// Cerrar el menú móvil al cambiar de página
	afterNavigate(() => {
		menuOpen.set(false);
	});
</script>

<nav
	class="fixed top-0 right-0 left-0 z-50 flex h-14 items-center justify-between bg-white px-8 py-2 shadow-md outline outline-primary"
>
	<a href="/" class="flex items-center justify-start gap-2">
		<img src="/logos/svg/color-no-letters.svg" class="w-10" alt="" />
		<span
			class="bg-gradient [background-clip:text!important] font-cerebritos text-2xl text-transparent"
			>cerebritos_</span
		>
	</a>
	<div class="hidden w-full items-center justify-start gap-4 px-16 text-gray-800 md:flex">
		<a href="/sobre-nosotros" class="block px-4 py-2 hover:text-primary">Sobre nosotros</a>
		<Dropdown title="Actividades">
			<a
				href={pages.ligaCerebritos}
				class="block px-6 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
				>Liga Cerebritos</a
			>
			<a
				href={pages.proAcademy}
				class="block px-6 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
				target="_blank"
				>Cerebritos Pro Academy</a
			>
			<a
				href={pages.interescolar}
				class="block px-6 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
				>Interescolar Cerebritos</a
			>
			<a
				href={pages.eventos}
				class="px-6 py-2 transition-colors duration-150 ease-in-out hover:text-primary hidden"
				>Próximos eventos</a
			>
		</Dropdown>
	</div>
	<div class="flex items-center justify-center md:hidden">
		<button onclick={toggleMenu} title="toggleMenu">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="h-6 w-6"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M4 6h16M4 12h16M4 18h16"
				/>
			</svg>
		</button>

		<ul
			class="{$menuOpen
				? 'block'
				: 'hidden'} absolute top-full left-0 z-20 w-full border-t border-gray-200 bg-white px-8 py-6 outline outline-primary md:hidden"
		>
			<li><a href="/" class="block px-4 py-2 hover:text-primary">Inicio</a></li>
			<li>
				<a href="/sobre-nosotros" class="block px-4 py-2 hover:text-primary">Sobre nosotros</a>
			</li>
			<li>
				<ul>
					<li><span class="block px-4 py-2">Actividades</span></li>
					<li>
						<a
							href={pages.ligaCerebritos}
							class="block px-8 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
							>Liga Cerebritos</a
						>
					</li>
					<li>
						<a
							href={pages.proAcademy}
							class="block px-8 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
							target="_blank"
							>Cerebritos Pro Academy</a
						>
					</li>
					<li>
						<a
							href={pages.interescolar}
							class="block px-8 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
							>Interescolar Cerebritos</a
						>
					</li>
					<li>
						<a
							href={pages.eventos}
							class="block px-8 py-2 transition-colors duration-150 ease-in-out hover:text-primary hidden"
							>Próximos eventos</a
						>
					</li>
				</ul>
			</li>
			<!-- quitar el hidden, para cuando la app esté hecha -->
			<li class="pt-4 hidden">
				<a href="/#" class="bg-gradient mx-16 block rounded-lg px-4 py-2 text-center text-white"
					>Acceder</a
				>
			</li>
		</ul>
	</div>

	<!-- falta el md:block, pero para cuando esté la app -->
	<a href="/#" class="bg-gradient hidden rounded-lg px-4 py-2 text-white hover:scale-105 ease-in-out transition-all duration-500"
		>Acceder</a
	>
</nav>
