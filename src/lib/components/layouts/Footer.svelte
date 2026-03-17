<script lang="ts">
	import { MAIL_CONFIG } from '$lib/config/mails';
	import { pages } from '$lib/config/pages';
	import { FacebookIcon, InstagramIcon } from '../icons';
</script>

<footer
	class="grid grid-cols-1 items-start gap-y-4 gap-x-4 border-t border-primary px-8 py-6 sm:grid-cols-2 md:grid-cols-4 md:gap-y-0"
>
	<div>
		<h3 class="text-2xl text-primary">Cerebritos</h3>
		<span class="text-sm text-gray-600">Entrenando mentes desde 2016</span>
		<div class="flex gap-2 w-full flex-wrap">
			<img class="w-16" src="/images/icons/ODS-4.png" alt="ODS 4 - Educación de calidad">
			<img class="w-16" src="/images/icons/ODS-17.png" alt="ODS 17 - Alianzas para lograr objetivos">
			<img class="w-16" src="/images/icons/ODS-3.png" alt="ODS 3 - Salud y bienestar">
			<img class="w-16" src="/images/icons/ODS-10.png" alt="ODS 10 - Reducción de desigualdad">
		</div>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-lg text-primary">Recursos</h3>
		<ol class="flex flex-col gap-1">
			<li>
				<a href={pages.sobreNosotros} class="text-sm text-gray-600 hover:underline"
					>Sobre nosotros</a
				>
			</li>
			<li>
				<a href={pages.proAcademy} class="text-sm text-gray-600 hover:underline"
					>Cerebritos Pro Academy</a
				>
			</li>
			<li>
				<a href={pages.ligaCerebritos} class="text-sm text-gray-600 hover:underline"
					>Liga Cerebritos</a
				>
			</li>
			<!-- INTERESCOLAR
			<li>
				<a href={pages.interescolar} class="text-sm text-gray-600 hover:underline"
					>Interescolar Cerebritos</a
				>
			</li>
			-->
		</ol>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-lg text-primary">Contacto</h3>
		<ol class="flex flex-col gap-1">
			<li>
				<a href="mailto:{MAIL_CONFIG.CONTACT_MAIL}" class="text-sm text-gray-600 hover:underline">{MAIL_CONFIG.CONTACT_MAIL}</a>
			</li>
			<li><a href="tel:+34618940866" class="text-sm text-gray-600 hover:underline">+34 618 94 08 66</a></li>
			<li class="flex gap-2">
				<a href="https://www.instagram.com/cerebritos_" target="_blank" rel="noopener noreferrer">
					<InstagramIcon classname="text-gray-600 hover:text-primary transition-colors duration-200"/>
				</a>
				<a href="https://www.facebook.com/cerebritxs" target="_blank" rel="noopener noreferrer">
					<FacebookIcon classname="text-gray-600 hover:text-primary transition-colors duration-200"
					/>
				</a>
			</li>
		</ol>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-lg text-primary">Legal</h3>
		<ol class="flex flex-col gap-1">
			<li>
				<a href={pages.avisoLegal} class="text-sm text-gray-600 hover:underline">Aviso legal</a>
			</li>
			<li><a href={pages.cookies} class="text-sm text-gray-600 hover:underline">Cookies</a></li>
			<li>
				<a href={pages.privacidad} class="text-sm text-gray-600 hover:underline"
					>Política de privacidad</a
				>
			</li>
		</ol>
	</div>
</footer>
