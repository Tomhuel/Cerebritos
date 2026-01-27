// Configuración de servicios de analytics y marketing
// Reemplaza estos valores con tus IDs reales

export const ANALYTICS_CONFIG = {
	// Google Analytics
	googleAnalytics: {
		measurementId: 'GA_MEASUREMENT_ID', // Reemplaza con tu ID real
		enabled: true
	},

	// Meta Pixel (Facebook/Instagram)
	metaPixel: {
		pixelId: 'YOUR_PIXEL_ID', // Reemplaza con tu ID real
		enabled: true
	},

	// Hotjar
	hotjar: {
		siteId: 123456, // Reemplaza con tu ID real
		version: 6,
		enabled: false // Desactivado por defecto
	}
};

// Función para inicializar todos los servicios según las preferencias
export function initializeAnalyticsServices(preferences: {
	analytics: boolean;
	marketing: boolean;
	functional: boolean;
}) {
	if (preferences.analytics && ANALYTICS_CONFIG.googleAnalytics.enabled) {
		// Importar dinámicamente para evitar errores en SSR
		import('$lib/utils/analytics').then(({ initializeGoogleAnalytics }) => {
			initializeGoogleAnalytics(ANALYTICS_CONFIG.googleAnalytics.measurementId);
		});
	}

	if (preferences.marketing && ANALYTICS_CONFIG.metaPixel.enabled) {
		import('$lib/utils/analytics').then(({ initializeMetaPixel }) => {
			initializeMetaPixel(ANALYTICS_CONFIG.metaPixel.pixelId);
		});
	}

	if (preferences.functional && ANALYTICS_CONFIG.hotjar.enabled) {
		import('$lib/utils/analytics').then(({ initializeHotjar }) => {
			initializeHotjar(ANALYTICS_CONFIG.hotjar.siteId, ANALYTICS_CONFIG.hotjar.version);
		});
	}
}
