<script lang="ts">
	import BenefitCard from '$lib/components/cards/BenefitCard.svelte';
	import BrainIcon from '$lib/components/icons/BrainIcon.svelte';
	import ChatIcon from '$lib/components/icons/ChatIcon.svelte';
	import LightIcon from '$lib/components/icons/LightIcon.svelte';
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
		<p class="mt-4 text-lg text-text-secondary">
			Educamos a través del cubo de Rubik y juegos de mesas. Nuestro punto fuerte es el trato
			personalizado y cercano.
		</p>
		<div class="mt-4 flex flex-col items-center gap-4 lg:flex-row">
			<a
				href={pages.sobreNosotros}
				class="w-full rounded-lg bg-primary/70 px-4 py-2 text-center text-white transition-colors duration-150 ease-in-out hover:bg-primary/90 lg:w-auto"
				>Conócenos más</a
			>
			<a
				href={pages.sobreNosotros}
				class="w-full rounded-lg border border-text-secondary px-4 py-2 text-center transition-colors duration-150 ease-in-out hover:border-primary hover:bg-primary hover:text-white lg:w-auto"
				>Ver actividades</a
			>
		</div>
	</div>
	<div class="hidden items-center justify-center lg:flex lg:px-16">
		<img src="/images/Cerebritos_Photos/cerebritos.jpg" class="rounded-2xl" alt="" />
	</div>
</section>

<section class="flex flex-col gap-24 py-32 md:px-24 lg:py-32">
	<div
		class="flex flex-col items-center justify-start gap-4 px-8 md:px-32"
		id={sectionIds.queEsCerebritos}
	>
		<h2
			class="bg-gradient [background-clip:text!important] text-center font-space-grotesk text-4xl text-transparent"
		>
			¿Qué es Cerebritos?
		</h2>
		<p class="text-center text-lg text-text-secondary xl:px-32">
			Cerebritos es una asociación sin ánimo de lucro cuyo objetivo el desarrollo de las
			inteligencias múltiples mediante el juego y la educación.
		</p>
	</div>
	<div
		id={sectionIds.beneficios}
		class="flex flex-col items-center justify-start gap-4"
	>
		<div class="flex flex-col gap-4 px-8 md:px-32 mb-4">
			<h2
				class="bg-gradient [background-clip:text!important] text-center font-space-grotesk text-4xl text-transparent"
			>
				Beneficios
			</h2>
			<p class="text-center text-lg text-text-secondary xl:px-32">
				Las actividades de Cerebritos traen consigo una serie de beneficios para el crecimiento
			</p>
		</div>
		<div class="grid grid-cols-1 gap-8 md:grid-cols-3">
			<BenefitCard title="Inteligencia" description="Desarrolla el pensamiento lógico">
				{#snippet icon()}
					<BrainIcon width="36" classname="text-primary/75" />
				{/snippet}
			</BenefitCard>
			<BenefitCard title="Creatividad" description="Desarrolla la imaginación">
				{#snippet icon()}
					<LightIcon width="36" classname="text-primary/75" />
				{/snippet}
			</BenefitCard>
			<BenefitCard
				title="Social"
				description="Fortalece la autoestima, la resiliencia y las relaciones personales"
			>
				{#snippet icon()}
					<ChatIcon width="36" classname="text-primary/75" />
				{/snippet}
			</BenefitCard>
		</div>
	</div>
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
