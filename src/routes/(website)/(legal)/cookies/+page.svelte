<script lang="ts">
	import { pages } from '$lib/config/pages';
</script>

<svelte:head>
	<title>Política de Cookies - Cerebritos</title>
	<meta name="description" content="Política de Cookies de Cerebritos Asociación - Información sobre el uso de cookies en nuestra plataforma" />
</svelte:head>

<div class="min-h-screen bg-white-gradient py-16 px-4 md:px-8 lg:px-16">
	<div class="mx-auto max-w-4xl">
		<nav class="mb-8 text-sm">
			<a href={pages.inicio} class="text-text-secondary hover:text-primary">Inicio</a>
			<span class="mx-2 text-text-secondary">/</span>
			<span class="text-text-primary">Política de Cookies</span>
		</nav>

		<h1 class="mb-8 bg-gradient [background-clip:text!important] font-rubik text-4xl text-transparent">
			Política de Cookies
		</h1>

		<div class="space-y-8 text-text-secondary">
			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">1. ¿Qué son las Cookies?</h2>
				<p class="mb-4">
					Las cookies son pequeños archivos de texto que los sitios web almacenan en el dispositivo del usuario cuando este visita la página. Estas cookies permiten al sitio web recordar información sobre la visita del usuario, como preferencias de idioma, datos de inicio de sesión y elementos personalizados, facilitando así una experiencia de navegación más eficiente y personalizada.
				</p>
				<p>
					En Cerebritos utilizamos cookies para mejorar la funcionalidad de nuestra plataforma, analizar el uso del sitio y ofrecer contenido relevante para nuestros usuarios.
				</p>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">2. Tipos de Cookies que Utilizamos</h2>
				
				<h3 class="mb-3 text-xl font-semibold text-text-primary">2.1. Cookies Técnicas o Esenciales</h3>
				<p class="mb-4">
					Son cookies indispensables para el funcionamiento básico de nuestro sitio web y plataforma. Sin estas cookies, no podríamos ofrecer nuestros servicios correctamente.
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Autenticación:</strong> Mantienen la sesión del usuario activa</li>
					<li><strong>Seguridad:</strong> Protegen contra ataques CSRF y XSS</li>
					<li><strong>Preferencias:</strong> Guardan configuraciones de idioma y tema</li>
					<li><strong>Carrito de inscripciones:</strong> Mantienen datos de talleres seleccionados</li>
				</ul>

				<h3 class="mb-3 mt-6 text-xl font-semibold text-text-primary">2.2. Cookies de Análisis y Rendimiento</h3>
				<p class="mb-4">
					Nos ayudan a entender cómo los usuarios interactúan con nuestro sitio web para mejorar nuestros servicios.
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Google Analytics:</strong> Analiza el tráfico y comportamiento en el sitio</li>
					<li><strong>Hotjar:</strong> Mapas de calor y grabaciones de sesiones</li>
					<li><strong>Estadísticas internas:</strong> Métricas de uso de la plataforma</li>
				</ul>

				<h3 class="mb-3 mt-6 text-xl font-semibold text-text-primary">2.3. Cookies Funcionales</h3>
				<p class="mb-4">
					Mejoran la experiencia del usuario recordando sus preferencias y elecciones.
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Personalización:</strong> Adaptan contenido según intereses</li>
					<li><strong>Recordatorios:</strong> Guardan fechas de eventos importantes</li>
					<li><strong>Progreso:</strong> Almacenan avance en talleres y actividades</li>
				</ul>

				<h3 class="mb-3 mt-6 text-xl font-semibold text-text-primary">2.4. Cookies de Marketing y Publicidad</h3>
				<p class="mb-4">
					Se utilizan para mostrar publicidad relevante basada en los intereses del usuario.
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Meta Pixel:</strong> Seguimiento de campañas en redes sociales</li>
					<li><strong>Google Ads:</strong> Remarketing y personalización de anuncios</li>
					<li><strong>Affiliate cookies:</strong> Seguimiento de programas de afiliados</li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">3. Cookies de Terceros</h2>
				<p class="mb-4">
					Colaboramos con servicios de terceros que pueden instalar sus propias cookies cuando utiliza nuestra plataforma:
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Google Analytics:</strong> Para análisis de tráfico y comportamiento</li>
					<li><strong>Google Workspace:</strong> Para gestión de documentos y colaboraciones</li>
					<!--
					<li><strong>Stripe:</strong> Para procesamiento de pagos seguros</li>
					<li><strong>SendGrid:</strong> Para envío de comunicaciones por correo</li>
					<li><strong>Cloudflare:</strong> Para seguridad y rendimiento del sitio</li>
					-->
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">4. Gestión de Cookies</h2>
				
				<h3 class="mb-3 text-xl font-semibold text-text-primary">4.1. Panel de Configuración</h3>
				<p class="mb-4">
					Al acceder a nuestro sitio por primera vez, aparecerá un banner donde podrá configurar sus preferencias de cookies. Puede:
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li>Aceptar todas las cookies</li>
					<li>Rechazar las cookies no esenciales</li>
					<li>Personalizar qué categorías de cookies desea permitir</li>
					<li>Guardar sus preferencias para futuras visitas</li>
				</ul>

				<h3 class="mb-3 mt-6 text-xl font-semibold text-text-primary">4.2. Configuración del Navegador</h3>
				<p class="mb-4">
					También puede gestionar las cookies directamente desde la configuración de su navegador web:
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Chrome:</strong> Configuración > Privacidad y seguridad > Cookies</li>
					<li><strong>Firefox:</strong> Opciones > Privacidad y seguridad > Cookies</li>
					<li><strong>Safari:</strong> Preferencias > Privacidad > Cookies</li>
					<li><strong>Edge:</strong> Configuración > Privacidad y seguridad > Cookies</li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">5. Duración de las Cookies</h2>
				<p class="mb-4">Las cookies que utilizamos tienen diferentes períodos de duración:</p>
				<ul class="ml-6 list-disc space-y-2">
					<li><strong>Cookies de sesión:</strong> Se eliminan al cerrar el navegador</li>
					<li><strong>Cookies persistentes:</strong> Permanecen desde 24 horas hasta 2 años</li>
					<li><strong>Cookies de autenticación:</strong> 30 días (configurable por el usuario)</li>
					<!--
					<li><strong>Cookies de análisis:</strong> 2 años</li>
					<li><strong>Cookies de marketing:</strong> 90 días a 1 año</li>
					-->
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">6. Actualizaciones de la Política</h2>
				<p class="mb-4">
					Podemos actualizar esta Política de Cookies para reflejar cambios en nuestras prácticas o por requisitos legales. Las modificaciones serán comunicadas a través de:
				</p>
				<ul class="ml-6 list-disc space-y-2">
					<li>Notificación en nuestro sitio web</li>
					<li>Correo electrónico a usuarios registrados</li>
					<li>Actualización del banner de cookies</li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">7. Enlaces de Interés</h2>
				<ul class="ml-6 list-disc space-y-2">
					<li><a href={pages.privacidad} class="text-primary hover:underline">Política de Privacidad</a></li>
					<li><a href={pages.avisoLegal} class="text-primary hover:underline">Aviso Legal</a></li>
					<li><a href="https://www.google.com/policies/privacy/partners/" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Política de privacidad de Google</a></li>
					<li><a href="https://about.adsinfo.google/" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Configuración de anuncios de Google</a></li>
				</ul>
			</section>

			<section>
				<h2 class="mb-4 text-2xl font-semibold text-text-primary">8. Contacto</h2>
				<p>
					Para cualquier duda o consulta sobre nuestra Política de Cookies, puede contactar con nosotros a través del correo electrónico: <strong>entrenandocerebritos@gmail.com</strong>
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
