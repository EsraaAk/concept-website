// ─── Contact ─────────────────────────────────────────────
// All contact info is FAKE / SAFE — not a real reachable person
export const WHATSAPP_NUMBER = '905550000000';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = '+90 555 000 00 00';
export const EMAIL = 'info@aybikepilates.example';
export const INSTAGRAM = '@aybikepilates';
export const ADDRESS = 'Ataşehir, İstanbul';

// ─── Instructors ─────────────────────────────────────────
export const instructors = [
	{
		id: 'aybike',
		name: 'Aybike Ak',
		role: 'Kurucu & Baş Eğitmen',
		specialties: ['Reformer Pilates', 'Postür Hizalama', 'İleri Seviye'],
		bio: 'Pilates eğitmenliğine 12 yıl önce başlayan Aybike, stüdyosunu bedenin doğal dengesini ve gücünü ortaya çıkarmak felsefesiyle kurdu. Reformer üzerinde hassas ve kişiye özel çalışma metoduyla tanınır.',
		image: '/images/stock/instructor2.jpg',
		gradient: 'from-blush-200 via-blush-100 to-rose-50',
		color: 'blush',
		colorHex: '#ec7a96',
		featured: true,
		classIds: ['reformer', 'aerial', 'personal']
	},
	{
		id: 'esra',
		name: 'Esra Demir',
		role: 'Hamile & Doğum Sonrası Uzmanı',
		specialties: ['Hamile Pilatesi', 'Doğum Sonrası', 'Sertifikalı'],
		bio: 'Kadın sağlığı alanında uzmanlaşan Esra, gebelik ve doğum sonrası dönemde güvenli hareket programları sunar. Anne adaylarının bedenlerini güçlü ve bilinçli bir şekilde hazırlamalarına rehberlik eder.',
		image: '/images/stock/instructor1.jpg',
		gradient: 'from-lilac-200 via-lilac-100 to-purple-50',
		color: 'lilac',
		colorHex: '#b197fc',
		featured: false,
		classIds: ['prenatal', 'postpartum']
	},
	{
		id: 'beyza',
		name: 'Beyza Korkmaz',
		role: 'Mat Pilates & Mobilite Eğitmeni',
		specialties: ['Mat Pilates', 'Başlangıç Grubu', 'Mobilite'],
		bio: 'Beyza, pilates ile ilk kez tanışan kişilere güvenli ve keyifli bir başlangıç sunar. Enerjik grup derslerinde hareketin keyfini vurgulayan yaklaşımıyla bilinir.',
		image: '/images/stock/instructor3.jpg',
		gradient: 'from-mint-200 via-mint-100 to-emerald-50',
		color: 'mint',
		colorHex: '#4ade87',
		featured: false,
		classIds: ['mat', 'group']
	},
	{
		id: 'elif',
		name: 'Elif Çelik',
		role: 'Skolyoz & Postür Uzmanı',
		specialties: ['Skolyoz Programı', 'Postür Düzeltme', 'Duruş Odaklı'],
		bio: 'Elif, skolyoz ve postür bozukluklarına yönelik özel programlar tasarlar. Kişiye özel değerlendirme ve düzeltici egzersiz yaklaşımıyla her bireyin en iyi duruşuna ulaşmasını hedefler.',
		image: '/images/stock/instructor4.jpg',
		gradient: 'from-sky-200 via-sky-100 to-blue-50',
		color: 'sky',
		colorHex: '#7cc5fd',
		featured: false,
		classIds: ['scoliosis']
	}
];

// ─── Cross-linking maps ─────────────────────────────────
export const titleToClassId = {
	'Reformer Pilates': 'reformer',
	'Mat Pilates': 'mat',
	'Hamile Pilatesi': 'prenatal',
	'Doğum Sonrası': 'postpartum',
	'Doğum Sonrası Pilates': 'postpartum',
	'Aerial Pilates': 'aerial',
	'Skolyoz & Postür': 'scoliosis',
	'Skolyoz & Postür Odaklı': 'scoliosis',
	'Kişisel (Birebir) Ders': 'personal',
	'Grup Dersleri': 'group'
};

export const nameToInstructorId = {
	Aybike: 'aybike',
	Esra: 'esra',
	Beyza: 'beyza',
	Elif: 'elif'
};

