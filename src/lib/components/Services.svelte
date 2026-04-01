<script>
	import { services, schedule, days, instructors, titleToClassId, nameToInstructorId, instructorColors } from '$lib/data/site.js';
	import { crosslink } from '$lib/stores/crosslink.svelte.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
	import { t, td } from '$lib/i18n/index.js';

	/** @type {Record<string, boolean>} */
	let imgErrors = $state({});

	/** @type {HTMLDivElement | undefined} */
	let carousel = $state();

	let canScrollLeft = $state(false);
	let canScrollRight = $state(true);

	/** @type {typeof services[0] | null} */
	let modalService = $state(null);

	function updateArrows() {
		if (!carousel) return;
		canScrollLeft = carousel.scrollLeft > 10;
		canScrollRight = carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth - 10;
	}

	function scrollBy(/** @type {number} */ dir) {
		if (!carousel) return;
		const cardWidth = carousel.querySelector('article')?.offsetWidth ?? 320;
		carousel.scrollBy({ left: dir * (cardWidth + 24), behavior: 'smooth' });
	}

	function scrollToCard(/** @type {string} */ classId) {
		if (!carousel) return;
		const el = carousel.querySelector(`[data-class-id="${classId}"]`);
		if (el) {
			const offset = /** @type {HTMLElement} */ (el).offsetLeft - carousel.offsetLeft - 16;
			carousel.scrollTo({ left: offset, behavior: 'smooth' });
		}
	}

	function openClassDetail(/** @type {typeof services[0]} */ service) {
		modalService = service;
	}

	function closeModal() {
		modalService = null;
	}

	/** Get days when this class appears in the schedule */
	function getClassDays(/** @type {string} */ serviceTitle) {
		/** @type {Array<{day: string, time: string, level: string, instructor: string}>} */
		const slots = [];
		for (const day of days) {
			if (schedule[day]) {
				for (const cls of schedule[day]) {
					const classId = titleToClassId[cls.title];
					const serviceId = titleToClassId[serviceTitle];
					if (classId && serviceId && classId === serviceId) {
						slots.push({ day, time: cls.time, level: cls.level, instructor: cls.instructor });
					}
				}
			}
		}
		return slots;
	}

	function getInstructorByName(/** @type {string} */ name) {
		return instructors.find((i) => i.name.startsWith(name));
	}

	function handleViewSchedule(/** @type {string} */ serviceId) {
		closeModal();
		crosslink.highlightScheduleSlots(serviceId);
		setTimeout(() => {
			const target = document.getElementById('program');
			if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}, 100);
	}

	function handleGoToInstructor(/** @type {string} */ instructorName) {
		closeModal();
		const instrId = nameToInstructorId[instructorName];
		if (instrId) {
			crosslink.highlightInstructor(instrId);
			setTimeout(() => {
				const target = document.getElementById('egitmenler');
				if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}, 100);
		}
	}

	$effect(() => {
		const id = crosslink.highlightedClassId;
		if (id) scrollToCard(id);
	});
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape' && modalService) closeModal(); }} />

