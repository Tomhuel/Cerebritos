<script lang="ts">
	import UsersIcon from '$lib/components/icons/UsersIcon.svelte';
	import FloatingShapes from '$lib/components/ui/FloatingShapes.svelte';
	import TeamMemberCard from '$lib/components/TeamMemberCard.svelte';

	// Datos del equipo
	const teamMembers = [
		{
			name: 'Abraham Curbelo',
			role: 'Presidente y Fundador',
			description:
				'Lidera la asociación, promoviendo su visión y estrategia general. Se encarga de coordinar proyectos y fortalecer la colaboración con entidades, asegurando que Cerebritos siga creciendo en impacto y alcance.',
			image: '/images/photos/profiles/abraham.jpg',
			link: 'https://www.instagram.com/abrahamcurbelo/'
		},
		{
			name: 'Vittorio M. Perucatti',
			role: 'Speedcuber y Monitor Principal',
			description:
				'Especialista en metodologías educativas y speedcubing, se encarga de diseñar y optimizar los procesos de los talleres y actividades. Garantiza que cada experiencia de aprendizaje sea innovadora, estructurada y efectiva.',
			image: '/images/photos/profiles/vittorio.jpg',
			link: 'https://www.victshot.com/'
		},
		{
			name: 'Tomás Antela',
			role: 'Líder técnico y Monitor Principal',
			description:
				'Desarrolla y coordina actividades pedagógicas innovadoras que combinan aprendizaje creativo y soluciones tecnológicas. Optimiza procesos y recursos digitales para mejorar la organización, la comunicación y el impacto educativo de la asociación.',
			image: '/images/photos/profiles/tomas.jpeg',
			link: 'https://tomhuel.es/'
		}
	];

	// Información sobre el ámbito y sede
	const scopeInfo = [
		{
			title: 'Nuestra Sede',
			description:
				'Nuestra sede se encuentra en La Orotava, en el norte de Tenerife. Desde aquí coordinamos nuestras actividades, aunque desarrollamos proyectos en todo el archipiélago canario para fomentar el aprendizaje creativo y el desarrollo cognitivo.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>'
		},
		{
			title: 'Ámbito de Actuación',
			description:
				'Trabajamos en todas las Islas Canarias, llevando nuestros talleres y proyectos educativos a diferentes municipios y adaptándonos a las necesidades de cada comunidad.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
		},
		{
			title: 'Nuestra Metodología',
			description:
				'Diseñamos experiencias educativas centradas en las personas, utilizando herramientas lúdicas y creativas como medios para estimular distintas formas de aprendizaje y desarrollar inteligencias múltiples.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>'
		},
		{
			title: 'Impacto Social',
			description:
				'A lo largo de nuestra trayectoria hemos acompañado a miles de estudiantes en Canarias, impulsando el desarrollo del talento, la creatividad y el aprendizaje significativo en distintos contextos educativos y sociales.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>'
		}
	];

	// Hitos y logros
	const milestones = [
		{
			year: '2018',
			title: 'Nacimiento de Cerebritos',
			description:
				'Comenzamos nuestra andadura con el objetivo de hacer el aprendizaje divertido y accesible para todos.'
		},
		{
			year: '2018',
			title: 'Expansión en Canarias',
			description:
				'Llevamos nuestros talleres a todas las islas del archipiélago, impactando a miles de estudiantes.'
		},
		{
			year: '2021',
			title: 'Lanzamiento de Interescolar',
			description: 'Creamos la competición educativa que reúne a centros de todo el archipiélago.'
		},
		{
			year: '2024',
			title: 'Cerebritos Pro Academy',
			description: 'Impulsamos la formación de alto rendimiento para competidores de élite.'
		}
	];

	// Valores
	const values = [
		{
			title: 'Innovación Educativa',
			description:
				'Desarrollamos métodos pedagógicos únicos que combinan diversión y aprendizaje efectivo.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>'
		},
		{
			title: 'Inclusión',
			description:
				'Creemos que cada persona tiene un talento único que merece ser descubierto y desarrollado.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>'
		},
		{
			title: 'Excelencia',
			description:
				'Buscamos constantemente la mejora en nuestros métodos y resultados para ofrecer lo mejor.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
		},
		{
			title: 'Pasión',
			description:
				'Amamos lo que hacemos y esa pasión se transmite en cada taller y actividad que realizamos.',
			icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>'
		}
	];
</script>

<svelte:head>
	<title>Sobre Nosotros - Cerebritos</title>
	<meta
		name="description"
		content="Conoce la historia de Cerebritos, nuestra misión de desarrollar inteligencias múltiples y el equipo detrás de esta aventura educativa en las Islas Canarias."
	/>
</svelte:head>

<!-- Hero Section con imagen principal -->
<section class="relative flex min-h-screen items-center justify-center overflow-hidden">
	<!-- Imagen de fondo -->
	<div class="absolute inset-0">
		<img
			src="/images/photos/optimized/CEREBRITOS_LAGO_MARTIANEZ_97_1920w.jpg"
			alt="Equipo Cerebritos en Lago Martiánez"
			class="h-full w-full object-cover"
			style="object-position: center 30%;"
		/>
		<!-- Overlay oscuro para mejor legibilidad -->
		<div class="absolute inset-0 bg-black/50"></div>
	</div>

	<!-- Contenido sobre la imagen -->
	<div class="relative z-10 container mx-auto px-4">
		<div class="text-center text-white">
			<h1 class="mb-6 font-rubik text-4xl font-bold md:text-5xl lg:text-6xl">Sobre Nosotros</h1>
			<p class="mx-auto mb-8 max-w-3xl text-lg text-white/90 md:text-xl lg:text-2xl">
				Desarrollando talento y despertando mentes brillantes a través del juego y la educación
				innovadora en las Islas Canarias desde 2018.
			</p>
			<a
				href="#nuestra-historia"
				class="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary/90 hover:shadow-lg"
			>
				Conoce nuestra historia
			</a>
		</div>
	</div>
