<script lang="ts">
	// Props para configurar las formas
	let { 
		shapes = 8,           // Número de formas
		opacity = 0.1,        // Opacidad base
		mobileOpacity = 0.05, // Opacidad en móviles
		colors = ['primary', 'secondary', 'accent', 'white'], // Colores disponibles
		useThemeColors = true, // Si usa colores del tema o blancos
		useGradient = true    // Si usa degradado o color sólido
	} = $props();

	// Generar formas aleatorias
	const shapeTypes = ['circle', 'square'];
	const generatedShapes = Array.from({ length: shapes }, (_, i) => ({
		type: shapeTypes[i % shapeTypes.length],
		size: Math.random() * 40 + 30, // 30-70px
		top: Math.random() * 80 + 10,  // 10-90%
		left: Math.random() * 80 + 10, // 10-90%
		delay: Math.random() * 15,     // 0-15s delay
		duration: Math.random() * 10 + 20, // 20-30s duration
		color: colors[i % colors.length]
	}));

	// Función para obtener el color CSS
	function getColorClass(colorName: string) {
		if (!useThemeColors) return 'white';
		
		const colorMap: Record<string, string> = {
			primary: 'rgba(var(--color-primary-rgb), 0.3)',
			secondary: 'rgba(var(--color-secondary-rgb), 0.3)',
			accent: 'rgba(var(--color-accent-rgb), 0.3)',
			white: 'rgba(255, 255, 255, 0.3)'
		};
		
		return colorMap[colorName] || colorMap.white;
	}

	function getColorGradient(colorName: string) {
		if (!useThemeColors) {
			return useGradient 
				? 'linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))'
				: 'rgba(255, 255, 255, 0.3)';
		}
		
		const gradientMap: Record<string, string> = {
			primary: useGradient 
				? 'linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.4), rgba(var(--color-primary-rgb), 0.1))'
				: 'rgba(var(--color-primary-rgb), 0.3)',
			secondary: useGradient 
				? 'linear-gradient(135deg, rgba(var(--color-secondary-rgb), 0.4), rgba(var(--color-secondary-rgb), 0.1))'
				: 'rgba(var(--color-secondary-rgb), 0.3)',
			accent: useGradient 
				? 'linear-gradient(135deg, rgba(var(--color-accent-rgb), 0.4), rgba(var(--color-accent-rgb), 0.1))'
				: 'rgba(var(--color-accent-rgb), 0.3)',
			white: useGradient 
				? 'linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))'
				: 'rgba(255, 255, 255, 0.3)'
		};
		
		return gradientMap[colorName] || gradientMap.white;
	}
</script>

<!-- Componente auto-contenido que se posiciona automáticamente -->
<div class="floating-shapes-container" style="--opacity: {opacity}; --mobile-opacity: {mobileOpacity};">
	{#each generatedShapes as shape, index}
		<div 
			class="shape {shape.type}"
			style="
				top: {shape.top}%;
				left: {shape.left}%;
				width: {shape.size}px;
				height: {shape.size}px;
				animation-delay: {shape.delay}s;
				animation-duration: {shape.duration}s;
				background: {getColorGradient(shape.color)};
			"
		></div>
	{/each}
</div>

<style>
	/* Contenedor principal - se posiciona automáticamente */
	.floating-shapes-container {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 1; /* Delante del fondo pero detrás del contenido */
		overflow: hidden;
	}

	/* Formas flotantes */
	.shape {
		position: absolute;
		pointer-events: none;
		opacity: var(--opacity);
		transition: opacity 0.3s ease;
	}

	/* Responsive opacity */
	@media (max-width: 768px) {
		.shape {
			opacity: var(--mobile-opacity);
		}
	}

	/* Círculos */
	.shape.circle {
		border-radius: 50%;
		animation: float-circle 20s infinite ease-in-out;
	}

	/* Cuadrados */
	.shape.square {
		border-radius: 8px;
		animation: float-square 25s infinite ease-in-out;
		transform: rotate(45deg);
	}

	/* Animaciones */
	@keyframes float-circle {
		0%, 100% {
			transform: translateY(0px) scale(1);
		}
		25% {
			transform: translateY(-20px) scale(1.05);
		}
		50% {
			transform: translateY(10px) scale(0.95);
		}
		75% {
			transform: translateY(-15px) scale(1.02);
		}
	}

	@keyframes float-square {
		0%, 100% {
			transform: translateY(0px) rotate(45deg) scale(1);
		}
		25% {
			transform: translateY(-25px) rotate(50deg) scale(1.1);
		}
		50% {
			transform: translateY(15px) rotate(40deg) scale(0.9);
		}
		75% {
			transform: translateY(-20px) rotate(48deg) scale(1.05);
		}
	}

	/* Responsive adjustments for mobile */
	@media (max-width: 768px) {
		.floating-shapes-container {
			/* Asegurar que cubra todo el contenedor en móvil */
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
		}

		.shape {
			/* Reducir tamaño proporcionalmente en móvil */
			transform: scale(0.6);
		}

		.shape.circle {
			transform: scale(0.6);
		}

		.shape.square {
			transform: scale(0.6) rotate(45deg);
		}
	}

	/* Extra small screens */
	@media (max-width: 480px) {
		.shape {
			/* Aún más pequeño en pantallas muy pequeñas */
			transform: scale(0.4);
		}

		.shape.circle {
			transform: scale(0.4);
		}

		.shape.square {
			transform: scale(0.4) rotate(45deg);
		}
	}
</style>
