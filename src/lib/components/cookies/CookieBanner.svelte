<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { pages } from '$lib/config/pages';

	// Estados para las preferencias de cookies
	let showBanner = $state(false);
	let showSettings = $state(false);
	let preferences = $state({
		essential: true, // Siempre activas
		analytics: false,
		functional: false,
		marketing: false
	});

	let hasConsent = $state(false);

	// Cargar preferencias guardadas al montar
	onMount(() => {
		const saved = localStorage.getItem('cookiePreferences');
		if (saved) {
			preferences = JSON.parse(saved);
			hasConsent = true;
		} else {
			showBanner = true;
		}
	});

	// Guardar preferencias
	function savePreferences() {
		localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
		hasConsent = true;
		showBanner = false;
		showSettings = false;
		
		// Disparar evento para que otros componentes sepan que las preferencias han cambiado
		window.dispatchEvent(new CustomEvent('cookiePreferencesChanged', { 
			detail: preferences 
		}));

		// Aquí podrías integrar con Google Analytics, Meta Pixel, etc.
		initializeServices();
	}

	// Aceptar todas las cookies
	function acceptAll() {
		preferences = {
			essential: true,
			analytics: true,
			functional: true,
			marketing: true
		};
		savePreferences();
	}

	// Rechazar cookies no esenciales
	function rejectNonEssential() {
		preferences = {
			essential: true,
			analytics: false,
			functional: false,
			marketing: false
		};
		savePreferences();
	}

	// Inicializar servicios según preferencias
	function initializeServices() {
		if (preferences.analytics) {
			// Inicializar Google Analytics
			initializeGoogleAnalytics();
		}
		
		if (preferences.marketing) {
			// Inicializar Meta Pixel
			initializeMetaPixel();
		}
		
		if (preferences.functional) {
			// Inicializar servicios funcionales
			initializeFunctionalServices();
		}
	}

	// Funciones para inicializar servicios específicos
	function initializeGoogleAnalytics() {
		// Aquí iría el código de inicialización de Google Analytics
		console.log('Google Analytics inicializado');
		// Ejemplo: gtag('config', 'GA_MEASUREMENT_ID');
	}

	function initializeMetaPixel() {
		// Aquí iría el código de inicialización de Meta Pixel
		console.log('Meta Pixel inicializado');
		// Ejemplo: fbq('init', 'YOUR_PIXEL_ID');
	}

	function initializeFunctionalServices() {
		// Aquí iría el código para servicios funcionales
		console.log('Servicios funcionales inicializados');
	}

	// Abrir configuración detallada
	function openSettings() {
		showSettings = true;
	}

	// Cerrar configuración
	function closeSettings() {
		showSettings = false;
	}
</script>

