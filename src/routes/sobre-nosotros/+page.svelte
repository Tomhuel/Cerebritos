<script lang="ts">
	const TEAM = [
		{
			name: '',
			description: '',
			image: ''
		},
		{
			name: '',
			description: '',
			image: ''
		},
		{
			name: '',
			description: '',
			image: ''
		}
	];
</script>

<svelte:head>
	<title>Sobre Nosotros - Cerebritos</title>
	<meta name="description" content="Conoce al equipo de Cerebritos y nuestra misión para promover el desarrollo cognitivo en las Islas Canarias." />
</svelte:head>

<div class="h-full bg-white-gradient flex items-center justify-center">
	<h1
		class="bg-gradient [background-clip:text!important] font-rubik text-4xl text-transparent"
	>
		Página no disponible. Estamos trabajando en ello.
	</h1>
</div>

<!--
<section class="bg-white-gradient flex h-full flex-col gap-8 px-16 py-32">
	<h1 class="text-4xl">Sobre nosotros</h1>

	<div class="grid grid-cols-3 gap-8 px-96">
		{#each TEAM as member}
			<div
				class="flex flex-col items-center justify-center rounded-lg border border-gray-300 bg-white transition-shadow duration-200 hover:shadow-xl py-4 px-2"
			>
				<img src={member.image} class="w-full rounded-full p-5 aspect-square object-cover" alt="" />
				<div class="flex flex-col items-center justify-center py-3">
					<h2
						class="bg-gradient [background-clip:text!important] font-rubik text-lg text-transparent"
					>
						{member.name}
					</h2>
					<p class="text-md">{member.description}</p>
				</div>
			</div>
		{/each}
	</div>
</section>
-->