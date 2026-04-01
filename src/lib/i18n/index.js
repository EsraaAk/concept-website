import { lang } from '$lib/stores/lang.svelte.js';

// ─── Static UI translations ─────────────────────────────
const ui = {
	tr: {
		nav: {
			home: 'Ana Sayfa',
			about: 'Hakkımızda',
			instructors: 'Eğitmenler',
			classes: 'Dersler',
			schedule: 'Program',
			pricing: 'Fiyatlar',
			faq: 'SSS',
			contact: 'İletişim',
			whatsapp: 'WhatsApp'
		},
		hero: {
			badge: 'Ataşehir, İstanbul',
			title1: 'Güçlü bir beden.',
			title2: 'Daha sakin bir zihin.',
			subtitle:
				'Reformer ve mat pilates ile küçük gruplarda, size özel bir yaklaşımla bedeninizi güçlendirin. Deneyimli eğitmen kadromuzla huzurlu bir stüdyo deneyimi.',
			ctaWhatsApp: "WhatsApp'tan Yaz",
			ctaClasses: 'Dersleri Gör',
			trust1: 'Maks. 6 kişilik gruplar',
			trust2: '4 uzman eğitmen',
			trust3: 'Kişiye özel program'
		},
		about: {
			label: 'Hakkımızda',
			title: 'Neden Aybike Pilates Studio?',
			p1: "Ataşehir'in kalbinde, sakin ve modern bir ortamda pilates deneyimi sunuyoruz. Stüdyomuz, her seviyeden öğrencinin kendini güvende hissettiği, bedenini tanıdığı ve güçlendirdiği bir alan olarak tasarlandı.",
			p2: 'Küçük grup derslerimiz ve birebir seanslarımızla herkesin kendi temposunda ilerleyebildiği, kişiye özel bir yaklaşım benimsiyoruz. Reformer, mat, aerial ve özel sağlık programlarımızla geniş bir yelpazede hizmet veriyoruz.',
			h1Label: 'Küçük Gruplar',
			h1Desc: 'Maksimum 6 kişilik derslerle kişiye özel ilgi',
			h2Label: 'Sertifikalı Kadro',
			h2Desc: 'Uluslararası sertifikalı deneyimli eğitmenler',
			h3Label: 'Bütünsel Yaklaşım',
			h3Desc: 'Beden, zihin ve nefes uyumuna odaklı program',
			h4Label: 'Modern Stüdyo',
			h4Desc: 'Profesyonel ekipman ve huzurlu ortam',
			expBadge: '10+',
			expLabel: 'yıl deneyim'
		},
		instructors: {
			label: 'Eğitmen Kadromuz',
			title: 'Uzman Eğitmenlerle Tanışın',
			subtitle:
				'Her biri kendi alanında uzmanlaşmış eğitmenlerimiz, size en doğru ve güvenli programı sunar.',
			founder: 'Kurucu',
			detailClasses: 'Detay & Dersler'
		},
		services: {
			label: 'Derslerimiz',
			title: 'Size Uygun Dersi Bulun',
			subtitle: 'Her seviyeye ve hedefe uygun pilates dersleri ile bedeninizi dönüştürün.',
			detailHint: 'Tıkla — detaylı bilgi',
			viewDetails: 'Detayları Gör',
			scheduleTitle: 'Bu ders programda hangi günler var?',
			viewSchedule: 'Programda Gör',
			instructorTitle: 'Bu dersi kim veriyor?',
			goToInstructor: 'Eğitmene Git',
			forWhom: 'Kimler İçin',
			benefits: 'Faydaları',
			format: 'Ders Formatı',
			close: 'Kapat'
		},
		schedule: {
			label: 'Haftalık Program',
			title: 'Grup Dersi Takvimi',
			subtitle: 'Haftanın her günü farklı seviye ve formatlarda dersler sunuyoruz.',
			closed: 'Kapalı',
			privateNote1: 'Birebir dersler',
			privateNote2: 'randevu ile planlanır — uygun saatler için',
			privateNoteLink: "WhatsApp'tan yazabilirsiniz",
			viewInstructor: 'eğitmen detayını gör'
		},
		pricing: {
			label: 'Fiyatlar',
			title: 'Uygun Paketi Seçin',
			subtitle:
				'Tüm paketler grup derslerini kapsar. Birebir ders fiyatları için bizimle iletişime geçin.',
			popular: 'En Popüler',
			cta: 'Bilgi Al'
		},
		faq: {
			label: 'SSS',
			title: 'Sık Sorulan Sorular',
			subtitle: 'Merak ettiğiniz her şey burada. Daha fazla soru için bize yazın.',
			disclaimer1: 'Tüm programlar kişiye özeldir. Hamilelik ve doğum sonrası süreçlerde',
			disclaimerBold: 'doktor onayı ve değerlendirmesine göre',
			disclaimer2: 'planlama yapılır.'
		},
		contact: {
			label: 'İletişim',
			title: 'Bizimle İletişime Geçin',
			subtitle: 'Sorularınız için WhatsApp üzerinden hızlıca ulaşabilirsiniz.',
			formTitle: 'WhatsApp ile Mesaj Gönderin',
			formSubtitle: "Formu doldurun, WhatsApp'ta hazır mesaj açılsın.",
			nameLabel: 'Ad Soyad',
			namePlaceholder: 'Adınız Soyadınız',
			contactLabel: 'Telefon veya E-posta',
			contactPlaceholder: '05XX XXX XX XX veya email@ornek.com',
			serviceLabel: 'İlgilendiğiniz Ders',
			servicePlaceholder: 'Seçiniz...',
			messageLabel: 'Mesaj',
			messagePlaceholder: 'Sormak istediğiniz bir şey var mı?',
			submit: "WhatsApp'tan Gönder",
			success: 'WhatsApp açılıyor...',
			demo: 'Bu site demo amaçlıdır.',
			required: '*',
			whatsapp: 'WhatsApp',
			instagram: 'Instagram',
			email: 'E-posta',
			address: 'Adres',
			map: 'Harita (Google Maps Embed)',
			whatsappMsg:
				'Merhaba Aybike Pilates Studio, ben {name}. {service} hakkında bilgi almak istiyorum. İletişim: {contact}. {message}'
		},
		footer: {
			desc: "Ataşehir, İstanbul'da reformer, mat, hamile ve aerial pilates dersleri. Küçük gruplar, kişiye özel yaklaşım.",
			quickLinks: 'Hızlı Bağlantılar',
			contactTitle: 'İletişim',
			legal: 'Yasal',
			privacy: 'Gizlilik Politikası',
			kvkk: 'KVKK Aydınlatma Metni',
			rights: 'Tüm hakları saklıdır.',
			privacyTitle: 'Gizlilik Politikası',
			privacyText1:
				"Bu gizlilik politikası, Aybike Pilates Studio'nun kişisel verilerinizi nasıl topladığını, kullandığını ve koruduğunu açıklamaktadır.",
			privacyText2:
				'İletişim formu aracılığıyla paylaştığınız bilgiler yalnızca sizinle iletişim kurmak amacıyla kullanılır ve üçüncü taraflarla paylaşılmaz.',
			kvkkTitle: 'KVKK Aydınlatma Metni',
			kvkkText1:
				'6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında, veri sorumlusu olarak Aybike Pilates Studio tarafından kişisel verileriniz işlenmektedir.',
			kvkkText2:
				'Toplanan kişisel veriler (ad-soyad, telefon, e-posta) yalnızca hizmet sunumu ve iletişim amacıyla işlenir.',
			placeholder:
				'(Bu bir placeholder metindir. Profesyonel hukuki danışmanlık ile güncellenmelidir.)',
			close: 'Kapat'
		},
		whatsappBtn: 'WhatsApp ile iletişime geçin'
	},
	en: {
		nav: {
			home: 'Home',
			about: 'About',
			instructors: 'Instructors',
			classes: 'Classes',
			schedule: 'Schedule',
			pricing: 'Pricing',
			faq: 'FAQ',
			contact: 'Contact',
			whatsapp: 'WhatsApp'
		},
		hero: {
			badge: 'Ataşehir, Istanbul',
			title1: 'A stronger body.',
			title2: 'A calmer mind.',
			subtitle:
				'Strengthen your body with reformer and mat pilates in small groups, with a personalized approach. A serene studio experience with our expert instructors.',
			ctaWhatsApp: 'Message on WhatsApp',
			ctaClasses: 'View Classes',
			trust1: 'Max 6 per group',
			trust2: '4 expert instructors',
			trust3: 'Personalized programs'
		},
		about: {
			label: 'About Us',
			title: 'Why Aybike Pilates Studio?',
			p1: 'In the heart of Ataşehir, we offer a pilates experience in a calm and modern setting. Our studio is designed as a space where students of every level feel safe, discover their body, and grow stronger.',
			p2: 'With our small group classes and private sessions, we embrace a personalized approach where everyone can progress at their own pace. We serve a wide range with reformer, mat, aerial, and specialized health programs.',
			h1Label: 'Small Groups',
			h1Desc: 'Personal attention with max 6-person classes',
			h2Label: 'Certified Team',
			h2Desc: 'Internationally certified experienced instructors',
			h3Label: 'Holistic Approach',
			h3Desc: 'Programs focused on body, mind, and breath harmony',
			h4Label: 'Modern Studio',
			h4Desc: 'Professional equipment and a peaceful environment',
			expBadge: '10+',
			expLabel: 'years experience'
		},
		instructors: {
			label: 'Our Team',
			title: 'Meet Our Expert Instructors',
			subtitle:
				'Each specializing in their field, our instructors offer you the most accurate and safe programs.',
			founder: 'Founder',
			detailClasses: 'Details & Classes'
		},
		services: {
			label: 'Our Classes',
			title: 'Find the Right Class for You',
			subtitle: 'Transform your body with pilates classes for every level and goal.',
			detailHint: 'Click for details',
			viewDetails: 'View Details',
			scheduleTitle: 'Which days is this class available?',
			viewSchedule: 'View in Schedule',
			instructorTitle: 'Who teaches this class?',
			goToInstructor: 'Go to Instructor',
			forWhom: 'Who Is It For',
			benefits: 'Benefits',
			format: 'Class Format',
			close: 'Close'
		},
		schedule: {
			label: 'Weekly Schedule',
			title: 'Group Class Timetable',
			subtitle: 'We offer classes in different levels and formats every day of the week.',
			closed: 'Closed',
			privateNote1: 'Private lessons',
			privateNote2: 'are scheduled by appointment — for available times,',
			privateNoteLink: 'message us on WhatsApp',
			viewInstructor: 'view instructor details'
		},
		pricing: {
			label: 'Pricing',
			title: 'Choose the Right Package',
			subtitle: 'All packages include group classes. Contact us for private lesson pricing.',
			popular: 'Most Popular',
			cta: 'Get Info'
		},
		faq: {
			label: 'FAQ',
			title: 'Frequently Asked Questions',
			subtitle: 'Everything you need to know is here. Write to us for more questions.',
			disclaimer1: 'All programs are personalized. During pregnancy and postnatal periods,',
			disclaimerBold: 'planning is done with doctor approval and assessment',
			disclaimer2: '.'
		},
		contact: {
			label: 'Contact',
			title: 'Get In Touch',
			subtitle: 'Reach us quickly via WhatsApp for your questions.',
			formTitle: 'Send a Message via WhatsApp',
			formSubtitle: 'Fill out the form, a ready message opens in WhatsApp.',
			nameLabel: 'Full Name',
			namePlaceholder: 'Your Name',
			contactLabel: 'Phone or Email',
			contactPlaceholder: 'Phone number or email@example.com',
			serviceLabel: 'Class of Interest',
			servicePlaceholder: 'Select...',
			messageLabel: 'Message',
			messagePlaceholder: 'Have any questions?',
			submit: 'Send via WhatsApp',
			success: 'Opening WhatsApp...',
			demo: 'This is a demo site.',
			required: '*',
			whatsapp: 'WhatsApp',
			instagram: 'Instagram',
			email: 'Email',
			address: 'Address',
			map: 'Map (Google Maps Embed)',
			whatsappMsg:
				'Hello Aybike Pilates Studio, I am {name}. I would like to learn more about {service}. Contact: {contact}. {message}'
		},
		footer: {
			desc: 'Reformer, mat, prenatal, and aerial pilates classes in Ataşehir, Istanbul. Small groups, personalized approach.',
			quickLinks: 'Quick Links',
			contactTitle: 'Contact',
			legal: 'Legal',
			privacy: 'Privacy Policy',
			kvkk: 'Data Protection Notice',
			rights: 'All rights reserved.',
			privacyTitle: 'Privacy Policy',
			privacyText1:
				'This privacy policy explains how Aybike Pilates Studio collects, uses, and protects your personal data.',
			privacyText2:
				'Information shared through the contact form is used solely to communicate with you and is not shared with third parties.',
			kvkkTitle: 'Data Protection Notice',
			kvkkText1:
				'Under the Personal Data Protection Law No. 6698 ("KVKK"), your personal data is processed by Aybike Pilates Studio as the data controller.',
			kvkkText2:
				'Collected personal data (name, phone, email) is processed solely for service provision and communication purposes.',
			placeholder:
				'(This is placeholder text. Should be updated with professional legal consultation.)',
			close: 'Close'
		},
		whatsappBtn: 'Contact us on WhatsApp'
	}
};

