<script lang="ts">
	import { pages } from '$lib/config/pages';
</script>

<svelte:head>
	<title>Aviso Legal - Cerebritos</title>
	<meta name="description" content="Aviso Legal de Cerebritos sin ánimo de lucro" />
</svelte:head>

<div class="min-h-screen bg-white-gradient py-16 px-4 md:px-8 lg:px-16">
	<div class="mx-auto max-w-4xl">
		<nav class="mb-8 text-sm">
			<a href={pages.inicio} class="text-text-secondary hover:text-primary">Inicio</a>
			<span class="mx-2 text-text-secondary">/</span>
			<span class="text-text-primary">Aviso Legal</span>
		</nav>

		<h1 class="mb-8 bg-gradient [background-clip:text!important] font-rubik text-4xl text-transparent">
			Aviso Legal
		</h1>

		<div class="space-y-8 text-text-secondary">
			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">1. Información General</h2>
				<p class="mb-4">
					En cumplimiento con la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), le informamos que:
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Titular:</strong> Cerebritos</li>
					<li><strong>NIF:</strong> [Pendiente de inscripción]</li>
					<li><strong>Domicilio:</strong> Canarias, España</li>
					<li><strong>Teléfono:</strong> [Número de contacto]</li>
					<li><strong>Correo electrónico:</strong> entrenandocerebritos@gmail.com</li>
					<li><strong>Actividad:</strong> Asociación sin ánimo de lucro dedicada al desarrollo de inteligencias múltiples</li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">2. Finalidad del Sitio Web</h2>
				<p>
					El sitio web cerebritos.org tiene como finalidad proporcionar información sobre las actividades, talleres y eventos organizados por Cerebritos, así como facilitar la inscripción a los mismos y la difusión de contenidos educativos relacionados con el desarrollo de inteligencias múltiples.
				</p>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">3. Condiciones de Uso</h2>
				<p class="mb-4">El acceso y utilización de este sitio web se rige por las siguientes condiciones:</p>
				<ul class="ml-6 list-disc space-y-2">
					<li>El usuario se compromete a utilizar el sitio web de acuerdo con la legislación vigente, la moral y las buenas costumbres.</li>
					<li>Queda prohibida la utilización del sitio web con fines ilícitos o lesivos de derechos e intereses de terceros.</li>
					<li>Cerebritos se reserva el derecho de modificar en cualquier momento las condiciones de uso del sitio web.</li>
					<li>La reproducción, distribución o transformación parcial o total del contenido de este sitio web requiere autorización expresa.</li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">4. Propiedad Intelectual e Industrial</h2>
				<p class="mb-4">
					Todos los derechos de propiedad intelectual e industrial del sitio web, incluyendo el diseño, código fuente, textos, imágenes, gráficos, logos y demás elementos, son propiedad exclusiva de Cerebritos o de sus legítimos titulares.
				</p>
				<p>
					Queda rigurosamente prohibida cualquier reproducción, distribución, transformación o comunicación pública de los contenidos sin autorización expresa del titular.
				</p>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">5. Exclusión de Responsabilidad</h2>
				<p class="mb-4">Cerebritos no se hace responsable de:</p>
				<ul class="ml-6 list-disc space-y-2">
					<li>Los daños y perjuicios que puedan surgir por interferencias, omisiones, interrupciones o virus informáticos.</li>
					<li>La indisponibilidad técnica del sitio web por mantenimiento o causas ajenas a nuestra voluntad.</li>
					<li>La veracidad y exactitud de la información proporcionada por terceros a través de enlaces externos.</li>
					<li>El uso indebido que los usuarios puedan hacer de los contenidos del sitio web.</li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">6. Política de Privacidad</h2>
				<p>
					Para el tratamiento de los datos personales, Cerebritos se rige por su Política de Privacidad, que puede consultar en el siguiente enlace: <a href={pages.privacidad} class="text-primary hover:underline">Política de Privacidad</a>.
				</p>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">7. Política de Cookies</h2>
				<p>
					El sitio web utiliza cookies para mejorar la experiencia del usuario. Puede consultar nuestra Política de Cookies en el siguiente enlace: <a href={pages.cookies} class="text-primary hover:underline">Política de Cookies</a>.
				</p>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">8. Legislación Aplicable y Jurisdicción</h2>
				<p>
					Para cualquier controversia derivada del acceso o uso de este sitio web, las partes se someten expresamente a los juzgados y tribunales que correspondan según la legislación española vigente.
				</p>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">9. Contacto</h2>
				<p>
					Para cualquier duda, sugerencia o comunicación relacionada con este Aviso Legal, puede contactar con nosotros a través del correo electrónico: <strong>entrenandocerebritos@gmail.com</strong>
				</p>
			</section>

			<section class="border-t border-text-secondary pt-8">
				<p class="text-sm">
					<strong>Última actualización:</strong> {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
				</p>
			</section>
		</div>
	</div>
</div>
