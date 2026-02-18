<script lang="ts">
	import { pages } from "$lib/config/pages";

</script>

<footer class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:gap-0 gap-y-4 items-start px-8 py-6 border-t border-primary">
	<div>
		<h3 class="text-2xl text-primary">Cerebritos</h3>
		<span class="text-sm text-gray-600">Entrenando mentes desde 2018</span>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-lg text-primary">Recursos</h3>
		<ol class="flex flex-col gap-1">
			<li><a href={pages.sobreNosotros} class="text-sm text-gray-600 hover:underline">Sobre nosotros</a></li>
			<li><a href={pages.proAcademy} class="text-sm text-gray-600 hover:underline">Cerebritos Pro Academy</a></li>
			<li><a href={pages.ligaCerebritos} class="text-sm text-gray-600 hover:underline">Liga Cerebritos</a></li>
			<li><a href={pages.interescolar} class="text-sm text-gray-600 hover:underline">Interescolar Cerebritos</a></li>
		</ol>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-lg text-primary">Contacto</h3>
		<ol class="flex flex-col gap-1">
			<li><a href="/#" class="text-sm text-gray-600 hover:underline">es.cerebritos@gmail.com</a></li>
			<li><a href="/#" class="text-sm text-gray-600 hover:underline">+34 618 94 08 66</a></li>
			<li class="flex gap-2">
                <!-- RRSS Icons-->
            </li>
		</ol>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-lg text-primary">Legal</h3>
		<ol class="flex flex-col gap-1">
			<li><a href={pages.avisoLegal} class="text-sm text-gray-600 hover:underline">Aviso legal</a></li>
			<li><a href={pages.cookies} class="text-sm text-gray-600 hover:underline">Cookies</a></li>
			<li><a href={pages.privacidad} class="text-sm text-gray-600 hover:underline">Política de privacidad</a></li>
		</ol>
	</div>
</footer>