</section>

<!-- Sección Nuestra Historia -->
<section
	id="nuestra-historia"
	class="relative overflow-hidden bg-gradient-to-br from-white to-gray-50 py-20 md:py-32"
>
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={8}
		opacity={0.6}
		mobileOpacity={0.4}
		colors={['primary']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="container mx-auto px-4">
		<div class="mx-auto max-w-4xl">
			<h2 class="mb-12 text-center font-rubik text-3xl font-bold text-gray-900 md:text-4xl">
				Nuestra Historia
			</h2>

			<div class="mx-auto prose prose-lg text-center text-gray-600">
				<p class="text-lg leading-relaxed">
					Cerebritos nace con el propósito de transformar la educación tradicional a través del
					juego y el desarrollo de las inteligencias múltiples, comenzando con actividades centradas
					en la robótica y los puzzles. 
				</p>
				<p class="mt-6 text-lg leading-relaxed">
					A finales de 2017, decidimos ampliar nuestro impacto
					incorporando nuevas herramientas alineadas con nuestros valores, como el cubo de Rubik,
					que se convirtió en uno de nuestros principales medios educativos. 
				</p>
				<p class="mt-6 text-lg leading-relaxed">
					Durante la última década hemos organizado, colaborado y participado en numerosos eventos. Hemos trabajado
					con instituciones públicas en iniciativas como el Concurso de Inteligencias Múltiples, un
					encuentro donde centros educativos de un mismo municipio compiten en distintas pruebas
					cognitivas. También hemos estado presentes en eventos como Tenerife GG junto a Librería
					Agapea, así como en varias ediciones del Foro Gamer Los Realejos. Además, contamos con una
					amplia trayectoria desarrollando actividades para la Casa de la Juventud del Puerto de la
					Cruz, entre muchas otras iniciativas educativas y colaboraciones a lo largo de estos años.
				</p>
				<p class="mt-6 text-lg leading-relaxed">
					Nuestro enfoque pone a las personas en el centro. Diseñamos experiencias educativas que se adaptan a cada forma de aprender, ayudando a que cada participante descubra y desarrolle su potencial único. Utilizamos herramientas como el cubo de Rubik, los juegos de mesa o dinámicas creativas como medios para estimular distintas inteligencias, siempre con un objetivo claro: acompañar procesos de aprendizaje significativos, inclusivos y transformadores.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Sección Ámbito y Sede -->
<section class="relative overflow-hidden bg-primary py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={10}
		opacity={0.7}
		mobileOpacity={0.5}
		colors={['white']}
		useThemeColors={true}
		useGradient={true}
	/>

	<div class="container mx-auto px-4">
		<h2 class="mb-16 text-center font-rubik text-3xl font-bold text-white md:text-4xl">
			Nuestro Ámbito
		</h2>

		<div class="grid gap-8 md:grid-cols-2">
			{#each scopeInfo as item}
				<div class="rounded-2xl bg-white/10 p-8 backdrop-blur-sm">
					<div
						class="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/20 p-3 text-white"
					>
						{@html item.icon}
					</div>
					<h3 class="mb-3 font-rubik text-xl font-bold text-white">
						{item.title}
					</h3>
					<p class="text-white/90">
						{item.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Sección Valores -->
<section class="relative overflow-hidden py-20 md:py-32">
	<div class="container mx-auto px-4">
		<h2 class="mb-16 text-center font-rubik text-3xl font-bold text-gray-900 md:text-4xl">
			Nuestros Valores
		</h2>

		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
			{#each values as value}
				<div class="text-center">
					<div
						class="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary p-4 text-white"
					>
						{@html value.icon}
					</div>
					<h3 class="mb-4 font-rubik text-xl font-bold text-gray-900">
						{value.title}
					</h3>
					<p class="text-gray-600">
						{value.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Sección Equipo -->
<section class="relative overflow-hidden bg-primary py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={12}
		opacity={0.7}
		mobileOpacity={0.3}
		colors={['white']}
		useThemeColors={true}
		useGradient={true}
	/>

	<div class="container mx-auto px-4">
		<h2 class="mb-16 text-center font-rubik text-3xl font-bold text-white md:text-4xl">
			Nuestro Equipo
		</h2>
		<div class="mx-auto flex max-w-6xl flex-col gap-8">
			<!-- Equipo permanente -->
			<div class="grid justify-center gap-8 xl:grid-cols-3">
				{#each teamMembers as member}
					<TeamMemberCard {member} />
				{/each}
			</div>

			<!-- Nota sobre monitores -->
			<div
				class="rounded-2xl border-3 border-dashed border-primary/40 bg-white/80 p-8 shadow-lg backdrop-blur-sm"
			>
				<div class="text-center">
					<div
						class="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary p-3 text-white"
					>
						<UsersIcon />
					</div>
					<h3 class="mb-3 font-rubik text-xl font-bold text-gray-900">Nuestros Monitores</h3>
					<p class="mx-auto max-w-md text-gray-600">
						Contamos con un equipo de monitores apasionados que rotan según las necesidades de
						nuestros talleres. Cada monitor aporta su experiencia y energía única, enriqueciendo la
						experiencia de aprendizaje de nuestros estudiantes. Si te interesa unirte a nuestro
						equipo de monitores, ¡estamos siempre buscando talento nuevo!
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
