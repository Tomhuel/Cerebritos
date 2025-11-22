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
    aria-label={ariaLabel}
	class="lucide lucide-users-round-icon lucide-users-round {classname}"
	><path d="M18 21a8 8 0 0 0-16 0" /><circle cx="10" cy="8" r="5" /><path
		d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"
	/></svg
>
