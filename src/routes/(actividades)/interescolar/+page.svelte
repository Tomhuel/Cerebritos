<script lang="ts">
	import FlipCard from '$lib/components/ui/cards/FlipCard.svelte';
	import FloatingShapes from '$lib/components/ui/FloatingShapes.svelte';
	import { pages } from '$lib/config/pages';

	// Estado del modal
	let modalIsOpen = $state(false);
	let modalType = $state<'success' | 'error'>('success');
	let modalTitle = $state('');
	let modalMessage = $state('');

	// Estado del modal de confirmación
	let confirmationModalOpen = $state(false);

	// Estado del formulario
	let formData = $state({
		schoolName: '',
		municipality: '',
		island: '',
		email: '',
		groupName: '',
		participants: [] as Array<{
			name: string;
			age: string;
			grade: string;
		}>, // Array para múltiples participantes con datos completos
		category: '',
		dataProtectionConsent: false,
		audiovisualConsent: true
	});

	// Estado para las tarjetas flip
	let flippedCards = $state<{ [key: string]: boolean }>({});

	// Funciones para manejar participantes
	function addParticipant() {
		if (formData.participants.length < 4) {
			formData.participants = [...formData.participants, { name: '', age: '', grade: '' }];
		}
	}

	function removeParticipant(index: number) {
		formData.participants = formData.participants.filter((_, i) => i !== index);
	}

	// Estado del carrusel - automático
	let currentSlide = $state(0);
	const carouselImages = [
		{
			large: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (1)_1920w.jpg',
			medium: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (1)_768w.jpg',
			thumb: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (1)_thumb.jpg',
			alt: 'Interescolar Cerebritos 1'
		},
		{
			large: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (85)_1920w.jpg',
			medium: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (85)_768w.jpg',
			thumb: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (85)_thumb.jpg',
			alt: 'Interescolar Cerebritos 2'
		},
		{
			large: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (48)_1920w.jpg',
			medium: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (48)_768w.jpg',
			thumb: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (48)_thumb.jpg',
			alt: 'Interescolar Cerebritos 4'
		},
		{
			large: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (36)_1920w.jpg',
			medium: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (36)_768w.jpg',
			thumb: '/images/photos/optimized/CEREBRITOS LAGO MARTIANEZ (36)_thumb.jpg',
			alt: 'Interescolar Cerebritos 5'
		}
	];

	$effect(() => {
		const updateHeights = () => {
			const grupalGrid = document.querySelector('#grupal-grid') as HTMLElement;
			const individualGrid = document.querySelector('#individual-grid') as HTMLElement;

			if (grupalGrid && individualGrid) {
				const grupalHeight = grupalGrid.offsetHeight + 'px';
				individualGrid.style.height = grupalHeight;
			}
		};

		updateHeights();
		window.addEventListener('resize', updateHeights);

		return () => {
			window.removeEventListener('resize', updateHeights);
		};
	});

	// Carrusel automático
	$effect(() => {
		const interval = setInterval(() => {
			currentSlide = (currentSlide + 1) % carouselImages.length;
		}, 3000); // Cambiar cada 3 segundos

		return () => clearInterval(interval);
	});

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

	function toggleCard(cardId: string) {
		flippedCards[cardId] = !flippedCards[cardId];
	}

	function handleSubmit(event: Event) {
		event.preventDefault();
		confirmationModalOpen = true;
	}

	async function confirmSubmission() {
		confirmationModalOpen = false;

		try {
			const response = await fetch('/api/interescolar-inscription', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(formData)
			});

			if (response.ok) {
				modalType = 'success';
				modalTitle = '¡Inscripción enviada correctamente!';
				modalMessage =
					'Gracias por inscribir tu centro en Interescolar Cerebritos. Te contactaremos pronto con más información.';
				modalIsOpen = true;
				// Resetear formulario
				formData = {
					schoolName: '',
					municipality: '',
					island: '',
					email: '',
					groupName: '',
					participants: [],
					category: '',
					dataProtectionConsent: false,
					audiovisualConsent: false
				};
			} else {
				const errorData = await response.json();
				modalType = 'error';
				modalTitle = 'Error al enviar la inscripción';
				modalMessage = errorData.message || 'Por favor, inténtalo de nuevo más tarde.';
				modalIsOpen = true;
			}
		} catch (error) {
			console.error('Error:', error);
			modalType = 'error';
			modalTitle = 'Error de conexión';
			modalMessage = 'No se pudo enviar la inscripción. Revisa tu conexión e inténtalo de nuevo.';
			modalIsOpen = true;
		}
	}

	function handleModalClose() {
		modalIsOpen = false;
	}
