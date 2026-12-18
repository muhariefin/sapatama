import { Locale, PillarKey, SchoolLevel } from '../types/game';

export const PILLAR_META: Record<
  PillarKey,
  {
    label: Record<Locale, string>;
    shortDesc: Record<Locale, string>;
    color: string;
  }
> = {
  safety: {
    label: {
      id: 'Budaya Aman & Anti-Kekerasan',
      en: 'Safe School & Anti-Violence',
    },
    shortDesc: {
      id: 'Menolak perpeloncoan/atribut tidak wajar, bebas pungutan, & paham alur lapor TPPK (Permendikdasmen 12/2026, PPKSP 46/2023, UU 35/2014).',
      en: 'Rejecting hazing/absurd props, zero fees, & knowing TPPK safety reporting (Reg. 12/2026, PPKSP 46/2023, Law 35/2014).',
    },
    color: '#EF4444',
  },
  habits: {
    label: {
      id: '7 Kebiasaan Anak Indonesia Hebat',
      en: '7 Habits of Great Indonesian Youth',
    },
    shortDesc: {
      id: 'Bangun pagi, beribadah, berolahraga, makan sehat bergizi, gemar belajar, bermasyarakat, & tidur cepat (Keimanan & Kesehatan).',
      en: 'Wake early, reflect/worship, exercise, eat healthy, love learning, engage socially, & sleep early (Faith & Wellbeing).',
    },
    color: '#10B981',
  },
  social: {
    label: {
      id: 'Budaya 5S, Empati & Komunikasi',
      en: '5S Culture, Empathy & Communication',
    },
    shortDesc: {
      id: 'Senyum, Salam, Sapa, Sopan, Santun, inklusif antarteman baru, serta peka memilih 5 register Martin Joos (Kewargaan, Kolaborasi, Komunikasi).',
      en: 'Warm 5S hospitality, inclusive peer empathy, and poised switching across Martin Joos’s 5 registers (Citizenship, Collaboration, Communication).',
    },
    color: '#3B82F6',
  },
  growth: {
    label: {
      id: 'Potensi Diri, Nalar Kritis & Etika Digital',
      en: 'Self-Growth, Critical Thinking & Digital Ethics',
    },
    shortDesc: {
      id: 'Mengenali minat-bakat ekstrakurikuler, bijak bermedsos, & menjauhi judi online/NAPZA (Penalaran Kritis, Kreativitas, Kemandirian).',
      en: 'Discovering clubs & talents, mindful social media ethics, and resisting online gambling/substances (Critical Reasoning, Creativity, Independence).',
    },
    color: '#F59E0B',
  },
};

export const LEVEL_TAB_LABELS: Record<
  SchoolLevel,
  Record<Locale, { title: string; sub: string }>
> = {
  SMP: {
    id: { title: 'SMP', sub: 'Kelas VII • Fase D • 6 Jalur Minat' },
    en: { title: 'Junior High (SMP)', sub: 'Grade VII • Phase D • 6 Tracks' },
  },
  SMA: {
    id: { title: 'SMA', sub: 'Kelas X • Fase E • 6 Jalur Minat' },
    en: { title: 'Senior High (SMA)', sub: 'Grade X • Phase E • 6 Tracks' },
  },
};

