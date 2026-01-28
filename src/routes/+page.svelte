<script lang="ts">
	import BenefitCard from '$lib/components/cards/BenefitCard.svelte';
	import EventCard from '$lib/components/cards/EventCard.svelte';
	import TallerCard from '$lib/components/cards/TallerCard.svelte';
	import Modal from '$lib/components/ui/Modal.svelte';
	import {
		BrainIcon,
		ChatIcon,
		LightIcon,
		CalendarIcon,
		UsersIcon,
		CanaryIcon,
		TrophyIcon,
		SchoolIcon,
		RankingIcon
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

<section
	class="bg-white-gradient grid gap-8 py-16 md:gap-4 md:px-32 lg:grid-cols-2 lg:py-32"
	id={sectionIds.inicio}
>
	<div class="flex items-center justify-center px-4 lg:hidden">
		<img src="/images/photos/cerebritos.jpg" class="rounded-2xl" alt="" />
	</div>
	<div class="flex flex-col justify-center px-4 text-center font-rubik md:px-0 md:text-left">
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
		<img src="/images/photos/cerebritos.jpg" class="rounded-2xl" alt="" />
	</div>
</section>

<section class="flex flex-col gap-24 py-16 md:px-24 md:py-32 lg:py-32">
	<div
		class="flex flex-col items-center justify-start gap-4 px-8 md:px-32"
		id={sectionIds.queEsCerebritos}
	>
		<h2
			class="bg-gradient [background-clip:text!important] text-center font-rubik text-4xl text-transparent"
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
				class="bg-gradient [background-clip:text!important] text-center font-rubik text-4xl text-transparent"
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
		<h2 class="bg-gradient [background-clip:text!important] font-rubik text-4xl text-transparent">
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
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
	<h2 class="bg-gradient [background-clip:text!important] font-rubik text-4xl text-transparent">
		Eventos
	</h2>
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
</section>

<div class="bg-white-gradient">
	<section
		class="flex flex-col items-center gap-12 py-16 text-center text-4xl md:py-32"
		id={sectionIds.cerebritosProAcademy}
	>
		<div class="flex flex-col gap-2">
			<h2 class="bg-gradient [background-clip:text!important] font-rubik text-4xl text-transparent">
				Pro Academy
			</h2>
			<h3 class="bg-gradient [background-clip:text!important] font-rubik text-3xl text-transparent">
				Masteriza el arte del Speedcubing
			</h3>
			<p class="text-md text-wrap text-text-secondary">
				Encuentra tu mejor versión mediante el progreso.<br />Técnicas avanzadas, algoritmos
				profesionales y entrenamiento personalizado.
			</p>
		</div>
		<a
			href={pages.proAcademy}
			target="_blank"
			class="w-full rounded-lg bg-primary/70 px-4 py-2 text-3xl text-center text-white transition-colors duration-150 ease-in-out hover:bg-primary/90 lg:w-auto"
			>Quiero ser Pro</a
		>
	</section>
</div>

<section class="py-32 text-4xl" id={sectionIds.logros}>
	<h2>Logros</h2>
</section>

<section class="bg-white-gradient px-4 py-16 md:px-8 lg:px-16" id={sectionIds.contacto}>
	<div class="mx-auto max-w-4xl">
		<div class="mb-12 text-center">
			<h2
				class="bg-gradient mb-4 [background-clip:text!important] font-rubik text-4xl text-transparent"
			>
				Contacto
			</h2>
			<p class="text-lg text-text-secondary">
				¿Tienes preguntas sobre nuestros talleres o quieres saber más sobre Cerebritos? Estamos aquí
				para ayudarte. Envíanos un mensaje y te responderemos lo antes posible.
			</p>
		</div>

		<div class="space-y-12">
			<!-- Información de contacto -->
			<div class="space-y-12">
				<h3 class="text-2xl font-semibold text-text-primary">Información de Contacto</h3>

				<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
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
							<p class="text-text-secondary">info@cerebritos.org</p>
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
							<p class="text-text-secondary">[Número de contacto]</p>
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
							<p class="text-text-secondary">Canarias, España</p>
						</div>
					</div>
				</div>

				<div class="rounded-lg bg-primary/5 p-6">
					<h4 class="mb-2 font-semibold text-text-primary">¿Prefieres hablar directamente?</h4>
					<p class="mb-4 text-sm text-text-secondary">
						Puedes escribirnos directamente a nuestro correo o llamarnos para resolver cualquier
						duda sobre nuestros talleres y actividades.
					</p>
					<div class="flex flex-col gap-3 sm:flex-row">
						<a
							href="mailto:info@cerebritos.org"
							class="rounded-lg bg-primary px-4 py-2 text-center text-white transition-colors hover:bg-primary/90"
						>
							Enviar correo
						</a>
						<a
							href="tel:[Número de contacto]"
							class="rounded-lg border border-primary px-4 py-2 text-center text-primary transition-colors hover:bg-primary/10"
						>
							Llamar ahora
						</a>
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
								Nombre completo *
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
								Correo electrónico *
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
							Asunto *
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
							Mensaje *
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
							Acepto la <a href="/politica-privacidad" class="text-primary hover:underline"
								>política de privacidad</a
							>
							y el <a href="/aviso-legal" class="text-primary hover:underline">aviso legal</a> *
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
</section>

<!-- Modal de notificación -->
<Modal isOpen={modalIsOpen} title={modalTitle} message={modalMessage} type={modalType} />
