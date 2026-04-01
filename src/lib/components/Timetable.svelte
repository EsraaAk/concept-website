<script>
	import { WHATSAPP_URL, schedule, days, instructorColors, instructors, titleToClassId, nameToInstructorId } from '$lib/data/site.js';
	import { t, tDay, tLevel, tScheduleTitle } from '$lib/i18n/index.js';
	import { crosslink } from '$lib/stores/crosslink.svelte.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';

	const legend = [
		{ name: 'Aybike', color: 'bg-blush-400' },
		{ name: 'Esra', color: 'bg-lilac-400' },
		{ name: 'Beyza', color: 'bg-mint-400' },
		{ name: 'Elif', color: 'bg-sky-400' }
	];

	/** @param {string} name */
	function getInstructorHex(name) {
		return instructors.find(i => i.name.startsWith(name))?.colorHex || '#ec7a96';
	}

	/** @param {string} instructor */
	function getColors(instructor) {
		return instructorColors[instructor] || { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', dot: 'bg-gray-400' };
	}

	/** @param {string} level */
	function levelBadge(level) {
		switch (level) {
			case 'Başlangıç': return 'bg-mint-100 text-mint-700';
			case 'Orta': return 'bg-sky-100 text-sky-700';
			case 'İleri': return 'bg-blush-100 text-blush-700';
			default: return 'bg-gray-100 text-gray-600';
		}
	}

	/** Handle clicking a schedule slot → scroll to instructor + expand */
	function handleSlotClick(/** @type {{ title: string; instructor: string }} */ cls) {
		const instrId = nameToInstructorId[cls.instructor];
		if (instrId) {
			crosslink.highlightInstructor(instrId);
			const target = document.getElementById('egitmenler');
			if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	/** Check if a slot should be highlighted (cross-linking from class card) */
	function isSlotHighlighted(/** @type {string} */ title) {
		const classId = titleToClassId[title];
		return classId ? crosslink.highlightedScheduleClassId === classId : false;
	}
</script>

<section id="program" class="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/20 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute top-1/3 -right-20 h-56 w-56 rounded-full bg-sky-100/30 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="relative text-center" use:scrollReveal>
			<!-- Decorative sparkle -->
			<svg class="pointer-events-none absolute -top-3 right-1/4 h-4 w-4 -rotate-6 text-sky-300/50 sm:right-1/3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg>
			<p class="text-sm font-semibold uppercase tracking-wider text-sky-600">{t('schedule.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('schedule.title')}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
				{t('schedule.subtitle')}
			</p>
		</div>

		<!-- Instructor legend -->
		<div class="mx-auto mt-8 flex flex-wrap items-center justify-center gap-4">
			{#each legend as item}
				<div class="flex items-center gap-2">
					<span class="h-3 w-3 rounded-full {item.color}"></span>
					<span class="text-sm font-medium text-gray-600">{item.name}</span>
				</div>
			{/each}
		</div>

		<!-- Desktop timetable -->
		<div class="mt-10 hidden overflow-x-auto lg:block">
			<div class="grid grid-cols-7 gap-3">
				{#each days as day}
					<div>
						<div class="mb-3 rounded-xl bg-gray-900 py-2.5 text-center text-sm font-semibold text-white">
							{tDay(day)}
						</div>
						{#if schedule[day]?.length}
							<div class="space-y-2">
								{#each schedule[day] as cls}
									{@const c = getColors(cls.instructor)}
									{@const highlighted = isSlotHighlighted(cls.title)}
									<button
										type="button"
										onclick={() => handleSlotClick(cls)}
										class="btn-press slot-hover w-full rounded-xl border {c.border} {c.bg} p-3 text-left {highlighted ? 'slot-highlight' : ''}"
										style={highlighted ? `--hl-color: ${getInstructorHex(cls.instructor)}55; --hl-bg: ${getInstructorHex(cls.instructor)}12` : ''}
										aria-label="{tScheduleTitle(cls.title)} - {cls.instructor} {t('schedule.viewInstructor')}"
									>
										<p class="text-xs font-bold text-gray-800">{cls.time}</p>
										<p class="mt-1 text-sm font-semibold {c.text}">{tScheduleTitle(cls.title)}</p>
										<div class="mt-2 flex items-center justify-between gap-1">
											<span class="rounded-full px-2 py-0.5 text-[10px] font-medium {levelBadge(cls.level)}">{tLevel(cls.level)}</span>
											<span class="flex items-center gap-1 text-[10px] font-medium text-gray-500">
												<span class="h-1.5 w-1.5 rounded-full {c.dot}"></span>
												{cls.instructor}
											</span>
										</div>
									</button>
								{/each}
							</div>
						{:else}
							<div class="flex h-24 items-center justify-center rounded-xl border border-dashed border-gray-200 text-sm text-gray-400">
								{t('schedule.closed')}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>

		<!-- Mobile timetable -->
		<div class="mt-10 space-y-4 lg:hidden">
			{#each days as day}
				{#if schedule[day]?.length}
					<div class="overflow-hidden rounded-xl border border-gray-200 bg-white">
						<div class="bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white">{tDay(day)}</div>
						<div class="divide-y divide-gray-100">
							{#each schedule[day] as cls}
								{@const c = getColors(cls.instructor)}
								{@const highlighted = isSlotHighlighted(cls.title)}
								<button
									type="button"
									onclick={() => handleSlotClick(cls)}
									class="btn-press slot-hover flex w-full items-center gap-3 px-4 py-3 text-left {highlighted ? 'slot-highlight' : ''}"
									style={highlighted ? `--hl-color: ${getInstructorHex(cls.instructor)}55; --hl-bg: ${getInstructorHex(cls.instructor)}12` : ''}
									aria-label="{tScheduleTitle(cls.title)} - {cls.instructor} {t('schedule.viewInstructor')}"
								>
									<div class="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg {c.bg} {c.border} border">
										<span class="text-xs font-bold text-gray-800">{cls.time}</span>
									</div>
									<div class="min-w-0 flex-1">
										<p class="text-sm font-semibold text-gray-900">{tScheduleTitle(cls.title)}</p>
										<div class="mt-0.5 flex items-center gap-2">
											<span class="rounded-full px-2 py-0.5 text-[10px] font-medium {levelBadge(cls.level)}">{tLevel(cls.level)}</span>
											<span class="flex items-center gap-1 text-[10px] text-gray-500">
												<span class="h-1.5 w-1.5 rounded-full {c.dot}"></span>
												{cls.instructor}
											</span>
										</div>
									</div>
									<svg class="h-4 w-4 shrink-0 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
								</button>
							{/each}
						</div>
					</div>
				{/if}
			{/each}
		</div>

		<!-- Private lessons note -->
		<div class="mx-auto mt-10 max-w-2xl rounded-2xl border border-blush-200/60 bg-blush-50/40 p-6 text-center" use:scrollReveal>
			<p class="text-gray-700">
				<span class="font-semibold">{t('schedule.privateNote1')}</span> {t('schedule.privateNote2')}
				<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" class="font-semibold text-green-600 underline decoration-green-300 underline-offset-2 hover:text-green-700">
					{t('schedule.privateNoteLink')}
				</a>.
			</p>
		</div>
	</div>
</section>
