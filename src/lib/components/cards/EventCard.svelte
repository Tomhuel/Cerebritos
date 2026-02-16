<script lang="ts">
	import type { Snippet } from "svelte";
	import { RightArrowIcon } from "../icons";

	const {
		title,
		description,
		children,
		link
	}: { title: string; description: string; link: string, children: Snippet } = $props();
</script>

<div
	class="flex flex-col items-center justify-between gap-4 rounded-lg border bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-150 ease-in-out"
>
	<div class="flex flex-col justify-center items-center gap-2">
		{@render children()}
		<div>
			<h3 class="mb-2 text-xl">{title}</h3>
			<p class="text-md text-wrap text-text-secondary">{description}</p>
		</div>
	</div>
	<a
		href={link}
		class="bg-gradient flex rounded-lg px-4 py-2 text-md text-white items-center justify-center gap-1 hover:scale-[1.03] transition-all duration-150 ease-in-out"
		>
        <span>Ver más</span>
        <RightArrowIcon/>
	</a>
</div>
