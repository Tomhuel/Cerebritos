<script lang="ts">
	export let title: string;
	export let description: string;
	export let icon: string;
	export let colorClass: string = 'text-primary';
	export let flipped: boolean = false;
	export let onclick: () => void = () => {};
</script>

<div class="flip-card" class:flipped {onclick}>
	<div class="flip-card-inner">
		<div class="flip-card-front">
			<div class="flex h-full flex-col justify-between rounded-lg bg-white p-6 shadow-md">
				<div class="mb-3 {colorClass}">
					{@html icon}
				</div>
				<h4 class="text-lg font-bold {colorClass}">{title}</h4>
			</div>
		</div>
		<div class="flip-card-back">
			<div class="flex h-full items-center justify-center rounded-lg bg-white p-6 shadow-md">
				<p class="text-center text-base font-semibold text-gray-700">
					{description}
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.flip-card {
		background-color: transparent;
		width: 100%;
		height: 120px;
		perspective: 1000px;
		cursor: pointer;
	}

	.flip-card-inner {
		position: relative;
		width: 100%;
		height: 100%;
		text-align: center;
		transition: transform 0.6s;
		transform-style: preserve-3d;
	}

	.flip-card.flipped .flip-card-inner {
		transform: rotateY(180deg);
	}

	.flip-card-front,
	.flip-card-back {
		position: absolute;
		width: 100%;
		height: 100%;
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
	}

	.flip-card-back {
		transform: rotateY(180deg);
	}
</style>
