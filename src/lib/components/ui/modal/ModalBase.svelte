<script lang="ts">
	import type { Snippet } from "svelte";

    type Props = {
        buttonClass?: string;
        buttonContent: Snippet;
        modalClass?: string;
        children: Snippet;
        backdrop?: boolean; // Para oscurecer el fondo
        closeOnOutsideClick?: boolean; // Para cerrar al hacer clic fuera
        onOpen?: () => void; // Callback al abrir
        onClose?: () => void; // Callback al cerrar
    }

    let {buttonClass = '', buttonContent, modalClass = '', children, backdrop = true, closeOnOutsideClick = true, onOpen, onClose}: Props = $props();

    let modalOpen = $state(false);

    // Exponer closeModal para que los hijos puedan usarlo
    export function closeModal() {
        modalOpen = false;
        // Restaurar el scroll del body
        document.body.style.overflow = '';
        onClose?.();
    }

    function openModal() {
        modalOpen = true;
        // Bloquear el scroll del body
        document.body.style.overflow = 'hidden';
        onOpen?.();
    }

    function handleBackdropClick(event: MouseEvent) {
        if (closeOnOutsideClick && event.target === event.currentTarget) {
            closeModal();
        }
    }

    function handleBackdropKeydown(event: KeyboardEvent) {
        if (closeOnOutsideClick && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            closeModal();
        }
    }

    // Cerrar con Escape
    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
            closeModal();
        }
    }

    // Manejar eventos de teclado
    $effect(() => {
        if (modalOpen) {
            document.addEventListener('keydown', handleKeydown);
            return () => document.removeEventListener('keydown', handleKeydown);
        }
    });

    // Asegurarse de restaurar el scroll si el componente se destruye
    $effect(() => {
        return () => {
            document.body.style.overflow = '';
        };
    });
</script>

<button onclick={openModal} class={buttonClass}>
    {@render buttonContent()}
</button>

{#if modalOpen}
    {#if backdrop}
        <div 
            class="fixed inset-0 bg-black/50 z-40" 
            onclick={handleBackdropClick}
            onkeydown={handleBackdropKeydown}
            role="button"
            tabindex="-1"
            aria-label="Close modal"
        ></div>
    {/if}
    <div 
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50{modalClass}"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
    >
        {@render children()}
    </div>
{/if}