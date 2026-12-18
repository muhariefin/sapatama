import { LocalizedText, MartinJoosRegister } from '../types/game';

export interface RegisterInfo {
  id: MartinJoosRegister;
  order: number;
  label: LocalizedText;
  shortPill: LocalizedText;
  traits: LocalizedText;
  contextExample: LocalizedText;
  color: string;
}

export const MARTIN_JOOS_REGISTERS: Record<MartinJoosRegister, RegisterInfo> = {
  frozen: {
    id: 'frozen',
    order: 1,
    label: { id: '1. Frozen (Ragam Beku)', en: '1. Frozen Register' },
    shortPill: { id: 'Ragam Beku • Frozen', en: 'Frozen Register' },
    traits: {
      id: 'Kalimat baku, khidmat, dan tetap dari waktu ke waktu.',
      en: 'Fixed, ceremonial wording that never changes over time.',
    },
    contextExample: {
      id: 'Deklarasi MPLS Ramah, Janji Pelajar Indonesia, bunyi pasal Permendikdasmen 12/2026 & UU Perlindungan Anak.',
      en: 'Friendly MPLS Declaration, Student Pledge, official clauses of Law 35/2014 & Reg. 12/2026.',
    },
    color: '#A855F7',
  },
  formal: {
    id: 'formal',
    order: 2,
    label: { id: '2. Formal (Ragam Resmi)', en: '2. Formal Register' },
    shortPill: { id: 'Ragam Resmi • Formal', en: 'Formal Register' },
    traits: {
      id: 'Struktur tata bahasa lengkap, santun baku, menghindari singkatan.',
      en: 'Complete respectful grammar and standard vocabulary without slang.',
    },
    contextExample: {
      id: 'Sambutan Kepala Sekolah, pelaporan resmi ke TPPK/Guru BK, presentasi di aula pentas kreasi.',
      en: 'Principal’s welcome address, formal TPPK/counsellor reports, assembly presentations.',
    },
    color: '#3B82F6',
  },
  consultative: {
    id: 'consultative',
    order: 3,
    label: { id: '3. Consultative (Ragam Usaha)', en: '3. Consultative Register' },
    shortPill: { id: 'Ragam Usaha • Consultative', en: 'Consultative Register' },
    traits: {
      id: 'Semi-formal; santun, luwes, dan interaktif dengan umpan balik dua arah.',
      en: 'Semi-formal, polite, and interactive with two-way dialogue.',
    },
    contextExample: {
      id: 'Diskusi gugus bersama Wali Kelas, tanya-jawab ekstrakurikuler dengan Pembina & Kakak OSIS.',
      en: 'Group discussions with homeroom teachers, club Q&A with mentors and student council.',
    },
    color: '#10B981',
  },
  casual: {
    id: 'casual',
    order: 4,
    label: { id: '4. Casual (Ragam Santai)', en: '4. Casual Register' },
    shortPill: { id: 'Ragam Santai • Casual', en: 'Casual Register' },
    traits: {
      id: 'Kalimat ringkas, akrab, luwes, memakai bahasa sehari-hari sebaya yang tetap santun.',
      en: 'Relaxed, friendly everyday peer phrasing while staying respectful.',
    },
    contextExample: {
      id: 'Obrolan kenalan teman baru saat Pagi Ceria, makan bekal sehat di kantin, dan latihan pentas.',
      en: 'Making friends during Pagi Ceria, lunch breaks, and casual showcase rehearsals.',
    },
    color: '#F59E0B',
  },
  intimate: {
    id: 'intimate',
    order: 5,
    label: { id: '5. Intimate (Ragam Akrab)', en: '5. Intimate Register' },
    shortPill: { id: 'Ragam Akrab • Intimate', en: 'Intimate Register' },
    traits: {
      id: 'Sangat personal, penuh empati, hangat, dan menjaga rasa aman lawan bicara.',
      en: 'Deeply personal, empathetic, warm, and emotionally safe.',
    },
    contextExample: {
      id: 'Curhat jujur teman baru yang gugup beradaptasi atau sedang menghadapi tekanan di rumah.',
      en: 'Heart-to-heart talks with a nervous classmate or friend navigating tough personal pressure.',
    },
    color: '#EC4899',
  },
};

export interface MplsRegulationRef {
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  url: string;
}

