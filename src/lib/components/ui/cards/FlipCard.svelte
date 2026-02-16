<script lang="ts">
	export let title: string;
	export let description: string;
	export let icon: string;
	export let colorClass: string = 'text-primary';
	export let flipped: boolean = false;
	export let onclick: () => void = () => {};
</script>

<button class="flip-card" class:flipped {onclick}>
	<div class="flip-card-inner">
		<div class="flip-card-front">
			<div class="flex h-full flex-col justify-center rounded-lg bg-white p-6 shadow-md">
				<div class="mb-3 flex items-center justify-around {colorClass}">
					{@html icon}
				</div>
				<h4 class="text-lg font-bold {colorClass}">{title}</h4>
			</div>
			<!-- Icono de indicador -->
			<div class="absolute top-2 right-2 flex h-6 w-6 items-center justify-center">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					stroke="currentColor"
					fill="none"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="lucide lucide-flip-horizontal-icon lucide-flip-horizontal h-4 w-4 text-gray-400"
					><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg
				>
			</div>
		</div>
		<div class="flip-card-back">
			<div class="flex h-full items-center justify-center rounded-lg bg-white p-6 shadow-md">
				<p class="text-center text-base font-semibold text-gray-700">
					{description}
				</p>
			</div>
		</div>
	</div>
</button>

<style>
	.flip-card {
		background-color: transparent;
		width: 100%;
		height: 120px;
		perspective: 1000px;
		cursor: pointer;
	}

	.flip-card-inner {
		position: relative;
		width: 100%;
		height: 100%;
		text-align: center;
		transition: transform 0.6s;
		transform-style: preserve-3d;
	}

	.flip-card.flipped .flip-card-inner {
		transform: rotateY(180deg);
	}

	.flip-card-front,
	.flip-card-back {
		position: absolute;
		width: 100%;
		height: 100%;
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
	}

	.flip-card-back {
		transform: rotateY(180deg);
	}

	/* Responsive adjustments for mobile */
	@media (max-width: 768px) {
		.flip-card {
			height: 140px; /* Increased height for mobile */
		}

		.flip-card-front .text-lg,
		.flip-card-back .text-base {
			font-size: 0.875rem; /* Smaller text on mobile */
			line-height: 1.25;
		}

		.flip-card-front p,
		.flip-card-back p {
			font-size: 0.75rem; /* Even smaller for descriptions */
			line-height: 1.2;
		}

		/* Adjust padding on mobile */
		.flip-card-front .p-6,
		.flip-card-back .p-6 {
			padding: 0.75rem; /* Reduced padding */
		}

		/* Adjust icon size on mobile */
		.flip-card-front .h-8.w-8 {
			height: 1.5rem;
			width: 1.5rem;
		}
	}

	/* Extra small screens */
	@media (max-width: 480px) {
		.flip-card {
			height: 160px; /* Even more height for very small screens */
		}

		.flip-card-front .text-lg,
		.flip-card-back .text-base {
			font-size: 0.8rem;
		}

		.flip-card-front p,
		.flip-card-back p {
			font-size: 0.7rem;
		}

		.flip-card-front .p-6,
		.flip-card-back .p-6 {
			padding: 0.5rem;
		}
	}
</style>