// ─── Services ────────────────────────────────────────────
export const services = [
	{
		id: 'mat',
		title: 'Mat Pilates',
		description: 'Kendi vücut ağırlığınızla çalışarak derin kas gücü, esneklik ve beden farkındalığı kazanın. Her seviyeye uygun, temelden ilerleyen dersler.',
		badge: 'Temel',
		badgeColor: 'bg-mint-100 text-mint-700',
		image: '/images/stock/mat.jpg',
		gradient: 'from-mint-200 to-teal-100',
		instructor: 'Beyza',
		featured: false,
		forWhom: "Pilates'e yeni başlayanlar, esneklik kazanmak isteyenler ve temel güçlendirme arayanlar.",
		benefits: ['Derin kas gücü ve stabilite', 'Esneklik ve hareket açıklığı', 'Beden farkındalığı ve doğru postür', 'Stres azaltma ve zihinsel berraklık'],
		format: '50 dakikalık grup dersi, maks. 6 kişi. Mat üzerinde, kendi vücut ağırlığınızla çalışırsınız. Isınma, ana set ve soğuma dahildir.'
	},
	{
		id: 'reformer',
		title: 'Reformer Pilates',
		description: 'Reformer aletinin kontrollü direnciyle derin kasları hedefleyin. Hassas, etkili ve sonuç odaklı bir antrenman deneyimi.',
		badge: 'Popüler',
		badgeColor: 'bg-blush-100 text-blush-700',
		image: '/images/stock/reformer.jpg',
		gradient: 'from-blush-200 to-rose-100',
		instructor: 'Aybike',
		featured: true,
		forWhom: 'Tüm seviyeler — özellikle hedefli kas çalışması ve kontrollü direnç arayanlar.',
		benefits: ['Yay direnci ile derin kas aktivasyonu', 'Eklem dostu, düşük etkili antrenman', 'Postür düzeltme ve kas dengesizliği giderme', 'Esneklik ve güç eş zamanlı gelişim'],
		format: '50 dakikalık grup dersi, maks. 6 kişi. Reformer aleti üzerinde, yay direnciyle çalışırsınız.'
	},
	{
		id: 'prenatal',
		title: 'Hamile Pilatesi',
		description: 'Gebelik döneminde güvenli nefes çalışması, pelvik taban güçlendirme ve genel beden hazırlığı. Sertifikalı eğitmen eşliğinde.',
		badge: 'Sertifikalı',
		badgeColor: 'bg-lilac-100 text-lilac-700',
		image: '/images/stock/prenatal.jpg',
		gradient: 'from-lilac-200 to-pink-100',
		instructor: 'Esra',
		featured: false,
		forWhom: '2. trimesterden itibaren, doktor onaylı hamile bireyler. Pilates deneyimi şart değil.',
		benefits: ['Pelvik taban güçlendirme', 'Doğuma hazırlık nefes teknikleri', 'Sırt ve bel ağrılarını hafifletme', 'Beden farkındalığı ve duruş düzeltme'],
		format: '50 dakika, küçük grup veya birebir. Esra Hoca eşliğinde, her trimestere uygun modifikasyonlar.'
	},
	{
		id: 'postpartum',
		title: 'Doğum Sonrası Pilates',
		description: 'Doğum sonrası nazik toparlanma, karın ve pelvik taban rehabilitasyonu. Bedeninizi yeniden keşfetmenin güvenli yolu.',
		badge: 'Sertifikalı',
		badgeColor: 'bg-lilac-100 text-lilac-700',
		image: '/images/stock/postpartum.jpg',
		gradient: 'from-rose-200 to-lilac-100',
		instructor: 'Esra',
		featured: false,
		forWhom: 'Doğum sonrası bireyler (normal doğum 6-8 hafta, sezaryen 10-12 hafta sonra) doktor onayıyla.',
		benefits: ['Karın duvarı rehabilitasyonu', 'Pelvik taban toparlanması', 'Çekirdek stabilite yeniden inşası', 'Tam güce kademeli geri dönüş'],
		format: '50 dakika, küçük grup veya birebir. Toparlanma hızınıza göre nazik program.'
	},
	{
		id: 'personal',
		title: 'Kişisel (Birebir) Ders',
		description: 'Tamamen size özel program tasarımı ve birebir ilgi. Hedeflerinize en hızlı, en güvenli yoldan ulaşın.',
		badge: 'Özel',
		badgeColor: 'bg-amber-100 text-amber-700',
		image: '/images/stock/personal.jpg',
		gradient: 'from-amber-200 to-orange-100',
		instructor: 'Aybike',
		featured: false,
		forWhom: 'Tamamen kişiye özel ilgi arayanlar — başlangıçtan ileri seviyeye veya özel sağlık hedefleri olanlar.',
		benefits: ['Tamamen kişiye özel program', 'Eğitmenin bölünmemiş ilgisi', 'Esnek zamanlama', 'Hedeflere hızlandırılmış ilerleme'],
		format: '55 dakikalık özel ders. Ekipman ve program tamamen size göre tasarlanır.'
	},
	{
		id: 'group',
		title: 'Grup Dersleri',
		description: 'Başlangıç, orta ve ileri seviye küçük grup dersleri. Motive edici ortamda, birlikte güçlenin. Maksimum 6 kişi.',
		badge: 'Yeni Başlayan',
		badgeColor: 'bg-mint-100 text-mint-700',
		image: '/images/stock/group.jpg',
		gradient: 'from-mint-200 to-emerald-100',
		instructor: 'Beyza',
		featured: false,
		forWhom: 'Küçük grup enerjisi ve motivasyonundan keyif alan herkes.',
		benefits: ['Motive edici grup enerjisi', 'Sosyal ve destekleyici ortam', 'Seviyeye göre yapılandırılmış ilerleme', 'Uygun fiyatlı küçük grup formatı'],
		format: '50 dakikalık grup dersi, maks. 6 kişi. Başlangıçtan ileri seviyeye kademeli dersler.'
	},
	{
		id: 'scoliosis',
		title: 'Skolyoz & Postür Odaklı',
		description: 'Skolyoz, bel ve boyun sorunlarına yönelik kişiye özel düzeltici egzersiz programları. Duruş analizi ve takip ile.',
		badge: 'Duruş Odaklı',
		badgeColor: 'bg-sky-100 text-sky-700',
		image: '/images/stock/posture.jpg',
		gradient: 'from-sky-200 to-blue-100',
		instructor: 'Elif',
		featured: false,
		forWhom: 'Skolyoz, bel ağrısı, boyun sorunları olan veya duruş düzeltme arayan bireyler.',
		benefits: ['Kişiye özel düzeltici egzersiz programları', 'Duruş analizi ve takip', 'Ağrı yönetimi ve önleme', 'Hizalama ve beden dengesi iyileştirme'],
		format: 'Birebir veya küçük grup. Elif Hoca eşliğinde, duruş değerlendirmesi ve düzeltici egzersizler.'
	},
	{
		id: 'aerial',
		title: 'Aerial Pilates',
		description: 'Hamak ile yerçekimsiz pilates deneyimi. Omurga dekompresyonu, esneklik ve güç çalışmasını birleştiren eşsiz bir format.',
		badge: 'Yeni',
		badgeColor: 'bg-violet-100 text-violet-700',
		image: '/images/stock/aerial.jpg',
		gradient: 'from-violet-200 to-purple-100',
		instructor: 'Aybike',
		featured: true,
		forWhom: 'Benzersiz, eğlenceli bir pilates deneyimi arayanlar — güvenlik için orta seviye önerilir.',
		benefits: ['Omurga dekompresyonu ve rahatlama', 'Esneklik ve çekirdek güç artışı', 'Benzersiz hareket deneyimi', 'Eğlenceli formatta tüm vücut çalışması'],
		format: '60 dakikalık hamak dersi. Aybike Hoca eşliğinde.'
	}
];

