<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Instructors from '$lib/components/Instructors.svelte';
	import Services from '$lib/components/Services.svelte';
	import Timetable from '$lib/components/Timetable.svelte';
	import Pricing from '$lib/components/Pricing.svelte';
	import FAQ from '$lib/components/FAQ.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import WhatsAppButton from '$lib/components/WhatsAppButton.svelte';
</script>

<Navbar />

<main>
	<Hero />
	<About />
	<Instructors />
	<Services />
	<Timetable />
	<Pricing />
	<FAQ />
	<Contact />
</main>

<Footer />
<WhatsAppButton />
