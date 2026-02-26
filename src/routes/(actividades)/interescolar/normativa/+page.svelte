<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';

	// Estado para el índice activo
	let activeSection = $state<string>('');

	// Secciones del documento
	const sections: Array<{ id: string; title: string }> = [
		{ id: 'estructura-general', title: '1. Estructura General del Concurso' },
		{ id: 'formato-equipos', title: '2. Formato de Equipos' },
		{ id: 'retos-equipos', title: '3. Retos del Formato de Equipos' },
		{ id: 'formato-individual', title: '4. Formato Individual' },
		{ id: 'primera-ronda', title: '5. Primera Ronda – Media de 5 Resoluciones' },
		{ id: 'segunda-ronda', title: '6. Segunda Ronda – Final: Media de 5 en Directo' },
		{ id: 'disposiciones-finales', title: '7. Disposiciones Finales' }
	];

	// Subsecciones para navegación detallada
	const subsections: Record<string, Array<{ id: string; title: string }>> = {
		'estructura-general': [
			{ id: 'categorias', title: '1.1. Categorías del Concurso' },
			{ id: 'rondas', title: '1.2. Rondas del Concurso' },
			{ id: 'participacion', title: '1.3. Participación de los Centros Educativos' }
		],
		'formato-equipos': [{ id: 'composicion', title: '2.1. Composición de los Equipos' }],
		'retos-equipos': [
			{ id: 'doce-cubos', title: '3.1. Primera Ronda – "12 Cubos"' },
			{ id: 'doble-mano', title: '3.2. Segunda Ronda – "Doble Mano"' },
			{ id: 'team-blind', title: '3.3. Semifinal – "Dúos a ciegas"' },
			{ id: 'relevo', title: '3.4. Final – "Relevo"' }
		],
		'formato-individual': [
			{ id: 'estructura-individual', title: '4.1. Estructura de la Competición Individual' }
		],
		'primera-ronda': [
			{ id: 'preparacion', title: '5.2. Preparación del Cubo' },
			{ id: 'inspeccion', title: '5.3. Inspección del Cubo' },
			{ id: 'inicio-fin', title: '5.4. Inicio y Finalización de la Resolución' },
			{ id: 'validez', title: '5.5. Validez de la Resolución' },
			{ id: 'calculo-media', title: '5.6. Cálculo de la Media' }
		],
		'segunda-ronda': [
			{ id: 'descripcion-general', title: '6.1. Descripción General' },
			{ id: 'objetivo-live', title: '6.2. Objetivo de la Ronda en Directo' },
			{ id: 'clasificacion', title: '6.3. Clasificación para la Final' },
			{ id: 'reglas-segunda', title: '6.4. Reglas de la Segunda Ronda' }
		],
		'disposiciones-finales': [
			{ id: 'integridad', title: '7.1. Integridad y Conducta' },
			{ id: 'manipulaciones', title: '7.2. Manipulaciones Prohibidas' },
			{ id: 'casos-no-previstos', title: '7.3. Casos No Previstos' }
		]
	};

	// Observador de intersección para actualizar la sección activa
	onMount(() => {
		const observerOptions = {
			root: null,
			rootMargin: '-20% 0px -70% 0px',
			threshold: 0
		};

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					activeSection = entry.target.id;
				}
			});
		}, observerOptions);

		// Observar todas las secciones
		document.querySelectorAll('h2[id], h3[id]').forEach((section) => {
			observer.observe(section);
		});

		return () => observer.disconnect();
	});

	// Función para hacer scroll a una sección
	function scrollToSection(sectionId: string) {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	// Función para expandir/contraer subsecciones
	let expandedSections = $state<Set<string>>(new Set());

	function toggleSection(sectionId: string) {
		if (expandedSections.has(sectionId)) {
			expandedSections.delete(sectionId);
		} else {
			expandedSections.add(sectionId);
		}
		expandedSections = new Set(expandedSections);
	}
</script>

<svelte:head>
	<title>Normativa de Interescolar Cerebritos - Cerebritos</title>
	<meta
		name="description"
		content="Reglamento oficial del Concurso de Cubos - Formato de Equipos e Individual de Cerebritos"
	/>
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<div class="bg-primary text-white">
		<div class="container mx-auto px-4 py-16">
			<div class="mx-auto max-w-4xl text-center">
				<h1 class="mb-6 font-rubik text-4xl font-bold md:text-5xl">
					Normativa de Interescolar Cerebritos
				</h1>
				<p class="text-primary-100 text-lg md:text-xl">
					Reglamento Oficial de la Interescolar Cerebritos – Formato de Equipos e Individual
				</p>
			</div>
		</div>
	</div>

	<!-- Contenido principal -->
	<div class="container mx-auto px-4 py-12 lg:pt-24">
		<div class="mx-auto max-w-6xl">
			<div class="grid gap-8 lg:grid-cols-4">
				<!-- Índice lateral -->
				<div class="lg:col-span-1">
					<div class="sticky top-8 lg:top-24">
						<div class="rounded-lg bg-white p-6 shadow-sm">
							<h2 class="mb-4 font-rubik text-lg font-bold text-gray-900">Índice</h2>
							<nav class="space-y-2">
								{#each sections as section}
									<div>
										<div class="flex items-center justify-between">
											<button
												onclick={() => scrollToSection(section.id)}
												class="flex-1 text-left text-sm font-medium transition-colors hover:text-primary {activeSection ===
												section.id
													? 'text-primary'
													: 'text-gray-600'}"
											>
												{section.title}
											</button>

											{#if subsections[section.id]}
												<button
													onclick={() => toggleSection(section.id)}
													class="ml-2 text-xs text-gray-400 hover:text-primary"
												>
													{expandedSections.has(section.id) ? '▼' : '▶'}
												</button>
											{/if}
										</div>

										{#if subsections[section.id] && expandedSections.has(section.id)}
											<div class="mt-1 ml-4 space-y-1">
												{#each subsections[section.id] as subsection}
													<button
														onclick={() => scrollToSection(subsection.id)}
														class="block w-full text-left text-xs text-gray-500 transition-colors hover:text-primary"
													>
														{subsection.title}
													</button>
												{/each}
											</div>
										{/if}
									</div>
								{/each}
							</nav>
						</div>

						<!-- Botón de volver arriba (solo en desktop) -->
						<div class="hidden lg:block">
							<button
								onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
								class="mt-4 w-full rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-200"
							>
								↑ Volver arriba
							</button>
						</div>
					</div>
				</div>

				<!-- Contenido del reglamento -->
				<div class="lg:col-span-3">
					<div class="prose prose-lg max-w-none rounded-lg bg-white p-8 shadow-sm">
						<!-- 1. Estructura General del Concurso -->
						<h2
							id="estructura-general"
							class="scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							1. Estructura General del Concurso
						</h2>

						<h3 id="categorias" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							1.1. Categorías del concurso
						</h3>
						<p class="text-gray-600">El concurso estará dividido en dos categorías:</p>
						<ul class="list-disc pl-6 text-gray-600">
							<li>Formato de Equipos</li>
							<li>Formato Individual</li>
						</ul>

						<h3 id="rondas" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							1.2. Rondas del concurso
						</h3>
						<p class="text-gray-600">
							Cada categoría contará con retos específicos, para un total de cuatro rondas en el
							Formato de Equipos y dos rondas en el Formato Individual.
						</p>

						<h3 id="participacion" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							1.3. Participación de los centros educativos
						</h3>
						<p class="text-gray-600">
							Los centros educativos podrán inscribir a sus estudiantes en una o ambas categorías,
							sin restricciones.
						</p>

						<!-- 2. Formato de Equipos -->
						<h2
							id="formato-equipos"
							class="mt-8 scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							2. Formato de Equipos
						</h2>

						<h3 id="composicion" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							2.1. Composición de los Equipos
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>Cada equipo debe estar formado por 4 participantes.</li>
							<li>Los 4 integrantes deben ser estudiantes del mismo centro educativo.</li>
							<li>Los equipos pueden ser mixtos.</li>
							<li>
								Los equipos pueden elegir un nombre libre (ej.: Los Golosinas, Equipo 4B, Team
								Colobondo).
							</li>
							<li>Se pueden hacer intentos ilimitados y enviar la mejor prueba.</li>
						</ul>

						<!-- 3. Retos del Formato de Equipos -->
						<h2
							id="retos-equipos"
							class="mt-8 scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							3. Retos del Formato de Equipos
						</h2>

						<!-- Reglas Generales para todos los retos de equipos -->
						<h3 class="mt-6 text-xl font-semibold text-gray-800">
							Reglas Generales Aplicables a Todos los Retos
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>
								Está prohibido quitar piezas, pegatinas o realizar acciones no éticas (ej.: girar una
								esquina).
							</li>
							<li>Si el cubo tiene una esquina girada de forma involuntaria, se puede deshacer.</li>
							<li>Los cubos deben estar tapados antes de comenzar y no pueden ser revisados previamente.</li>
							<li>Se puede usar cualquier material para taparlos (folios, cuadernos, etc.).</li>
							<li>
								El temporizador puede ser uno profesional de competición o un móvil/tablet. En el caso
								del móvil o la tablet, debe permanecer visible durante todo el vídeo.
							</li>
							<li>Un miembro del equipo será responsable de iniciar el temporizador y destapar los cubos.</li>
							<li>Cualquier miembro puede detener el tiempo una vez completados los cubos.</li>
						</ul>

						<h3 id="doce-cubos" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							3.1. Primera Ronda – "12 Cubos"
						</h3>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Objetivo</h4>
						<p class="text-gray-600">
							Resolver 12 Cubos de Rubik en el menor tiempo posible, con los 4 integrantes
							resolviendo simultáneamente.
						</p>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Reglas Específicas</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>
								Los 12 cubos estarán mezclados aleatoriamente y colocados frente a los
								participantes.
							</li>
							<li>
								El equipo puede organizarse libremente para optimizar la resolución (reparto de
								capas o pasos).
							</li>
							<li>
								Los cubos iniciados por un participante pueden ser resueltos por otro integrante del
								equipo.
							</li>
						</ul>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Material Necesario</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>12 Cubos de Rubik</li>
							<li>1 temporizador (timer de competición o móvil/tablet)</li>
							<li>Material para tapar los cubos</li>
						</ul>

						<h3 id="doble-mano" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							3.2. Segunda Ronda – "Doble Mano / Double OH / OH-HO"
						</h3>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Objetivo</h4>
						<p class="text-gray-600">
							Resolver 2 cubos en parejas, donde cada pareja utiliza una sola mano por persona para
							resolver un cubo conjuntamente.
						</p>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Reglas Específicas</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>El equipo se divide en 2 parejas.</li>
							<li>Cada pareja resuelve un cubo 3x3 de forma conjunta.</li>
							<li>
								Cada integrante representa una mano: uno usa la izquierda y el otro la derecha (por
								ejemplo, uno controla la mano izquierda y el otro la derecha).
							</li>
							<li>Las dos parejas compiten simultáneamente.</li>
						</ul>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Material Necesario</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>2 cubos</li>
							<li>1 temporizador</li>
							<li>Material para tapar los cubos</li>
						</ul>

						<h3 id="team-blind" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							3.3. Semifinal – "Dúos a ciegas"
						</h3>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Objetivo</h4>
						<p class="text-gray-600">
							Resolver 2 cubos en parejas, donde uno de los participantes está vendado y el otro lo
							guía mediante instrucciones.
						</p>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Reglas Específicas</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>El equipo se divide nuevamente en 2 parejas.</li>
							<li>
								En cada pareja, un miembro estará vendado (capucha, bufanda u otro material cómodo).
							</li>
							<li>
								El compañero guía desde atrás mediante comandos verbales (ej.: "R", "U", "sube
								derecha", etc.).
							</li>
							<li>La persona vendada destapa el cubo solo cuando inicia el tiempo.</li>
							<li>Las parejas compiten una a la vez.</li>
							<li>Se hará la media del tiempo de las 2 parejas.</li>
						</ul>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Material Necesario</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>2 cubos</li>
							<li>1 temporizador</li>
							<li>Material para tapar los cubos</li>
							<li>Material para vendar los ojos</li>
						</ul>

						<h3 id="relevo" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							3.4. Final – "Relevo"
						</h3>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Objetivo</h4>
						<p class="text-gray-600">
							Resolver 4 cubos en secuencia, uno por cada miembro del equipo, en formato de relevo.
						</p>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Reglas Específicas</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>Los 4 participantes se colocan uno al lado del otro.</li>
							<li>Cada participante tiene un cubo mezclado y tapado frente a sí.</li>
							<li>
								Al mismo tiempo, los 4 participantes destapan los cubos y tendrán 15 segundos de
								inspección para mirar el cubo y planear movimientos.
							</li>
							<li>La inspección de 15 segundos puede contarse en voz alta de forma aproximada o medirse con un temporizador (cronómetro o similar).</li>
							<li>El primer participante inicia el tiempo, destapa su cubo y lo resuelve.</li>
							<li>
								Al terminar el cubo del primer participante, el segundo participante destapa su cubo y comienza su resolución, y así
								sucesivamente.
							</li>
							<li>
								Cada participante que ya terminó puede acercar el temporizador al siguiente participante si es
								necesario.
							</li>
							<li>
								Los participantes que esperan su turno deben tener ambas manos sobre la mesa y no pueden
								tocar el cubo antes de tiempo.
							</li>
							<li>
								Una vez resuelto su cubo, el participante no puede volver a tocarlo hasta que los 4 hayan
								finalizado.
							</li>
							<li>
								Si un participante suelta un cubo sin resolver y el siguiente comienza, la prueba se considerará
								inválida.
							</li>
							<li>
								Si el cubo queda a un solo movimiento de resolverse (por ejemplo, con una única capa sin terminar), se aplicará una penalización de +2 segundos.
							</li>
						</ul>

						<h4 class="mt-4 text-lg font-medium text-gray-700">Material Necesario</h4>
						<ul class="list-disc pl-6 text-gray-600">
							<li>4 cubos</li>
							<li>1 temporizador</li>
							<li>Material para tapar los cubos</li>
							<li>Cronómetro o similar (opcional)</li>
						</ul>

						<!-- 4. Formato Individual -->
						<h2
							id="formato-individual"
							class="mt-8 scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							4. Formato Individual
						</h2>

						<h3
							id="estructura-individual"
							class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800"
						>
							4.1. Estructura de la Competición Individual
						</h3>
						<p class="text-gray-600">
							La primera ronda consistirá en una media de cinco resoluciones.
						</p>

						<!-- 5. Primera Ronda -->
						<h2
							id="primera-ronda"
							class="mt-8 scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							5. Primera Ronda – Media de 5 Resoluciones
						</h2>

						<h3 id="preparacion" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							5.2. Preparación del Cubo
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>El cubo será presentado mezclado y tapado frente al participante.</li>
							<li>
								Podrá utilizarse cualquier material adecuado para cubrir el cubo (papel, cuaderno u
								otro elemento cómodo).
							</li>
							<li>El cubo no podrá ser inspeccionado antes de destaparlo.</li>
						</ul>

						<h3 id="inspeccion" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							5.3. Inspección del Cubo
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>
								Una vez destapado el cubo, el participante dispondrá de 15 segundos de inspección.
							</li>
							<li>
								Durante la inspección:
								<ul class="mt-2 list-disc pl-6">
									<li>El participante podrá observar y planificar la resolución.</li>
									<li>No podrá realizar movimientos en el cubo.</li>
								</ul>
							</li>
							<li>
								El tiempo de inspección podrá ser controlado mediante:
								<ul class="mt-2 list-disc pl-6">
									<li>Un temporizador independiente.</li>
									<li>Un asistente que anuncie verbalmente el paso del tiempo.</li>
								</ul>
							</li>
							<li>El tiempo de inspección puede ser aproximado.</li>
						</ul>

						<h3 id="inicio-fin" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							5.4. Inicio y Finalización de la Resolución
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>El participante iniciará la resolución activando un temporizador.</li>
							<li>
								El temporizador puede ser uno profesional de competición o un móvil/tablet. En el caso
								del móvil o la tablet, debe permanecer visible durante todo el vídeo.
							</li>
							<li>
								Al completar la resolución, el participante deberá detener el temporizador sin tocar
								nuevamente el cubo.
							</li>
						</ul>

						<h3 id="validez" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							5.5. Validez de la Resolución
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>
								Si el cubo no está resuelto al detener el tiempo, la resolución será considerada DNF
								(Did Not Finish).
							</li>
							<li>
								Si el cubo queda a un solo movimiento de resolverse (por ejemplo, con una única capa sin terminar), se aplicará una penalización de +2 segundos.
							</li>
							<li>
								Las penalizaciones se añadirán al tiempo registrado antes del cálculo de la media
								final.
							</li>
						</ul>

						<h3 id="calculo-media" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							5.6. Cálculo de la Media
						</h3>
						<p class="text-gray-600">De las cinco resoluciones realizadas:</p>
						<ul class="list-disc pl-6 text-gray-600">
							<li>Se descartará el mejor tiempo.</li>
							<li>Se descartará el peor tiempo.</li>
							<li>
								La media se calculará con los tres tiempos restantes. Si uno o más de ellos es DNF, la media será DNF.
							</li>
						</ul>

						<!-- 6. Segunda Ronda -->
						<h2
							id="segunda-ronda"
							class="mt-8 scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							6. Segunda Ronda – Final: Media de 5 en Directo
						</h2>

						<h3
							id="descripcion-general"
							class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800"
						>
							6.1. Descripción General
						</h3>
						<p class="text-gray-600">
							La segunda ronda consistirá en la misma prueba que la primera, es decir, una media de
							cinco resoluciones, con la diferencia de que se realizará en directo (videollamada) y/o presencial.
						</p>

						<h3 id="objetivo-live" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							6.2. Objetivos de la Ronda en Directo
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>Fomentar comportamientos deportivos durante la primera ronda.</li>
							<li>Garantizar la transparencia y evitar cualquier tipo de trampas.</li>
						</ul>

						<h3 id="clasificacion" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							6.3. Clasificación para la Final
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>
								Se enfrentarán en la final los primeros 5, 8 o 10 participantes con la mejor media
								obtenida en la primera ronda.
							</li>
							<li>
								El número exacto de finalistas será determinado por la organización según el volumen
								de participantes.
							</li>
						</ul>

						<h3 id="reglas-segunda" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							6.4. Reglas de la Segunda Ronda
						</h3>
						<ul class="list-disc pl-6 text-gray-600">
							<li>Las reglas serán las mismas que las de la primera ronda.</li>
							<li>La media final se calculará siguiendo el mismo procedimiento normativo.</li>
						</ul>

						<!-- 7. Disposiciones Finales -->
						<h2
							id="disposiciones-finales"
							class="mt-8 scroll-mt-8 font-rubik text-2xl font-bold text-gray-900"
						>
							7. Disposiciones Finales
						</h2>

						<h3 id="integridad" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							7.1. Integridad y Conducta
						</h3>
						<p class="text-gray-600">
							Todas las resoluciones deberán realizarse respetando la integridad del material y el
							espíritu deportivo.
						</p>

						<h3 id="manipulaciones" class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800">
							7.2. Manipulaciones Prohibidas
						</h3>
						<p class="text-gray-600">
							Cualquier manipulación indebida del cubo o conducta antideportiva podrá resultar en la
							invalidación de la ronda o en la descalificación del participante.
						</p>

						<h3
							id="casos-no-previstos"
							class="mt-6 scroll-mt-8 text-xl font-semibold text-gray-800"
						>
							7.3. Casos No Previstos
						</h3>
						<p class="text-gray-600">
							La organización se reserva el derecho de resolver cualquier situación no contemplada
							en el presente reglamento.
						</p>

						<!-- Footer del documento -->
						<div class="mt-12 border-t pt-8">
							<p class="text-center text-sm text-gray-500">
								Última actualización: {new Date().toLocaleDateString('es-ES', {
									year: 'numeric',
									month: 'long',
									day: 'numeric'
								})}
							</p>
							<p class="mt-2 text-center text-sm text-gray-500">
								Para cualquier duda o aclaración sobre este reglamento, contacta con la organización
								de Cerebritos.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	/* Estilos para el scroll suave y navegación */
	.scroll-mt-8 {
		scroll-margin-top: 2rem;
	}

	/* Estilos para el prose */
	:global(.prose) {
		color: #374151;
		line-height: 1.7;
	}

	:global(.prose h2) {
		border-bottom: 2px solid #e5e7eb;
		padding-bottom: 0.5rem;
		margin-bottom: 1.5rem;
	}

	:global(.prose h3) {
		margin-top: 2rem;
		margin-bottom: 1rem;
	}

	:global(.prose h4) {
		margin-top: 1.5rem;
		margin-bottom: 0.75rem;
	}

	:global(.prose ul) {
		margin-bottom: 1rem;
	}

	:global(.prose li) {
		margin-bottom: 0.5rem;
	}

	/* Responsive adjustments */
	@media (max-width: 1024px) {
		.grid {
			grid-template-columns: 1fr;
		}

		.sticky {
			position: relative;
			top: 0;
		}
	}
</style>
