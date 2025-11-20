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
			Impulsamos el aprendizaje a través del cubo de Rubik y juegos de mesa, fomentando el pensamiento, la creatividad y el trabajo en equipo. Un enfoque cercano y personalizado para que cada persona aprenda mientras se divierte.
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
			Cerebritos es una asociación sin ánimo de lucro dedicada a impulsar el desarrollo integral de
			personas a través de actividades basadas en las inteligencias múltiples. Nuestro
			propósito es ofrecer experiencias educativas enriquecedoras que fomenten el aprendizaje
			significativo, el pensamiento crítico y el crecimiento emocional. A través del juego, la
			exploración y la creatividad, buscamos que cada persona descubra sus fortalezas, desarrolle
			nuevas habilidades y disfrute del proceso de aprender en un entorno positivo y estimulante.
		</p>
	</div>
	<div id={sectionIds.beneficios} class="flex flex-col items-center justify-start gap-4">
		<div class="mb-4 flex flex-col gap-4 px-8 md:px-32">
			<h2
				class="bg-gradient [background-clip:text!important] text-center font-space-grotesk text-4xl text-transparent"
			>
				Beneficios
			</h2>
			<p class="text-center text-lg text-text-secondary xl:px-32">
				Las actividades de Cerebritos están diseñadas para contribuir al crecimiento personal,
				social y cognitivo de las personas. Cada experiencia se enfoca en potenciar diferentes
				áreas del desarrollo, generando beneficios que nos acompañan tanto en nuestra vida
				académica como cotidiana.
			</p>
		</div>
		<div class="grid grid-cols-1 gap-8 xl:grid-cols-3 px-8 md:px-0">
			<BenefitCard title="Desarrolla el pensamiento lógico y la resolución de problemas." description="A través de juegos estratégicos, retos cognitivos y dinámicas de razonamiento, los niños fortalecen habilidades como la toma de decisiones, el análisis y la organización de información. Esto favorece su autonomía, mejora su rendimiento escolar y les ayuda a enfrentar situaciones nuevas con mayor seguridad.">
				{#snippet icon()}
					<BrainIcon width="36" classname="text-primary/75" />
				{/snippet}
			</BenefitCard>
			<BenefitCard title="Impulsa la imaginación, la expresión personal y la capacidad de generar ideas originales." description="Programa actividades donde los niños experimentan con materiales, arte, música, construcción y narrativa. Favorece el pensamiento flexible, la innovación y la libertad de explorar nuevas formas de crear, permitiendo que cada niño encuentre su propia voz y estilo.">
				{#snippet icon()}
					<LightIcon width="36" classname="text-primary/75" />
				{/snippet}
			</BenefitCard>
			<BenefitCard
				title="Fortalece la autoestima, la resiliencia y las habilidades para relacionarse con los demás."
				description="A través de juegos cooperativos, dinámicas emocionales y actividades orientadas a la comunicación, los niños aprenden a trabajar en equipo, gestionar sus emociones y construir relaciones positivas. Esto contribuye a su bienestar emocional y a un desarrollo social equilibrado."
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
