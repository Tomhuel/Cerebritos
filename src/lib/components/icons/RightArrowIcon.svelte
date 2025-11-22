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
	class="lucide lucide-arrow-right-icon lucide-arrow-right {classname}"
    aria-label={ariaLabel}
	><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg
>
