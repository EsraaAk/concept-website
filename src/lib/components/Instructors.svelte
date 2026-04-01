<script>
	import { instructors } from '$lib/data/site.js';
	import { crosslink } from '$lib/stores/crosslink.svelte.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
	import { t, td } from '$lib/i18n/index.js';

	/** @type {Record<string, boolean>} */
	let imgErrors = $state({});

	const featured = instructors.find((i) => i.featured);
	const others = instructors.filter((i) => !i.featured);

	// Watch for external highlight → scroll into view
	$effect(() => {
		const id = crosslink.highlightedInstructorId;
		if (id) {
			setTimeout(() => {
				const el = document.querySelector(`[data-instructor-id="${id}"]`);
				if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
			}, 100);
		}
	});
</script>

<section id="egitmenler" class="relative overflow-hidden bg-gradient-to-b from-white via-lilac-50/30 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-lilac-100/30 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="relative text-center" use:scrollReveal>
			<svg class="pointer-events-none absolute -top-4 right-1/4 h-5 w-5 text-lilac-300/60 lg:right-1/3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg>
			<p class="text-sm font-semibold uppercase tracking-wider text-lilac-600">{t('instructors.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('instructors.title')}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">{t('instructors.subtitle')}</p>
		</div>

		<!-- Featured instructor (Aybike) — large horizontal card -->
		{#if featured}
			{@const isHighlighted = crosslink.highlightedInstructorId === featured.id}
			<div
				data-instructor-id={featured.id}
				class="hover-glow mt-14 w-full overflow-hidden rounded-3xl border bg-white shadow-md transition-all duration-500 lg:flex lg:min-h-[520px]
					{isHighlighted ? 'highlight-glow border-blush-300' : 'border-blush-100'}"
				style={isHighlighted ? `--hl-color: ${featured.colorHex}55` : ''}
				use:scrollReveal
			>
				<div class="relative lg:w-2/5">
					{#if !imgErrors[featured.id]}
						<img
							src={featured.image}
							alt={featured.name}
							class="aspect-[3/4] w-full object-cover object-top lg:absolute lg:inset-0 lg:h-full"
							loading="lazy"
							onerror={() => (imgErrors[featured.id] = true)}
						/>
					{:else}
						<div class="flex aspect-[3/4] w-full items-center justify-center bg-gradient-to-br {featured.gradient}">
							<svg class="h-16 w-16 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
						</div>
					{/if}
					<div class="absolute top-3 left-3">
						<span class="badge-wiggle inline-flex items-center gap-1.5 rounded-full bg-blush-50 px-3 py-1 text-xs font-semibold text-blush-600 shadow-sm lg:-rotate-2">
							<svg class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><polygon points="10 2 12.5 7.5 18 8 14 12 15 17.5 10 15 5 17.5 6 12 2 8 7.5 7.5"/></svg>
							{t('instructors.founder')}
						</span>
					</div>
				</div>
				<div class="flex flex-col justify-center p-8 lg:w-3/5 lg:p-12">
					<h3 class="text-2xl font-bold text-gray-900 sm:text-3xl">{featured.name}</h3>
					<p class="mt-1 text-base font-medium text-blush-600">{td('instructors', featured.id, 'role') ?? featured.role}</p>
					<p class="mt-4 leading-relaxed text-gray-600">{td('instructors', featured.id, 'bio') ?? featured.bio}</p>
					<div class="mt-6 flex flex-wrap gap-2">
						{#each (td('instructors', featured.id, 'specialties') ?? featured.specialties) as spec}
							<span class="rounded-full bg-blush-50 px-3 py-1 text-xs font-medium text-blush-700">{spec}</span>
						{/each}
					</div>
				</div>
			</div>
		{/if}

		<!-- Other instructors — staggered grid -->
		<div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each others as instructor, idx}
				{@const isHighlighted = crosslink.highlightedInstructorId === instructor.id}
				<div
					data-instructor-id={instructor.id}
					class="hover-glow group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-500
						{isHighlighted ? 'highlight-glow border-blush-300' : 'border-gray-100/80'}
						{idx === 0 ? 'lg:translate-y-3' : idx === 1 ? 'lg:-translate-y-3' : 'lg:translate-y-6'}"
					style={isHighlighted ? `--hl-color: ${instructor.colorHex}55` : ''}
					use:scrollReveal
				>
					<div class="relative aspect-[4/3] overflow-hidden">
						{#if !imgErrors[instructor.id]}
							<img
								src={instructor.image}
								alt={instructor.name}
								class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
								loading="lazy"
								onerror={() => (imgErrors[instructor.id] = true)}
							/>
						{:else}
							<div class="flex h-full w-full items-center justify-center bg-gradient-to-br {instructor.gradient}">
								<svg class="h-14 w-14 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
							</div>
						{/if}
					</div>
					<div class="p-5">
						<h3 class="text-lg font-semibold text-gray-900">{instructor.name}</h3>
						<p class="mt-0.5 text-sm font-medium text-gray-500">{td('instructors', instructor.id, 'role') ?? instructor.role}</p>
						<p class="mt-3 text-sm leading-relaxed text-gray-600">{td('instructors', instructor.id, 'bio') ?? instructor.bio}</p>
						<div class="mt-4 flex flex-wrap gap-1.5">
							{#each (td('instructors', instructor.id, 'specialties') ?? instructor.specialties) as spec}
								<span class="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">{spec}</span>
							{/each}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
