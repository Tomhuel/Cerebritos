<script lang="ts">
	import {
		BrainIcon,
		ChatIcon,
		LightIcon,
		CalendarIcon,
		CanaryIcon,
		TrophyIcon,
		RankingIcon,
		SchoolIcon
	} from '$lib/components/icons';
	import EventCard from '$lib/components/cards/EventCard.svelte';
	import TallerCard from '$lib/components/cards/TallerCard.svelte';
	import Modal from '$lib/components/ui/Modal.svelte';
	import FloatingShapes from '$lib/components/ui/FloatingShapes.svelte';
	import BenefitCard from '$lib/components/cards/BenefitCard.svelte';
	import AdvantageCard from '$lib/components/cards/AdvantageCard.svelte';
	import { pages } from '$lib/config/pages';
	import UsersIcon from '$lib/components/icons/UsersIcon.svelte';
	import ModalBase from '$lib/components/ui/modal/ModalBase.svelte';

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

	// Estado del carrusel - automático
	let currentSlide = $state(0);
	const carouselImages = [
		{
			large: '/images/photos/optimized/cerebritos_1920w.jpg',
			medium: '/images/photos/optimized/cerebritos_768w.jpg',
			thumb: '/images/photos/optimized/cerebritos_thumb.jpg',
			alt: 'Monitor enseñando a resolver cubo de rubik 3x3',
			position: 'center 20%'
		},
		{
			large: '/images/photos/optimized/taller_rubik_1920w.jpg',
			medium: '/images/photos/optimized/taller_rubik_768w.jpg',
			thumb: '/images/photos/optimized/taller_rubik_thumb.jpg',
			alt: 'Taller de cerebritos en librería Agapea',
			position: 'center 60%'
		},
		{
			large: '/images/photos/optimized/garden_1920w.jpg',
			medium: '/images/photos/optimized/garden_768w.jpg',
			thumb: '/images/photos/optimized/garden_thumb.jpg',
			alt: 'Actividad de Cerebrtios en un jardín',
			position: 'center 60%'
		},
		{
			large: '/images/photos/optimized/taller_descampado_1920w.jpg',
			medium: '/images/photos/optimized/taller_descampado_768w.jpg',
			thumb: '/images/photos/optimized/taller_descampado_thumb.jpg',
			alt: 'Taller de cerebritos en descampados',
			position: 'center 30%'
		}
	];

	// Lazy loading para imágenes del carrusel
	$effect(() => {
		const loadImages = () => {
			const images = document.querySelectorAll('img[data-src]');

			images.forEach((img) => {
				const imgElement = img as HTMLImageElement;
				const rect = imgElement.getBoundingClientRect();

				// Cargar imágenes visibles o próximas a ser visibles
				if (rect.top < window.innerHeight + 200 && rect.bottom > -200) {
					const isMobile = window.innerWidth < 768;
					const newSrc = isMobile ? imgElement.dataset.srcMedium : imgElement.dataset.src;

					if (newSrc && imgElement.src !== newSrc) {
						// Crear nueva imagen para precargar
						const newImg = new Image();
						newImg.onload = () => {
							imgElement.src = newSrc;
							imgElement.classList.add('loaded');
						};
						newImg.src = newSrc;
					}
				}
			});
		};

		// Cargar imágenes iniciales
		loadImages();

		// Escuchar cambios de tamaño y scroll
		window.addEventListener('resize', loadImages);
		window.addEventListener('scroll', loadImages);

		return () => {
			window.removeEventListener('resize', loadImages);
			window.removeEventListener('scroll', loadImages);
		};
	});

	// Carrusel automático
	$effect(() => {
		const interval = setInterval(() => {
			currentSlide = (currentSlide + 1) % carouselImages.length;
		}, 4000); // Cambiar cada 4 segundos

		return () => clearInterval(interval);
	});

	// Estado del modal
	let modalIsOpen = $state(false);
	let modalType = $state<'success' | 'error'>('success');
	let modalTitle = $state('');
	let modalMessage = $state('');

	async function handleSubmit(event: Event) {
		event.preventDefault();
		const form = event.target as HTMLFormElement;
		const formData = new FormData(form);

		// Mostrar loading en el botón
		const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
		const originalText = submitButton.textContent;
		submitButton.textContent = 'Enviando...';
		submitButton.disabled = true;

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					name: formData.get('name'),
					email: formData.get('email'),
					phone: formData.get('phone'),
					subject: formData.get('subject'),
					message: formData.get('message')
				})
			});

			if (response.ok) {
				// Mostrar modal de éxito
				modalType = 'success';
				modalTitle = '¡Mensaje enviado correctamente!';
				modalMessage = 'Gracias por contactarnos. Te responderemos lo antes posible.';
				modalIsOpen = true;
				form.reset();
			} else {
				// Mostrar modal de error
				modalType = 'error';
				modalTitle = 'Error al enviar el mensaje';
				modalMessage = 'Por favor, inténtalo de nuevo más tarde.';
				modalIsOpen = true;
			}
		} catch (error) {
			console.error('Error:', error);
			// Mostrar modal de error
			modalType = 'error';
			modalTitle = 'Error de conexión';
			modalMessage = 'No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo.';
			modalIsOpen = true;
		} finally {
			// Restaurar botón
			submitButton.textContent = originalText;
			submitButton.disabled = false;
		}
	}

	function handleModalClose() {
		modalIsOpen = false;
	}
