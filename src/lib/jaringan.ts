// Satu sumber data halaman depan santrionline.my.id: menu app.santrionline.com (sama dengan header app),
// jaringan situs, dan semua akun sosmed. Ubah di sini, halaman ikut berubah.

export const APP = 'https://app.santrionline.com';

export type Tautan = { href: string; label: string; ket: string };
export type Grup = { id: string; judul: string; ikon: string; item: Tautan[] };

export const GRUP_APP: Grup[] = [
	{ id: 'belajar', judul: 'Belajar & Ngaji', ikon: '📖', item: [
		{ href: APP + "/kitab", label: "Perpustakaan Kitab", ket: "206 kitab turats, belajar per bab" },
		{ href: APP + "/kitab/quran", label: "Mushaf Al-Qur\u2019an", ket: "30 juz dan materi tadabbur" },
		{ href: APP + "/al-quran", label: "Al-Qur\u2019an 114 Surat", ket: "Arab, latin, dan artinya" },
		{ href: APP + "/al-quran/yasin", label: "Surat Yasin", ket: "83 ayat, latin dan artinya" },
		{ href: APP + "/al-quran/al-mulk", label: "Surat Al-Mulk", ket: "30 ayat, latin dan artinya" },
		{ href: APP + "/al-quran/al-kahfi", label: "Surat Al-Kahfi", ket: "Bacaan hari Jumat" },
		{ href: APP + "/al-quran/ayat-kursi", label: "Ayat Kursi", ket: "Al-Baqarah 255, latin dan artinya" },
		{ href: APP + "/asmaul-husna", label: "Asmaul Husna", ket: "99 nama Allah, makna & teladan" },
		{ href: APP + "/hadits-arbain", label: "Hadits Arbain", ket: "42 hadits pokok agama" },
		{ href: APP + "/ibadah", label: "Doa, Niat & Tata Cara", ket: "Bacaan ibadah dengan rujukan kitab" },
		{ href: APP + "/bahtsul-masail", label: "Bahtsul Masail", ket: "1.487 keputusan forum NU & pesantren, 1926\u20132026" },
		{ href: APP + "/iq", label: "Tes Nalar Santri", ket: "Ala tes IQ, gratis, hasil langsung" },
		{ href: APP + "/tanya", label: "Tanya Kitab", ket: "Kutipan 190+ kitab, 10 pertanyaan gratis/hari" },
		{ href: APP + "/kursus", label: "Kursus", ket: "Materi bertahap, semuanya gratis" },
		{ href: APP + "/les", label: "Les", ket: "Les daring & tatap muka" },
		{ href: APP + "/buku", label: "Buku Digital", ket: "8 novel religi, 10 bab pertama gratis" },
		{ href: APP + "/video", label: "Video", ket: "Kajian, kisah santri, aplikasi" },
		{ href: APP + "/blog", label: "Blog & Konten", ket: "Artikel pembinaan generasi" },
	] },
	{ id: 'tokoh', judul: 'Tokoh & Sanad', ikon: '🌙', item: [
		{ href: APP + "/tokoh", label: "Semua Tokoh", ket: "Nabi sampai ulama" },
		{ href: APP + "/nabi", label: "Nabi & Rasul", ket: "25 rasul yang wajib diimani" },
		{ href: APP + "/malaikat", label: "Malaikat", ket: "Malaikat yang wajib diimani" },
		{ href: APP + "/sahabat", label: "Sahabat", ket: "Khulafaur Rasyidin & Ahlul Badr" },
		{ href: APP + "/tokoh#ahlul-bait", label: "Ahlul Bait", ket: "Keluarga Nabi \ufdfa" },
		{ href: APP + "/tabiin", label: "Tabi'in", ket: "Murid para sahabat" },
		{ href: APP + "/tabiut-tabiin", label: "Tabi'ut Tabi'in", ket: "Generasi kodifikasi awal" },
		{ href: APP + "/ulama", label: "Ulama", ket: "Jaringan sanad Aswaja" },
		{ href: APP + "/walisongo", label: "Walisongo", ket: "Penyebar Islam di Nusantara" },
	] },
	{ id: 'sejarah', judul: 'Sejarah & Ormas', ikon: '🏛️', item: [
		{ href: APP + "/dinasti", label: "Dinasti Islam", ket: "Peta sejarah peradaban Islam" },
		{ href: APP + "/dunia-zaman-nabi", label: "Zaman Nabi \ufdfa", ket: "Dunia \u00b1 570\u2013632 M dan raja-raja sezaman" },
		{ href: APP + "/ormas", label: "Ormas Islam", ket: "NU, Muhammadiyah, ormas dunia" },
		{ href: APP + "/isra-miraj", label: "Isra Mi'raj 2027", ket: "Selasa, 5 Januari 2027 (27 Rajab 1448 H)" },
		{ href: APP + "/hari-santri", label: "Hari Santri 2026", ket: "Twibbon, logo, sejarah & ucapan" },
	] },
	{ id: 'lembaga', judul: 'Untuk Lembaga', ikon: '🕌', item: [
		{ href: APP + "/tpq", label: "TPQ", ket: "Pendaftaran & profil lembaga" },
		{ href: APP + "/pondok", label: "Pondok Pesantren", ket: "Pesantren lebih tertata" },
		{ href: APP + "/rumah-tahfidz", label: "Rumah Tahfidz", ket: "Setoran & hafalan lebih tertata" },
		{ href: APP + "/masjid", label: "Masjid", ket: "Takmir & kegiatan lebih tertata" },
		{ href: APP + "/musholla", label: "Musholla", ket: "Musholla lebih tertata" },
		{ href: APP + "/alat/proposal-bantuan-masjid", label: "Proposal Bantuan Masjid", ket: "Alat gratis; pengajuan SIMAS s.d. 25 Okt 2026" },
		{ href: APP + "/kalender", label: "Kalender Hijriyah", ket: "Agenda & hari besar Islam" },
	] },
	{ id: 'produk', judul: 'Produk & Kreatif', ikon: '✨', item: [
		{ href: APP + "/digital-store", label: "Digital Store", ket: "SantriPrint, Rekam, Maly, Fokus: gratis & Pro" },
		{ href: APP + "/katalog-template", label: "Katalog Template Website", ket: "12 template orisinal dengan demo nyata" },
		{ href: APP + "/fitur", label: "Fitur", ket: "Semua fitur SantriOnline" },
		{ href: APP + "/promosi", label: "AI Ngaji Kitab", ket: "AI yang ngaji kitab dulu sebelum jawab" },
	] },
	{ id: 'mulai', judul: 'Mulai di Sini', ikon: '🚀', item: [
		{ href: APP + "/register", label: "Daftar Gratis", ket: "Buat akun santri / lembaga" },
		{ href: APP + "/auth", label: "Masuk", ket: "Lanjutkan belajar" },
		{ href: APP + "/tentang", label: "Tentang SantriOnline", ket: "Visi pembinaan generasi" },
		{ href: APP + "/kontak", label: "Kontak", ket: "Hubungi tim SantriOnline" },
	] },
];

