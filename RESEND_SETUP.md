# Configuración de Resend para Cerebritos

## 🚀 Pasos para configurar el envío de correos

### 1. Crear cuenta en Resend
1. Ve a [resend.com](https://resend.com)
2. Regístrate con tu email
3. Verifica tu cuenta

### 2. Obtener tu API Key
1. En el dashboard de Resend, ve a **API Keys**
2. Crea una nueva API Key
3. Copia la key (empieza con `re_`)

### 3. Configurar dominio de envío
1. Ve a **Domains** en el dashboard
2. Añade tu dominio: `cerebritos.org`
3. Sigue las instrucciones para verificar el dominio (DNS records)

### 4. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto:

```bash
# Copia el archivo de ejemplo
cp .env.example .env
```

Edita el archivo `.env` con tus datos:

```env
RESEND_API_KEY=re_tu_api_key_aqui
RESEND_FROM_EMAIL=noreply@cerebritos.org
RESEND_TO_EMAIL=es.cerebritos@gmail.com
```

### 5. Probar el formulario
1. Inicia el servidor de desarrollo: `npm run dev`
2. Ve a la sección de contacto
3. Envía un formulario de prueba

## 📧 Características implementadas

### ✅ Correo al administrador
- Diseño HTML profesional con branding de Cerebritos
- Todos los datos del contacto organizados
- Botones de acción directa (responder, llamar)
- Información de fecha y hora

### ✅ Correo de confirmación al usuario
- Agradecimiento personalizado
- Información sobre próximos pasos
- Enlace a la web
- Firma del equipo de Cerebritos

### ✅ Validación y seguridad
- Validación de campos requeridos
- Verificación de formato de email
- Manejo de errores
- Rate limiting (puedes añadirlo si es necesario)

## 🎨 Personalización

### Cambiar colores del correo
Edita los estilos CSS en las funciones `createEmailHTML()` y `sendConfirmationEmail()`:

```css
.header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Modificar contenido
Puedes cambiar fácilmente:
- Textos y mensajes
- Colores y branding
- Botones y enlaces
- Estructura del correo

## 🛠 Solución de problemas

### Error: "Invalid API key"
- Verifica que tu API key sea correcta
- Asegúrate de que esté en el archivo `.env`

### Error: "Domain not verified"
- Completa la verificación del dominio en Resend
- Espera a que se propaguen los DNS records

### Correos no llegan
- Revisa la carpeta de spam
- Verifica que el dominio esté verificado
- Revisa los logs del servidor

## 📈 Límites y costes

- **Gratis**: 100 correos por día (3,000 por mes)
- **Pro**: $20/mes para 50,000 correos por día
- **Sin coste de configuración**
- Sin tarjetas de crédito para el plan gratuito

## 🔧 Variables de entorno adicionales

Puedes añadir más configuraciones:

```env
# Para producción
NODE_ENV=production

# Para analytics
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Para otros servicios
META_PIXEL_ID=123456789
```

## 📞 Soporte

Si tienes problemas:
- Revisa la [documentación de Resend](https://resend.com/docs)
- Contacta a su soporte técnico
- Revisa los logs de la aplicación
