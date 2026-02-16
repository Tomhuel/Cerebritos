import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { Resend } from 'resend';

// Configuración de Resend con variables de entorno de SvelteKit
const { RESEND_API_KEY, RESEND_FROM_EMAIL, RESEND_TO_EMAIL } = await import('$env/static/private');

console.log('API Key:', RESEND_API_KEY);

if (!RESEND_API_KEY) {
	console.error('RESEND_API_KEY no está configurada en las variables de entorno');
}

const resend = new Resend(RESEND_API_KEY);

interface ContactFormData {
	name: string;
	email: string;
	phone?: string;
	subject: string;
	message: string;
}

const subjectLabels = {
	informacion: 'Información General',
	talleres: 'Talleres y Actividades',
	inscripcion: 'Inscripciones',
	colaboracion: 'Colaboración',
	otro: 'Otro Motivo'
};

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

		// Crear HTML del correo
		const htmlContent = createEmailHTML(data);

		// Enviar correo
		const { data: emailData, error: emailError } = await resend.emails.send({
			from: RESEND_FROM_EMAIL || 'noreply@cerebritos.org',
			to: RESEND_TO_EMAIL || 'es.cerebritos@gmail.com',
			subject: `Nuevo contacto de Cerebritos: ${subjectLabels[data.subject as keyof typeof subjectLabels]}`,
			html: htmlContent,
			replyTo: data.email
		});

		if (emailError) {
			console.error('Error al enviar email:', emailError);
			return error(500, 'Error al enviar el correo');
		}

		// Enviar correo de confirmación al usuario (opcional)
		await sendConfirmationEmail(data);

		return json({ 
			success: true, 
			message: 'Correo enviado correctamente',
			emailId: emailData?.id 
		});

	} catch (err) {
		console.error('Error en el endpoint:', err);
		return error(500, 'Error interno del servidor');
	}
};

function createEmailHTML(data: ContactFormData): string {
	const subjectLabel = subjectLabels[data.subject as keyof typeof subjectLabels] || data.subject;

	return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuevo Contacto - Cerebritos</title>
    <style>
        body {
            font-family: "Space Grotesk", -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #000000;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .header {
            background: linear-gradient(135deg, #039060 0%, #7dbae4 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .field {
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid #008d97;
        }
        .field-label {
            font-weight: 600;
            color: #008d97;
            margin-bottom: 5px;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .field-value {
            font-size: 16px;
            color: #000000;
        }
        .message {
            background: #e8f5f2;
            border-left-color: #039060;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding: 20px;
            color: #717171;
            font-size: 14px;
        }
        .btn {
            display: inline-block;
            padding: 12px 24px;
            background: linear-gradient(135deg, #039060 0%, #008d97 100%);
            color: white;
            text-decoration: none;
            border-radius: 6px;
            margin: 10px 5px;
            transition: transform 0.3s, box-shadow 0.3s;
            font-weight: 500;
        }
        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,141,151,0.3);
        }
        .logo {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
            font-family: "Space Grotesk", sans-serif;
        }
        a {
            color: #008d97;
            text-decoration: none;
            font-weight: 500;
        }
        a:hover {
            color: #039060;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">🧠 Cerebritos</div>
        <h1>Nuevo Mensaje de Contacto</h1>
    </div>
    
    <div class="content">
        <div class="field">
            <div class="field-label">Nombre</div>
            <div class="field-value">${data.name}</div>
        </div>
        
        <div class="field">
            <div class="field-label">Correo Electrónico</div>
            <div class="field-value">
                <a href="mailto:${data.email}">${data.email}</a>
            </div>
        </div>
        
        ${data.phone ? `
        <div class="field">
            <div class="field-label">Teléfono</div>
            <div class="field-value">
                <a href="tel:${data.phone}">${data.phone}</a>
            </div>
        </div>
        ` : ''}
        
        <div class="field">
            <div class="field-label">Asunto</div>
            <div class="field-value">${subjectLabel}</div>
        </div>
        
        <div class="field message">
            <div class="field-label">Mensaje</div>
            <div class="field-value">${data.message.replaceAll('\n', '<br>')}</div>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
            <a href="mailto:${data.email}" class="btn">Responder Correo</a>
            ${data.phone ? `<a href="tel:${data.phone}" class="btn">Llamar</a>` : ''}
        </div>
    </div>
    
    <div class="footer">
        <p>Este mensaje fue enviado desde el formulario de contacto de cerebritos.org</p>
        <p>Fecha: ${new Date().toLocaleString('es-ES', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        })}</p>
        <p style="margin-top: 10px; font-size: 12px;">
            <strong>Cerebritos</strong> • Desarrollo de inteligencias múltiples
        </p>
    </div>
</body>
</html>`;
}

async function sendConfirmationEmail(data: ContactFormData) {
	try {
		await resend.emails.send({
			from: RESEND_FROM_EMAIL || 'noreply@cerebritos.org',
			to: data.email,
			subject: 'Hemos recibido tu mensaje - Cerebritos',
			html: `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmación de Contacto - Cerebritos</title>
    <style>
        body { 
            font-family: "Space Grotesk", -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: #000000; 
            max-width: 600px; 
            margin: 0 auto; 
            padding: 20px; 
        }
        .header { 
            background: linear-gradient(135deg, #039060 0%, #7dbae4 100%); 
            color: white; 
            padding: 30px; 
            text-align: center; 
            border-radius: 10px 10px 0 0; 
        }
        .content { 
            background: white; 
            padding: 30px; 
            border-radius: 0 0 10px 10px; 
            box-shadow: 0 4px 6px rgba(0,0,0,0.1); 
        }
        .btn { 
            display: inline-block; 
            padding: 12px 24px; 
            background: linear-gradient(135deg, #039060 0%, #008d97 100%); 
            color: white; 
            text-decoration: none; 
            border-radius: 6px; 
            margin: 10px 0; 
            transition: transform 0.3s, box-shadow 0.3s;
            font-weight: 500;
        }
        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,141,151,0.3);
        }
        .logo {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
            font-family: "Space Grotesk", sans-serif;
        }
        a {
            color: #008d97;
            text-decoration: none;
            font-weight: 500;
        }
        a:hover {
            color: #039060;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">🧠 Cerebritos</div>
        <h1>¡Gracias por contactarnos!</h1>
    </div>
    <div class="content">
        <p>Hola ${data.name},</p>
        <p>Hemos recibido tu mensaje sobre "${subjectLabels[data.subject as keyof typeof subjectLabels] || data.subject}" y te responderemos lo antes posible.</p>
        <p>Mientras tanto, puedes:</p>
        <ul>
            <li>Visitar nuestra <a href="https://cerebritos.org">web</a> para conocer más sobre nuestras actividades</li>
            <li>Seguirnos en redes sociales para estar al día de nuestros talleres</li>
        </ul>
        <p>¡Nos encanta que te intereses en desarrollar las inteligencias múltiples!</p>
        <p style="text-align: center; margin-top: 30px;">
            <a href="https://cerebritos.org" class="btn">Visitar Cerebritos</a>
        </p>
        <p style="margin-top: 30px; font-size: 14px; color: #717171;">
            El equipo de Cerebritos<br>
            📧 es.cerebritos@gmail.com<br>
            <strong>Desarrollo de inteligencias múltiples</strong>
        </p>
    </div>
</body>
</html>`
		});
	} catch (error) {
		console.error('Error al enviar correo de confirmación:', error);
		// No fallamos el endpoint si el correo de confirmación falla
	}
}
