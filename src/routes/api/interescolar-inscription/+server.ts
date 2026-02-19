import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { sendInterescolarEmail, sendInterescolarConfirmationEmail } from '$lib/services/interescolar/interescolarService';

interface Participant {
	name: string;
	grade: string;
	age: number;
}

interface InterescolarFormData {
	schoolName: string;
	municipality: string;
	island: string;
	email: string;
	groupName: string;
	participants: Participant[];
	category: string;
	dataProtectionConsent: boolean;
	audiovisualConsent: boolean;
}

export const POST: RequestHandler = async ({ request }) => {
	try {
		const data: InterescolarFormData = await request.json();

		// Validación básica
		if (!data.schoolName || !data.municipality || !data.island || !data.category || !data.email || !data.groupName) {
			return error(400, 'Faltan campos requeridos.');
		}

		// Validación de email
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(data.email)) {
			return error(400, 'Email inválido.');
		}

		// Validación de participantes
		if (!data.participants || data.participants.length === 0) {
			return error(400, 'Debe haber al menos un participante.');
		}

		// Validación de protección de datos
		if (!data.dataProtectionConsent) {
			return error(400, 'Debe aceptar la política de protección de datos.');
		}

		// Validar cada participante
		for (const participant of data.participants) {
			if (!participant.name || !participant.grade || !participant.age) {
				return error(400, 'Todos los campos de los participantes son requeridos.');
			}

			// Validar edad (ejemplo: entre 6 y 18 años)
			if (participant.age < 6 || participant.age > 18) {
				return error(400, 'La edad de los participantes debe estar entre 6 y 18 años.');
			}
		}

		// Validar categoría
		if (!['individual', 'grupal'].includes(data.category)) {
			return error(400, 'Categoría inválida');
		}

		if (data.category === 'grupal' && data.participants.length < 4) {
			return error(400, 'Para participar en categoría grupal, se requieren 4 participantes.');
		}

		if (data.category === 'individual' && data.participants.length > 1) {
			return error(400, 'Para participar en categoría individual, solo se permite un único participante.');
		}

		// Enviar correo de inscripción
		const inscriptionResult = await sendInterescolarEmail(data);

		if (!inscriptionResult.success) {
			console.error('Error al enviar email de inscripción:', inscriptionResult.error);
			return error(500, 'Error al enviar la inscripción');
		}

		// Enviar correo de confirmación
		const confirmationResult = await sendInterescolarConfirmationEmail(data);

		if (!confirmationResult.success) {
			console.error('Error al enviar correo de confirmación:', confirmationResult.error);
			// No fallamos el endpoint si el correo de confirmación falla
		}

		return json({
			success: true,
			message: 'Inscripción enviada correctamente',
			emailId: inscriptionResult.id
		});

	} catch (err) {
		console.error('Error en el endpoint de inscripción:', err);
		return error(500, (err as any).body.message);
	}
};
