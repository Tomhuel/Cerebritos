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

<div class="floating-shapes" style="--opacity: {opacity}; --mobile-opacity: {mobileOpacity};">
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
	.floating-shapes {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		overflow: hidden;
		pointer-events: none;
		z-index: 1;
	}

	.shape {
		position: absolute;
		opacity: var(--opacity);
		animation: float 20s infinite ease-in-out;
	}

	.shape.circle {
		border-radius: 50%;
		animation: float-circle 25s infinite ease-in-out;
	}

	.shape.square {
		transform: rotate(45deg);
		animation: float-square 20s infinite ease-in-out;
	}

	@keyframes float-circle {
		0%, 100% {
			transform: translateY(0px) translateX(0px) scale(1);
		}
		33% {
			transform: translateY(-40px) translateX(30px) scale(1.1);
		}
		66% {
			transform: translateY(30px) translateX(-20px) scale(0.9);
		}
	}

	@keyframes float-square {
		0%, 100% {
			transform: translateY(0px) translateX(0px) rotate(45deg) scale(1);
		}
		25% {
			transform: translateY(-35px) translateX(25px) rotate(135deg) scale(1.05);
		}
		50% {
			transform: translateY(25px) translateX(-35px) rotate(225deg) scale(0.95);
		}
		75% {
			transform: translateY(-25px) translateX(-15px) rotate(315deg) scale(1.02);
		}
	}

	/* Responsive */
	@media (max-width: 768px) {
		.shape {
			opacity: var(--mobile-opacity);
		}
	}
</style>