export const MPLS_REGULATIONS: MplsRegulationRef[] = [
  {
    code: 'Permendikdasmen 12/2026',
    title: {
      id: 'Permendikdasmen No. 12 Tahun 2026 tentang MPLS Ramah',
      en: 'Permendikdasmen No. 12/2026 on Friendly MPLS',
    },
    summary: {
      id: 'Memperbarui Permendikbud No. 18/2016: menetapkan MPLS 5 hari berkesadaran, bermakna, dan menggembirakan; Pagi Ceria, Budaya 5S, etika medsos, syarat panitia OSIS bebas riwayat kekerasan, serta larangan tegas perpeloncoan, atribut tidak wajar, dan pungutan.',
      en: 'Updates Permendikbud 18/2016: mandates 5-day mindful, meaningful, joyful MPLS; Pagi Ceria, 5S culture, digital etiquette, violence-free student council criteria, and strict bans on hazing, absurd props, and fees.',
    },
    url: 'https://jdih.kemendikdasmen.go.id/',
  },
  {
    code: 'Permendikbudristek 46/2023',
    title: {
      id: 'Permendikbudristek No. 46 Tahun 2023 tentang PPKSP',
      en: 'Permendikbudristek No. 46/2023 on Violence Prevention (PPKSP)',
    },
    summary: {
      id: 'Melindungi seluruh warga sekolah dari 6 bentuk kekerasan (fisik, psikis, perundungan/siber, seksual, diskriminasi/intoleransi, dan kebijakan mengandung kekerasan) melalui Tim Pencegahan & Penanganan Kekerasan (TPPK) sekolah.',
      en: 'Protects students and staff from 6 forms of violence (physical, psychological, bullying/cyberbullying, sexual, discrimination/intolerance, violent policies) through school TPPK teams.',
    },
    url: 'https://peraturan.bpk.go.id/Search?keywords=46+tahun+2023+kekerasan',
  },
  {
    code: 'UU 35/2014',
    title: {
      id: 'UU No. 35 Tahun 2014 tentang Perlindungan Anak (Ps. 54 & 76C)',
      en: 'Law No. 35/2014 on Child Protection (Art. 54 & 76C)',
    },
    summary: {
      id: 'Menjamin hak setiap anak di lingkungan satuan pendidikan untuk terlindungi dari kekerasan fisik, psikis, perundungan, dan perlakuan merendahkan martabat dari siapa pun.',
      en: 'Guarantees every child’s right at school to full protection from physical, psychological, and bullying harm by anyone.',
    },
    url: 'https://peraturan.bpk.go.id/Details/38723/uu-no-35-tahun-2014',
  },
  {
    code: '7 KAIH & 8 Profil',
    title: {
      id: 'Gerakan 7 Kebiasaan Anak Indonesia Hebat & 8 Dimensi Profil Lulusan',
      en: '7 Habits of Great Indonesian Children & 8 Graduate Profile Dimensions',
    },
    summary: {
      id: 'Kerangka penguatan karakter Puspeka Kemendikdasmen dalam MPLS Ramah: pembiasaan hidup sehat-berkarakter sejak hari pertama serta pencegahan bahaya judi online & NAPZA.',
      en: 'Kemendikdasmen character framework embedded in Friendly MPLS: daily healthy habits from day one plus digital-safety awareness against online gambling & substance abuse.',
    },
    url: 'https://cerdasberkarakter.kemendikdasmen.go.id/',
  },
];

export const SEVEN_HABITS_LIST: LocalizedText[] = [
  { id: '1. Bangun Pagi', en: '1. Wake Up Early' },
  { id: '2. Beribadah', en: '2. Worship & Reflect' },
  { id: '3. Berolahraga', en: '3. Exercise Regularly' },
  { id: '4. Makan Sehat & Bergizi', en: '4. Eat Healthy & Nutritious Food' },
  { id: '5. Gemar Belajar', en: '5. Love Learning' },
  { id: '6. Bermasyarakat', en: '6. Engage in Community' },
  { id: '7. Tidur Cepat', en: '7. Sleep Early' },
];

export const EIGHT_DIMENSIONS_LIST: LocalizedText[] = [
  { id: 'Keimanan & Ketakwaan', en: 'Faith & Character' },
  { id: 'Kewargaan', en: 'Citizenship' },
  { id: 'Penalaran Kritis', en: 'Critical Reasoning' },
  { id: 'Kreativitas', en: 'Creativity' },
  { id: 'Kolaborasi', en: 'Collaboration' },
  { id: 'Kemandirian', en: 'Independence' },
  { id: 'Kesehatan', en: 'Health & Wellbeing' },
  { id: 'Komunikasi', en: 'Communication' },
];
