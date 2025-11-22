<script lang="ts">
	import BenefitCard from '$lib/components/cards/BenefitCard.svelte';
	import EventCard from '$lib/components/cards/EventCard.svelte';
	import TallerCard from '$lib/components/cards/TallerCard.svelte';
	import {
		BrainIcon,
		ChatIcon,
		LightIcon,
		CalendarIcon,
		UsersIcon,
		CanaryIcon,
		TrophyIcon,
		SchoolIcon,
		RankingIcon,
	} from '$lib/components/icons';
	import { pages } from '$lib/config/pages';

	const sectionIds = {
		inicio: 'inicio',
		queEsCerebritos: 'queescerebritos',
		beneficios: 'beneficios',
		talleres: 'talleres',
		eventos: 'eventos',
		cerebritosProAcademy: 'cerebritosproacademy',
		app: 'app',
		logros: 'logros',
		contacto: 'contacto'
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
			Impulsamos el aprendizaje a través del cubo de Rubik y juegos de mesa, fomentando el
			pensamiento, la creatividad y el trabajo en equipo. Un enfoque cercano y personalizado para
			que cada persona aprenda mientras se divierte.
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

<section class="flex flex-col gap-24 py-16 md:px-24 md:py-32 lg:py-32">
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
			personas a través de actividades basadas en las inteligencias múltiples. Nuestro propósito es
			ofrecer experiencias educativas enriquecedoras que fomenten el aprendizaje significativo, el
			pensamiento crítico y el crecimiento emocional. A través del juego, la exploración y la
			creatividad, buscamos que cada persona descubra sus fortalezas, desarrolle nuevas habilidades
			y disfrute del proceso de aprender en un entorno positivo y estimulante.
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
				social y cognitivo de las personas. Cada experiencia se enfoca en potenciar diferentes áreas
				del desarrollo, generando beneficios que nos acompañan tanto en nuestra vida académica como
				cotidiana.
			</p>
		</div>
		<div class="grid grid-cols-1 gap-8 px-8 md:px-0 xl:grid-cols-3">
			<BenefitCard
				title="Desarrolla el pensamiento lógico y la resolución de problemas."
				description="A través de juegos estratégicos, retos cognitivos y dinámicas de razonamiento, los niños fortalecen habilidades como la toma de decisiones, el análisis y la organización de información. Esto favorece su autonomía, mejora su rendimiento escolar y les ayuda a enfrentar situaciones nuevas con mayor seguridad."
			>
				{#snippet icon()}
					<BrainIcon width="36" classname="text-primary/75" />
				{/snippet}
			</BenefitCard>
			<BenefitCard
				title="Impulsa la imaginación, la expresión personal y la capacidad de generar ideas originales."
				description="Programa actividades donde los niños experimentan con materiales, arte, música, construcción y narrativa. Favorece el pensamiento flexible, la innovación y la libertad de explorar nuevas formas de crear, permitiendo que cada niño encuentre su propia voz y estilo."
			>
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

<section
	class="bg-reverse-white-gradient grid-col-1 grid gap-8 px-4 py-16 text-4xl md:px-16 md:py-32 lg:grid-cols-2"
	id={sectionIds.talleres}
>
	<div class="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
		<h2
			class="bg-gradient [background-clip:text!important] font-space-grotesk text-4xl text-transparent"
		>
			Talleres
		</h2>
		<p class="mb-3 text-lg text-text-secondary">
			Desarrollamos talleres donde utilizamos nuestros juegos como medio para potenciar la
			inteligencia de las personas. Ejemplos son cubos de Rubik, Ricochet Robots, Kloski, Abalone y
			muchos juegos más.
		</p>
		<ul class="flex flex-col gap-8 text-xl text-primary lg:gap-2">
			<li class="flex flex-col items-center justify-start gap-4 lg:flex-row">
				<div class="rounded-full bg-primary p-3 text-white">
					<CalendarIcon width="36" />
				</div>
				<div class="flex flex-col">
					<span>Disponibilidad en todo el año</span>
					<span class="text-sm text-text-secondary"
						>Realizamos talleres durante todos los meses del año</span
					>
				</div>
			</li>
			<li class="flex flex-col items-center justify-start gap-4 lg:flex-row">
				<div class="rounded-full bg-primary p-3 text-white">
					<UsersIcon width="36" />
				</div>
				<div class="flex flex-col">
					<span>Para toda la familia</span>
					<span class="text-sm text-text-secondary"
						>Actividades adaptadas a todas las edades y todos los públicos</span
					>
				</div>
			</li>
			<li class="flex flex-col items-center justify-start gap-4 lg:flex-row">
				<div class="rounded-full bg-primary p-3 text-white">
					<CanaryIcon width="36" />
				</div>
				<div class="flex flex-col">
					<span>En toda Canarias</span>
					<span class="text-sm text-text-secondary"
						>Realizamos talleres en todas las provincias de Canarias</span
					>
				</div>
			</li>
		</ul>
	</div>
	<div class="grid max-h-[700px] grid-cols-1 gap-4 sm:grid-cols-2">
		<TallerCard title="Cubos de rubik" image="/images/photos/taller_rubik.jpg" />
		<TallerCard title="Juegos de mesa" image="/images/photos/taller_rubik_kloski.jpg" />
		<TallerCard title="Puzzles lógicos" image="/images/photos/taller_kloski.jpg" />
		<TallerCard title="Deportes mentales" image="/images/photos/taller_abalone.jpg" />
	</div>
</section>

<section
	class="flex flex-col items-center gap-8 bg-white py-16 text-center text-4xl md:py-32"
	id={sectionIds.eventos}
>
	<h2
		class="bg-gradient [background-clip:text!important] font-space-grotesk text-4xl text-transparent"
	>
		Eventos
	</h2>
	<div class="grid grid-cols-3 gap-6 px-24">
		<EventCard
			title="Liga Cerebritos"
			description="Accede a la liga de Cerebritos, donde podrás competir con todos los integrantes de Cerebritos"
			link={pages.ligaCerebritos}
		>
			<TrophyIcon width="36" classname="text-primary"></TrophyIcon>
		</EventCard>
		<EventCard
			title="Ranking"
			description="Accede al ranking oficial de la Liga Cerebritos, donde todos los tiempos y posiciones se publican"
			link={pages.ranking}
		>
			<RankingIcon width="36" classname="text-primary"></RankingIcon>
		</EventCard>
		<EventCard
			title="Interescolar Cerebritos"
			description="Uniros tú y tu escuela a la Liga Interescolar de Cerebritos, donde varios colegios de toda Canarias compiten entre sí en retos de lógica y resolución"
			link={pages.interescolar}
		>
			<SchoolIcon width="36" classname="text-primary"></SchoolIcon>
		</EventCard>
	</div>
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