// ─── Schedule ────────────────────────────────────────────
// Color coding by instructor for timetable display
export const instructorColors = {
	Aybike: { bg: 'bg-blush-50', border: 'border-blush-200', text: 'text-blush-700', dot: 'bg-blush-400' },
	Esra: { bg: 'bg-lilac-50', border: 'border-lilac-200', text: 'text-lilac-700', dot: 'bg-lilac-400' },
	Beyza: { bg: 'bg-mint-50', border: 'border-mint-200', text: 'text-mint-700', dot: 'bg-mint-400' },
	Elif: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700', dot: 'bg-sky-400' }
};

export const schedule = {
	Pazartesi: [
		{ time: '09:00', title: 'Reformer Pilates', level: 'Orta', instructor: 'Aybike' },
		{ time: '10:30', title: 'Mat Pilates', level: 'Başlangıç', instructor: 'Beyza' },
		{ time: '13:00', title: 'Hamile Pilatesi', level: 'Tüm', instructor: 'Esra' },
		{ time: '18:00', title: 'Reformer Pilates', level: 'Başlangıç', instructor: 'Aybike' },
		{ time: '19:30', title: 'Mat Pilates', level: 'İleri', instructor: 'Beyza' }
	],
	Salı: [
		{ time: '09:00', title: 'Skolyoz & Postür', level: 'Tüm', instructor: 'Elif' },
		{ time: '10:30', title: 'Aerial Pilates', level: 'Orta', instructor: 'Aybike' },
		{ time: '14:00', title: 'Doğum Sonrası', level: 'Tüm', instructor: 'Esra' },
		{ time: '18:00', title: 'Mat Pilates', level: 'Orta', instructor: 'Beyza' },
		{ time: '19:30', title: 'Reformer Pilates', level: 'İleri', instructor: 'Aybike' }
	],
	Çarşamba: [
		{ time: '09:00', title: 'Mat Pilates', level: 'Başlangıç', instructor: 'Beyza' },
		{ time: '10:30', title: 'Reformer Pilates', level: 'Orta', instructor: 'Aybike' },
		{ time: '13:00', title: 'Hamile Pilatesi', level: 'Tüm', instructor: 'Esra' },
		{ time: '18:00', title: 'Skolyoz & Postür', level: 'Tüm', instructor: 'Elif' },
		{ time: '19:30', title: 'Aerial Pilates', level: 'Başlangıç', instructor: 'Aybike' }
	],
	Perşembe: [
		{ time: '09:00', title: 'Skolyoz & Postür', level: 'Tüm', instructor: 'Elif' },
		{ time: '10:30', title: 'Mat Pilates', level: 'Orta', instructor: 'Beyza' },
		{ time: '14:00', title: 'Doğum Sonrası', level: 'Tüm', instructor: 'Esra' },
		{ time: '18:00', title: 'Reformer Pilates', level: 'Orta', instructor: 'Aybike' },
		{ time: '19:30', title: 'Mat Pilates', level: 'İleri', instructor: 'Beyza' }
	],
	Cuma: [
		{ time: '09:00', title: 'Reformer Pilates', level: 'Başlangıç', instructor: 'Aybike' },
		{ time: '10:30', title: 'Hamile Pilatesi', level: 'Tüm', instructor: 'Esra' },
		{ time: '18:00', title: 'Aerial Pilates', level: 'İleri', instructor: 'Aybike' },
		{ time: '19:30', title: 'Mat Pilates', level: 'Orta', instructor: 'Beyza' }
	],
	Cumartesi: [
		{ time: '10:00', title: 'Reformer Pilates', level: 'Tüm', instructor: 'Aybike' },
		{ time: '11:30', title: 'Mat Pilates', level: 'Tüm', instructor: 'Beyza' },
		{ time: '13:00', title: 'Aerial Pilates', level: 'Orta', instructor: 'Aybike' },
		{ time: '14:30', title: 'Skolyoz & Postür', level: 'Tüm', instructor: 'Elif' }
	],
	Pazar: []
};

