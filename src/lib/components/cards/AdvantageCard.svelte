<script lang="ts">
	import type { Snippet } from 'svelte';

	const { 
		title, 
		description, 
		icon 
	}: { 
		title: string; 
		description: string; 
		icon: Snippet 
	} = $props();
</script>

<div class="flex flex-col items-center gap-4 rounded-lg bg-white/10 backdrop-blur-sm p-6 text-center">
	<div class="mb-4 flex justify-center">
		<div class="rounded-full bg-white/20 p-3">
			{@render icon()}
		</div>
	</div>
	<h4 class="mb-2 text-xl font-semibold text-white">{title}</h4>
	<p class="text-white/80">{description}</p>
</div>
