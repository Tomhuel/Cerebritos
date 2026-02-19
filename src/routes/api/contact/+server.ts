import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { sendContactEmail } from '$lib/services/contact/contactService';

interface ContactFormData {
	name: string;
	email: string;
	phone?: string;
	subject: string;
	message: string;
}

export const POST: RequestHandler = async ({ request }) => {
	try {
		const data: ContactFormData = await request.json();

		// Validación básica
		if (!data.name || !data.email || !data.subject || !data.message) {
			return error(400, 'Faltan campos requeridos');
		}

		// Validación de email
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(data.email)) {
			return error(400, 'Email inválido');
		}

		// Enviar correo de contacto
		const contactResult = await sendContactEmail(data);
		
		if (!contactResult.success) {
			console.error('Error al enviar email de contacto:', contactResult.error);
			return error(500, 'Error al enviar el correo');
		}

		return json({ 
			success: true, 
			message: 'Correo enviado correctamente',
			emailId: contactResult.id 
		});

	} catch (err) {
		console.error('Error en el endpoint:', err);
		return error(500, (err as any).body.message);
	}
};