</script>

<svelte:head>
	<title>Cerebritos – Centro de Inteligencias Múltiples</title>
	<meta
		name="description"
		content="Cerebritos es una asociación sin ánimo de lucro que promueve el desarrollo cognitivo a través de actividades educativas y lúdicas en las Islas Canarias."
	/>
</svelte:head>

<!-- Sección 1 · Carrusel de imágenes como fondo -->
<section class="relative flex min-h-[80vh] items-center justify-center overflow-hidden py-32">
	<!-- Carrusel de fondo -->
	<div class="absolute inset-0">
		{#each carouselImages as image, index}
			<div
				class="absolute inset-0 transition-opacity duration-1000"
				class:opacity-0={index !== currentSlide}
				class:opacity-100={index === currentSlide}
			>
				<img
					src={image.thumb}
					data-src={image.large}
					data-src-medium={image.medium}
					alt={image.alt}
					class="loaded:blur-0 h-full w-full object-cover transition-all duration-300"
					style="object-position: {image.position};"
					loading="lazy"
				/>
				<!-- Overlay oscuro para mejor legibilidad -->
				<div class="absolute inset-0 bg-black/40"></div>
			</div>
		{/each}
	</div>

	<!-- Contenido sobre el carrusel -->
	<div class="relative z-10 container mx-auto px-4">
		<div class="text-center text-white">
			<h1 class="mb-6 font-rubik text-4xl font-bold md:text-5xl lg:text-6xl">
				Desarrolla las inteligencias múltiples con Cerebritos
			</h1>
			<p class="mx-auto mb-8 max-w-3xl text-lg text-white/90 md:text-xl lg:text-2xl">
				Impulsamos el aprendizaje a través del cubo de Rubik y juegos de mesa, fomentando el
				pensamiento, la creatividad y el trabajo en equipo. Un enfoque cercano y personalizado para
				que cada persona aprenda mientras se divierte.
			</p>
			<div class="flex flex-col items-center gap-4 lg:flex-row lg:justify-center">
				<a
					href={pages.sobreNosotros}
					class="w-full rounded-lg bg-primary px-8 py-4 text-center text-lg font-semibold text-white transition-all hover:bg-primary/90 hover:shadow-lg lg:w-auto"
					>Conócenos más</a
				>
				<a
					href="#{sectionIds.talleres}"
					class="w-full rounded-lg border-2 border-white bg-transparent px-8 py-4 text-center text-lg font-semibold text-white transition-all hover:bg-white hover:text-primary lg:w-auto"
					>Ver actividades</a
				>
			</div>
		</div>
	</div>
</section>

<!-- Sección 2 · ¿Qué es Cerebritos? -->
<section class="relative overflow-hidden bg-white py-20 md:py-32">
	<div class="relative z-[2] container mx-auto px-4">
		<div class="mx-auto max-w-4xl text-center">
			<h2 class="mb-8 font-rubik text-3xl font-bold text-primary md:text-4xl">
				¿Qué es Cerebritos?
			</h2>
			<p class="text-lg leading-relaxed text-gray-600 md:text-xl">
				Cerebritos es una asociación sin ánimo de lucro dedicada a impulsar el desarrollo integral
				de personas a través de actividades basadas en las inteligencias múltiples. Nuestro
				propósito es ofrecer experiencias educativas enriquecedoras que fomenten el aprendizaje
				significativo, el pensamiento crítico y el crecimiento emocional.
			</p>
			<p class="mt-4 text-lg leading-relaxed text-gray-600 md:text-xl">
				A través del juego, la exploración y la creatividad, buscamos que cada persona descubra sus
				fortalezas, desarrolle nuevas habilidades y disfrute del proceso de aprender en un entorno
				positivo y estimulante.
			</p>
		</div>
	</div>
</section>

<!-- Sección 3 · Beneficios -->
<section class="relative overflow-hidden bg-primary py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={11}
		opacity={0.85}
		mobileOpacity={0.85}
		colors={['white']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="relative z-2 container mx-auto px-4">
		<div id={sectionIds.beneficios} class="flex flex-col items-center justify-start gap-4">
			<div class="mb-12 flex flex-col gap-4 px-8 text-center md:px-32">
				<h2 class="font-rubik text-3xl font-bold text-white md:text-4xl">Beneficios</h2>
				<p class="mx-auto max-w-3xl text-lg text-white/90 md:text-xl">
					Las actividades de Cerebritos están diseñadas para contribuir al crecimiento personal,
					social y cognitivo de las personas. Cada experiencia se enfoca en potenciar diferentes
					áreas del desarrollo, generando beneficios que nos acompañan tanto en nuestra vida
					académica como cotidiana.
				</p>
				<!-- ModalBase
				<ModalBase buttonClass="bg-white py-8 px-4 rounded-lg justify-start flex items-end hover:bg-white/90">
					{#snippet buttonContent()}
						<span class="">Hola caracola</span>
					{/snippet}
					<div class="h-50 w-100 bg-white rounded-lg">
						Hola negros de mierda

						<button >Close</button>
					</div>
				</ModalBase>
				-->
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
	</div>
</section>
<!-- Sección 4 · Talleres -->
<section class="relative overflow-hidden bg-primary py-20 md:py-32" id={sectionIds.talleres}>
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={11}
		opacity={0.85}
		mobileOpacity={0.85}
		colors={['white']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="relative z-[2] container mx-auto px-4">
		<div class="flex flex-col items-center justify-start gap-4">
			<div class="mb-12 flex flex-col gap-4 px-8 text-center md:px-32">
				<h2 class="text-center font-rubik text-3xl font-bold text-white md:text-4xl">Talleres</h2>
				<p class="mx-auto max-w-3xl text-lg text-white/90 md:text-xl">
					Desarrollamos talleres donde utilizamos nuestros juegos como medio para potenciar la
					inteligencia de las personas. Ejemplos son cubos de Rubik, Ricochet Robots, Kloski,
					Abalone y muchos juegos más.
				</p>
			</div>
			<div class="grid grid-cols-1 gap-8 px-8 md:px-0 xl:grid-cols-3">
				<div
					class="flex flex-col items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
				>
					<div class="rounded-full bg-primary p-3 text-white">
						<CalendarIcon width="36" />
					</div>
					<h3 class="text-xl font-semibold text-gray-900">Disponibilidad en todo el año</h3>
					<p class="text-sm text-gray-600">Realizamos talleres durante todos los meses del año</p>
				</div>
				<div
					class="flex flex-col items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
				>
					<div class="rounded-full bg-primary p-3 text-white">
						<UsersIcon width="36" />
					</div>
					<h3 class="text-xl font-semibold text-gray-900">Para toda la familia</h3>
					<p class="text-sm text-gray-600">
						Actividades adaptadas a todas las edades y todos los públicos
					</p>
				</div>
				<div
					class="flex flex-col items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
				>
					<div class="rounded-full bg-primary p-3 text-white">
						<CanaryIcon width="36" />
					</div>
					<h3 class="text-xl font-semibold text-gray-900">En toda Canarias</h3>
					<p class="text-sm text-gray-600">
						Realizamos talleres en todas las provincias de Canarias
					</p>
				</div>
			</div>
			<div class="mt-16 grid grid-cols-1 gap-6 px-8 md:grid-cols-2 lg:grid-cols-4">
				<TallerCard title="Cubos de rubik" image="/images/photos/taller_rubik.jpg" />
				<TallerCard title="Juegos de mesa" image="/images/photos/taller_rubik_kloski.jpg" />
				<TallerCard title="Puzzles lógicos" image="/images/photos/taller_kloski.jpg" />
				<TallerCard title="Deportes mentales" image="/images/photos/taller_abalone.jpg" />
			</div>
		</div>
	</div>
</section>

<!-- Sección 5 · Eventos -->
<section class="relative overflow-hidden bg-white py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={7}
		opacity={0.8}
		mobileOpacity={0.8}
		colors={['primary']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="relative z-[2] container mx-auto px-4">
		<div class="text-center">
			<h2 class="mb-12 font-rubik text-3xl font-bold text-primary md:text-4xl">Eventos</h2>
			<div class="grid gap-6 px-8 md:grid-cols-3 md:px-24">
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
		</div>
	</div>
</section>

<!-- Sección 6 · Pro Academy -->
<section class="relative overflow-hidden bg-primary py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={7}
		opacity={0.85}
		mobileOpacity={0.85}
		colors={['white']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="relative z-[2] container mx-auto px-4">
		<div class="text-center text-white">
			<!-- Header principal -->
			<div class="mb-16">
				<h2 class="font-rubik text-3xl font-bold text-white md:text-4xl">Pro Academy</h2>
				<h3 class="font-rubik text-2xl text-white md:text-3xl">
					Masteriza el arte del Speedcubing
				</h3>
				<p class="mx-auto mt-6 max-w-3xl text-lg text-white/90 md:text-xl">
					Transforma tu pasión por los cubos en una habilidad profesional. Accede al entrenamiento
					más avanzado para llevas tus habilidades al siguiente nivel.
				</p>
			</div>

			<!-- Grid de ventajas -->
			<div class="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
				<!-- Ventaja 1 -->
				<AdvantageCard
					title="Métodos Avanzados"
					description="Domina las técnicas profesionales como CFOP, Yau, OP y más."
				>
					{#snippet icon()}
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
							/>
						</svg>
					{/snippet}
				</AdvantageCard>

				<!-- Ventaja 2 -->
				<AdvantageCard
					title="Velocidad Sub-10"
					description="Alcanza los tiempos que sueñas con entrenamientos personalizados y orientados a tus objetivos."
				>
					{#snippet icon()}
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13 10V3L4 14h7v7l9-11h-7z"
							/>
						</svg>
					{/snippet}
				</AdvantageCard>

				<!-- Ventaja 3 -->
				<AdvantageCard
					title="Entrenamiento Mental"
					description="Desarrolla mentalidad, concentración y estrategia de competición."
				>
					{#snippet icon()}
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
							/>
						</svg>
					{/snippet}
				</AdvantageCard>

				<!-- Ventaja 4 -->
				<AdvantageCard
					title="Flexibilidad Horaria"
					description="Clases personalizadas adaptadas a tu ritmo y disponibilidad"
				>
					{#snippet icon()}
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					{/snippet}
				</AdvantageCard>

				<!-- Ventaja 5 -->
				<AdvantageCard
					title="Comunidad Pro"
					description="Acceso exclusivo a torneos, eventos y comunidad de speedcubers"
				>
					{#snippet icon()}
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
							/>
						</svg>
					{/snippet}
				</AdvantageCard>

				<!-- Ventaja 6 -->
				<AdvantageCard
					title="Certificación Oficial"
					description="Obtén tu certificado de speedcuber profesional acreditado por Cerebritos"
				>
					{#snippet icon()}
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					{/snippet}
				</AdvantageCard>
			</div>

			<!-- CTA final -->
			<div class="flex flex-col items-center gap-6">
				<p class="max-w-2xl text-lg text-white/90">
					¿Listo para convertirte en un speedcuber profesional? Plazas limitadas con atención
					personalizada.
				</p>
				<div class="flex flex-col gap-4 sm:flex-row">
					<a
						href={pages.proAcademy}
						target="_blank"
						class="rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
					>
						Quiero ser Pro
					</a>
					<a
						href="#{sectionIds.contacto}"
						class="rounded-lg border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-primary"
					>
						Solicitar Información
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!--
<section class="py-32 text-4xl" id={sectionIds.logros}>
	<h2>Logros</h2>
</section>
-->

<!-- Sección 7 · Contacto -->
<section class="relative overflow-hidden bg-white py-20 md:py-32" id={sectionIds.contacto}>
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={16}
		opacity={0.8}
		mobileOpacity={0.8}
		colors={['primary']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="relative z-[2] container mx-auto px-4">
		<div class="mx-auto max-w-4xl">
			<div class="mb-12 text-center">
				<h2
					class="bg-gradient mb-4 [background-clip:text!important] font-rubik text-3xl font-bold text-transparent md:text-4xl"
				>
					Contacto
				</h2>
				<p class="mx-auto max-w-3xl text-lg text-gray-600 md:text-xl">
					¿Tienes preguntas sobre nuestros talleres o quieres saber más sobre Cerebritos? Estamos
					aquí para ayudarte. Envíanos un mensaje y te responderemos lo antes posible.
				</p>
			</div>

			<div class="space-y-12">
				<!-- Información de contacto -->
				<div class="space-y-12">
					<h3 class="text-2xl font-semibold text-text-primary">Información de Contacto</h3>

					<div class="grid grid-cols-1 gap-8 md:grid-cols-3">
						<div class="flex items-start space-x-4">
							<div
								class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10"
							>
								<svg
									class="h-6 w-6 text-primary"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									/>
								</svg>
							</div>
							<div>
								<h4 class="font-semibold text-text-primary">Correo electrónico</h4>
								<p class="text-text-secondary">entrenandocerebritos@gmail.com</p>
							</div>
						</div>

						<div class="flex items-start space-x-4">
							<div
								class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10"
							>
								<svg
									class="h-6 w-6 text-primary"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
									/>
								</svg>
							</div>
							<div>
								<h4 class="font-semibold text-text-primary">Teléfono</h4>
								<p class="text-text-secondary">+34 618 94 08 66</p>
							</div>
						</div>

						<div class="flex items-start space-x-4">
							<div
								class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10"
							>
								<svg
									class="h-6 w-6 text-primary"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
									/>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
									/>
								</svg>
							</div>
							<div>
								<h4 class="font-semibold text-text-primary">Ubicación</h4>
								<p class="text-text-secondary">La Orotava, Tenerife, España</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Formulario de contacto -->
				<div class="space-y-6">
					<h3 class="text-2xl font-semibold text-text-primary">Envíanos un mensaje</h3>

					<form class="space-y-6" onsubmit={handleSubmit}>
						<div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
							<div>
								<label for="name" class="mb-2 block text-sm font-medium text-text-primary">
									Nombre completo <span class="text-red-600">*</span>
								</label>
								<input
									type="text"
									id="name"
									name="name"
									required
									class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary"
									placeholder="Tu nombre"
								/>
							</div>

							<div>
								<label for="email" class="mb-2 block text-sm font-medium text-text-primary">
									Correo electrónico <span class="text-red-600">*</span>
								</label>
								<input
									type="email"
									id="email"
									name="email"
									required
									class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary"
									placeholder="tu@email.com"
								/>
							</div>
						</div>

						<div>
							<label for="phone" class="mb-2 block text-sm font-medium text-text-primary">
								Teléfono (opcional)
							</label>
							<input
								type="tel"
								id="phone"
								name="phone"
								class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary"
								placeholder="+34 600 000 000"
							/>
						</div>

						<div>
							<label for="subject" class="mb-2 block text-sm font-medium text-text-primary">
								Asunto <span class="text-red-600">*</span>
							</label>
							<select
								id="subject"
								name="subject"
								required
								class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary"
							>
								<option value="">Selecciona un motivo</option>
								<option value="informacion">Información general</option>
								<option value="talleres">Talleres y actividades</option>
								<option value="inscripcion">Inscripciones</option>
								<option value="colaboracion">Colaboración</option>
								<option value="otro">Otro motivo</option>
							</select>
						</div>

						<div>
							<label for="message" class="mb-2 block text-sm font-medium text-text-primary">
								Mensaje <span class="text-red-600">*</span>
							</label>
							<textarea
								id="message"
								name="message"
								required
								rows="5"
								class="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary"
								placeholder="Cuéntanos cómo podemos ayudarte..."
							></textarea>
						</div>

						<div class="flex items-start space-x-2">
							<input
								type="checkbox"
								id="privacy"
								name="privacy"
								required
								class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
							/>
							<label for="privacy" class="text-sm text-text-secondary">
								Acepto la <a
									href="/politica-privacidad"
									target="_blank"
									class="text-primary hover:underline">política de privacidad</a
								>
								y el
								<a href="/aviso-legal" target="_blank" class="text-primary hover:underline"
									>aviso legal</a
								> <span class="text-red-600">*</span>
							</label>
						</div>

						<button
							type="submit"
							class="w-full rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
						>
							Enviar mensaje
						</button>
					</form>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Modal de notificación -->
<Modal isOpen={modalIsOpen} title={modalTitle} message={modalMessage} type={modalType} />
