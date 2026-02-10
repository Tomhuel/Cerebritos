# FloatingShapes Component

Componente reutilizable para añadir formas geométricas flotantes con animaciones sutiles a cualquier sección de tu web.

## Uso básico

```svelte
<script>
  import FloatingShapes from '$lib/components/ui/FloatingShapes.svelte';
</script>

<section class="relative overflow-hidden bg-gradient-to-r from-primary to-secondary">
  <!-- Formas flotantes -->
  <FloatingShapes />
  
  <!-- Tu contenido aquí -->
  <div class="relative z-10">
    <h2>Título</h2>
    <p>Contenido...</p>
  </div>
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

## Colores Disponibles

- **primary**: Azul turquesa (#008d97)
- **secondary**: Azul claro (#7dbae4) 
- **tertiary**: Verde (#039060)
- **accent**: Rojo (#ff6b6b)
- **white**: Blanco (para fondos oscuros)

## Ejemplos de uso

### 1. Formas con colores temáticos y degradado (recomendado)
```svelte
<FloatingShapes 
  shapes={6} 
  opacity={0.12} 
  colors={['primary', 'secondary', 'tertiary']} 
  useThemeColors={true}
  useGradient={true}
/>
```

### 2. Formas con colores sólidos
```svelte
<FloatingShapes 
  shapes={8} 
  opacity={0.15} 
  colors={['primary', 'secondary']} 
  useThemeColors={true}
  useGradient={false}
/>
```

### 3. Formas blancas con degradado para fondos oscuros
```svelte
<FloatingShapes 
  shapes={8} 
  opacity={0.15} 
  colors={['white']} 
  useThemeColors={false}
  useGradient={true}
/>
```

### 4. Formas blancas sólidas
```svelte
<FloatingShapes 
  shapes={6} 
  opacity={0.2} 
  colors={['white']} 
  useThemeColors={false}
  useGradient={false}
/>
```

### 5. Mezcla de colores personalizada sin degradado
```svelte
<FloatingShapes 
  shapes={10} 
  opacity={0.08} 
  colors={['primary', 'accent', 'white']} 
  useThemeColors={true}
  useGradient={false}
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

- **Automático**: Genera posiciones y tamaños aleatorios
- **Colores temáticos**: Usa la paleta de colores de tu marca
- **Responsive**: Opacidad diferente para móviles
- **Performante**: Usa CSS animations, no JavaScript
- **Accesible**: `pointer-events: none` para no interferir
- **Personalizable**: Diferentes opacidades, colores y cantidad de formas

## Tipos de formas

El componente genera automáticamente:
- **Círculos**: Con gradiente del color seleccionado
- **Cuadrados**: Rotados 45° con gradiente del color seleccionado

## Requisitos CSS

El contenedor debe tener:
```css
position: relative;
overflow: hidden;
```

Y el contenido debe estar en un elemento con:
```css
position: relative;
z-index: 10;
```

## Integración con Tailwind

Las clases recomendadas para el contenedor:
- `relative overflow-hidden` - Para contener las formas
- `bg-gradient-to-r from-primary to-secondary` - Fondo recomendado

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
