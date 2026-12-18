import { Locale, StoryletEpisode, StudentTrackProfile } from '../types/game';
import { resolveSchoolName } from './trackDatabase';

export function formatEpisodeBlurb(
  template: string,
  profile: StudentTrackProfile,
  locale: Locale,
  customSchoolName?: string
): string {
  const c = profile.content[locale];
  const school = resolveSchoolName(profile, locale, customSchoolName);
  return template
    .replace(/\{track\}/g, c.trackName)
    .replace(/\{gugus\}/g, c.gugusName)
    .replace(/\{grade\}/g, c.gradeLabel)
    .replace(/\{school\}/g, school)
    .replace(/\{worry\}/g, c.nadiaWorryTopic);
}

export const STORYLET_EPISODES: StoryletEpisode[] = [
  // ======================== ARC 1: ADAPTASI NADIA (5S & INKLUSI) ========================
  {
    id: 'nadia_1',
    arcId: 'nadia',
    partNumber: 1,
    title: { id: 'Sapaan untuk Nadia – 1', en: 'Welcoming Nadia – 1' },
    blurb: {
      id: 'Nadia duduk sendiri di pojok ruang {gugus} karena {worry}. Bagaimana caramu menerapkan Budaya 5S?',
      en: 'Nadia sits quietly in the corner of {gugus} ({worry}). How will you welcome her with 5S kindness?',
    },
    focusCharacterId: 'abby',
    hubZoneId: 'central_block',
    inkKnotName: 'nadia_adapt_1',
    prefetchBackgrounds: ['classroom_empty', 'classroom_students'],
    prefetchCharacters: ['abby', 'anais'],
    unlockConditions: { requiredInkVars: { nadia_part: 1 } },
    priority: 100,
  },
  {
    id: 'nadia_2',
    arcId: 'nadia',
    partNumber: 2,
    title: { id: 'Sapaan untuk Nadia – 2', en: 'Welcoming Nadia – 2' },
    blurb: {
      id: 'Saat eksplorasi {track}, Nadia mulai terbuka tetapi masih ragu bergabung dalam diskusi kelompok.',
      en: 'During {track} exploration, Nadia opens up yet still hesitates to speak in the group.',
    },
    focusCharacterId: 'abby',
    hubZoneId: 'central_block',
    inkKnotName: 'nadia_adapt_2',
    prefetchBackgrounds: ['science_lab', 'classroom_students'],
    prefetchCharacters: ['abby', 'natalie'],
    unlockConditions: { requiredInkVars: { nadia_part: 2 } },
    priority: 95,
  },
  {
    id: 'nadia_3',
    arcId: 'nadia',
    partNumber: 3,
    title: { id: 'Sapaan untuk Nadia – 3', en: 'Welcoming Nadia – 3' },
    blurb: {
      id: 'Jelang unjuk bakat Hari ke-5 di {school}, Nadia bimbang apakah ia cukup berani tampil di depan angkatan.',
      en: 'Before Day 5 showcase at {school}, Nadia wonders whether she has the courage to step onstage.',
    },
    focusCharacterId: 'abby',
    hubZoneId: 'sports_annex',
    inkKnotName: 'nadia_adapt_3',
    prefetchBackgrounds: ['debate_hall', 'sports_field'],
    prefetchCharacters: ['abby', 'jamie'],
    unlockConditions: { requiredInkVars: { nadia_part: 3 } },
    priority: 92,
  },

  // ======================== ARC 2: ANTI-PERPELONCOAN RAFI (PERMENDIKDASMEN 12/2026 & TPPK) ========================
  {
    id: 'rafi_1',
    arcId: 'rafi',
    partNumber: 1,
    title: { id: 'Bela Rafi dari Ospek – 1', en: 'Stand Up for Rafi – 1' },
    blurb: {
      id: 'Di lorong {school}, Kak Dito diam-diam memaksa Rafi membawa atribut kardus aneh & mengejeknya. Langgar Permendikdasmen 12/2026!',
      en: 'In the {school} hallway, an older student secretly demands absurd props from Rafi and mocks him — violating Friendly MPLS rules!',
    },
    focusCharacterId: 'connor',
    hubZoneId: 'main_wing',
    inkKnotName: 'rafi_safe_1',
    prefetchBackgrounds: ['hallway_crowded', 'staffroom'],
    prefetchCharacters: ['connor', 'rahul', 'anais'],
    unlockConditions: { requiredInkVars: { rafi_part: 1 } },
    priority: 98,
  },
  {
    id: 'rafi_2',
    arcId: 'rafi',
    partNumber: 2,
    title: { id: 'Bela Rafi dari Ospek – 2', en: 'Stand Up for Rafi – 2' },
    blurb: {
      id: 'Rafi cemas karena foto atribut anehnya diancam disebar ke grup angkatan. Saatnya kenal peran TPPK & Bu Ratna!',
      en: 'Rafi worries his awkward photo will be posted in the batch chat. Time to learn how school TPPK & Bu Ratna protect students!',
    },
    focusCharacterId: 'connor',
    hubZoneId: 'main_wing',
    inkKnotName: 'rafi_safe_2',
    prefetchBackgrounds: ['hallway_empty', 'staffroom'],
    prefetchCharacters: ['connor', 'julia', 'jamie'],
    unlockConditions: { requiredInkVars: { rafi_part: 2 } },
    priority: 90,
  },
  {
    id: 'rafi_3',
    arcId: 'rafi',
    partNumber: 3,
    title: { id: 'Bela Rafi dari Ospek – 3', en: 'Stand Up for Rafi – 3' },
    blurb: {
      id: 'Berkat keberanian melapor aman ke TPPK, Rafi kembali percaya diri dan ingin ikut berkontribusi di MPLS Ramah.',
      en: 'After safe TPPK intervention, Rafi regains confidence and wants to shine in Friendly MPLS.',
    },
    focusCharacterId: 'connor',
    hubZoneId: 'sports_annex',
    inkKnotName: 'rafi_safe_3',
    prefetchBackgrounds: ['sports_field', 'school_exterior'],
    prefetchCharacters: ['connor', 'steven', 'julia'],
    unlockConditions: { requiredInkVars: { rafi_part: 3 } },
    priority: 88,
  },

  // ======================== ARC 3: EKSPLORASI POTENSI ZAHRA (8 DIMENSI PROFIL LULUSAN) ========================
  {
    id: 'zahra_1',
    arcId: 'zahra',
    partNumber: 1,
    title: { id: 'Misi Bakat Zahra – 1', en: 'Zahra’s Talent Quest – 1' },
    blurb: {
      id: 'Zahra mengajakmu mengeksplorasi {track} dan merancang ide seru untuk pentas MPLS Ramah di {school}.',
      en: 'Zahra invites you to explore {track} and brainstorm a joyful Friendly MPLS showcase idea at {school}.',
    },
    focusCharacterId: 'zoe',
    hubZoneId: 'sports_annex',
    inkKnotName: 'zahra_talent_1',
    prefetchBackgrounds: ['debate_hall', 'classroom_students'],
    prefetchCharacters: ['zoe', 'grace'],
    unlockConditions: { requiredInkVars: { zahra_part: 1 } },
    priority: 86,
  },
  {
    id: 'zahra_2',
    arcId: 'zahra',
    partNumber: 2,
    title: { id: 'Misi Bakat Zahra – 2', en: 'Zahra’s Talent Quest – 2' },
    blurb: {
      id: 'Saat latihan persiapan pentas, terjadi beda pendapat di {gugus} — bagaimana cara kolaborasi dan komunikasi santunmu?',
      en: 'During showcase prep, teammates disagree in {gugus} — how will you model respectful collaboration?',
    },
    focusCharacterId: 'zoe',
    hubZoneId: 'sports_annex',
    inkKnotName: 'zahra_talent_2',
    prefetchBackgrounds: ['debate_hall', 'classroom_empty'],
    prefetchCharacters: ['zoe', 'anandita', 'natalie'],
    unlockConditions: { requiredInkVars: { zahra_part: 2 } },
    priority: 84,
  },
  {
    id: 'zahra_3',
    arcId: 'zahra',
    partNumber: 3,
    title: { id: 'Misi Bakat Zahra – 3', en: 'Zahra’s Talent Quest – 3' },
    blurb: {
      id: 'Gladi bersih unjuk bakat {track} tiba! Kolaborasi gugusmu siap diuji di panggung aula.',
      en: 'Dress rehearsal for {track} arrives! Your squad’s teamwork takes the assembly stage.',
    },
    focusCharacterId: 'zoe',
    hubZoneId: 'sports_annex',
    inkKnotName: 'zahra_talent_3',
    prefetchBackgrounds: ['debate_hall'],
    prefetchCharacters: ['zoe', 'anais', 'natalie'],
    unlockConditions: { requiredInkVars: { zahra_part: 3 } },
    priority: 82,
  },

  // ======================== ARC 4: ETIKA MEDSOS & 7 KAIH RANI ========================
  {
    id: 'rani_1',
    arcId: 'rani',
    partNumber: 1,
    title: { id: 'Jebakan Medsos Rani – 1', en: 'Rani’s Social Media Trap – 1' },
    blurb: {
      id: 'Rani mengantuk berat saat Pagi Ceria karena begadang medsos, dan hendak mengunggah video teman baru tanpa izin.',
      en: 'Rani is exhausted at Pagi Ceria from late-night scrolling and is about to post a classmate’s clip without consent.',
    },
    focusCharacterId: 'anandita',
    hubZoneId: 'central_block',
    inkKnotName: 'rani_digital_1',
    prefetchBackgrounds: ['classroom_students', 'hallway_crowded'],
    prefetchCharacters: ['anandita', 'abby'],
    unlockConditions: { requiredInkVars: { rani_part: 1 } },
    priority: 85,
  },
  {
    id: 'rani_2',
    arcId: 'rani',
    partNumber: 2,
    title: { id: 'Jebakan Medsos Rani – 2', en: 'Rani’s Social Media Trap – 2' },
    blurb: {
      id: 'Komentar pedas di grup angkatan membuat suasana tegang. Bagaimana kamu mengajak Rani bijak bermedia sosial?',
      en: 'Snarky batch-chat comments stir tension. How do you invite Rani toward mindful digital etiquette?',
    },
    focusCharacterId: 'anandita',
    hubZoneId: 'central_block',
    inkKnotName: 'rani_digital_2',
    prefetchBackgrounds: ['hallway_empty', 'classroom_empty'],
    prefetchCharacters: ['anandita', 'anais'],
    unlockConditions: { requiredInkVars: { rani_part: 2 } },
    priority: 80,
  },
  {
    id: 'rani_3',
    arcId: 'rani',
    partNumber: 3,
    title: { id: 'Jebakan Medsos Rani – 3', en: 'Rani’s Social Media Trap – 3' },
    blurb: {
      id: 'Rani mulai menata jam tidur (7 KAIH) dan ingin menggunakan kreativitas kontennya untuk hal positif di {school}.',
      en: 'Rani starts fixing her sleep schedule (7 KAIH) and wants to turn her content creativity into good at {school}.',
    },
    focusCharacterId: 'anandita',
    hubZoneId: 'central_block',
    inkKnotName: 'rani_digital_3',
    prefetchBackgrounds: ['classroom_empty', 'sports_field'],
    prefetchCharacters: ['anandita', 'natalie'],
    unlockConditions: { requiredInkVars: { rani_part: 3 } },
    priority: 78,
  },

  // ======================== ARC 5: DUKUNGAN BAGAS (ANTI-JUDI ONLINE & PERGAULAN AMAN) ========================
  {
    id: 'bagas_1',
    arcId: 'bagas',
    partNumber: 1,
    title: { id: 'Rangkul Bagas – 1', en: 'Reaching Out to Bagas – 1' },
    blurb: {
      id: 'Bagas tampak murung dan menutup diri saat istirahat — sepertinya ia sedang terbujuk ajakan pergaulan berisiko di luar gerbang.',
      en: 'Bagas looks tense and withdrawn during break — risky outside peer pressure seems to be pulling at him.',
    },
    focusCharacterId: 'ethan',
    hubZoneId: 'main_wing',
    inkKnotName: 'bagas_peer_1',
    prefetchBackgrounds: ['school_exterior', 'hallway_empty'],
    prefetchCharacters: ['ethan', 'rahul'],
    unlockConditions: { requiredInkVars: { bagas_part: 1 } },
    priority: 83,
  },
  {
    id: 'bagas_2',
    arcId: 'bagas',
    partNumber: 2,
    title: { id: 'Rangkul Bagas – 2', en: 'Reaching Out to Bagas – 2' },
    blurb: {
      id: 'Bagas diam-diam ditawari tautan game judi online & ajakan bolos. Empatimu dan jalur aman Guru BK bisa menolongnya.',
      en: 'Bagas was quietly offered an online gambling link and a dare to skip school. Your empathy and safe BK support can help.',
    },
    focusCharacterId: 'ethan',
    hubZoneId: 'main_wing',
    inkKnotName: 'bagas_peer_2',
    prefetchBackgrounds: ['hallway_empty', 'staffroom'],
    prefetchCharacters: ['ethan', 'julia'],
    unlockConditions: { requiredInkVars: { bagas_part: 2 } },
    priority: 79,
  },
  {
    id: 'bagas_3',
    arcId: 'bagas',
    partNumber: 3,
    title: { id: 'Rangkul Bagas – 3', en: 'Reaching Out to Bagas – 3' },
    blurb: {
      id: 'Bagas berterima kasih atas persahabatan tulusmu dan mulai menemukan semangat baru bersama {gugus}.',
      en: 'Bagas thanks you for genuine friendship and finds fresh motivation with {gugus}.',
    },
    focusCharacterId: 'ethan',
    hubZoneId: 'main_wing',
    inkKnotName: 'bagas_peer_3',
    prefetchBackgrounds: ['classroom_empty', 'sports_field'],
    prefetchCharacters: ['ethan', 'jamie'],
    unlockConditions: { requiredInkVars: { bagas_part: 3 } },
    priority: 76,
  },
];
