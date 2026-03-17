import { redirect } from '@sveltejs/kit';
import type { ServerLoad } from '@sveltejs/kit';

export const load: ServerLoad = async () => {
	// Redirigir a la página principal mientras la página está en mantenimiento
	// Cuando quieras reactivarla, simplemente elimina este archivo o comenta la redirección
	throw redirect(307, '/');
};
