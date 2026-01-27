import { writable } from 'svelte/store';

export interface CookiePreferences {
	essential: boolean;
	analytics: boolean;
	functional: boolean;
	marketing: boolean;
}

// Store global para las preferencias de cookies
export const cookiePreferences = writable<CookiePreferences>({
	essential: true,
	analytics: false,
	functional: false,
	marketing: false
});

// Store para saber si el usuario ha dado consentimiento
export const hasConsent = writable<boolean>(false);

// Función para cargar preferencias desde localStorage
export function loadCookiePreferences(): CookiePreferences | null {
	if (typeof window === 'undefined') return null;
	
	try {
		const saved = localStorage.getItem('cookiePreferences');
		return saved ? JSON.parse(saved) : null;
	} catch (error) {
		console.error('Error loading cookie preferences:', error);
		return null;
	}
}

// Función para guardar preferencias en localStorage
export function saveCookiePreferences(preferences: CookiePreferences): void {
	if (typeof window === 'undefined') return;
	
	try {
		localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
		cookiePreferences.set(preferences);
		hasConsent.set(true);
	} catch (error) {
		console.error('Error saving cookie preferences:', error);
	}
}

// Función para verificar si un tipo de cookie está permitido
export function isCookieAllowed(type: keyof CookiePreferences): boolean {
	let allowed = false;
	cookiePreferences.subscribe(pref => {
		allowed = pref[type];
	})();
	return allowed;
}