<section id="dersler" class="relative overflow-hidden bg-gradient-to-b from-white via-blush-50/30 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-blush-100/30 blur-3xl"></div>
	<div class="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-lilac-100/15 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="relative text-center" use:scrollReveal>
			<svg class="pointer-events-none absolute -top-3 left-1/4 h-4 w-4 rotate-12 text-blush-300/50 sm:left-1/3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg>
			<p class="text-sm font-semibold uppercase tracking-wider text-blush-500">{t('services.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('services.title')}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">{t('services.subtitle')}</p>
		</div>

		<div class="relative mt-14 lg:px-14">
			{#if canScrollLeft}
				<button type="button" onclick={() => scrollBy(-1)} class="btn-press absolute -left-1 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white p-3 shadow-lg ring-1 ring-gray-200/60 transition-all hover:shadow-xl lg:flex" aria-label="Previous">
					<svg class="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
				</button>
			{/if}
			{#if canScrollRight}
				<button type="button" onclick={() => scrollBy(1)} class="btn-press absolute -right-1 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white p-3 shadow-lg ring-1 ring-gray-200/60 transition-all hover:shadow-xl lg:flex" aria-label="Next">
					<svg class="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
				</button>
			{/if}

			<div bind:this={carousel} onscroll={updateArrows} class="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4" role="region" aria-label={t('services.label')}>
				{#each services as service, idx}
					{@const isHighlighted = crosslink.highlightedClassId === service.id}
					<article
						data-class-id={service.id}
						class="group relative flex w-[85vw] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 sm:w-[55vw] lg:w-[calc(33.333%-1rem)]
							{isHighlighted ? 'highlight-glow border-blush-300' : service.featured ? 'card-glow border-blush-200/60' : 'card-glow border-gray-100/80'}"
					>
						<button type="button" onclick={() => openClassDetail(service)} class="absolute inset-0 z-10 cursor-pointer" aria-label="{td('services', service.id, 'title') ?? service.title} — {t('services.detailHint')}"></button>

						<div class="relative aspect-[3/2] overflow-hidden">
							{#if !imgErrors[service.id]}
								<img src={service.image} alt={td('services', service.id, 'title') ?? service.title} class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" onerror={() => (imgErrors[service.id] = true)} />
							{:else}
								<div class="flex h-full w-full items-center justify-center bg-gradient-to-br {service.gradient}">
									<span class="text-sm font-medium text-gray-400">{td('services', service.id, 'title') ?? service.title}</span>
								</div>
							{/if}
							<div class="absolute top-3 left-3">
								<span class="badge-wiggle inline-block rounded-full px-3 py-1 text-xs font-semibold shadow-sm {service.badgeColor} {idx % 3 === 1 ? 'lg:-rotate-2' : idx % 3 === 2 ? 'lg:rotate-2' : ''}">{td('services', service.id, 'badge') ?? service.badge}</span>
							</div>
						</div>

						<div class="flex flex-1 flex-col p-5 sm:p-6">
							<div class="flex items-start justify-between gap-2">
								<h3 class="text-lg font-semibold text-gray-900">{td('services', service.id, 'title') ?? service.title}</h3>
								{#if service.instructor}
									<span class="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500">{service.instructor}</span>
								{/if}
							</div>
							<p class="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{td('services', service.id, 'description') ?? service.description}</p>
							<div class="pointer-events-none mt-4 flex items-center gap-1.5 text-sm font-medium text-blush-600">
								<svg class="h-4 w-4 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 110 20 10 10 0 010-20z"/></svg>
								{t('services.viewDetails')}
								<svg class="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd"/></svg>
							</div>
						</div>
					</article>
				{/each}
			</div>

			<div class="mt-4 flex justify-center gap-1.5 lg:hidden" aria-hidden="true">
				{#each services as _, i}
					<span class="h-1.5 w-1.5 rounded-full bg-blush-300/40"></span>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Class Detail Modal -->
{#if modalService}
	{@const service = modalService}
	{@const classDays = getClassDays(service.title)}
	{@const instructor = service.instructor ? getInstructorByName(service.instructor) : null}

	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<div class="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="{td('services', service.id, 'title') ?? service.title}" onclick={closeModal} onkeydown={(e) => { if (e.key === 'Escape') closeModal(); }}>
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div class="modal-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gray-100 bg-white shadow-2xl" onclick={(e) => e.stopPropagation()} role="document">
			<button type="button" onclick={closeModal} class="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-gray-400 shadow-sm backdrop-blur transition-colors hover:bg-white hover:text-gray-600" aria-label={t('services.close')}>
				<svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"/></svg>
			</button>

			<div class="relative aspect-[16/9] overflow-hidden sm:aspect-[2/1]">
				{#if !imgErrors[service.id]}
					<img src={service.image} alt={td('services', service.id, 'title') ?? service.title} class="h-full w-full object-cover" />
				{:else}
					<div class="flex h-full w-full items-center justify-center bg-gradient-to-br {service.gradient}">
						<span class="text-lg font-medium text-gray-400">{td('services', service.id, 'title') ?? service.title}</span>
					</div>
				{/if}
				<div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
				<div class="absolute top-3 left-3">
					<span class="inline-block rounded-full px-3 py-1 text-xs font-semibold shadow-sm {service.badgeColor}">{td('services', service.id, 'badge') ?? service.badge}</span>
				</div>
			</div>

			<div class="px-6 pb-6 sm:px-8 sm:pb-8">
				<h3 class="text-2xl font-bold text-gray-900 sm:text-3xl">{td('services', service.id, 'title') ?? service.title}</h3>
				{#if service.instructor}
					<p class="mt-1 text-base font-medium text-blush-600">{service.instructor}</p>
				{/if}
				<p class="mt-4 leading-relaxed text-gray-600">{td('services', service.id, 'description') ?? service.description}</p>

				{#if service.forWhom}
					<div class="mt-5">
						<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('services.forWhom')}</p>
						<p class="mt-1.5 text-sm leading-relaxed text-gray-600">{td('services', service.id, 'forWhom') ?? service.forWhom}</p>
					</div>
				{/if}

				{#if service.benefits?.length}
					<div class="mt-5">
						<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('services.benefits')}</p>
						<ul class="mt-2 space-y-1.5">
							{#each (td('services', service.id, 'benefits') ?? service.benefits) as benefit}
								<li class="flex items-start gap-2 text-sm text-gray-600">
									<svg class="mt-0.5 h-4 w-4 shrink-0 text-mint-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd"/></svg>
									{benefit}
								</li>
							{/each}
						</ul>
					</div>
				{/if}

				{#if service.format}
					<div class="mt-5">
						<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('services.format')}</p>
						<p class="mt-1.5 text-sm leading-relaxed text-gray-600">{td('services', service.id, 'format') ?? service.format}</p>
					</div>
				{/if}

				<!-- Schedule section — ALWAYS shown for every class -->
				<div class="mt-6 border-t border-gray-100 pt-5">
					<p class="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">{t('services.scheduleTitle')}</p>
					{#if classDays.length > 0}
						<div class="flex flex-wrap gap-2">
							{#each classDays as slot}
								{@const colors = instructorColors[slot.instructor] || { bg: 'bg-gray-50', text: 'text-gray-700' }}
								<span class="rounded-full {colors.bg} px-3 py-1 text-xs font-medium {colors.text}">{slot.day} {slot.time}</span>
							{/each}
						</div>
					{/if}
					<button type="button" onclick={() => handleViewSchedule(service.id)} class="btn-press mt-3 inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-100">
						{t('services.viewSchedule')}
						<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
					</button>
				</div>

				<!-- Instructor section — ALWAYS shown for every class -->
				{#if instructor}
					<div class="mt-5 border-t border-gray-100 pt-5">
						<p class="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">{t('services.instructorTitle')}</p>
						<div class="flex items-center gap-3">
							{#if !imgErrors[instructor.id]}
								<img src={instructor.image} alt={instructor.name} class="h-10 w-10 rounded-full object-cover object-top" loading="lazy" onerror={() => (imgErrors[instructor.id] = true)} />
							{:else}
								<div class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br {instructor.gradient}">
									<svg class="h-5 w-5 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/></svg>
								</div>
							{/if}
							<div>
								<p class="text-sm font-semibold text-gray-900">{instructor.name}</p>
								<p class="text-xs text-gray-500">{td('instructors', instructor.id, 'role') ?? instructor.role}</p>
							</div>
						</div>
						<button type="button" onclick={() => handleGoToInstructor(service.instructor)} class="btn-press mt-3 inline-flex items-center gap-1.5 rounded-full bg-blush-50 px-4 py-2 text-sm font-medium text-blush-700 transition-colors hover:bg-blush-100">
							{t('services.goToInstructor')}
							<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
						</button>
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}