export const UI_STRINGS: Record<
  Locale,
  {
    badgeRole: string;
    gameTitle: string;
    gameSubtitle: string;
    selectLevelAndTrack: string;
    selectStudentGender: string;
    maleStudent: string;
    femaleStudent: string;
    maleRoleTag: string;
    femaleRoleTag: string;
    playerChoiceHeading: (title: string) => string;
    sceneVisualTag: string;
    growthFocusLabel: string;
    gugusLabel: string;
    startNew: string;
    continueGame: string;
    changeTrack: string;
    activeAssignmentLabel: string;
    hubPrompt: string;
    hubSubPrompt: string;
    slotCounter: (day: number, maxDays: number) => string;
    narrationLabel: string;
    settingsTitle: string;
    backlogTitle: string;
    backlogEmpty: string;
    languageLabel: string;
    themeLabel: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    dyslexiaLabel: string;
    textSizeLabel: string;
    instantTextLabel: string;
    restartGame: string;
    close: string;
    rotateTitle: string;
    rotateDesc: string;
    summaryBadge: string;
    summaryTitle: (school: string) => string;
    summarySubtitle: (grade: string, track: string) => string;
    playAgain: string;
    arcsCompleted: (gugus: string) => string;
    chooseCheckinHint: string;
    pillarToastPrefix: string;
    finalScoreTitle: string;
    swotHeading: string;
    swotSubheading: string;
    swotStrengths: string;
    swotWeaknesses: string;
    swotOpportunities: string;
    swotThreats: string;
    statusExcellent: string;
    statusGood: string;
    statusImprove: string;
    studentNameLabel: string;
    studentNamePlaceholder: string;
    schoolNameLabel: string;
    schoolNamePlaceholder: (defaultSchool: string) => string;
    previewCertBtn: string;
    downloadCertBtn: string;
    certModalTitle: string;
    certSampleHint: string;
    certGenerating: string;
    certDownloaded: string;
    certFormatInfo: string;
    regionLabel: string;
    speechStyleLabel: string;
    speechFormal: string;
    speechCasual: string;
    trackShowcaseLabel: string;
    regReferenceTitle: string;
    joosReferenceTitle: string;
    musicLabel: string;
    musicOn: string;
    musicOff: string;
    musicStyleLabel: string;
    musicAutoLabel: string;
    musicVolumeLabel: string;
    musicFreeNote: string;
    aboutBtnLabel: string;
    aboutTitle: string;
    fullscreenLabel: string;
    fullscreenEnter: string;
    fullscreenExit: string;
    fullscreenExitShort: string;
    fullscreenIosHint: string;
    hubLaunchCta: string;
  }