export const JUMLAH_HALAMAN_APP = GRUP_APP.reduce((n, g) => n + g.item.length, 0);

// Fakta di bawah dicek ke situs live 22 Okt 2026. Ubah angka di sini bila data app berubah.
export const JUMLAH_KITAB = 206; // kitab_catalog di app (= "206 kitab di perpustakaan" santrionline.com)
export const KITAB_TANYA = '190+'; // klaim Tanya Kitab di header app.santrionline.com

export const SITUS = [
	{ href: 'https://santrionline.com', label: 'SantriOnline.com', ket: 'Belajar Islam dari nol, gratis tanpa biaya', ikon: '🌐' },
	{ href: 'https://santrionline.com/tipe-santri', label: 'Tes Tipe Santri', ket: '7 tipe cara belajar, 3 menit, tanpa login', ikon: '🧩' },
	{ href: 'https://santrionline.com/video', label: 'Video SantriOnline', ket: 'Kajian, kisah santri, sejarah Islam', ikon: '🎬' },
	{ href: 'https://santrionline.com/katalog/semua', label: 'Katalog', ket: '206 kitab, novel, aplikasi, kursus', ikon: '📚' },
	{ href: APP, label: 'app.santrionline.com', ket: 'Aplikasi belajar & lembaga', ikon: '📱' },
	{ href: 'https://masyogik.santrionline.com', label: 'Jasa Mas Yogik', ket: 'Web, aplikasi, otomasi, AI', ikon: '🛠️' },
	{ href: 'https://santrionline.gumroad.com', label: 'Toko Gumroad', ket: 'Template website, ebook & checklist (USD)', ikon: '🛒' }
];

export type Sosmed = { id: string; nama: string; akun: string; url: string; warna: string; path: string };
export const SOSMED: Sosmed[] = [
	{ id: 'instagram', nama: 'Instagram', akun: "@idsantrionline", url: 'https://www.instagram.com/idsantrionline/', warna: '#E4405F', path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
	{ id: 'tiktok', nama: 'TikTok', akun: "@santrionline.com", url: 'https://www.tiktok.com/@santrionline.com', warna: '#25F4EE', path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
	{ id: 'facebook', nama: 'Facebook', akun: "Yogik Pratama", url: 'https://www.facebook.com/yogikpratamaisabuzaid/', warna: '#1877F2', path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
	{ id: 'linkedin', nama: 'LinkedIn', akun: "Yogik Pratama Aprilian", url: 'https://www.linkedin.com/in/yogik-pratama-aprilian/', warna: '#0A66C2', path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
	{ id: 'github', nama: 'GitHub', akun: "Santrionlinecom", url: 'https://github.com/Santrionlinecom', warna: '#ffffff', path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" },
	{ id: 'whatsapp', nama: 'WhatsApp', akun: "0878-5454-5274", url: 'https://wa.me/6287854545274', warna: '#25D366', path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" },
	{ id: 'gmail', nama: 'Email', akun: "masyogik@santrionline.com", url: 'mailto:masyogik@santrionline.com', warna: '#EA4335', path: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" },
];

export const TOPIK = ['Aqidah Aswaja', 'Adab', 'Sirah Nabi ﷺ', 'Fiqih Praktis', 'Tahfidz', 'Kitab Turats', 'Literasi Digital', 'AI & Coding', 'TPQ Modern', 'Bahasa Arab', 'Entrepreneur Halal', 'Kisah Sahabat'];
