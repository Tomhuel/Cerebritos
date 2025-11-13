<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import type { Snippet } from 'svelte';

	const { title, children }: { title: string; children: Snippet } = $props();

	let isOpen = $state(false);
	let dropdownRef: HTMLElement;

	function handleClickOutside(event: MouseEvent) {
		if (dropdownRef && !dropdownRef.contains(event.target as Node)) {
			isOpen = false;
		}
	}

	$effect(() => {
		if (isOpen) {
			document.addEventListener('click', handleClickOutside);
		} else {
			document.removeEventListener('click', handleClickOutside);
		}

		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	});

	afterNavigate(() => {
		isOpen = false;
	});
</script>

<div bind:this={dropdownRef} class="relative inline-block text-left">
	<button class="flex items-center justify-center gap-1" onclick={() => (isOpen = !isOpen)}>
		<span class="hover:text-primary">{title}</span>
		<svg
			style="transform: rotate({isOpen ? 180 : 0}deg)"
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="lucide lucide-chevron-down transition-transform duration-300 ease-in-out"
		>
			<path d="m6 9 6 6 6-6" />
		</svg>
	</button>

	{#if isOpen}
		<div class="absolute top-8 z-10 w-max rounded-lg border border-primary bg-white shadow-md">
			{@render children()}
		</div>
	{/if}
</div>