// ─── Data translations (EN overrides for dynamic data) ───
const dataEN = {
	services: {
		mat: {
			title: 'Mat Pilates',
			description:
				'Build deep core strength, flexibility, and body awareness using your own body weight. Progressive classes suitable for every level.',
			badge: 'Foundation',
			forWhom: 'Beginners, those seeking flexibility and foundational core strengthening.',
			benefits: [
				'Deep core strength and stability',
				'Flexibility and range of motion',
				'Body awareness and correct posture',
				'Stress relief and mental clarity'
			],
			format: '50-minute group class, max 6 people. Work on a mat using your own body weight. Warm-up, main set, and cool-down included.'
		},
		reformer: {
			title: 'Reformer Pilates',
			description:
				"Target deep muscles with the reformer machine's controlled resistance. A precise, effective, and results-driven training experience.",
			badge: 'Popular',
			forWhom:
				'All levels — especially those seeking targeted muscle work and controlled resistance training.',
			benefits: [
				'Deep muscle activation with spring resistance',
				'Joint-friendly, low-impact training',
				'Posture correction and muscle rebalancing',
				'Simultaneous flexibility and strength development'
			],
			format: '50-minute group class, max 6 people. Work on a reformer machine with spring resistance.'
		},
		prenatal: {
			title: 'Prenatal Pilates',
			description:
				'Safe breathing exercises, pelvic floor strengthening, and overall body preparation during pregnancy. Under certified instructor guidance.',
			badge: 'Certified',
			forWhom:
				'Pregnant individuals from the 2nd trimester onwards, with doctor approval. No prior pilates experience required.',
			benefits: [
				'Pelvic floor strengthening',
				'Birth preparation breathing techniques',
				'Back and lower back pain relief',
				'Body awareness and posture correction'
			],
			format: '50 minutes, small group or private. With Instructor Esra, modifications adapted for each trimester.'
		},
		postpartum: {
			title: 'Postnatal Pilates',
			description:
				'Gentle postnatal recovery, abdominal and pelvic floor rehabilitation. The safe way to rediscover your body.',
			badge: 'Certified',
			forWhom:
				'Postnatal individuals (6-8 weeks after vaginal birth, 10-12 weeks after cesarean) with doctor approval.',
			benefits: [
				'Abdominal wall rehabilitation',
				'Pelvic floor recovery',
				'Core stability rebuilding',
				'Gradual return to full strength'
			],
			format: '50 minutes, small group or private. Gentle program paced to your recovery.'
		},
		personal: {
			title: 'Private (One-on-One) Session',
			description:
				'Fully customized program design with one-on-one attention. Reach your goals via the fastest, safest path.',
			badge: 'Private',
			forWhom:
				'Anyone seeking fully personalized attention — from beginners to advanced, or those with specific health goals.',
			benefits: [
				'Fully customized program',
				'Undivided instructor attention',
				'Flexible scheduling',
				'Accelerated progress toward your goals'
			],
			format: '55-minute private session. Equipment and program tailored entirely to you.'
		},
		group: {
			title: 'Group Classes',
			description:
				'Beginner, intermediate, and advanced small group classes. Get stronger together in a motivating environment. Max 6 people.',
			badge: 'Beginner-Friendly',
			forWhom:
				'Everyone who enjoys the energy and motivation of working out together in a small group.',
			benefits: [
				'Motivating group energy',
				'Social and supportive atmosphere',
				'Structured progression by level',
				'Affordable small-group format'
			],
			format: '50-minute group class, max 6 people. Leveled classes from beginner to advanced.'
		},
		scoliosis: {
			title: 'Scoliosis & Posture Focus',
			description:
				'Personalized corrective exercise programs for scoliosis, back, and neck issues. With posture analysis and follow-up.',
			badge: 'Posture-Focused',
			forWhom:
				'Individuals with scoliosis, back pain, neck problems, or those seeking posture improvement.',
			benefits: [
				'Customized corrective exercise programs',
				'Posture analysis and monitoring',
				'Pain management and prevention',
				'Improved alignment and body balance'
			],
			format: 'Private or small group. With Instructor Elif, including posture assessment and corrective exercises.'
		},
		aerial: {
			title: 'Aerial Pilates',
			description:
				'A zero-gravity pilates experience with hammocks. A unique format combining spinal decompression, flexibility, and strength training.',
			badge: 'New',
			forWhom:
				'Those seeking a unique, fun pilates experience — intermediate level recommended for safety.',
			benefits: [
				'Spinal decompression and relief',
				'Enhanced flexibility and core strength',
				'Unique movement experience',
				'Full-body workout in a playful format'
			],
			format: '60-minute class with aerial hammocks. With Instructor Aybike.'
		}
	},
	instructors: {
		aybike: {
			role: 'Founder & Head Instructor',
			specialties: ['Reformer Pilates', 'Posture Alignment', 'Advanced Level'],
			bio: 'Aybike started her pilates instruction journey 12 years ago, founding her studio with the philosophy of revealing the body\'s natural balance and strength. She is known for her precise and personalized approach on the reformer.'
		},
		esra: {
			role: 'Prenatal & Postnatal Specialist',
			specialties: ['Prenatal Pilates', 'Postnatal Recovery', 'Certified'],
			bio: "Specializing in women's health, Esra offers safe movement programs during pregnancy and postpartum periods. She guides mothers-to-be in preparing their bodies with strength and awareness."
		},
		beyza: {
			role: 'Mat Pilates & Mobility Instructor',
			specialties: ['Mat Pilates', 'Beginner Groups', 'Mobility'],
			bio: 'Beyza offers a safe and enjoyable introduction to pilates for beginners. She is known for her energetic group classes that emphasize the joy of movement.'
		},
		elif: {
			role: 'Scoliosis & Posture Specialist',
			specialties: ['Scoliosis Program', 'Posture Correction', 'Alignment-Focused'],
			bio: 'Elif designs specialized programs for scoliosis and posture disorders. With personalized assessment and corrective exercise approach, she aims for each individual to achieve their best posture.'
		}
	},
	days: {
		Pazartesi: 'Monday',
		Salı: 'Tuesday',
		Çarşamba: 'Wednesday',
		Perşembe: 'Thursday',
		Cuma: 'Friday',
		Cumartesi: 'Saturday',
		Pazar: 'Sunday'
	},
	daysShort: {
		Pzt: 'Mon',
		Sal: 'Tue',
		Çar: 'Wed',
		Per: 'Thu',
		Cum: 'Fri',
		Cmt: 'Sat',
		Paz: 'Sun'
	},
	levels: {
		Başlangıç: 'Beginner',
		Orta: 'Intermediate',
		İleri: 'Advanced',
		Tüm: 'All Levels'
	},
	pricing: {
		plans: [
			{
				name: 'Single Class',
				period: '/ class',
				features: [
					'Reformer or Mat Pilates',
					'Group class (max 6 people)',
					'Level-appropriate program',
					'First class trial price'
				]
			},
			{
				name: '8-Class Package',
				period: '/ 8 classes',
				features: [
					'Reformer or Mat Pilates',
					'Group class (max 6 people)',
					'700 ₺ per class',
					'1 month validity',
					'Free level assessment'
				]
			},
			{
				name: '12-Class Package',
				period: '/ 12 classes',
				features: [
					'Reformer or Mat Pilates',
					'Group class (max 6 people)',
					'600 ₺ per class',
					'2 months validity',
					'Free level assessment',
					'Priority booking'
				]
			}
		]
	},
	faqs: [
		{
			q: 'Can beginners join pilates?',
			a: "Absolutely! We have beginner-level group classes and private options. During your first session, we'll assess your level and determine the best program together. No prior experience is required."
		},
		{
			q: 'Should I choose Reformer or Mat Pilates?',
			a: "Mat pilates uses your own body weight, while reformer offers more targeted muscle work through spring resistance. You can choose one or combine both depending on your goals. We'll find the best path together during your initial consultation."
		},
		{
			q: 'When can prenatal pilates start?',
			a: "With your doctor's approval, you can safely start from the 2nd trimester (week 14) onwards. If you have prior pilates experience, you may continue with an adapted program in the 1st trimester. Instructor Esra is certified in this area."
		},
		{
			q: 'When can I start pilates after giving birth?',
			a: "After vaginal birth, you can start 6–8 weeks later; after cesarean, 8–12 weeks later with your doctor's approval. We begin with a gentle program focused on pelvic floor and abdominal rehabilitation."
		},
		{
			q: 'Can people with scoliosis or back/neck problems participate?',
			a: "Yes, pilates is highly beneficial for such conditions. Instructor Elif designs specialized programs for scoliosis and posture. Doctor's approval is required for severe cases."
		},
		{
			q: 'How long are the classes?',
			a: 'Group classes are 50 minutes, private sessions are 55 minutes. Aerial pilates classes are 60 minutes. Warm-up and cool-down are included.'
		},
		{
			q: 'How many people are in group classes?',
			a: 'To ensure personal attention, all our group classes are limited to a maximum of 6 people. This way, we can make sure each participant achieves proper form.'
		},
		{
			q: 'What should I wear and bring?',
			a: "Flexible, comfortable sportswear is sufficient. Non-slip pilates socks are recommended (also available at the studio). Just bring your water bottle and a small towel — equipment is provided."
		},
		{
			q: 'What is the cancellation/rescheduling policy?',
			a: 'You can cancel or reschedule your class at least 12 hours in advance. Changes not made within this window will be deducted from your class balance. Flexibility is provided for health-related situations.'
		},
		{
			q: 'How do I pay? Are there package options?',
			a: 'We accept cash, bank transfer, and credit card payments. We offer single class, 8-class, and 12-class packages. Packages provide significant per-class discounts.'
		},
		{
			q: "Is doctor's approval required for prenatal pilates?",
			a: "Yes, for your safety, we require doctor's approval before starting prenatal pilates. We'll request this information during your initial consultation."
		},
		{
			q: 'When can I start pilates after a cesarean?',
			a: "After a cesarean, you can typically start 10–12 weeks later, with your doctor's approval and once wound healing is complete. The program is planned entirely according to your recovery pace."
		},
		{
			q: 'How is class intensity adjusted?',
			a: "Each student's physical condition, experience, and goals are different. A personalized intensity plan is created during the initial assessment and updated regularly."
		}
	],
	scheduleTitles: {
		'Reformer Pilates': 'Reformer Pilates',
		'Mat Pilates': 'Mat Pilates',
		'Hamile Pilatesi': 'Prenatal Pilates',
		'Doğum Sonrası': 'Postnatal Pilates',
		'Aerial Pilates': 'Aerial Pilates',
		'Skolyoz & Postür': 'Scoliosis & Posture'
	}
};

