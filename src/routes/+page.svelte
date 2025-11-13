<script lang="ts">
	import { pages } from '$lib/config/pages';

	const sectionIds = {
		inicio: 'inicio', // gradient
		queEsCerebritos: 'queescerebritos', // white
		beneficios: 'beneficios', // white
		talleres: 'talleres', //reverse gradient
		eventos: 'eventos', // blue
		cerebritosProAcademy: 'cerebritosproacademy', // gradient
		app: 'app', // white
		logros: 'logros', // white
		contacto: 'contacto' // reverse gradient
	};
</script>

<section
	class="bg-white-gradient grid gap-8 py-16 md:gap-4 md:px-32 lg:grid-cols-2 lg:py-32"
	id={sectionIds.inicio}
>
	<div class="flex items-center justify-center px-4 lg:hidden">
		<img src="/images/Cerebritos_Photos/cerebritos.jpg" class="rounded-2xl" alt="" />
	</div>
	<div class="flex flex-col justify-center px-4 text-center md:px-0 md:text-left">
		<h1 class="text-4xl">Desarrolla las inteligencias múltiples con Cerebritos</h1>
		<p class="mt-4 text-lg">
			Cerebritos es una plataforma de entrenamiento de inteligencias múltiples que te ayudará a
			desarrollar y mejorar tus habilidades cognitivas.
		</p>
		<div class="mt-4 flex flex-col items-center gap-4 lg:flex-row">
			<a
				href={pages.sobreNosotros}
				class="w-full rounded-lg bg-primary/70 px-4 py-2 text-center text-white transition-colors duration-150 ease-in-out hover:bg-primary/60 lg:w-auto"
				>Conócenos más</a
			>
			<a
				href={pages.sobreNosotros}
				class="w-full rounded-lg border border-black px-4 py-2 text-center transition-colors duration-150 ease-in-out hover:border-primary hover:bg-black/1 hover:text-primary lg:w-auto"
				>Ver servicios</a
			>
		</div>
	</div>
	<div class="hidden items-center justify-center lg:flex lg:px-16">
		<img src="/images/Cerebritos_Photos/cerebritos.jpg" class="rounded-2xl" alt="" />
	</div>
</section>

<section class="py-32 text-4xl" id={sectionIds.queEsCerebritos}>
	<h2>¿Qué es Cerebritos?</h2>
</section>

<section class="py-32 text-4xl" id={sectionIds.beneficios}>
	<h2>Beneficios</h2>
</section>

<section class="bg-reverse-white-gradient py-32 text-4xl" id={sectionIds.talleres}>
	<h2>Talleres</h2>
</section>

<section class="bg-reverse-white-gradient py-32 text-4xl" id={sectionIds.eventos}>
	<h2>Eventos</h2>
</section>

<section class="bg-reverse-white-gradient py-32 text-4xl" id={sectionIds.cerebritosProAcademy}>
	<h2>Pro Academy</h2>
</section>

<section class="py-32 text-4xl" id={sectionIds.app}>
	<h2>App</h2>
</section>

<section class="py-32 text-4xl" id={sectionIds.logros}>
	<h2>Logros</h2>
</section>

<section class="py-32 text-4xl" id={sectionIds.contacto}>
	<h2>Contacto</h2>
</section>
