<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Aybike Pilates Studio | Ataşehir, İstanbul</title>
</svelte:head>

{@render children()}
