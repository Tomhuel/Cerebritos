import { MAIL_CONFIG } from "$lib/config/mails";
import { INTERESCOLAR_CATEGORIES, INTERESCOLAR_CATEGORIES_VALUES } from "$lib/constants/interescolar/categories";
import { CANARY_ISLANDS } from "$lib/constants/interescolar/islands";
import { INTERESCOLAR_SCHOOLTYPE, INTERESCOLAR_SCHOOLTYPE_VALUES } from "$lib/constants/interescolar/schoolTypes";
import { INTERESCOLAR_SUBCATEGORIES } from "$lib/constants/interescolar/subcategories";
import { capitalizeFirstLetter } from "$lib/utils/stringUtils";
import type { InterescolarFormData } from "../../../routes/api/interescolar-inscription/+server";
import { sendEmail } from "../email/emailService";
import { field, anchorField, htmlBuild } from "../email/htmlBuilder";

export async function sendInterescolarEmail(interescolarData: InterescolarFormData): Promise<{ success: boolean; id?: string; error?: string }> {
    const subject = `Nueva solicitud de Inscripción de Interescolar: ${interescolarData.schoolName}`;

    const htmlContent = createContactEmailHTML(interescolarData, subject);

    return sendEmail({
        to: MAIL_CONFIG.INTERESCOLAR_MAIL,
        subject: subject,
        html: htmlContent,
        replyTo: interescolarData.email
    });
}

export async function sendInterescolarConfirmationEmail(interescolarData: InterescolarFormData) {
    const subject = `Confirmación solicitud de Inscripción de Interescolar`;

    const htmlContent = createInterescolarConfirmationEmailHTML(interescolarData, subject);

    return sendEmail({
        to: interescolarData.email,
        subject: subject,
        html: htmlContent,
    });
}

function createContactEmailHTML(data: InterescolarFormData, subject: string): string {
    const content = `${field('Centro educativo', data.schoolName)}

    ${data.category === 'team' ? field('Nombre del equipo', data.groupName) : ''}
    
    ${field('Tipo de centro', INTERESCOLAR_SCHOOLTYPE[data.schoolType])}

    ${field('Municipio', data.municipality)}

    ${field('Isla', CANARY_ISLANDS[data.island])}

    ${field('Nombre del responsable', data.responsibleName)}

    ${field('Cargo del responsable', data.responsiblePosition)}

    ${field('Categoría', INTERESCOLAR_CATEGORIES[data.category])}

    ${data.category === INTERESCOLAR_CATEGORIES_VALUES.individual && data.subcategory ? field('Subcategoría', INTERESCOLAR_SUBCATEGORIES[data.subcategory]) : ''}

    ${field('Correo electrónico', data.email)}

    ${field('Consentimiento de protección de datos', data.dataProtectionConsent ? 'Sí' : 'No')}

    ${data.category === INTERESCOLAR_CATEGORIES_VALUES.team ? field('Participantes', data.participants.map(p => `${p.name} - ${p.age} años - ${p.grade}`).join('.<br>')) : field('Participante', `${data.participants[0].name} - ${data.participants[0].age} años - ${data.participants[0].grade}`)}

    ${anchorField('Correo Electrónico', data.email, `mailto:${data.email}`)}
`;

    const confirmSubject = encodeURIComponent(`Confirmación de inscripción - Interescolar Cerebritos`);
    const confirmBody = encodeURIComponent(`Buenas ${data.schoolName} - ${data.category === INTERESCOLAR_CATEGORIES_VALUES.team ? data.groupName : data.participants[0].name},

Nos ponemos en contacto con ustedes para darles la bienvenida y confirmar que su inscripción en Interescolar Cerebritos del ${data.category === INTERESCOLAR_CATEGORIES_VALUES.team ? `equipo ${data.groupName}` : `participante ${data.participants[0].name}`} ha sido realizada correctamente.

A lo largo de los próximos días nos pondremos en contacto para facilitarles toda la información necesaria.

Cualquier consulta pueden responder directamente a este correo sin problema.

Un cordial saludo.
`);

    const denySubject = encodeURIComponent(`Estado de inscripción - Interescolar Cerebritos`);
    const denyBody = encodeURIComponent(`Buenas ${data.schoolName} - ${data.category === INTERESCOLAR_CATEGORIES_VALUES.team ? data.groupName : data.participants[0].name},

Nos ponemos en contacto con ustedes para informarles de que su inscripción en Interescolar Cerebritos del ${data.category === INTERESCOLAR_CATEGORIES_VALUES.team ? `equipo ${data.groupName}` : `participante ${data.participants[0].name}`} no ha podido ser aceptada en esta edición.

Motivo:

Agredescemos su interés y esperamos poder contar con su participación en futuras convocatorias.

Para cualquier consulta pueden responder directamente a este correo.

Un cordial saludo.
`);

    const actions = [
        {
            label: `Contactar con ${data.schoolName}`,
            href: `mailto:${data.email}`
        },
        {
            label: `Contactar con ${data.schoolName} para confirmar inscripción`,
            href: `mailto:${data.email}?subject=${confirmSubject}&body=${confirmBody}`
        },
        {
            label: `Contactar con ${data.schoolName} para denegar inscripción`,
            href: `mailto:${data.email}?subject=${denySubject}&body=${denyBody}`
        },
    ];

    return htmlBuild(subject, content, 'Interescolar', actions);
}

function createInterescolarConfirmationEmailHTML(data: InterescolarFormData, subject: string) {
    const content = `<p>Gracias por tu interés en participar en nuestras actividades interescolares. Hemos recibido tu solicitud del ${data.category === INTERESCOLAR_CATEGORIES_VALUES.team ? `equipo ${data.groupName}` : `participante ${data.participants[0].name}`} y actualmente la estamos revisando.</p>

<p>En breve nos pondremos en contacto contigo para confirmar los detalles de la inscripción y los siguientes pasos.</p>

<p>Si quieres informarte mejor sobre la interescolar, te invitamos a consultar la normativa completa en el siguiente enlace:<br>
<a target="_blank" style="" href="https://cerebritos.org/interescolar/normativa">
https://cerebritos.org/interescolar/normativa
</a>
</p>

<p>¡Muchas gracias por tu interés y confianza!</p>

`;

    const actions = [
        {
            label: `Ver normativa`,
            href: 'https://cerebritos.org/interescolar/normativa'
        }
    ];

    return htmlBuild(subject, content, 'Interescolar', actions);
}