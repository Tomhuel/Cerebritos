<script lang="ts">
	export let member: {
		name: string;
		role: string;
		description: string;
		image: string;
		link?: string
	};
</script>

<div class="rounded-2xl bg-white p-8 pb-4 shadow-lg h-full">
	<div class="flex flex-col items-center justify-between text-center h-full">
		<div class="flex flex-col items-center">
			<img src={member.image} alt={member.name} class="mb-6 h-32 w-32 rounded-full object-cover" />
			<h3 class="font-rubik text-2xl font-bold text-gray-900">
				{member.name}
			</h3>
			<p class="mb-1 text-lg font-semibold text-primary">
				{member.role}
			</p>
			<p class="mb-2 text-gray-600">
				{member.description}
			</p>
			<!-- Botón ver más -->
		</div>
		<a
			href={member.link}
			target="_blank"
			rel="noopener noreferrer"
			class="mt-4 rounded-full bg-primary z-10 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
		>
			Conocer más
		</a>
	</div>
</div>
