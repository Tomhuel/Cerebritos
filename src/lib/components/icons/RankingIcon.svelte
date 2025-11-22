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
	{width}
    {height}
	viewBox="0 0 24 24"
    {fill}
    {stroke}
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class="lucide lucide-chart-bar-increasing-icon lucide-chart-bar-increasing {classname}"
    aria-label={ariaLabel}
	><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 11h8" /><path d="M7 16h12" /><path
		d="M7 6h3"
	/></svg
>