export const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
export const daysShort = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

// ─── Pricing ─────────────────────────────────────────────
export const pricingPlans = [
	{
		name: 'Tek Ders',
		price: '800',
		period: '/ ders',
		features: [
			'Reformer veya Mat Pilates',
			'Grup dersi (maks. 6 kişi)',
			'Seviyeye uygun program',
			'İlk ders deneme fiyatı'
		],
		highlight: false
	},
	{
		name: "8'li Paket",
		price: '5.600',
		period: '/ 8 ders',
		features: [
			'Reformer veya Mat Pilates',
			'Grup dersi (maks. 6 kişi)',
			'Ders başına 700 ₺',
			'1 ay geçerlilik',
			'Ücretsiz seviye değerlendirmesi'
		],
		highlight: true
	},
	{
		name: "12'li Paket",
		price: '7.200',
		period: '/ 12 ders',
		features: [
			'Reformer veya Mat Pilates',
			'Grup dersi (maks. 6 kişi)',
			'Ders başına 600 ₺',
			'2 ay geçerlilik',
			'Ücretsiz seviye değerlendirmesi',
			'Öncelikli randevu hakkı'
		],
		highlight: false
	}
];

// ─── FAQ ─────────────────────────────────────────────────
export const faqs = [
	{ q: "Pilates'e yeni başlayanlar katılabilir mi?", a: 'Kesinlikle! Başlangıç seviyesine özel grup derslerimiz ve birebir seçeneklerimiz var. İlk dersinizde seviye değerlendirmesi yaparak size en uygun programı birlikte belirleriz. Hiçbir deneyim şartı yok.' },
	{ q: 'Reformer Pilates mi, Mat Pilates mi bana uygun?', a: 'Mat pilates kendi vücut ağırlığınızla çalışırken, reformer yay direnciyle daha hedefli kas çalışması sunar. Hedefinize göre ikisini birlikte ya da ayrı tercih edebilirsiniz. İlk görüşmede birlikte en doğru yolu buluruz.' },
	{ q: 'Hamile Pilatesi ne zaman başlanır?', a: 'Doktorunuzun onayıyla genellikle 2. trimesterden (14. hafta) itibaren güvenle başlayabilirsiniz. Daha önce pilates deneyiminiz varsa, 1. trimesterde uyarlanmış programla devam edebilirsiniz. Esra Hoca bu alanda sertifikalıdır.' },
	{ q: 'Doğum sonrası pilatese ne zaman başlayabilirim?', a: 'Normal doğumda 6–8 hafta, sezaryen sonrası 8–12 hafta sonra doktor onayıyla başlayabilirsiniz. Pelvik taban ve karın rehabilitasyonuna odaklanan nazik bir programla başlarız.' },
	{ q: 'Skolyoz veya bel-boyun problemi olanlar katılabilir mi?', a: 'Evet, pilates bu tür durumlar için oldukça faydalıdır. Elif Hoca skolyoz ve postür odaklı özel programlar tasarlar. Ciddi vakalarda doktor onayı istenmektedir.' },
	{ q: 'Dersler kaç dakika sürüyor?', a: 'Grup dersleri 50 dakika, birebir dersler 55 dakika sürer. Aerial pilates dersleri ise 60 dakikadır. Isınma ve soğuma süreleri dahildir.' },
	{ q: 'Grup derslerinde kişi sayısı kaç?', a: 'Kişiye özel ilgi sağlamak için tüm grup derslerimiz maksimum 6 kişiyle sınırlıdır. Bu sayede her katılımcının doğru formu yakalamasını sağlayabiliriz.' },
	{ q: 'Ne giymeliyim, yanımda ne getirmeliyim?', a: 'Esnek ve rahat spor kıyafetleri yeterlidir. Kaydırmaz pilates çorabı önerilir (stüdyoda da satılmaktadır). Su şişenizi ve küçük bir havlu getirmeniz yeterli — ekipmanlar stüdyodadır.' },
	{ q: 'Ders iptal veya erteleme kuralı nedir?', a: "Dersinizi en az 12 saat öncesinden iptal veya erteleme yapabilirsiniz. Bu süre içinde yapılmayan değişiklikler ders hakkından düşer. Sağlık gibi özel durumlarda esneklik sağlanır." },
	{ q: 'Ödeme nasıl yapılıyor? Paket seçenekleri var mı?', a: "Nakit, havale/EFT ve kredi kartı ile ödeme kabul ediyoruz. Tek ders, 8'li ve 12'li paket seçeneklerimiz mevcut. Paketlerde ders başına önemli indirimler sağlanır." },
	{ q: 'Hamile pilatesi için doktor onayı gerekir mi?', a: 'Evet, güvenliğiniz için hamile pilatesi başlamadan önce doktorunuzdan onay almanızı istiyoruz. Bu bilgiyi ilk görüşmede sizden talep ederiz.' },
	{ q: 'Sezaryen sonrası ne zaman pilatese başlayabilirim?', a: 'Sezaryen sonrası genellikle 10–12 hafta sonra, doktorunuzun onayı ve yara iyileşmesi tamamlandıktan sonra başlayabilirsiniz. Program tamamen sizin toparlanma hızınıza göre planlanır.' },
	{ q: 'Ders yoğunluğu nasıl ayarlanıyor?', a: 'Her öğrencinin fiziksel durumu, deneyimi ve hedefleri farklıdır. İlk değerlendirmede kişiye özel bir yoğunluk planı oluşturulur ve düzenli olarak güncellenir.' }
];

// ─── Service Options (for Contact form dropdown) ─────────
export const serviceOptions = services.map((s) => s.title);