{#if showBanner}
	<!-- Banner principal -->
	<div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4">
		<div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
			<div class="flex-1">
				<h3 class="text-lg font-semibold text-gray-900 mb-2">
					🍪 Usamos cookies para mejorar tu experiencia
				</h3>
				<p class="text-sm text-gray-600">
					Utilizamos cookies esenciales para el funcionamiento del sitio, y otras para analizar el tráfico,
					personalizar contenido y mostrar publicidad relevante. 
					<a href={pages.cookies} class="text-primary hover:underline font-medium">
						Más información
					</a>
				</p>
			</div>
			
			<div class="flex flex-col sm:flex-row gap-2">
				<button
					onclick={openSettings}
					class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
				>
					Configurar
				</button>
				<button
					onclick={rejectNonEssential}
					class="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
				>
					Rechazar no esenciales
				</button>
				<button
					onclick={acceptAll}
					class="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
				>
					Aceptar todas
				</button>
			</div>
		</div>
	</div>

	<!-- Panel de configuración detallada -->
	{#if showSettings}
		<div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
			<div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
				<div class="sticky top-0 bg-white border-b border-gray-200 p-6">
					<div class="flex items-center justify-between">
						<h2 class="text-2xl font-bold text-gray-900">
							Configuración de Cookies
						</h2>
						<button
							onclick={closeSettings}
							class="text-gray-400 hover:text-gray-600 transition-colors"
						>
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
							</svg>
						</button>
					</div>
				</div>

				<div class="p-6 space-y-6">
					<!-- Cookies Esenciales -->
					<div class="border border-gray-200 rounded-lg p-4">
						<div class="flex items-center justify-between mb-3">
							<div>
								<h3 class="font-semibold text-gray-900">Cookies Esenciales</h3>
								<p class="text-sm text-gray-600 mt-1">
									Siempre activas. Necesarias para el funcionamiento básico del sitio.
								</p>
							</div>
							<div class="w-12 h-6 bg-primary rounded-full flex items-center px-1">
								<div class="w-4 h-4 bg-white rounded-full ml-auto"></div>
							</div>
						</div>
					</div>

					<!-- Cookies de Análisis -->
					<div class="border border-gray-200 rounded-lg p-4">
						<div class="flex items-center justify-between mb-3">
							<div>
								<h3 class="font-semibold text-gray-900">Cookies de Análisis</h3>
								<p class="text-sm text-gray-600 mt-1">
									Nos ayudan a entender cómo usas el sitio para mejorar nuestros servicios.
								</p>
							</div>
							<label class="relative inline-flex items-center cursor-pointer">
								<input
									type="checkbox"
									bind:checked={preferences.analytics}
									class="sr-only peer"
								/>
								<div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
							</label>
						</div>
						<p class="text-xs text-gray-500">
							Incluye: Google Analytics, Hotjar
						</p>
					</div>

					<!-- Cookies Funcionales -->
					<div class="border border-gray-200 rounded-lg p-4">
						<div class="flex items-center justify-between mb-3">
							<div>
								<h3 class="font-semibold text-gray-900">Cookies Funcionales</h3>
								<p class="text-sm text-gray-600 mt-1">
									Mejoran la experiencia recordando tus preferencias.
								</p>
							</div>
							<label class="relative inline-flex items-center cursor-pointer">
								<input
									type="checkbox"
									bind:checked={preferences.functional}
									class="sr-only peer"
								/>
								<div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
							</label>
						</div>
						<p class="text-xs text-gray-500">
							Incluye: Personalización de contenido, recordatorios, progreso en talleres
						</p>
					</div>

					<!-- Cookies de Marketing -->
					<div class="border border-gray-200 rounded-lg p-4">
						<div class="flex items-center justify-between mb-3">
							<div>
								<h3 class="font-semibold text-gray-900">Cookies de Marketing</h3>
								<p class="text-sm text-gray-600 mt-1">
									Se utilizan para mostrarte publicidad relevante.
								</p>
							</div>
							<label class="relative inline-flex items-center cursor-pointer">
								<input
									type="checkbox"
									bind:checked={preferences.marketing}
									class="sr-only peer"
								/>
								<div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
							</label>
						</div>
						<p class="text-xs text-gray-500">
							Incluye: Meta Pixel, Google Ads
						</p>
					</div>
				</div>

				<div class="sticky bottom-0 bg-white border-t border-gray-200 p-6">
					<div class="flex flex-col sm:flex-row gap-3">
						<button
							onclick={rejectNonEssential}
							class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
						>
							Rechazar no esenciales
						</button>
						<button
							onclick={savePreferences}
							class="flex-1 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
						>
							Guardar preferencias
						</button>
					</div>
				</div>
			</div>
		</div>
	{/if}
{/if}

<!-- Botón flotante para cambiar preferencias (solo si ya hay consentimiento) -->
{#if hasConsent && !showBanner}
	<button
		onclick={() => showBanner = true}
		class="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-colors z-40"
		title="Configurar cookies"
	>
		<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
		</svg>
	</button>
{/if}
