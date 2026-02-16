# FloatingShapes Component

Componente auto-contenido para añadir formas geométricas flotantes con animaciones sutiles a cualquier sección de tu web.

## Uso básico

```svelte
<script>
  import FloatingShapes from '$lib/components/ui/FloatingShapes.svelte';
</script>

<section class="relative overflow-hidden">
  <!-- Tu contenido aquí -->
  <div class="relative z-10">
    <h2>Título</h2>
    <p>Contenido...</p>
  </div>
  
  <!-- Formas flotantes - auto-contenido, no necesita wrapper -->
  <FloatingShapes />
</section>
```

## Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `shapes` | number | 8 | Número de formas a generar |
| `opacity` | number | 0.1 | Opacidad de las formas en desktop |
| `mobileOpacity` | number | 0.05 | Opacidad de las formas en móviles |
| `colors` | string[] | ['primary', 'secondary', 'accent', 'white'] | Colores disponibles para las formas |
| `useThemeColors` | boolean | true | Si usa colores del tema o blancos |
| `useGradient` | boolean | true | Si usa degradado o color sólido |

## Características Auto-Contenidas

### 🎯 Posicionamiento Automático
- **Absoluto completo**: `top: 0, left: 0, right: 0, bottom: 0`
- **Cobertura total**: `width: 100%, height: 100%`
- **Sin wrapper**: No necesita div contenedor externo
- **Z-index negativo**: `z-index: -1` para estar detrás de todo el contenido
- **Sin interferencia**: No requiere z-index en el contenido

### 📱 Responsive Integrado
- **Opacidad diferenciada**: Desktop vs móvil automática
- **Tamaño adaptable**: Reducción automática en pantallas pequeñas
- **Media queries integradas**: Sin CSS externo necesario

### 🎨 Colores Temáticos
- **Variables CSS**: Usa `--color-primary-rgb`, etc.
- **Gradientes opcionales**: Control con `useGradient`
- **Colores sólidos**: Alternativa sin degradado

## Requisitos del Contenedor Padre

El único requisito es que el contenedor padre tenga:

```css
.position-relative {
  position: relative;
  overflow: hidden;
}
```

En Tailwind:
```html
<section class="relative overflow-hidden">
  <!-- Contenido - no necesita z-index especial -->
  <div>
    <h2>Título</h2>
    <p>Contenido...</p>
  </div>
  
  <!-- Formas flotantes - se posicionan detrás automáticamente -->
  <FloatingShapes />
</section>
```

**Ventaja del z-index negativo:**
- No necesitas añadir `z-index` al contenido
- Las formas siempre estarán detrás
- El contenido mantiene su stacking natural

## Ejemplos de uso

### 1. Uso simple (auto-contenido)
```svelte
<section class="relative overflow-hidden bg-gradient-to-r from-primary to-secondary">
  <div class="p-8">
    <h2 class="text-white">Título</h2>
    <p class="text-white/80">Contenido...</p>
  </div>
  
  <!-- Solo esto, sin z-index ni wrapper -->
  <FloatingShapes />
</section>
```

### 2. Configuración personalizada
```svelte
<FloatingShapes 
  shapes={6} 
  opacity={0.12} 
  colors={['primary', 'secondary']} 
  useThemeColors={true}
  useGradient={false}
/>
```

### 3. Formas blancas para fondos oscuros
```svelte
<FloatingShapes 
  shapes={8} 
  opacity={0.15} 
  colors={['white']} 
  useThemeColors={false}
/>
```

## Combinaciones por tipo de sección

### Secciones principales (con fondo degradado)
```svelte
<FloatingShapes 
  shapes={8} 
  opacity={0.15} 
  mobileOpacity={0.08}
  colors={['primary', 'secondary', 'tertiary', 'white']} 
  useThemeColors={true} 
/>
```

### Secciones informativas (fondo claro)
```svelte
<FloatingShapes 
  shapes={6} 
  opacity={0.12} 
  mobileOpacity={0.08}
  colors={['primary', 'secondary', 'tertiary']} 
  useThemeColors={true} 
/>
```

### Secciones de contenido (fondo blanco)
```svelte
<FloatingShapes 
  shapes={5} 
  opacity={0.10} 
  mobileOpacity={0.07}
  colors={['primary', 'secondary', 'tertiary']} 
  useThemeColors={true} 
/>
```

## Características

- **Auto-contenido**: No necesita wrapper externo
- **Posicionamiento automático**: Cubre todo el contenedor padre
- **Colores temáticos**: Usa la paleta de colores de tu marca
- **Responsive**: Opacidad y tamaño diferenciados para móviles
- **Performante**: Usa CSS animations, no JavaScript
- **Accesible**: `pointer-events: none` para no interferir
- **Personalizable**: Diferentes opacidades, colores y cantidad de formas

## Tipos de formas

El componente genera automáticamente:
- **Círculos**: Con gradiente del color seleccionado
- **Cuadrados**: Rotados 45° con gradiente del color seleccionado

## Efectos visuales

Las formas tienen animaciones suaves que:
- Flotan vertical y horizontalmente
- Rotan suavemente (cuadrados)
- Escalan sutilmente (círculos)
- Tienen diferentes duraciones y delays para movimiento orgánico
- Usan colores de tu marca para coherencia visual

## Performance

- Usa transformaciones CSS3 para aceleración hardware
- No impacta el layout del contenido
- Ligero y optimizado para móviles
- Sin JavaScript en runtime (solo generación inicial)

## Variables CSS requeridas

Asegúrate de tener estas variables en tu CSS:
```css
:root {
  --color-primary-rgb: 0, 141, 151;
  --color-secondary-rgb: 125, 186, 228;
  --color-tertiary-rgb: 3, 144, 96;
  --color-accent-rgb: 255, 107, 107;
}
```

## Ventajas del diseño auto-contenido con z-index negativo

1. **Menos código**: No necesitas wrappers ni z-index
2. **Más limpio**: HTML más semántico y simple
3. **Más mantenible**: Componente completamente autónomo
4. **Más reusable**: Funciona en cualquier contenedor con `position: relative`
5. **Más robusto**: Control total sobre posicionamiento
6. **Sin interferencia**: Las formas nunca afectan al contenido
7. **Stacking natural**: El contenido mantiene su orden visual normal
