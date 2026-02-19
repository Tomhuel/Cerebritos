import { MAIL_CONFIG } from "$lib/config/mails";
import { capitalizeFirstLetter } from "$lib/utils/stringUtils";
import { sendEmail } from "../email/emailService";
import { field, anchorField, htmlBuild } from "../email/htmlBuilder";

type interescolarDataType = {
    schoolName: string,
    email: string,
    municipality: string,
    island: string,
    category: string,
    dataProtectionConsent: boolean,
    audiovisualConsent: boolean
    participants: {
        name: string,
        age: number,
        grade: string,
    }[]
}

export async function sendInterescolarEmail(interescolarData: interescolarDataType): Promise<{ success: boolean; id?: string; error?: string }> {
    const subject = `Nueva solicitud de Inscripción de Interescolar: ${interescolarData.schoolName}`;

    const htmlContent = createContactEmailHTML(interescolarData, subject);

    return sendEmail({
        to: MAIL_CONFIG.INTERESCOLAR_MAIL,
        subject: subject,
        html: htmlContent,
        replyTo: interescolarData.email
    });
}

export async function sendInterescolarConfirmationEmail(interescolarData: interescolarDataType) {
    const subject = `Confirmación solicitud de Inscripción de Interescolar`;

    const htmlContent = createInterescolarConfirmationEmailHTML(interescolarData, subject);

    return sendEmail({
        to: interescolarData.email,
        subject: subject,
        html: htmlContent,
    });
}

function createContactEmailHTML(data: interescolarDataType, subject: string): string {
    const content = `${field('Centro educativo', data.schoolName)}

    ${field('Municipio', data.municipality)}

    ${field('Isla', data.island)}

    ${field('Categoría', capitalizeFirstLetter(data.category))}

    ${field('Consentimiento de protección de datos', data.dataProtectionConsent ? 'Sí' : 'No')}

    ${field('Consentimiento de imágenes', data.audiovisualConsent ? 'Sí' : 'No')}

    ${field('Participantes', data.participants.map(p => `${p.name} - ${p.age} años - ${p.grade}`).join(', '))}

    ${anchorField('Correo Electrónico', data.email, `mailto:${data.email}`)}
`;

    const actions = [
        {
            label: `Contactar con ${data.schoolName}`,
            href: `mailto:${data.email}`
        },
        {
            label: `Contactar con ${data.schoolName} para confirmar inscripción`,
            href: `mailto:${data.email}?subject=Inscripción%20confirmada%20-%20Interescolar%20Cerebritos&body=Buenas%20${encodeURIComponent(data.schoolName)}
%2C%0A%0ANos%20ponemos%20en%20contacto%20con%20ustedes%20para%20darles%20la%20bienvenida%20y%20confirmar%20que%20su%20inscripci%C3%B3n%20en%20Interescolar%20Cerebritos%20ha%20sido%20realizada%20correctamente.%0A%0AA%20lo%20largo%20de%20los%20pr%C3%B3ximos%20d%C3%ADas%20nos%20pondremos%20en%20contacto%20para%20facilitarles%20toda%20la%20informaci%C3%B3n%20necesaria.%0A%0ACualquier%20consulta%20pueden%20responder%20directamente%20a%20este%20correo%20sin%20problema.%0A%0AUn%20cordial%20saludo.`
        },
        {
            label: `Contactar con ${data.schoolName} para denegar inscripción`,
            href: `mailto:${data.email}?subject=Estado%20de%20inscripci%C3%B3n%20-%20Interescolar%20Cerebritos&body=Buenas%20${encodeURIComponent(data.schoolName)}
%2C%0A%0ANos%20ponemos%20en%20contacto%20con%20ustedes%20para%20informarles%20de%20que%20su%20inscripci%C3%B3n%20en%20Interescolar%20Cerebritos%20no%20ha%20podido%20ser%20aceptada%20en%20esta%20edici%C3%B3n.%0A%0AMotivo%3A%0A%0AAgradecemos%20su%20inter%C3%A9s%20y%20esperamos%20poder%20contar%20con%20su%20participaci%C3%B3n%20en%20futuras%20convocatorias.%0A%0APara%20cualquier%20consulta%20pueden%20responder%20directamente%20a%20este%20correo.%0A%0AUn%20cordial%20saludo.`
        },
    ];

    return htmlBuild(subject, content, 'Interescolar', actions);
}

function createInterescolarConfirmationEmailHTML(data: interescolarDataType, subject: string) {
    const content = `<p>Gracias por tu interés en participar en nuestras actividades interescolares. Hemos recibido tu solicitud y actualmente la estamos revisando.</p>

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