// ─── Helper: get UI text ─────────────────────────────────
/**
 * Get a translated UI string by dot-path.
 * Falls back to Turkish if key missing in current language.
 * @param {string} path - e.g. 'nav.home' or 'hero.title1'
 * @returns {string}
 */
export function t(path) {
	const parts = path.split('.');
	let val = ui[lang.current];
	for (const p of parts) {
		val = val?.[p];
	}
	if (val !== undefined) return val;
	// fallback to TR
	val = ui.tr;
	for (const p of parts) {
		val = val?.[p];
	}
	return val ?? path;
}

// ─── Helper: get data translation (EN override) ─────────
/**
 * Get translated data field. Returns null if current lang is TR (use original data).
 * @param {string} section - e.g. 'services', 'instructors'
 * @param {string} id - e.g. 'mat', 'aybike'
 * @param {string} field - e.g. 'title', 'bio'
 * @returns {any}
 */
export function td(section, id, field) {
	if (lang.current === 'tr') return null;
	return dataEN[section]?.[id]?.[field] ?? null;
}

/**
 * Translate a day name.
 * @param {string} day - Turkish day name
 * @returns {string}
 */
export function tDay(day) {
	if (lang.current === 'tr') return day;
	return dataEN.days?.[day] ?? day;
}

/**
 * Translate a level.
 * @param {string} level - Turkish level
 * @returns {string}
 */
export function tLevel(level) {
	if (lang.current === 'tr') return level;
	return dataEN.levels?.[level] ?? level;
}

/**
 * Get translated FAQ list.
 * @param {Array<{q: string, a: string}>} faqsTR - original Turkish FAQ array
 * @returns {Array<{q: string, a: string}>}
 */
export function tFaqs(faqsTR) {
	if (lang.current === 'tr') return faqsTR;
	return dataEN.faqs ?? faqsTR;
}

/**
 * Get translated pricing plan.
 * @param {number} index
 * @param {string} field - 'name', 'period', or 'features'
 * @returns {any}
 */
export function tPlan(index, field) {
	if (lang.current === 'tr') return null;
	return dataEN.pricing?.plans?.[index]?.[field] ?? null;
}

/**
 * Translate a schedule slot title.
 * @param {string} title - Turkish class title in schedule
 * @returns {string}
 */
export function tScheduleTitle(title) {
	if (lang.current === 'tr') return title;
	return dataEN.scheduleTitles?.[title] ?? title;
}
