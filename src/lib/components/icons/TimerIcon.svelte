<script lang="ts">
	const {
		width = '24',
		height = width,
		fill = 'none',
		stroke = 'currentColor',
		classname = '',
		ariaLabel = ''
	} = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={width}
	height={height}
	viewBox="0 0 24 24"
	fill={fill}
	stroke={stroke}
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class="lucide lucide-timer-icon lucide-timer {classname}"
	aria-label={ariaLabel}
	><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle
		cx="12"
		cy="14"
		r="8"
	/></svg
>
