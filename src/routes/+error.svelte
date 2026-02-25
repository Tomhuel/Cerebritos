<script lang="ts">
	import { page } from '$app/stores';
	import { pages } from '$lib/config/pages';
</script>

<div class="bg-white-gradient flex min-h-full items-center justify-center px-4">
	<div class="w-full max-w-md text-center">
		<!-- Título -->
		<h1 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
			{$page.status === 404 ? 'Página no encontrada' : 'Ha ocurrido un error'}
		</h1>

		<!-- Mensaje -->
		<p class="mb-8 text-gray-600">
			{#if $page.status === 404}
				La página que buscas no existe o no se ha podido localizar.
			{:else if $page.status === 500}
				Ha ocurrido un error interno en el servidor. Por favor, inténtalo de nuevo más tarde.
			{:else}
				Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo.
			{/if}
		</p>

		<!-- Botones de acción -->
		<div class="flex flex-col gap-8 sm:flex-row justify-center">
			<a
				href={pages.inicio}
				class="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-primary/90 focus:ring-2 focus:ring-primary/20 focus:outline-none"
			>
				Volver al inicio
			</a>

			{#if $page.status === 404}
				<button
					onclick={() => history.back()}
					class="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:ring-2 focus:ring-gray-500/20 focus:outline-none"
				>
					Volver atrás
				</button>
			{:else}
				<button
					onclick={() => window.location.reload()}
					class="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:ring-2 focus:ring-gray-500/20 focus:outline-none"
				>
					Recargar página
				</button>
			{/if}
		</div>

		<!-- Información adicional -->
		{#if $page.status && $page.status !== 404}
			<div class="mt-8 rounded-lg bg-gray-100 p-4">
				<p class="text-sm text-gray-600">
					Código de error: <span class="font-mono font-semibold">{$page.status}</span>
				</p>
				{#if $page.error?.message}
					<p class="mt-1 text-sm text-gray-600">
						{$page.error.message}
					</p>
				{/if}
			</div>
		{/if}
	</div>
</div>

<style>
	/* Estilos adicionales si son necesarios */
</style>