</script>

<svelte:head>
	<title>Interescolar Cerebritos - Cerebritos</title>
	<meta
		name="description"
		content="Participa en Interescolar Cerebritos, el reto educativo que despierta el talento y la creatividad de los centros del Archipiélago Canario."
	/>
</svelte:head>

<!-- Sección 1 · Carrusel de imágenes como fondo -->
<section class="relative flex min-h-screen items-center justify-center overflow-hidden">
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
					class="h-full w-full object-cover transition-all duration-300"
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
				Interescolar Cerebritos
			</h1>
			<p class="mx-auto mb-8 max-w-3xl text-lg text-white/90 md:text-xl lg:text-2xl">
				La competición educativa que despierta mentes brillantes.
			</p>
			<a
				href="#inscripcion"
				class="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary/90 hover:shadow-lg"
			>
				Inscribir mi centro
			</a>
		</div>
	</div>
</section>

<!-- Sección 2 · ¿Qué es Interescolar Cerebritos? -->
<section class="relative overflow-hidden bg-gradient-to-br from-white to-gray-50 py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={7}
		opacity={0.8}
		mobileOpacity={0.8}
		colors={['primary']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="container mx-auto px-4">
		<div class="mx-auto max-w-4xl text-center">
			<h2 class="mb-8 font-rubik text-3xl font-bold text-gray-900 md:text-4xl">
				¿Qué es Interescolar Cerebritos?
			</h2>
			<p class="text-lg leading-relaxed text-gray-600 md:text-xl">
				Interescolar Cerebritos es un concurso educativo que reúne a centros escolares para poner a
				prueba el ingenio y la creatividad del alumnado.
			</p>
			<p class="mt-4 text-lg leading-relaxed text-gray-600 md:text-xl">
				A través de puzzles, retos y juegos educativos, los estudiantes participan en actividades
				diseñadas para estimular inteligencias múltiples, fomentar el trabajo en equipo y aprender
				de una forma divertida y motivadora.
			</p>
		</div>
	</div>
</section>

<!-- Sección 3 · Centros educativos participantes -->
<section class="relative overflow-hidden bg-primary py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={7}
		opacity={0.85}
		mobileOpacity={0.85}
		colors={['white']}
		useThemeColors={true}
		useGradient={true}
	/>

	<div class="container mx-auto px-4">
		<div class="text-center text-white">
			<h2 class="mb-8 font-rubik text-3xl font-bold text-white md:text-4xl">
				Centros educativos participantes
			</h2>
			<p class="mx-auto mb-12 max-w-3xl text-lg text-white/90 md:text-xl">
				<!--
				Descubre los centros educativos que ya forman parte de Interescolar Cerebritos y están
				demostrando su talento en cada reto.
				-->
				Cada vez más centros educativos se están sumando a la Interescolar Cerebritos y demostrando su talento en cada reto. La participación sigue creciendo y ya contamos con el interés de distintos colegios de la isla.
			</p>
			<!--
			<a
				href="#centros"
				class="inline-flex items-center justify-center rounded-lg border-2 border-white bg-white px-8 py-4 text-lg font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
			>
				Ver centros inscritos
			</a>
			-->
		</div>
	</div>
</section>

<!-- Sección 4 · ¿Cómo funciona Interescolar Cerebritos? -->
<section class="relative overflow-hidden py-20 md:py-32">
	<div class="relative z-10 container mx-auto px-4">
		<div class="mx-auto max-w-4xl text-center">
			<h2 class="mb-12 text-center font-rubik text-3xl font-bold text-gray-900 md:text-4xl">
				¿Cómo funciona Interescolar Cerebritos?
			</h2>
			<div class="mx-auto prose prose-lg text-gray-600">
				<p class="text-lg leading-relaxed">
					Interescolar Cerebritos se desarrolla a través de distintas fases con retos educativos
					comunes para todos los centros participantes.
				</p>
				<p class="mt-4 text-lg leading-relaxed">
					Cada centro deberá enviar un vídeo resolviendo el reto propuesto en cada fase. El número
					de participantes por fase es limitado, y solo los centros que se clasifiquen con la
					puntuación más alta pasarán a la siguiente ronda, avanzando progresivamente hasta la fase
					final del concurso.
				</p>
				<a
					href={pages.normativaCampeonato}
					class="inline-flex items-center justify-center rounded-lg border-2 bg-primary px-8 py-4 text-lg font-semibold text-white no-underline transition-all hover:bg-primary/80 hover:underline hover:shadow-lg"
					target="_blank"
				>
					Ver normativa
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Sección 5 · Categorías -->
<section class="relative overflow-hidden py-20 md:py-32">
	<!-- Fondo con difuminado -->
	<div class="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-secondary"></div>
	<div class="relative z-10 container mx-auto px-4">
		<h2 class="mb-16 text-center font-rubik text-3xl font-bold text-white md:text-4xl">
			Categorías
		</h2>
		<p class="mx-auto mb-12 max-w-3xl text-center text-lg text-white/90 md:text-xl">
			En esta primera edición de Interescolar Cerebritos, haremos retos en la que será indispensable
			el uso de cubos de Rubik 3x3x3, separados en las siguientes categorías:
		</p>

		<div class="grid gap-32 md:grid-cols-2">
			<!-- Categoría Grupal - Columna izquierda (VERDE) -->
			<div class="flex flex-col justify-between text-center">
				<div>
					<h3 class="mb-6 font-rubik text-2xl font-bold text-white md:text-3xl">
						Categoría Grupal
					</h3>
					<p class="mb-8 text-lg text-white/90">
						Pensada para fomentar el trabajo en equipo, la cooperación y la resolución conjunta de
						retos.
					</p>
				</div>

				<div class="grid grid-cols-2 gap-4" id="grupal-grid">
					<FlipCard
						title="Resolver 12 cubos"
						description="Resolver 12 cubos en el menor tiempo posible en un equipo de 4 personas"
						icon="<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='lucide lucide-users-icon lucide-users h-8 w-8 mx-auto'><path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><path d='M16 3.128a4 4 0 0 1 0 7.744'/><path d='M22 21v-2a4 4 0 0 0-3-3.87'/><circle cx='9' cy='7' r='4'/></svg>"
						colorClass="text-primary"
						flipped={flippedCards['grupal-1']}
						onclick={() => toggleCard('grupal-1')}
					/>

					<FlipCard
						title="Doble mano"
						description="Resolver 2 cubos en pareja, uno con una mano y otro con la otra"
						icon="<svg class='h-8 w-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z' /></svg>"
						colorClass="text-primary"
						flipped={flippedCards['grupal-2']}
						onclick={() => toggleCard('grupal-2')}
					/>

					<FlipCard
						title="Dúos a ciegas"
						description="Se formarán 2 parejas, donde 1 de la pareja se tapará los ojos y moverá el cubo, y el otro le dará indicaciones de los movimientos a realizar."
						icon="<svg class='h-8 w-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M13 10V3L4 14h7v7l9-11h-7z' /></svg>"
						colorClass="text-primary"
						flipped={flippedCards['grupal-3']}
						onclick={() => toggleCard('grupal-3')}
					/>

					<FlipCard
						title="Final - Relevos"
						description="El equipo resolverá 4 cubos 3x3 a modo de relevos (1 por participante)."
						icon="<svg class='h-8 w-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>"
						colorClass="text-primary"
						flipped={flippedCards['grupal-4']}
						onclick={() => toggleCard('grupal-4')}
					/>
				</div>
			</div>

			<!-- Categoría Individual - Columna derecha (AZUL) -->
			<div class="flex flex-col justify-between text-center">
				<div>
					<h3 class="mb-6 font-rubik text-2xl font-bold text-white md:text-3xl">
						Categoría Individual
					</h3>
					<p class="mb-8 text-lg text-white/90">
						Diseñada para destacar las habilidades personales, la iniciativa y el pensamiento
						crítico.
					</p>
				</div>

				<div class="flex flex-col gap-6">
					<div class="grid grid-cols-2 items-center gap-4" id="individual-grid">
						<FlipCard
							title="Media de 5 tiempos de 3x3"
							description="Se realiza una media de 5 tiempos de 3x3, donde se descarta el mejor y el peor tiempo."
							icon="<svg class='h-8 w-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>"
							colorClass="text-secondary"
							flipped={flippedCards['individual-1']}
							onclick={() => toggleCard('individual-1')}
						/>

						<FlipCard
							title="Media de 5 en directo"
							description="Se realizará una media de 5 tiempos de 3x3, en presencial o en directo."
							icon="<svg class='h-8 w-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' /><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' /></svg>"
							colorClass="text-secondary"
							flipped={flippedCards['individual-2']}
							onclick={() => toggleCard('individual-2')}
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Sección 6 · Beneficios para los centros educativos -->
<section
	class="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white py-20 md:py-32"
>
	<!-- Formas geométricas flotantes con colores temáticos -->
	<FloatingShapes
		shapes={11}
		opacity={0.5}
		mobileOpacity={0.7}
		colors={['primary']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="container mx-auto px-4">
		<h2 class="mb-16 text-center font-rubik text-3xl font-bold text-gray-900 md:text-4xl">
			Beneficios para los centros educativos
		</h2>

		<div class="mx-auto max-w-4xl space-y-12">
			<!-- Beneficio 1 - Izquierda -->
			<div class="flex items-center gap-8">
				<div class="flex-1 text-right">
					<h3 class="mb-3 font-rubik text-2xl font-bold text-primary">Aprendizaje motivador</h3>
					<p class="text-lg text-gray-600">
						El alumnado aprende de forma divertida a través de retos y juegos educativos.
					</p>
				</div>
				<div class="flex-shrink-0">
					<div class="rounded-full bg-primary p-6 text-white">
						<svg class="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 14l9-5-9-5-9 5 9 5z"
							/>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
							/>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
							/>
						</svg>
					</div>
				</div>
			</div>

			<!-- Beneficio 2 - Derecha -->
			<div class="flex items-center gap-8">
				<div class="flex-shrink-0">
					<div class="rounded-full bg-secondary p-6 text-white">
						<svg class="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
							/>
						</svg>
					</div>
				</div>
				<div class="flex-1">
					<h3 class="mb-3 font-rubik text-2xl font-bold text-secondary">
						Desarrollo de inteligencias múltiples
					</h3>
					<p class="text-lg text-gray-600">
						Se trabajan habilidades cognitivas, creativas, sociales y emocionales.
					</p>
				</div>
			</div>

			<!-- Beneficio 3 - Izquierda -->
			<div class="flex items-center gap-8">
				<div class="flex-1 text-right">
					<h3 class="mb-3 font-rubik text-2xl font-bold text-primary">
						Fomento del trabajo en equipo y la participación
					</h3>
					<p class="text-lg text-gray-600">
						Refuerza la colaboración entre estudiantes y la implicación del centro.
					</p>
				</div>
				<div class="flex-shrink-0">
					<div class="rounded-full bg-primary p-6 text-white">
						<svg class="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
							/>
						</svg>
					</div>
				</div>
			</div>

			<!-- Beneficio 4 - Derecha -->
			<div class="flex items-center gap-8">
				<div class="flex-shrink-0">
					<div class="rounded-full bg-secondary p-6 text-white">
						<svg class="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					</div>
				</div>
				<div class="flex-1">
					<h3 class="mb-3 font-rubik text-2xl font-bold text-secondary">
						Visibilidad para el centro educativo
					</h3>
					<p class="text-lg text-gray-600">
						Participar permite dar a conocer el centro dentro del Archipiélago Canario.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Sección 7 · Inscripción -->
<section id="inscripcion" class="relative overflow-hidden bg-primary py-20 md:py-32">
	<!-- Formas geométricas flotantes -->
	<FloatingShapes
		shapes={11}
		opacity={0.85}
		mobileOpacity={0.85}
		colors={['white']}
		useThemeColors={true}
		useGradient={false}
	/>

	<div class="container mx-auto px-4">
		<div class="mx-auto max-w-2xl">
			<div class="text-center text-white">
				<h2 class="mb-8 font-rubik text-3xl font-bold text-white md:text-4xl">Inscripción</h2>
				<p class="mb-12 text-lg text-white/90">
					Completa el siguiente formulario para inscribir a tu centro educativo en Interescolar
					Cerebritos y comenzar la aventura.
				</p>
			</div>

			<form class="space-y-6" onsubmit={handleSubmit}>
				<div>
					<label for="schoolName" class="mb-2 block text-sm font-medium text-white">
						Nombre del centro educativo <span class="text-red-500">*</span>
					</label>
					<input
						type="text"
						id="schoolName"
						bind:value={formData.schoolName}
						required
						class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
						placeholder=""
					/>
				</div>

				<div>
					<label for="municipality" class="mb-2 block text-sm font-medium text-white">
						Municipio <span class="text-red-500">*</span>
					</label>
					<input
						type="text"
						id="municipality"
						bind:value={formData.municipality}
						required
						class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
						placeholder=""
					/>
				</div>

				<div>
					<label for="island" class="mb-2 block text-sm font-medium text-white">
						Isla <span class="text-red-500">*</span>
					</label>
					<select
						id="island"
						bind:value={formData.island}
						required
						class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
					>
						<option value="">Selecciona una isla</option>
						<option value="Tenerife">Tenerife</option>
						<option value="Gran Canaria">Gran Canaria</option>
						<option value="La Palma">La Palma</option>
						<option value="La Gomera">La Gomera</option>
						<option value="El Hierro">El Hierro</option>
						<option value="Lanzarote">Lanzarote</option>
						<option value="Fuerteventura">Fuerteventura</option>
					</select>
				</div>

				<div>
					<label for="groupname" class="mb-2 block text-sm font-medium text-white">
						Nombre del grupo <span class="text-red-500">*</span>
					</label>
					<input
						type="text"
						id="groupname"
						bind:value={formData.groupName}
						required
						class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
						placeholder="Nombre del grupo"
					/>
				</div>

				<div>
					<label for="email" class="mb-2 block text-sm font-medium text-white">
						Correo electrónico <span class="text-red-500">*</span>
					</label>
					<input
						type="email"
						id="email"
						bind:value={formData.email}
						required
						class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
						placeholder="correo@centro.edu"
					/>
				</div>

				<div>
					<label for="participants" class="mb-2 block text-sm font-medium text-white">
						Datos de los participantes (máximo 4) <span class="text-red-500">*</span>
					</label>
					<div class="space-y-4">
						{#each formData.participants as participant, index}
							<div class="rounded-lg border border-white/20 bg-white/5 p-4">
								<div class="mb-3 flex items-center justify-between">
									<h5 class="font-medium text-white">Participante {index + 1}</h5>
									{#if formData.participants.length > 1}
										<button
											type="button"
											onclick={() => removeParticipant(index)}
											class="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
										>
											Eliminar
										</button>
									{/if}
								</div>
								<div class="grid gap-3 md:grid-cols-3">
									<div>
										<label for="name-{index}" class="mb-1 block text-xs font-medium text-white/80">
											Nombre completo <span class="text-red-500">*</span>
										</label>
										<input
											type="text"
											id="name-{index}"
											bind:value={formData.participants[index].name}
											required
											class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
											placeholder="Nombre del participante"
										/>
									</div>
									<div>
										<label for="age-{index}" class="mb-1 block text-xs font-medium text-white/80">
											Edad <span class="text-red-500">*</span>
										</label>
										<input
											type="number"
											id="age-{index}"
											bind:value={formData.participants[index].age}
											required
											min="6"
											max="18"
											class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
											placeholder="Edad"
										/>
									</div>
									<div>
										<label for="grade-{index}" class="mb-1 block text-xs font-medium text-white/80">
											Curso <span class="text-red-500">*</span>
										</label>
										<select
											id="grade-{index}"
											bind:value={formData.participants[index].grade}
											required
											class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
										>
											<option value="">Selecciona curso</option>
											<option value="1º Primaria">1º Primaria</option>
											<option value="2º Primaria">2º Primaria</option>
											<option value="3º Primaria">3º Primaria</option>
											<option value="4º Primaria">4º Primaria</option>
											<option value="5º Primaria">5º Primaria</option>
											<option value="6º Primaria">6º Primaria</option>
											<option value="1º ESO">1º ESO</option>
											<option value="2º ESO">2º ESO</option>
											<option value="3º ESO">3º ESO</option>
											<option value="4º ESO">4º ESO</option>
										</select>
									</div>
								</div>
							</div>
						{/each}
						{#if formData.participants.length < 4}
							<button
								type="button"
								onclick={addParticipant}
								class="w-full rounded-lg border-2 border-dashed border-white/50 px-4 py-3 font-medium text-white transition-colors hover:border-white hover:bg-white/10"
							>
								+ Añadir participante
							</button>
						{/if}
					</div>
				</div>

				<div>
					<label for="category" class="mb-2 block text-sm font-medium text-white">
						Categoría en la que participa <span class="text-red-500">*</span>
					</label>
					<select
						id="category"
						bind:value={formData.category}
						required
						class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20"
					>
						<option value="">Selecciona una categoría</option>
						<option value="grupal">Grupal</option>
						<option value="individual">Individual</option>
					</select>
				</div>

				<div class="flex items-start">
					<input
						type="checkbox"
						id="dataProtectionConsent"
						bind:checked={formData.dataProtectionConsent}
						required
						class="mt-1 h-4 w-4 min-w-4 rounded border-gray-300 bg-white text-primary focus:ring-primary"
					/>
					<label for="dataProtectionConsent" class="ml-3 text-sm text-white">
						Acepto la política de protección de datos y autorizo el tratamiento de la información
						proporcionada según la normativa vigente. <span class="text-red-500">*</span>
					</label>
				</div>

				<button
					type="submit"
					class="w-full rounded-lg bg-white px-6 py-4 text-lg font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
				>
					Enviar inscripción
				</button>
			</form>
		</div>
	</div>
</section>

<!-- Modal de confirmación -->
{#if confirmationModalOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		onkeydown={(e) => e.key === 'Escape' && (confirmationModalOpen = false)}
		role="dialog"
		aria-modal="true"
		aria-labelledby="confirmation-title"
		tabindex="-1"
	>
		<div class="mx-4 max-w-md rounded-lg bg-white p-6 shadow-xl">
			<div class="mb-4">
				<div class="mb-4 text-center text-4xl flex justify-center items-center">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="lucide lucide-clipboard-list-icon lucide-clipboard-list text-primary w-16 h-16"
						><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path
							d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
						/><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path
							d="M8 16h.01"
						/></svg
					>
				</div>
				<h3 id="confirmation-title" class="text-xl font-semibold text-gray-900">
					Confirmar inscripción
				</h3>
			</div>
			<p class="mb-6 text-gray-600">
				A continuación, enviarás una solicitud de inscripción a Cerebritos Interescolar. ¿Nos das
				consentimiento para públicar y/o utilizar el material audiovisual que nos envíen para la
				competición?
			</p>

			<div class="mb-6 flex items-start">
				<input
					type="checkbox"
					id="audiovisualConsent"
					bind:checked={formData.audiovisualConsent}
					class="mt-1 h-4 w-4 rounded border-gray-300 bg-white text-primary focus:ring-primary"
				/>
				<label for="audiovisualConsent" class="ml-3 text-sm text-gray-700">
					Sí, autorizo el uso de material audiovisual
				</label>
			</div>

			<div class="flex gap-3">
				<button
					onclick={() => (confirmationModalOpen = false)}
					class="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50"
				>
					Cancelar
				</button>
				<button
					onclick={confirmSubmission}
					class="flex-1 rounded-lg bg-primary px-4 py-2 text-white transition-colors hover:bg-primary/90"
				>
					Enviar
				</button>
			</div>
		</div>
	</div>
{/if}

<!-- Modal -->
{#if modalIsOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		onclick={handleModalClose}
		onkeydown={(e) => e.key === 'Escape' && handleModalClose()}
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
		tabindex="-1"
	>
		<div class="mx-4 max-w-md rounded-lg bg-white p-6 shadow-xl">
			<div class="mb-4">
				{#if modalType === 'success'}
					<div class="mb-4 text-center text-4xl">✅</div>
				{:else}
					<div class="mb-4 text-center text-4xl">❌</div>
				{/if}
				<h3 id="modal-title" class="text-xl font-semibold text-gray-900">{modalTitle}</h3>
			</div>
			<p class="mb-6 text-gray-600">{modalMessage}</p>
			<button
				onclick={handleModalClose}
				class="w-full rounded-lg bg-primary px-4 py-2 text-white transition-colors hover:bg-primary/90"
			>
				Cerrar
			</button>
		</div>
	</div>
{/if}
