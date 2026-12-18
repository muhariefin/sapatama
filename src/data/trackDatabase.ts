import { Story } from 'inkjs';
import {
  Locale,
  SchoolLevel,
  StudentGender,
  StudentTrackProfile,
  TrackCategory,
  TrackDialogPack,
} from '../types/game';

export const CATEGORY_LABELS: Record<
  TrackCategory,
  { id: string; en: string; color: string }
> = {
  sains_riset: { id: 'Sains & Riset', en: 'Science & Research', color: '#0EA5E9' },
  literasi_bahasa: { id: 'Literasi & Bahasa', en: 'Literacy & Languages', color: '#8B5CF6' },
  organisasi_kepemimpinan: {
    id: 'Kepemimpinan & Organisasi',
    en: 'Leadership & Service',
    color: '#F59E0B',
  },
  olahraga_kebugaran: { id: 'Olahraga & Kebugaran', en: 'Sports & Wellbeing', color: '#22C55E' },
  seni_budaya: { id: 'Seni & Budaya', en: 'Arts & Culture', color: '#EC4899' },
  digital_inovasi: { id: 'Digital & Inovasi', en: 'Digital & Innovation', color: '#14B8A6' },
};

interface LevelMeta {
  gradeId: string;
  gradeEn: string;
  phaseId: string;
  phaseEn: string;
}

const LEVEL_META: Record<SchoolLevel, LevelMeta> = {
  SMP: {
    gradeId: 'Kelas VII',
    gradeEn: 'Grade VII',
    phaseId: 'Fase D • SMP',
    phaseEn: 'Phase D • Junior High',
  },
  SMA: {
    gradeId: 'Kelas X',
    gradeEn: 'Grade X',
    phaseId: 'Fase E • SMA',
    phaseEn: 'Phase E • Senior High',
  },
};

interface RawTrackSpec {
  id: string;
  level: SchoolLevel;
  category: TrackCategory;
  primaryRoomBg: string;
  accentColor: string;
  shortTag: { id: string; en: string };
  idPack: Omit<TrackDialogPack, 'schoolName' | 'gradeLabel' | 'phaseLabel'>;
  enPack: Omit<TrackDialogPack, 'schoolName' | 'gradeLabel' | 'phaseLabel'>;
}

function buildTrack(spec: RawTrackSpec): StudentTrackProfile {
  const lm = LEVEL_META[spec.level];
  return {
    id: spec.id,
    level: spec.level,
    category: spec.category,
    primaryRoomBg: spec.primaryRoomBg,
    accentColor: spec.accentColor,
    shortTag: spec.shortTag,
    content: {
      id: {
        ...spec.idPack,
        schoolName: 'Sapatama',
        gradeLabel: lm.gradeId,
        phaseLabel: lm.phaseId,
      },
      en: {
        ...spec.enPack,
        schoolName: 'Sapatama',
        gradeLabel: lm.gradeEn,
        phaseLabel: lm.phaseEn,
      },
    },
  };
}

