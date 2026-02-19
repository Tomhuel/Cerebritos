import { MAIL_CONFIG } from "$lib/config/mails";
import { sendEmail } from "../email/emailService";
import { field, anchorField, textareaField, htmlBuild } from "../email/htmlBuilder";

export async function sendContactEmail(contactData: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
}): Promise<{ success: boolean; id?: string; error?: string }> {
    const subjectLabels = {
        informacion: 'Información General',
        talleres: 'Talleres y Actividades',
        inscripcion: 'Inscripciones',
        colaboracion: 'Colaboración',
        otro: 'Otro Motivo'
    };

    const subjectLabel = subjectLabels[contactData.subject as keyof typeof subjectLabels] || contactData.subject;

    const htmlContent = createContactEmailHTML(contactData, subjectLabel);

    return sendEmail({
        to: MAIL_CONFIG.CONTACT_MAIL,
        subject: `Nuevo contacto de Cerebritos: ${subjectLabel}`,
        html: htmlContent,
        replyTo: contactData.email
    });
}

function createContactEmailHTML(data: any, subjectLabel: string): string {
    const content = `${field('Nombre', data.name)}

    ${anchorField('Correo Electrónico', data.email, `mailto:${data.email}`)}

    ${data.phone ? anchorField('Teléfono', data.phone, `tel:${data.phone}`) : ''}

    ${field('Asunto', subjectLabel)}

    ${textareaField('Mensaje', data.message)}`;

    const hasPhone = data.phone && data.phone.trim() !== '';

    const actions = [
        {
            label: 'Responder Correo',
            href: `mailto:${data.email}`
        }
    ];

    if (hasPhone) {
        actions.push({
            label: 'Llamar',
            href: `tel:${data.phone}`
        });
    }

    return htmlBuild('Nuevo mensaje de contacto', content, 'Contacto', actions);
}