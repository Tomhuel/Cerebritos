export function htmlBuild(title: string, content: string, formName: string, actions?: { label: string; href: string }[]) {

    const date = new Date().toLocaleString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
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
            border-radius: 8px;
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
            color: white;
            box-shadow: 0 4px 12px rgba(0,141,151,0.3);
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
        <h1>${title}</h1>
    </div>
    
    <div class="content">
        ${content}
    </div>

    <div style="text-align: center; margin: 30px 0;">
            ${actions?.map(action => `<a style="color: white;" href="${action.href}" class="btn">${action.label}</a>`).join('')}
    </div>
    
    <div class="footer">
        <p>Este mensaje fue enviado desde el formulario de ${formName} de cerebritos.org</p>
        <p>Fecha: ${date}</p>
        <p style="margin-top: 10px; font-size: 12px;">
            <strong>Cerebritos</strong> • Desarrollo de inteligencias múltiples
        </p>
    </div>
</body>
</html>`;
}

export function field(label: string, value: string) {
    return `<div class="field">
    <div class="field-label">${label}</div>
    <div class="field-value">${value}</div>
</div>`;
}

export function anchorField(label: string, value: string, href: string) {
    return `<div class="field">
    <div class="field-label">${label}</div>
    <div class="field-value">
        <a href="${href}">${value}</a>
    </div>
</div>`;
}

export function textareaField(label: string, content: string) {
    return `<div class="field message">
    <div class="field-label">${label}</div>
    <div class="field-value">${content.replaceAll('\n', '<br>')}</div>
</div>`;
}