export const TRACK_DATABASE: StudentTrackProfile[] = [
  // ======================== SMP (KELAS VII • FASE D) ========================
  buildTrack({
    id: 'smp_sains',
    level: 'SMP',
    category: 'sains_riset',
    primaryRoomBg: 'science_lab',
    accentColor: '#0EA5E9',
    shortTag: { id: 'KIR • Lab IPA • Eksperimen', en: 'Science Club • Discovery' },
    idPack: {
      trackName: 'KIR & Eksplorasi Sains',
      gugusName: 'Gugus Bintang Sains',
      clubShowcase: 'Klub Karya Ilmiah Remaja (KIR) & Observasi Alam',
      nadiaWorryTopic: 'takut salah memakai mikroskop & canggung belum kenal teman sekelas baru dari SD lain',
      nadiaSharedActivity: 'merakit alat uji penjernihan air sederhana berdua di meja lab',
      zahraExploreIdea: 'membuat pojok eksperimen sains ramah lingkungan di hari terakhir MPLS',
      zahraShowcaseRole: 'demonstrasi percobaan gunung api baking soda & filtrasi air bersih',
      raniViralTemption: 'merekam eksperimen gagal teman baru lalu mengunggahnya sebagai bahan tawaan',
      bagasPositiveAnchor: 'rasa penasaran merakit model tata surya dan ikut jelajah alam sekolah',
      day2Activity: 'eksperimen kandungan gizi bekal sehat & cek porsi buah-sayur',
      day5ShowcaseTitle: 'Pameran Mini Eksperimen Sains Ramah',
      signatureGrowthFocus: 'Rasa ingin tahu ilmiah, berani bertanya, & kolaborasi aman di laboratorium',
    },
    enPack: {
      trackName: 'Youth Science & Discovery',
      gugusName: 'Science Discovery Squad',
      clubShowcase: 'Youth Science Club (KIR) & Nature Lab',
      nadiaWorryTopic: 'feeling nervous around new lab tools and knowing nobody from her old primary school',
      nadiaSharedActivity: 'building a simple clean-water filter model together at the lab table',
      zahraExploreIdea: 'hosting a joyful eco-science demo corner for the final MPLS showcase',
      zahraShowcaseRole: 'a hands-on water filtration and safe chemistry showcase',
      raniViralTemption: 'filming a classmate’s clumsy lab spill to post as a laughing-stock clip',
      bagasPositiveAnchor: 'his curiosity for hands-on models and outdoor nature observation',
      day2Activity: 'testing balanced nutrition in healthy packed lunches together',
      day5ShowcaseTitle: 'Friendly Mini Science Discovery Expo',
      signatureGrowthFocus: 'Scientific curiosity, asking bold questions, and safe lab teamwork',
    },
  }),
  buildTrack({
    id: 'smp_literasi',
    level: 'SMP',
    category: 'literasi_bahasa',
    primaryRoomBg: 'classroom_students',
    accentColor: '#8B5CF6',
    shortTag: { id: 'Mading • Cerpen • Public Speaking', en: 'School Mag • Storytelling' },
    idPack: {
      trackName: 'Literasi, Jurnalistik & Bahasa',
      gugusName: 'Gugus Lentera Kata',
      clubShowcase: 'Klub Mading, Jurnalistik Remaja & Storytelling',
      nadiaWorryTopic: 'gugup saat diminta memperkenalkan diri di depan teman-teman SMP yang baru',
      nadiaSharedActivity: 'menulis kartu perkenalan 5S dan wawancara ringan bareng teman sebangku',
      zahraExploreIdea: 'menerbitkan edisi perdana Mading MPLS Ramah buatan murid kelas VII',
      zahraShowcaseRole: 'pembacaan puisi kolaboratif dan pameran mading anti-perundungan',
      raniViralTemption: 'membuat judul gosip sensasional tentang teman baru demi ramai di grup angkatan',
      bagasPositiveAnchor: 'bakat menulis komik strip pendek dan cerita petualangan sekolah',
      day2Activity: 'menulis jurnal refleksi 7 Kebiasaan Anak Indonesia Hebat dan resep bekal sehat',
      day5ShowcaseTitle: 'Pameran Mading & Panggung Cerita Hari Baru',
      signatureGrowthFocus: 'Komunikasi santun 5 register bahasa, empati bercerita, & anti-hoaks',
    },
    enPack: {
      trackName: 'Literacy, Journalism & Speech',
      gugusName: 'Storytellers Squad',
      clubShowcase: 'School Wall Magazine, Youth Journalism & Storytelling',
      nadiaWorryTopic: 'stage fright introducing herself to unfamiliar Grade VII classmates',
      nadiaSharedActivity: 'crafting 5S welcome cards and friendly pair interviews together',
      zahraExploreIdea: 'publishing the very first student-made Friendly MPLS wall magazine',
      zahraShowcaseRole: 'a collaborative spoken-word piece and anti-bullying wall display',
      raniViralTemption: 'writing a clickbait gossip caption about a classmate for laughs',
      bagasPositiveAnchor: 'his quiet talent for drawing short comic strips and stories',
      day2Activity: 'journaling the 7 Great Habits and swapping favourite healthy meal ideas',
      day5ShowcaseTitle: 'New Day Stories & Wall Magazine Showcase',
      signatureGrowthFocus: 'Kind 5-register communication, empathetic writing, and verifying facts',
    },
  }),
  buildTrack({
    id: 'smp_pramuka',
    level: 'SMP',
    category: 'organisasi_kepemimpinan',
    primaryRoomBg: 'sports_field',
    accentColor: '#F59E0B',
    shortTag: { id: 'Pramuka • PMR • Gotong Royong', en: 'Scouts • Red Cross • Teamwork' },
    idPack: {
      trackName: 'Pramuka, PMR & Kepemimpinan',
      gugusName: 'Gugus Tunas Tangguh',
      clubShowcase: 'Pramuka Penggalang, Palang Merah Remaja (PMR) & Kepedulian Sosial',
      nadiaWorryTopic: 'khawatir tidak kuat kegiatan lapangan karena terbiasa pendiam di SD',
      nadiaSharedActivity: 'latihan sandi persahabatan dan simulasi P3K ringan yang menyenangkan',
      zahraExploreIdea: 'merancang permainan kerja sama tanpa hukuman fisik saat jelajah lingkungan sekolah',
      zahraShowcaseRole: 'yel-yel persahabatan 5S dan simulasi pertolongan pertama ramah',
      raniViralTemption: 'mengejek teman baru yang salah baris lalu menyebarkannya ke status medsos',
      bagasPositiveAnchor: 'semangat kepemimpinan gotong royong dan menolong teman di regu',
      day2Activity: 'senam Pagi Ceria bersama dan berbagi bekal sehat di halaman sekolah',
      day5ShowcaseTitle: 'Aksi Yel-Yel Persahabatan & Simulasi Peduli Sesama',
      signatureGrowthFocus: 'Kepemimpinan tanpa senioritas toksik, gotong royong, & kepedulian sosial',
    },
    enPack: {
      trackName: 'Scouts, Youth Red Cross & Leadership',
      gugusName: 'Resilient Scouts Squad',
      clubShowcase: 'Scouts, Youth Red Cross (PMR) & Community Care',
      nadiaWorryTopic: 'worrying outdoor activities might feel intimidating as a quiet newcomer',
      nadiaSharedActivity: 'playing cooperative friendship codes and gentle first-aid teamwork',
      zahraExploreIdea: 'designing a zero-punishment team scavenger hunt across campus',
      zahraShowcaseRole: 'an inclusive 5S cheer and friendly peer first-aid demo',
      raniViralTemption: 'mocking a classmate who missed a step and posting it on social stories',
      bagasPositiveAnchor: 'his dependable spirit helping teammates organize gear',
      day2Activity: 'morning Pagi Ceria stretches and sharing nutritious snacks outdoors',
      day5ShowcaseTitle: 'Friendship Cheer & Community Care Showcase',
      signatureGrowthFocus: 'Zero-hazing leadership, teamwork, and caring citizenship',
    },
  }),
  buildTrack({
    id: 'smp_olahraga',
    level: 'SMP',
    category: 'olahraga_kebugaran',
    primaryRoomBg: 'sports_field',
    accentColor: '#22C55E',
    shortTag: { id: 'Futsal • Basket • Sportivitas', en: 'Team Sports • Fair Play' },
    idPack: {
      trackName: 'Olahraga & Kebugaran Remaja',
      gugusName: 'Gugus Ceria Bugar',
      clubShowcase: 'Klub Futsal, Basket, Bulu Tangkis & Senam Pagi Ceria',
      nadiaWorryTopic: 'minder karena belum mahir bermain bola dan takut ditertawakan saat pemanasan',
      nadiaSharedActivity: 'latihan operan bola berpasangan santai dengan aturan saling menyemangati',
      zahraExploreIdea: 'menggelar estafet kebugaran inklusif yang bisa diikuti semua kemampuan fisik',
      zahraShowcaseRole: 'koreografi Senam Anak Indonesia Hebat dan permainan tim sportif',
      raniViralTemption: 'merekam teman yang terjatuh saat estafet lalu memberi stiker mengejek di TikTok',
      bagasPositiveAnchor: 'energi besar di lapangan dan tekad membangun kebiasaan olahraga rutin',
      day2Activity: 'peregangan Pagi Ceria, hidrasi air putih, dan sarapan bergizi sebelum gerak',
      day5ShowcaseTitle: 'Festival Kebugaran & Estafet Sportif MPLS',
      signatureGrowthFocus: 'Sportivitas inklusif, 7 KAIH Berolahraga & Makan Sehat, tanpa ejekan fisik',
    },
    enPack: {
      trackName: 'Youth Sports & Active Living',
      gugusName: 'Active Joy Squad',
      clubShowcase: 'Futsal, Basketball, Badminton & Pagi Ceria Fitness',
      nadiaWorryTopic: 'feeling self-conscious about sports skills and fearing laughter during warmups',
      nadiaSharedActivity: 'relaxed pair passing drills with an encouraging-only rule',
      zahraExploreIdea: 'organizing an inclusive fitness relay everyone can enjoy together',
      zahraShowcaseRole: 'the Great Indonesian Children morning exercise showcase',
      raniViralTemption: 'filming a classmate tripping in the relay to add mocking stickers online',
      bagasPositiveAnchor: 'his bright athletic energy and commitment to daily exercise',
      day2Activity: 'Pagi Ceria stretches, drinking water, and healthy energy snacks',
      day5ShowcaseTitle: 'Inclusive Fair-Play Fitness Festival',
      signatureGrowthFocus: 'Inclusive sportsmanship, healthy exercise habits, and zero body-shaming',
    },
  }),
  buildTrack({
    id: 'smp_seni',
    level: 'SMP',
    category: 'seni_budaya',
    primaryRoomBg: 'debate_hall',
    accentColor: '#EC4899',
    shortTag: { id: 'Musik • Tari • Teater Nusantara', en: 'Music • Dance • Culture' },
    idPack: {
      trackName: 'Seni, Musik & Budaya Nusantara',
      gugusName: 'Gugus Harmoni Nusantara',
      clubShowcase: 'Paduan Suara, Tari Daerah, Teater & Seni Rupa',
      nadiaWorryTopic: 'malu menunjukkan gambar sketsanya karena takut dianggap kurang bagus',
      nadiaSharedActivity: 'melukis spanduk "Sekolah Rumah Keduaku" bersama teman gugus',
      zahraExploreIdea: 'memadukan lagu "Hari Baru" dengan gerak tari daerah Nusantara di aula',
      zahraShowcaseRole: 'pentas musik akustik, tari kolaboratif, dan galeri poster sekolah aman',
      raniViralTemption: 'menyindir suara nyanyian teman baru di kolom komentar unggahan kelas',
      bagasPositiveAnchor: 'bakat bermain ritme perkusi dan mendekorasi panggung pentas',
      day2Activity: 'bernyanyi Pagi Ceria "Hari Baru" untuk membangun suasana gembira',
      day5ShowcaseTitle: 'Pentas Seni Harmoni & Galeri Sekolah Ramah',
      signatureGrowthFocus: 'Apresiasi kebinekaan budaya, keberanian berekspresi, & empati berkarya',
    },
    enPack: {
      trackName: 'Arts, Music & Nusantara Culture',
      gugusName: 'Nusantara Harmony Squad',
      clubShowcase: 'Choir, Traditional Dance, Theatre & Visual Arts',
      nadiaWorryTopic: 'feeling shy showing her sketchbook drawings to new classmates',
      nadiaSharedActivity: 'co-painting a "School Is My Second Home" welcome banner together',
      zahraExploreIdea: 'blending the "Hari Baru" welcome song with Nusantara dance moves',
      zahraShowcaseRole: 'an acoustic song, group dance, and safe-school poster gallery',
      raniViralTemption: 'leaving snarky comments about a classmate’s singing on a class reel',
      bagasPositiveAnchor: 'his knack for rhythm percussion and stage backdrop design',
      day2Activity: 'singing the cheerful "Hari Baru" anthem together at Pagi Ceria',
      day5ShowcaseTitle: 'Harmony Arts & Friendly School Gallery',
      signatureGrowthFocus: 'Celebrating cultural diversity, creative courage, and respectful feedback',
    },
  }),
  buildTrack({
    id: 'smp_digital',
    level: 'SMP',
    category: 'digital_inovasi',
    primaryRoomBg: 'classroom_students',
    accentColor: '#14B8A6',
    shortTag: { id: 'Koding • Etika Digital • Klub IT', en: 'Coding • Cyber Safety' },
    idPack: {
      trackName: 'Koding, Robotika & Literasi Digital',
      gugusName: 'Gugus Cerdas Digital',
      clubShowcase: 'Klub Koding Remaja, Robotika & Duta Keamanan Siber',
      nadiaWorryTopic: 'merasa tertinggal karena belum pernah belajar koding atau punya laptop sendiri',
      nadiaSharedActivity: 'bermain kartu logika algoritma (*unplugged*) yang seru tanpa perlu laptop',
      zahraExploreIdea: 'merancang poster kampanye anti-cyberbullying dan cek fakta untuk grup kelas',
      zahraShowcaseRole: 'presentasi infografis "Jejak Digital Aman & Anti Judi Online"',
      raniViralTemption: 'membuat meme stiker WhatsApp dari foto candid teman baru tanpa izin',
      bagasPositiveAnchor: 'minat merakit logika game edukatif dan menjauhi tautan judi online',
      day2Activity: 'audit waktu layar harian agar tetap patuh kebiasaan Tidur Cepat (7 KAIH)',
      day5ShowcaseTitle: 'Ekspo Poster & Proyek Cerdas Bermedia Sosial',
      signatureGrowthFocus: 'Etika bermedsos, perlindungan privasi digital, & literasi anti-judi online',
    },
    enPack: {
      trackName: 'Coding, Robotics & Digital Literacy',
      gugusName: 'Smart Digital Squad',
      clubShowcase: 'Youth Coding, Robotics & Cyber Safety Ambassadors',
      nadiaWorryTopic: 'worrying she’s behind because she’s never coded or owned a laptop',
      nadiaSharedActivity: 'playing fun unplugged logic card games together without needing devices',
      zahraExploreIdea: 'creating an anti-cyberbullying & fact-check guide for the batch chat',
      zahraShowcaseRole: 'an infographic talk on "Safe Digital Footprints & Zero Online Gambling"',
      raniViralTemption: 'turning a classmate’s candid photo into a mocking chat sticker without consent',
      bagasPositiveAnchor: 'building clean educational game logic and steering clear of betting links',
      day2Activity: 'reviewing evening screen habits to protect the Sleep Early habit (7 KAIH)',
      day5ShowcaseTitle: 'Smart Digital Citizenship Mini Expo',
      signatureGrowthFocus: 'Digital kindness, privacy respect, and online gambling resilience',
    },
  }),

  // ======================== SMA (KELAS X • FASE E) ========================
  buildTrack({
    id: 'sma_riset',
    level: 'SMA',
    category: 'sains_riset',
    primaryRoomBg: 'science_lab',
    accentColor: '#0EA5E9',
    shortTag: { id: 'Olimpiade • STEM • Karya Ilmiah', en: 'Olympiad • STEM Research' },
    idPack: {
      trackName: 'Olimpiade, Riset & STEM',
      gugusName: 'Gugus Eksplorasi Riset',
      clubShowcase: 'Klub Olimpiade Sains, Karya Ilmiah Remaja & STEM SMA',
      nadiaWorryTopic: 'cemas kalah saing di kelas X karena melihat teman-teman baru tampak sangat pintar',
      nadiaSharedActivity: 'memetakan gaya belajar dan menyusun rencana riset mini berdua secara santai',
      zahraExploreIdea: 'mengajukan proyek riset kualitas udara dan penghijauan kampus sejak MPLS',
      zahraShowcaseRole: 'presentasi purwarupa riset remaja berkelanjutan di aula sekolah',
      raniViralTemption: 'menyindir skor kuis orientasi teman sekelas lewat unggahan story anonim',
      bagasPositiveAnchor: 'keinginannya memperbaiki prestasi akademik menuju impian kuliah teknik',
      day2Activity: 'mengukur ritme fokus belajar & pentingnya tidur cukup + gizi seimbang',
      day5ShowcaseTitle: 'Sidang Mini Gagasan Riset & Inovasi Kelas X',
      signatureGrowthFocus: 'Penalaran kritis, kolaborasi riset sehat tanpa persaingan toksik, & integritas',
    },
    enPack: {
      trackName: 'Olympiad, Research & STEM',
      gugusName: 'STEM Explorers Cohort',
      clubShowcase: 'Science Olympiad, Youth Research & STEM Society',
      nadiaWorryTopic: 'feeling overwhelmed by Grade X academic pace and comparing herself to peers',
      nadiaSharedActivity: 'mapping learning strengths and sketching a friendly mini research idea',
      zahraExploreIdea: 'proposing a student campus air-quality and greening project during MPLS',
      zahraShowcaseRole: 'presenting a sustainability research prototype at the assembly hall',
      raniViralTemption: 'posting a sarcastic anonymous story mocking a peer’s quiz score',
      bagasPositiveAnchor: 'his goal of building solid study habits toward engineering college',
      day2Activity: 'exploring how sleep and balanced meals directly fuel focus and memory',
      day5ShowcaseTitle: 'Grade X Youth Research & Innovation Pitch',
      signatureGrowthFocus: 'Critical reasoning, healthy non-toxic collaboration, and academic integrity',
    },
  }),
  buildTrack({
    id: 'sma_debat',
    level: 'SMA',
    category: 'literasi_bahasa',
    primaryRoomBg: 'debate_hall',
    accentColor: '#8B5CF6',
    shortTag: { id: 'Debat • English Club • Diplomasi', en: 'Debate • English • Diplomacy' },
    idPack: {
      trackName: 'Debat, English Club & Diplomasi',
      gugusName: 'Gugus Orator Santun',
      clubShowcase: 'Klub Debat Indonesia/Inggris, MUN & Jurnalistik SMA',
      nadiaWorryTopic: 'takut berbicara dengan logat daerahnya saat diskusi kelas X',
      nadiaSharedActivity: 'berlatih menyampaikan pendapat 1 menit dengan suasana saling menghargai',
      zahraExploreIdea: 'mengadakan forum debat persahabatan bertema "Etika Media Sosial Remaja"',
      zahraShowcaseRole: 'ekshibisi debat santun dan orasi pelajar ramah tanpa menjatuhkan lawan',
      raniViralTemption: 'memotong klip debat teman lalu memelintir konteksnya agar viral di medsos',
      bagasPositiveAnchor: 'ketertarikannya belajar berbicara di depan umum secara percaya diri',
      day2Activity: 'diskusi santai 5 Register Bahasa Martin Joos antara ruang kelas, guru, dan teman',
      day5ShowcaseTitle: 'Forum Orasi & Debat Persahabatan MPLS Ramah',
      signatureGrowthFocus: 'Komunikasi berargumen logis, ketepatan 5 register bahasa, & hormati perbedaan',
    },
    enPack: {
      trackName: 'Debate, English Club & Diplomacy',
      gugusName: 'Civic Orators Cohort',
      clubShowcase: 'Debate Society, English Club & Model UN',
      nadiaWorryTopic: 'feeling self-conscious about her accent when speaking up in Grade X',
      nadiaSharedActivity: 'practicing supportive one-minute talks in a safe pair circle',
      zahraExploreIdea: 'hosting a friendly showcase debate on "Teen Digital Ethics"',
      zahraShowcaseRole: 'a respectful exhibition debate and friendly student speech',
      raniViralTemption: 'clipping a peer’s debate remark out of context to stir drama online',
      bagasPositiveAnchor: 'building calm public-speaking confidence instead of shrinking away',
      day2Activity: 'practicing Martin Joos’s 5 registers across teachers, forums, and friends',
      day5ShowcaseTitle: 'Friendly MPLS Oratory & Civic Debate Forum',
      signatureGrowthFocus: 'Evidence-based dialogue, register agility, and respectful disagreement',
    },
  }),
  buildTrack({
    id: 'sma_osis',
    level: 'SMA',
    category: 'organisasi_kepemimpinan',
    primaryRoomBg: 'classroom_empty',
    accentColor: '#F59E0B',
    shortTag: { id: 'OSIS • MPK • Kepemimpinan Ramah', en: 'Student Council • Civic Lead' },
    idPack: {
      trackName: 'OSIS, MPK & Organisasi Siswa',
      gugusName: 'Gugus Pelopor Ramah',
      clubShowcase: 'Calon Pengurus OSIS/MPK & Duta Sekolah Ramah Anak',
      nadiaWorryTopic: 'ragu ikut organisasi karena mendengar cerita lama tentang senioritas yang keras',
      nadiaSharedActivity: 'mengenal langsung budaya kepemimpinan suportif OSIS sesuai Permendikdasmen 12/2026',
      zahraExploreIdea: 'mengusulkan kotak aspirasi aman dan program kakak asuh ramah bagi kelas X',
      zahraShowcaseRole: 'presentasi deklarasi program kerja pelajar anti-perundungan & anti-pungutan',
      raniViralTemption: 'ikut menyebarkan rumor senioritas lewat akun menfess sekolah tanpa verifikasi',
      bagasPositiveAnchor: 'keinginannya aktif mengurus kegiatan positif sekolah daripada nongkrong bebas',
      day2Activity: 'simulasi musyawarah mufakat kelas X dan kolaborasi dengan TPPK sekolah',
      day5ShowcaseTitle: 'Deklarasi Kepemimpinan Pelajar Inklusif & Aman',
      signatureGrowthFocus: 'Kewargaan aktif, kepemimpinan bebas kekerasan, & keberanian menjaga integritas',
    },
    enPack: {
      trackName: 'Student Council (OSIS/MPK) & Leadership',
      gugusName: 'Friendly Pioneers Cohort',
      clubShowcase: 'Student Council (OSIS/MPK) & Safe-School Ambassadors',
      nadiaWorryTopic: 'hesitating to join clubs after hearing old rumours of harsh seniority',
      nadiaSharedActivity: 'experiencing supportive student leadership under Permendikdasmen 12/2026',
      zahraExploreIdea: 'proposing an anonymous kindness feedback box and peer buddy system',
      zahraShowcaseRole: 'presenting a zero-bullying, zero-fee student initiative charter',
      raniViralTemption: 'reposting unverified seniority drama on a school confession page',
      bagasPositiveAnchor: 'channeling his social energy into meaningful student events',
      day2Activity: 'practicing consensus class meetings and learning how TPPK protects students',
      day5ShowcaseTitle: 'Inclusive Student Leadership Charter Showcase',
      signatureGrowthFocus: 'Active citizenship, violence-free leadership, and ethical courage',
    },
  }),
  buildTrack({
    id: 'sma_olahraga',
    level: 'SMA',
    category: 'olahraga_kebugaran',
    primaryRoomBg: 'sports_field',
    accentColor: '#22C55E',
    shortTag: { id: 'Atletik • Paskibra • Tim Olahraga', en: 'Athletics • Honor Guard' },
    idPack: {
      trackName: 'Atletik, Tim Olahraga & Paskibra',
      gugusName: 'Gugus Tangguh Sportif',
      clubShowcase: 'Tim Basket/Futsal SMA, Atletik & Paskibra Tanpa Kekerasan',
      nadiaWorryTopic: 'takut latihan fisik Paskibra atau tim olahraga memakai bentakan & hukuman berlebihan',
      nadiaSharedActivity: 'mengikuti latihan baris-berbaris dan kebugaran berbasis disiplin positif bersama pembina',
      zahraExploreIdea: 'membuat sesi peregangan Pagi Ceria dan edukasi pencegahan cedera remaja',
      zahraShowcaseRole: 'demonstrasi formasi disiplin positif & pertandingan persahabatan kelas X',
      raniViralTemption: 'mengomentari fisik teman seangkatan saat olahraga di grup chat kelas',
      bagasPositiveAnchor: 'tekad melatih stamina dan menjauhi rokok/vape demi masuk tim inti sekolah',
      day2Activity: 'tantangan hidrasi, gizi seimbang atlet remaja, dan tidur cukup 8 jam (7 KAIH)',
      day5ShowcaseTitle: 'Ekshibisi Disiplin Positif & Pertandingan Persahabatan',
      signatureGrowthFocus: 'Disiplin tegas tanpa kekerasan fisik/verbal, kesehatan jasmani, & anti-NAPZA',
    },
    enPack: {
      trackName: 'Athletics, Varsity Sports & Paskibra',
      gugusName: 'Fair-Play Athletics Cohort',
      clubShowcase: 'Varsity Teams, Track & Violence-Free Honor Guard (Paskibra)',
      nadiaWorryTopic: 'fearing sports or drill practice might involve shouting or harsh punishments',
      nadiaSharedActivity: 'trying positive-discipline drills and light conditioning led by teachers',
      zahraExploreIdea: 'leading an energetic Pagi Ceria warmup and teen injury-prevention demo',
      zahraShowcaseRole: 'a positive-discipline formation demo and friendly Grade X match',
      raniViralTemption: 'making body-shaming jokes in the class chat after morning exercise',
      bagasPositiveAnchor: 'staying smoke/vape-free and training steadily to make the school team',
      day2Activity: 'hydration challenge, balanced nutrition, and 8-hour sleep pledge (7 KAIH)',
      day5ShowcaseTitle: 'Positive Discipline & Friendly Sports Exhibition',
      signatureGrowthFocus: 'Respectful discipline without hazing, physical health, and substance-free living',
    },
  }),
  buildTrack({
    id: 'sma_kreatif',
    level: 'SMA',
    category: 'seni_budaya',
    primaryRoomBg: 'debate_hall',
    accentColor: '#EC4899',
    shortTag: { id: 'Desain • Film Pendek • Seni', en: 'Design • Short Film • Arts' },
    idPack: {
      trackName: 'Desain, Film Pendek & Seni Pertunjukan',
      gugusName: 'Gugus Kreasi Muda',
      clubShowcase: 'Sinematografi, Desain Grafis, Band Sekolah & Teater SMA',
      nadiaWorryTopic: 'khawatir karyanya belum sekeren portofolio teman-teman SMA lain',
      nadiaSharedActivity: 'membuat papan cerita (*storyboard*) film pendek 1 menit bertema "Hari Pertamaku"',
      zahraExploreIdea: 'menggarap video dokumenter positif MPLS Ramah dengan izin setiap peserta',
      zahraShowcaseRole: 'pemutaran film pendek dokumenter MPLS Ramah & akustik angkatan',
      raniViralTemption: 'mengedit video *prank* terhadap murid baru tanpa persetujuan demi naik *views*',
      bagasPositiveAnchor: 'ketertarikannya pada sinematografi dan penyuntingan audio-visual',
      day2Activity: 'belajar hak cipta, izin perekaman (*consent*), dan kreasi positif di medsos',
      day5ShowcaseTitle: 'Pemutaran Film Pendek & Pentas Kreasi Kelas X',
      signatureGrowthFocus: 'Kreativitas berintegritas, hormati persetujuan privasi, & kolaborasi artistik',
    },
    enPack: {
      trackName: 'Design, Short Film & Performing Arts',
      gugusName: 'Creative Studio Cohort',
      clubShowcase: 'Filmmaking, Graphic Design, School Band & Theatre',
      nadiaWorryTopic: 'worrying her creative work won’t measure up to other Grade X portfolios',
      nadiaSharedActivity: 'storyboarding a warm one-minute "My First Day" short film together',
      zahraExploreIdea: 'producing a consent-based Friendly MPLS mini documentary',
      zahraShowcaseRole: 'screening the Friendly MPLS mini film and acoustic set',
      raniViralTemption: 'editing a non-consensual prank clip on a newcomer to chase views',
      bagasPositiveAnchor: 'his genuine passion for camera framing and audio-video editing',
      day2Activity: 'practicing copyright respect, filming consent, and positive digital storytelling',
      day5ShowcaseTitle: 'Grade X Short-Film Screening & Creative Stage',
      signatureGrowthFocus: 'Ethical creativity, filming consent, and collaborative artistic expression',
    },
  }),
  buildTrack({
    id: 'sma_kewirausahaan',
    level: 'SMA',
    category: 'digital_inovasi',
    primaryRoomBg: 'classroom_students',
    accentColor: '#14B8A6',
    shortTag: { id: 'Inovasi AI • Finansial • Sosial', en: 'Digital Innovation • Finance' },
    idPack: {
      trackName: 'Inovasi Digital, AI & Kewirausahaan',
      gugusName: 'Gugus Inovator Muda',
      clubShowcase: 'Klub IT & AI Etis, Literasi Finansial & Kewirausahaan Sosial',
      nadiaWorryTopic: 'bingung menentukan arah minat masa depan di kelas X karena pilihan begitu luas',
      nadiaSharedActivity: 'merancang ide proyek sosial sederhana yang membantu kantin sehat sekolah',
      zahraExploreIdea: 'membuat kampanye literasi finansial remaja: bedakan investasi sehat vs judi online/pinjol',
      zahraShowcaseRole: 'presentasi prototipe aplikasi jadwal 7 KAIH & kampanye anti-judi online',
      raniViralTemption: 'tergiur mempromosikan tautan situs slot/judi online berkedok *endorse* di akun pribadinya',
      bagasPositiveAnchor: 'keinginan belajar mengelola uang saku dan membangun usaha kreatif jujur',
      day2Activity: 'bedah kasus bahaya judi online, pinjaman ilegal, & etika penggunaan AI belajar',
      day5ShowcaseTitle: 'Pameran Inovasi Remaja & Literasi Finansial Aman',
      signatureGrowthFocus: 'Kemandirian finansial, kewaspadaan anti-judi online, & inovasi digital beretika',
    },
    enPack: {
      trackName: 'Digital Innovation, AI & Youth Enterprise',
      gugusName: 'Young Innovators Cohort',
      clubShowcase: 'Ethical AI & Tech, Financial Literacy & Social Enterprise',
      nadiaWorryTopic: 'feeling unsure about future Grade X pathways with so many choices ahead',
      nadiaSharedActivity: 'sketching a simple student project supporting the healthy school canteen',
      zahraExploreIdea: 'launching a teen financial literacy booth exposing online gambling traps',
      zahraShowcaseRole: 'pitching a 7-Habits planner prototype and anti-gambling awareness campaign',
      raniViralTemption: 'being tempted by a disguised gambling promo offer on her social account',
      bagasPositiveAnchor: 'learning smart pocket-money budgeting and honest creative projects',
      day2Activity: 'unpacking online gambling myths, scam links, and ethical AI study habits',
      day5ShowcaseTitle: 'Youth Social Innovation & Smart Finance Showcase',
      signatureGrowthFocus: 'Financial smarts, zero online gambling, and ethical digital innovation',
    },
  }),
];

