import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { sendInterescolarEmail, sendInterescolarConfirmationEmail } from '$lib/services/interescolar/interescolarService';
import { CANARY_ISLANDS_LIST } from '$lib/constants/interescolar/islands';
import { INTERESCOLAR_CATEGORIES_LIST, INTERESCOLAR_CATEGORIES_VALUES } from '$lib/constants/interescolar/categories';
import { INTERESCOLAR_SCHOOLTYPE_LIST, INTERESCOLAR_SCHOOLTYPE_VALUES } from '$lib/constants/interescolar/schoolTypes';
import { INTERESCOLAR_SUBCATEGORIES_LIST, INTERESCOLAR_SUBCATEGORIES_VALUES } from '$lib/constants/interescolar/subcategories';

export interface InterescolarParticipant {
	name: string;
	grade: string;
	age: number;
}

export interface InterescolarFormData {
	schoolName: string;
	schoolType: keyof typeof INTERESCOLAR_SCHOOLTYPE_VALUES;
	municipality: string;
	island: string;
	email: string;
	responsibleName: string;
	responsiblePosition: string;
	groupName: string;
	category: keyof typeof INTERESCOLAR_CATEGORIES_VALUES;
	subcategory?: keyof typeof INTERESCOLAR_SUBCATEGORIES_VALUES; // para individual: 3x3, pyraminx, ambas
	participants: InterescolarParticipant[];
	dataProtectionConsent: boolean;
}


export const POST: RequestHandler = async ({ request }) => {
	try {
		const data: InterescolarFormData = await request.json();

		let errors = [] as string[];

		// Colegio
		if (!data.schoolName) {
			errors.push('El nombre del centro es requerido.');
		}

		if (!data.schoolType || !INTERESCOLAR_SCHOOLTYPE_LIST.some(st => st.value === data.schoolType)) {
			errors.push('El tipo de centro es requerido.');
		}

		if (!data.municipality) {
			errors.push('El municipio es requerido.');
		}

		if (!data.island || !CANARY_ISLANDS_LIST.some(island => island.value === data.island)) {
			errors.push('La isla es requerida.');
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!data.email || !emailRegex.test(data.email)) {
			errors.push('El correo electrónico es requerido.');
		}

		if (!data.responsibleName) {
			errors.push('El nombre del responsable es requerido.');
		}

		if (!data.responsiblePosition) {
			errors.push('El cargo del responsable es requerido.');
		}

		if (!data.dataProtectionConsent) {
			errors.push('Debe aceptar la política de protección de datos.');
		}

		if (!INTERESCOLAR_CATEGORIES_LIST.some(cat => cat.value === data.category)) {
			errors.push('Categoría inválida');
		}

		if (data.category === INTERESCOLAR_CATEGORIES_VALUES.team) {
			if (data.participants.length < 4) {
				errors.push('Debe haber al menos 4 participantes.');
			}
		}

		if (data.category === INTERESCOLAR_CATEGORIES_VALUES.individual) {
			if (data.participants.length != 1) {
				errors.push('Para participar en categoría individual, solo se permite un único participante.');
			}
			if (!data.subcategory) {
				errors.push('Se debe seleccionar una subcategoría para la categoría individual.');
			}
			// Validar que la subcategoría sea válida
			if (!INTERESCOLAR_SUBCATEGORIES_LIST.some(sub => sub.value === data.subcategory)) {
				errors.push('La subcategoría seleccionada no es válida.');
			}
		}


		for (const participant of data.participants) {
			if (!participant.name || !participant.grade || !participant.age) {
				errors.push('Todos los campos de los participantes son requeridos.');
			}
			
			if (data.schoolType === INTERESCOLAR_SCHOOLTYPE_VALUES.school) {
				if (participant.age < 5 || participant.age > 13) {
					errors.push('La edad de los participantes debe estar entre 5 y 13 años.');
				}
			}
			if (data.schoolType === INTERESCOLAR_SCHOOLTYPE_VALUES.highschool) {
				if (participant.age < 11 || participant.age > 18) {
					errors.push('La edad de los participantes debe estar entre 11 y 18 años.');
				}
			}

		}

		const errorMessage = "A continuación tienes los siguientes errores:\n" + errors.join("\n");

		if (errors.length > 0) {
			return error(400, errorMessage);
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
