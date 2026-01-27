<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	let { isOpen = false, title = '', message = '', type = 'success' } = $props();
	let modalIsOpen = $state(isOpen);

	const dispatch = createEventDispatcher();

	function closeModal() {
		modalIsOpen = false;
		dispatch('close');
	}

	// Auto cerrar después de 5 segundos para mensajes de éxito
	$effect(() => {
		if (modalIsOpen && type === 'success') {
			const timer = setTimeout(() => {
				closeModal();
			}, 5000);
			return () => clearTimeout(timer);
		}
	});

	// Cerrar al hacer clic fuera
	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			closeModal();
		}
	}

	// Cerrar con Escape
	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			closeModal();
		}
	}

	$effect(() => {
		if (modalIsOpen) {
			document.addEventListener('keydown', handleKeydown);
			return () => document.removeEventListener('keydown', handleKeydown);
		}
	});
</script>

{#if modalIsOpen}
	<div 
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
		onclick={handleBackdropClick}
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
		tabindex="-1"
	>
		<div class="bg-white rounded-xl max-w-md w-full p-6 relative transform transition-all">
			<!-- Botón de cerrar -->
			<button
				onclick={closeModal}
				class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
				aria-label="Cerrar"
			>
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>

			<!-- Icono según el tipo -->
			<div class="flex justify-center mb-4">
				{#if type === 'success'}
					<div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
						<svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
						</svg>
					</div>
				{:else if type === 'error'}
					<div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
						<svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					</div>
				{:else}
					<div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
						<svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
				{/if}
			</div>

			<!-- Título y mensaje -->
			<div class="text-center">
				<h3 id="modal-title" class="text-xl font-semibold text-gray-900 mb-2">
					{title || (type === 'success' ? '¡Mensaje enviado!' : 'Error')}
				</h3>
				<p class="text-gray-600 mb-6">
					{message || (type === 'success' ? 'Tu mensaje ha sido enviado correctamente. Te responderemos pronto.' : 'Ha ocurrido un error. Por favor, inténtalo de nuevo.')}
				</p>
			</div>

			<!-- Botón de acción -->
			<div class="flex justify-center">
				<button
					onclick={closeModal}
					class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
				>
					{type === 'success' ? 'Entendido' : 'Cerrar'}
				</button>
			</div>

			{#if type === 'success'}
				<div class="text-center mt-4">
					<p class="text-xs text-gray-500">
						Esta ventana se cerrará automáticamente en 5 segundos
					</p>
				</div>
			{/if}
		</div>
	</div>
{/if}
