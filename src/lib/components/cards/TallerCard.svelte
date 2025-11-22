<script lang="ts">
	const { title, image }: { title: string; image: string } = $props();
</script>

<div class="rounded-xl bg-white transition-shadow duration-500 hover:shadow-lg mx-8">
	<img src={image} alt="" class="rounded-t-lg h-48 w-full object-cover" />
	<div class="px-6 py-2 flex flex-col items-center justify-center h-max">
		<span class="text-xl text-primary">{title}</span>
	</div>
</div>
