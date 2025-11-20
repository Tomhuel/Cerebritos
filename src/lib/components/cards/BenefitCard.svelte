<script lang="ts">
	import type { Snippet } from 'svelte';

	const { icon, title, description }: { icon: Snippet; title: string; description: string } =
		$props();
</script>

<div class="flex flex-col items-start gap-4 rounded-xl border py-4 px-6 hover:shadow-2xl transition-shadow duration-500">
	<div class="flex xl:justify-start justify-center w-full">
		<div class="flex items-center justify-center rounded-lg bg-primary/20 p-2">
			{@render icon()}
		</div>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-2xl">{title}</h3>
		<p class="text-lg text-text-secondary text-wrap">{description}</p>
	</div>
</div>
