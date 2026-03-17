<script lang="ts">
	import { pages } from '$lib/config/pages';
	import { menuOpen } from '$lib/stores/ui';
	import { afterNavigate } from '$app/navigation';
	import Dropdown from './Dropdown.svelte';
	import { MenuIcon } from '../icons';

	function toggleMenu() {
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
				target="_blank">Cerebritos Pro Academy</a
			>
			<!-- INTERESCOLAR
			<a
				href={pages.interescolar}
				class="block px-6 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
				>Interescolar Cerebritos</a
			>
				-->
			<a
				href={pages.eventos}
				class="hidden px-6 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
				>Próximos eventos</a
			>
		</Dropdown>
	</div>
	<div class="flex items-center justify-center md:hidden">
		<button onclick={toggleMenu} title="toggleMenu">
			<MenuIcon />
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
							target="_blank">Cerebritos Pro Academy</a
						>
					</li>
					<!-- INTERESCOLAR
					<li>
						<a
							href={pages.interescolar}
							class="block px-8 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
							>Interescolar Cerebritos</a
						>
					</li>
					-->
					<!-- INTERESCOLAR
					<li>
						<a
							href={pages.eventos}
							class="block hidden px-8 py-2 transition-colors duration-150 ease-in-out hover:text-primary"
							>Próximos eventos</a
						>
					</li>
					-->
				</ul>
			</li>
			<!-- quitar el hidden, para cuando la app esté hecha -->
			<li class="hidden pt-4">
				<a href="/#" class="bg-gradient mx-16 block rounded-lg px-4 py-2 text-center text-white"
					>Acceder</a
				>
			</li>
		</ul>
	</div>

	<!-- falta el md:block, pero para cuando esté la app -->
	<a
		href="/#"
		class="bg-gradient hidden rounded-lg px-4 py-2 text-white transition-all duration-500 ease-in-out hover:scale-105"
		>Acceder</a
	>
</nav>