> = {
  id: {
    badgeRole: 'MPLS RAMAH • PERMENDIKDASMEN 12/2026 • PPKSP 46/2023 • UU 35/2014',
    gameTitle: 'SAPATAMA',
    gameSubtitle:
      'Simulasi 5 Hari MPLS Ramah SMP & SMA × 5 Wilayah (3T–Kota Besar) × 7 KAIH × 5 Register Martin Joos',
    selectLevelAndTrack: 'Pilih Jenjang & Jalur Minat MPLS',
    selectStudentGender: 'Sosok Murid Baru',
    maleStudent: 'Siswa Baru',
    femaleStudent: 'Siswi Baru',
    maleRoleTag: 'Peserta MPLS Laki-laki',
    femaleRoleTag: 'Peserta MPLS Perempuan',
    playerChoiceHeading: (title) => `Pilihan Sikap ${title}`,
    sceneVisualTag: 'Suasana MPLS',
    growthFocusLabel: 'Fokus Karakter & Minat',
    gugusLabel: 'Gugus MPLS',
    startNew: 'Mulai MPLS Ramah',
    continueGame: 'Lanjutkan',
    changeTrack: 'Ganti Jenjang / Minat',
    activeAssignmentLabel: 'Peserta MPLS Aktif',
    hubPrompt: 'Jeda Pagi Ceria & sesi gugus MPLS hari ini! Siapa teman baru yang ingin kamu sapa?',
    hubSubPrompt: 'Ketuk ikon teman untuk detail',
    slotCounter: (day, maxDays) => `Hari ${Math.min(day, maxDays)}/${maxDays} • MPLS Ramah`,
    narrationLabel: 'Narasi',
    settingsTitle: 'Pengaturan & Aksesibilitas',
    backlogTitle: 'Riwayat Dialog',
    backlogEmpty: 'Belum ada dialog yang tercatat di sesi MPLS ini.',
    languageLabel: 'Bahasa Cerita',
    themeLabel: 'Tampilan',
    themeSystem: 'Sistem',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    dyslexiaLabel: 'Font Ramah Disleksia (Lexend)',
    textSizeLabel: 'Ukuran Teks',
    instantTextLabel: 'Tampilkan Teks Instan (Tanpa Typewriter)',
    restartGame: 'Ulangi MPLS Ini',
    close: 'Tutup',
    rotateTitle: 'Putar Perangkat ke Mode Mendatar',
    rotateDesc:
      'Simulasi Sapatama dirancang untuk layar mendatar (landscape) agar panggung cerita dan pilihan tampil optimal.',
    summaryBadge: 'Rapor Refleksi Kelulusan 5 Hari MPLS Ramah',
    summaryTitle: (school) => `Rapor Karakter MPLS Ramah — ${school}`,
    summarySubtitle: (grade, track) =>
      `Perjalanan 5 hari MPLS Ramah di ${grade} pada jalur ${track} (8 Dimensi Profil Lulusan & 7 KAIH)`,
    playAgain: 'Main Lagi (Jalur Sama)',
    arcsCompleted: (gugus) => `Persahabatan ${gugus} yang Dituntaskan`,
    chooseCheckinHint: 'Ketuk panah untuk menyapa',
    pillarToastPrefix: 'Penguatan',
    finalScoreTitle: 'Skor MPLS Ramah',
    swotHeading: 'Analisis Refleksi SWOT Pelajar',
    swotSubheading: 'Disusun otomatis dari seluruh keputusan aman, 7 KAIH, Budaya 5S, & etika digitalmu selama 5 hari',
    swotStrengths: 'Kekuatan (Yang Sudah Hebat)',
    swotWeaknesses: 'Area Bertumbuh (Bisa Ditingkatkan)',
    swotOpportunities: 'Peluang Berkembang di Sekolah',
    swotThreats: 'Tantangan Remaja yang Perlu Diwaspadai',
    statusExcellent: 'Hebat',
    statusGood: 'Baik',
    statusImprove: 'Tumbuhkan',
    studentNameLabel: 'Nama Murid',
    studentNamePlaceholder: 'Nama Lengkapmu (mis. Arya Pratama / Aulia Rahma)',
    schoolNameLabel: 'Nama Sekolah',
    schoolNamePlaceholder: (def) => `Nama Sekolah (default: ${def})`,
    previewCertBtn: 'Coba Sertifikat',
    downloadCertBtn: 'Unduh Sertifikat MPLS (PNG)',
    certModalTitle: 'Sertifikat Kelulusan Simulasi MPLS Ramah',
    certSampleHint:
      'Pratinjau cepat memakai nama, sekolah, dan jalur minat pilihanmu. Selesaikan 5 hari MPLS Ramah untuk skor asli & analisis SWOT penuh di sertifikat.',
    certGenerating: 'Menyiapkan sertifikat resolusi tinggi...',
    certDownloaded: 'Berhasil diunduh',
    certFormatInfo: 'Format PNG resolusi tinggi (1920×1358 px • siap cetak A4)',
    regionLabel: 'Wilayah Sekolah',
    speechStyleLabel: 'Gaya Bahasa',
    speechFormal: 'Formal',
    speechCasual: 'Kasual',
    trackShowcaseLabel: 'Agenda Pentas & Minat',
    regReferenceTitle: 'Landasan Regulasi MPLS Ramah, 7 KAIH & 8 Profil Lulusan',
    joosReferenceTitle: '5 Tingkatan Register Martin Joos',
    musicLabel: 'Musik Latar (Non-Copyright)',
    musicOn: 'ON (Aktif)',
    musicOff: 'OFF (Mati)',
    musicStyleLabel: 'Nuansa Musik Lokasi Sosial',
    musicAutoLabel: 'Otomatis (Ikuti Wilayah)',
    musicVolumeLabel: 'Volume Musik',
    musicFreeNote: 'Komposisi instrumen Nusantara bebas hak cipta (Web Audio sintetis)',
    aboutBtnLabel: 'Tentang',
    aboutTitle: 'Tentang Sapatama',
    fullscreenLabel: 'Layar Penuh',
    fullscreenEnter: 'Layar Penuh',
    fullscreenExit: 'Keluar Layar Penuh',
    fullscreenExitShort: 'Keluar',
    fullscreenIosHint:
      'Browser perangkat ini membatasi layar penuh otomatis — ketuk Bagikan → Tambah ke Layar Utama agar tampil penuh.',
    hubLaunchCta: 'Sapa Sekarang',
  },
  en: {
    badgeRole: 'FRIENDLY MPLS • REG. 12/2026 • PPKSP 46/2023 • LAW 35/2014',
    gameTitle: 'SAPATAMA',
    gameSubtitle:
      '5-Day Friendly MPLS Simulation (SMP & SMA) × 5 Regions (3T–Big City) × 7 Habits × Martin Joos Registers',
    selectLevelAndTrack: 'Choose School Level & MPLS Interest Track',
    selectStudentGender: 'New Student Persona',
    maleStudent: 'New Student (Boy)',
    femaleStudent: 'New Student (Girl)',
    maleRoleTag: 'Incoming Male Student',
    femaleRoleTag: 'Incoming Female Student',
    playerChoiceHeading: (title) => `${title}’s Choice`,
    sceneVisualTag: 'MPLS Moment',
    growthFocusLabel: 'Character & Interest Focus',
    gugusLabel: 'MPLS Squad',
    startNew: 'Start Friendly MPLS',
    continueGame: 'Continue',
    changeTrack: 'Change Level / Track',
    activeAssignmentLabel: 'Active MPLS Participant',
    hubPrompt: 'Free break between Friendly MPLS sessions today! Which new classmate will you greet?',
    hubSubPrompt: 'Tap a classmate icon for details',
    slotCounter: (day, maxDays) => `Day ${Math.min(day, maxDays)}/${maxDays} • Friendly MPLS`,
    narrationLabel: 'Narration',
    settingsTitle: 'Settings & Accessibility',
    backlogTitle: 'Dialogue History',
    backlogEmpty: 'No dialogue recorded yet in this MPLS run.',
    languageLabel: 'Story Language',
    themeLabel: 'Appearance',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    dyslexiaLabel: 'Dyslexia-Friendly Font (Lexend)',
    textSizeLabel: 'Text Scale',
    instantTextLabel: 'Instant Text (Skip Typewriter)',
    restartGame: 'Restart This MPLS',
    close: 'Close',
    rotateTitle: 'Rotate Device to Landscape',
    rotateDesc:
      'Sapatama is designed for landscape screens so character portraits, campus pointers, and choices fit cleanly.',
    summaryBadge: '5-Day Friendly MPLS Completion Reflection Report',
    summaryTitle: (school) => `Friendly MPLS Character Report — ${school}`,
    summarySubtitle: (grade, track) =>
      `Your 5-day Friendly MPLS journey in ${grade} on the ${track} track (8 Graduate Dimensions & 7 Habits)`,
    playAgain: 'Play Again (Same Track)',
    arcsCompleted: (gugus) => `Friendships Completed in ${gugus}`,
    chooseCheckinHint: 'Tap arrow to greet',
    pillarToastPrefix: 'Strengthened',
    finalScoreTitle: 'Friendly MPLS Score',
    swotHeading: 'Student SWOT Reflection Analysis',
    swotSubheading: 'Generated automatically from your safety choices, 7 Habits, 5S kindness, and digital ethics across 5 days',
    swotStrengths: 'Strengths (Already Shining)',
    swotWeaknesses: 'Growth Areas (Keep Building)',
    swotOpportunities: 'School Opportunities Ahead',
    swotThreats: 'Teen Risks to Watch Out For',
    statusExcellent: 'Shining',
    statusGood: 'Good',
    statusImprove: 'Grow',
    studentNameLabel: 'Student Name',
    studentNamePlaceholder: 'Your Full Name (e.g. Arya Pratama / Aulia Rahma)',
    schoolNameLabel: 'School Name',
    schoolNamePlaceholder: (def) => `School Name (default: ${def})`,
    previewCertBtn: 'Preview Certificate',
    downloadCertBtn: 'Download MPLS Certificate (PNG)',
    certModalTitle: 'Friendly MPLS Completion Certificate',
    certSampleHint:
      'Quick preview using your entered name, school, and interest track. Complete all 5 MPLS days for your real score and full SWOT report.',
    certGenerating: 'Rendering high-resolution certificate...',
    certDownloaded: 'Downloaded',
    certFormatInfo: 'High-resolution PNG (1920×1358 px • print-ready A4 landscape)',
    regionLabel: 'School Region',
    speechStyleLabel: 'Speech Style',
    speechFormal: 'Formal',
    speechCasual: 'Casual',
    trackShowcaseLabel: 'Showcase & Club Focus',
    regReferenceTitle: 'Official Friendly MPLS Regulations, 7 Habits & 8 Dimensions',
    joosReferenceTitle: 'Martin Joos 5 Speech Registers',
    musicLabel: 'Background Music (Royalty-Free)',
    musicOn: 'ON',
    musicOff: 'OFF',
    musicStyleLabel: 'Regional Soundscape',
    musicAutoLabel: 'Auto (Match Region)',
    musicVolumeLabel: 'Music Volume',
    musicFreeNote: 'Original copyright-free Nusantara Web Audio soundscape',
    aboutBtnLabel: 'About',
    aboutTitle: 'About Sapatama',
    fullscreenLabel: 'Fullscreen',
    fullscreenEnter: 'Enter Fullscreen',
    fullscreenExit: 'Exit Fullscreen',
    fullscreenExitShort: 'Exit',
    fullscreenIosHint:
      'This mobile browser restricts auto-fullscreen — tap Share → Add to Home Screen for a full-screen experience.',
    hubLaunchCta: 'Greet Now',
  },
};