export const DEFAULT_TRACK_ID = 'smp_sains';

export function getTrackProfile(id?: string): StudentTrackProfile {
  return (
    TRACK_DATABASE.find((t) => t.id === id) ??
    TRACK_DATABASE.find((t) => t.id === DEFAULT_TRACK_ID) ??
    TRACK_DATABASE[0]
  );
}

export function getTracksByLevel(level: SchoolLevel): StudentTrackProfile[] {
  return TRACK_DATABASE.filter((t) => t.level === level);
}

export function resolveSchoolName(
  profile: StudentTrackProfile,
  locale: Locale,
  customSchoolName?: string
): string {
  const trimmed = customSchoolName?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : profile.content[locale].schoolName;
}

export function injectTrackIntoStory(
  story: Story,
  profile: StudentTrackProfile,
  locale: Locale,
  gender: StudentGender = 'male',
  customSchoolName?: string
): void {
  const c = profile.content[locale];
  const effectiveSchool = resolveSchoolName(profile, locale, customSchoolName);

  const playerVars: Record<string, string> =
    locale === 'id'
      ? gender === 'male'
        ? {
            student_gender: 'male',
            s_role: 'Siswa Baru',
            s_call: 'kamu',
            s_pronoun: 'teman baru',
          }
        : {
            student_gender: 'female',
            s_role: 'Siswi Baru',
            s_call: 'kamu',
            s_pronoun: 'teman baru',
          }
      : gender === 'male'
        ? {
            student_gender: 'male',
            s_role: 'New Student (Boy)',
            s_call: 'you',
            s_pronoun: 'new classmate',
          }
        : {
            student_gender: 'female',
            s_role: 'New Student (Girl)',
            s_call: 'you',
            s_pronoun: 'new classmate',
          };

  const vars: Record<string, string> = {
    ...playerVars,
    school_level: profile.level,
    track_id: profile.id,
    track_category: profile.category,
    track_name: c.trackName,
    school_name: effectiveSchool,
    grade_label: c.gradeLabel,
    phase_label: c.phaseLabel,
    gugus_name: c.gugusName,
    club_showcase: c.clubShowcase,
    nadia_worry: c.nadiaWorryTopic,
    nadia_activity: c.nadiaSharedActivity,
    zahra_idea: c.zahraExploreIdea,
    zahra_role: c.zahraShowcaseRole,
    rani_temptation: c.raniViralTemption,
    bagas_anchor: c.bagasPositiveAnchor,
    day2_activity: c.day2Activity,
    day5_showcase: c.day5ShowcaseTitle,
    growth_focus: c.signatureGrowthFocus,
  };

  for (const [k, v] of Object.entries(vars)) {
    try {
      story.variablesState[k] = v;
    } catch {
      // Ignore undeclared variables safely
    }
  }
}
