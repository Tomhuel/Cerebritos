<script lang="ts">
	import type { Snippet } from 'svelte';

	const { icon, title, description }: { icon: Snippet; title: string; description: string } =
		$props();
</script>

<div class="flex flex-col items-start gap-4 rounded-xl bg-white p-6 border border-gray-200 shadow-lg hover:shadow-2xl hover:border-primary/30 transition-all duration-500">
	<div class="flex xl:justify-start justify-center w-full">
		<div class="flex items-center justify-center rounded-lg bg-primary/10 p-3">
			{@render icon()}
		</div>
	</div>
	<div class="flex flex-col gap-2">
		<h3 class="text-2xl font-semibold text-gray-900">{title}</h3>
		<p class="text-lg text-gray-600 leading-relaxed">{description}</p>
	</div>
</div>
