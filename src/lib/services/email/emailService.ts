import { Resend } from 'resend';
import { MAIL_CONFIG } from '$lib/config/mails';
import { RESEND_API_KEY, RESEND_FROM_EMAIL } from '$env/static/private';

if (!RESEND_API_KEY) {
	console.error('RESEND_API_KEY no está configurada en las variables de entorno');
}

const resend = new Resend(RESEND_API_KEY);

export interface EmailOptions {
	to: string | string[];
	subject: string;
	html: string;
	replyTo?: string;
	from?: string;
}

/**
 * Envía un correo electrónico usando Resend (server-side only)
 * @param options Opciones del correo a enviar
 * @returns Promise con el resultado del envío
 */
export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; id?: string; error?: string }> {
	try {
		const { data, error } = await resend.emails.send({
			from: options.from || RESEND_FROM_EMAIL || 'noreply@cerebritos.org',
			to: options.to,
			subject: options.subject,
			html: options.html,
			replyTo: options.replyTo
		});

		if (error) {
			console.error('Error al enviar email:', error);
			return { success: false, error: error.message };
		}

		return { success: true, id: data?.id };
	} catch (error) {
		console.error('Error en el servicio de email:', error);
		return { success: false, error: 'Error interno del servidor' };
	}
}