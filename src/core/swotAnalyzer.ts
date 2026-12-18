import { Story } from 'inkjs';
import {
  Locale,
  PillarKey,
  SchoolRegion,
  SpeechStyle,
  StudentTrackProfile,
} from '../types/game';
import { DEFAULT_REGION_ID, getRegionProfile } from '../data/regionDatabase';

export interface PillarBreakdown {
  key: PillarKey;
  raw: number;
  score: number; // 0-100
  status: 'excellent' | 'good' | 'improve';
}

export interface SwotReport {
  overallScore: number; // 0-100
  gradeLetter: 'A' | 'A-' | 'B+' | 'B' | 'C+';
  gradeLabel: string;
  dominant: PillarKey;
  lowest: PillarKey;
  pillars: PillarBreakdown[];
  completedArcs: string[];
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

function normalizePillar(raw: number): number {
  // Base starts at 3; typical 5-day MPLS playthrough yields 3..11+
  const clamped = Math.max(0, Math.min(11, raw));
  return Math.round(44 + (clamped / 11) * 56);
}

function getStatus(score: number): 'excellent' | 'good' | 'improve' {
  if (score >= 82) return 'excellent';
  if (score >= 70) return 'good';
  return 'improve';
}

function getGrade(
  score: number,
  locale: Locale
): { letter: SwotReport['gradeLetter']; label: string } {
  if (score >= 90) {
    return {
      letter: 'A',
      label:
        locale === 'id'
          ? 'Pelajar Teladan MPLS Ramah'
          : 'Friendly MPLS Exemplar',
    };
  }
  if (score >= 83) {
    return {
      letter: 'A-',
      label: locale === 'id' ? 'Sangat Hebat & Adaptif' : 'Excellent & Adaptive',
    };
  }
  if (score >= 76) {
    return {
      letter: 'B+',
      label: locale === 'id' ? 'Hebat & Terus Bertumbuh' : 'Great & Growing Fast',
    };
  }
  if (score >= 68) {
    return {
      letter: 'B',
      label: locale === 'id' ? 'Baik (Fondasi Kuat)' : 'Good (Solid Foundation)',
    };
  }
  return {
    letter: 'C+',
    label:
      locale === 'id'
        ? 'Terus Berlatih & Berani Terbuka'
        : 'Developing (Keep Exploring Safely)',
  };
}

const PILLAR_SHORT_NAMES: Record<PillarKey, { id: string; en: string }> = {
  safety: {
    id: 'Budaya Aman & Anti-Kekerasan',
    en: 'Safe School & Anti-Violence',
  },
  habits: {
    id: '7 Kebiasaan Anak Indonesia Hebat (7 KAIH)',
    en: '7 Habits of Great Indonesian Youth (7 KAIH)',
  },
  social: {
    id: 'Budaya 5S, Empati & Komunikasi',
    en: '5S Culture, Empathy & Communication',
  },
  growth: {
    id: 'Potensi Diri, Nalar Kritis & Etika Digital',
    en: 'Self-Growth, Critical Thinking & Digital Ethics',
  },
};

export function generateSwotReport(
  story: Story | null,
  profile: StudentTrackProfile,
  locale: Locale,
  regionId: SchoolRegion = DEFAULT_REGION_ID,
  speechStyle: SpeechStyle = 'formal'
): SwotReport {
  const readNum = (k: string, fallback = 0) => Number(story?.variablesState[k] ?? fallback);
  const readBool = (k: string) => Boolean(story?.variablesState[k]);

  const rawSafety = readNum('score_safety', 3);
  const rawHabits = readNum('score_habits', 3);
  const rawSocial = readNum('score_social', 3);
  const rawGrowth = readNum('score_growth', 3);

  const pillars: PillarBreakdown[] = [
    {
      key: 'safety',
      raw: rawSafety,
      score: normalizePillar(rawSafety),
      status: getStatus(normalizePillar(rawSafety)),
    },
    {
      key: 'habits',
      raw: rawHabits,
      score: normalizePillar(rawHabits),
      status: getStatus(normalizePillar(rawHabits)),
    },
    {
      key: 'social',
      raw: rawSocial,
      score: normalizePillar(rawSocial),
      status: getStatus(normalizePillar(rawSocial)),
    },
    {
      key: 'growth',
      raw: rawGrowth,
      score: normalizePillar(rawGrowth),
      status: getStatus(normalizePillar(rawGrowth)),
    },
  ];

  const sorted = [...pillars].sort((a, b) => b.score - a.score);
  const dominant = sorted[0].key;
  const lowest = sorted[sorted.length - 1].key;

  const completedArcs: string[] = [];
  if (readNum('nadia_part') === 99) completedArcs.push('Nadia');
  if (readNum('rafi_part') === 99) completedArcs.push('Rafi');
  if (readNum('zahra_part') === 99) completedArcs.push('Zahra');
  if (readNum('rani_part') === 99) completedArcs.push('Rani');
  if (readNum('bagas_part') === 99) completedArcs.push('Bagas');

  const avgScore = pillars.reduce((acc, item) => acc + item.score, 0) / pillars.length;
  const arcBonus = Math.min(4, completedArcs.length * 1.5);
  const overallScore = Math.max(52, Math.min(100, Math.round(avgScore + arcBonus)));
  const grade = getGrade(overallScore, locale);

  const flagPledgeReflected = readBool('flag_pledge_reflected');
  const flagWelcomedNadia = readBool('flag_welcomed_nadia');
  const flagStoodForRafi = readBool('flag_stood_for_rafi');
  const flagReportedTppk = readBool('flag_reported_tppk');
  const flagJoinedShowcase = readBool('flag_joined_showcase');
  const flagDigitalWise = readBool('flag_digital_wise');
  const flagHelpedBagas = readBool('flag_helped_bagas');
  const flagRefusedFee = readBool('flag_refused_fee');
  const flag7KaihCommit = readBool('flag_7kaih_commit');
  const flagRegisterWise = readBool('flag_register_wise');
  const flagRejectedHazing = readBool('flag_rejected_hazing');
  const flagJoinedBadHabit = readBool('flag_joined_bad_habit');

  const c = profile.content[locale];
  const reg = getRegionProfile(regionId).content[locale];
  const isId = locale === 'id';

  // --- S: STRENGTHS (Yang Sudah Hebat) ---
  const strengths: string[] = [];
  strengths.push(
    isId
      ? `${PILLAR_SHORT_NAMES[dominant].id} menjadi kekuatan utamamu (skor ${sorted[0].score}/100) selama 5 hari MPLS Ramah di sekolah wilayah ${reg.shortLabel}.`
      : `${PILLAR_SHORT_NAMES[dominant].en} stands out (${sorted[0].score}/100) across your 5-day Friendly MPLS in your ${reg.shortLabel} school.`
  );

  if (flagRejectedHazing || flagReportedTppk || flagStoodForRafi) {
    strengths.push(
      isId
        ? `Berani menolak perpeloncoan & atribut tidak wajar serta sigap memakai alur aman TPPK (Permendikdasmen 12/2026, PPKSP 46/2023, & UU 35/2014).`
        : `Stood firmly against hazing and absurd props while using the confidential TPPK safety channel (Reg. 12/2026, PPKSP 46/2023, & Law 35/2014).`
    );
  }
  if (flagRefusedFee) {
    strengths.push(
      isId
        ? `Cerdas dan kritis menjaga hak murid baru bebas pungutan liar MPLS dengan melapor tenang kepada panitia resmi.`
        : `Alert and courageous in safeguarding zero-fee Friendly MPLS rights by calmly verifying unofficial fees with faculty.`
    );
  }
  if (flag7KaihCommit) {
    strengths.push(
      isId
        ? `Antusias mempraktikkan Gerakan 7 Kebiasaan Anak Indonesia Hebat (bangun pagi, Pagi Ceria, makan bergizi, & tidur cepat) secara konsisten.`
        : `Enthusiastically lived out the 7 Habits of Great Indonesian Youth (early rising, Pagi Ceria, nutritious meals, & early sleep).`
    );
  }
  if (flagRegisterWise) {
    strengths.push(
      isId
        ? `Peka menyesuaikan 5 register bahasa Martin Joos: santun resmi saat melapor ke guru/TPPK, luwes saat diskusi gugus, dan hangat saat mengobrol dengan teman sebaya.`
        : `Adapted smoothly across Martin Joos’s 5 registers: clear formal speech with teachers/TPPK, consultative in squads, and warm with peers.`
    );
  }
  if (flagWelcomedNadia) {
    strengths.push(
      isId
        ? `Menghidupkan Budaya 5S (Senyum, Salam, Sapa, Sopan, Santun) dengan mengajak Nadia beradaptasi bersama di ${c.gugusName}.`
        : `Brought 5S hospitality to life by warmly welcoming Nadia into ${c.gugusName} so no newcomer felt left behind.`
    );
  }
  if (flagDigitalWise) {
    strengths.push(
      isId
        ? `Menjaga etika media sosial dan menolak konten perundungan siber demi melindungi martabat teman seangkatan.`
        : `Upheld respectful social media ethics and refused cyberbullying posts to protect classmates’ dignity.`
    );
  }
  if (flagHelpedBagas) {
    strengths.push(
      isId
        ? `Menjadi sahabat tangguh bagi Bagas untuk menolak ajakan berisiko (judi online/nongkrong bolos) dan menggandeng guru BK.`
        : `Acted as a steady ally for Bagas against risky peer pressure (online gambling/truancy) with caring BK guidance.`
    );
  }
  if (flagJoinedShowcase) {
    strengths.push(
      isId
        ? `Berani mengekspresikan minat & bakat melalui ${c.day5ShowcaseTitle} bersama ${c.clubShowcase}.`
        : `Confidently expressed your talents in ${c.day5ShowcaseTitle} alongside ${c.clubShowcase}.`
    );
  }
  if (flagPledgeReflected && strengths.length < 3) {
    strengths.push(
      isId
        ? `Memaknai Deklarasi MPLS Ramah sejak Hari 1 sebagai kompas aman, berkesadaran, bermakna, dan menggembirakan.`
        : `Anchored your journey in the Day 1 Friendly MPLS Declaration as a mindful, meaningful, and joyful compass.`
    );
  }

  // --- W: WEAKNESSES (Area Bertumbuh) ---
  const weaknesses: string[] = [];
  weaknesses.push(
    isId
      ? `${PILLAR_SHORT_NAMES[lowest].id} mencatat skor paling rendah (${sorted[sorted.length - 1].score}/100) — jadikan fokus latihan utamamu di bulan pertama ${c.gradeLabel}.`
      : `${PILLAR_SHORT_NAMES[lowest].en} scored lowest (${sorted[sorted.length - 1].score}/100) — make it your main growth target during your first month in ${c.gradeLabel}.`
  );

  if (flagJoinedBadHabit) {
    weaknesses.push(
      isId
        ? `Masih sempat tergoda ajakan nongkrong larut atau ikut tantangan tidak resmi di luar aturan MPLS Ramah; latih keberanian berkata "tidak" dengan tenang.`
        : `Felt tempted by unofficial off-campus dares or late-night habits; practise saying "no" calmly and firmly.`
    );
  }
  if (!flagRejectedHazing) {
    weaknesses.push(
      isId
        ? `Saat menghadapi tekanan senior di luar jam sekolah, penting langsung memastikan izin resmi sekolah & melaporkan indikasi perpeloncoan ke TPPK.`
        : `When facing off-campus pressure from seniors, remember to verify official rules and report any hazing signs to TPPK promptly.`
    );
  }
  if (!flagRegisterWise) {
    weaknesses.push(
      isId
        ? `Kesadaran memilih ragam bahasa (register Martin Joos) bisa diasah lagi agar gaya ${speechStyle === 'formal' ? 'formalmu tetap akrab dengan teman baru' : 'kasualmu tetap santun baku saat melapor ke guru & Kepala Sekolah'}.`
        : `Fine-tune your Martin Joos register choices so your ${speechStyle === 'formal' ? 'formal poise stays friendly with peers' : 'casual style stays crisp and polite with teachers and the Principal'}.`
    );
  }
  if (!flag7KaihCommit) {
    weaknesses.push(
      isId
        ? `Ritme 7 KAIH—terutama tidur lebih awal agar tidak mengantuk di kelas dan rutin membawa bekal bergizi—masih perlu dibiasakan harian.`
        : `Daily 7 KAIH rhythms—especially sleeping earlier and keeping up nutritious meals—need steadier routine.`
    );
  }
  if (!flagDigitalWise && weaknesses.length < 3) {
    weaknesses.push(
      isId
        ? `Biasakan jeda "saring sebelum sharing" di grup angkatan dan media sosial agar jejak digitalmu selalu aman dan bebas perundungan siber.`
        : `Build a habit of pausing before posting in class chats so your digital footprint stays kind and cyberbullying-free.`
    );
  }
  if (weaknesses.length < 3) {
    weaknesses.push(
      isId
        ? `Terus luaskan lingkaran pertemanan lintas gugus agar kamu makin percaya diri berkolaborasi dalam 8 Dimensi Profil Lulusan.`
        : `Keep expanding friendships beyond one small circle to strengthen your collaboration across the 8 Graduate Dimensions.`
    );
  }

  // --- O: OPPORTUNITIES (Peluang Berkembang) ---
  const opportunities: string[] = [
    reg.swotOpportunity,
    isId
      ? `Bergabung aktif di ${c.clubShowcase} dan proyek lanjutan dari ${c.day5ShowcaseTitle} akan mengasah ${c.signatureGrowthFocus}.`
      : `Joining ${c.clubShowcase} and extending ${c.day5ShowcaseTitle} will sharpen your ${c.signatureGrowthFocus}.`,
    completedArcs.length > 0
      ? isId
        ? `Persahabatan erat dengan ${completedArcs.join(', ')} bisa menjadi kelompok belajar sehat & penggerak Budaya 5S di ${c.gradeLabel}.`
        : `Close bonds built with ${completedArcs.join(', ')} can become a positive study circle & 5S peer alliance in ${c.gradeLabel}.`
      : isId
        ? `Manfaatkan layanan Guru BK, Pembina Ekskul, dan OSIS ramah sebagai ruang aman konsultasi bakat & rencana belajarmu di ${c.phaseLabel}.`
        : `Use BK counselling, club mentors, and friendly OSIS guides as safe mentors for your talents and study goals in ${c.phaseLabel}.`,
  ];

  // --- T: THREATS (Tantangan Remaja yang Perlu Diwaspadai) ---
  const threats: string[] = [reg.swotThreat];
  if (profile.level === 'SMA') {
    threats.push(
      isId
        ? `Tekanan FOMO, begadang menatap layar hingga lewat tengah malam, dan ajakan aplikasi judi online/pinjol ilegal pada remaja SMA perlu dijaga dengan disiplin 7 KAIH.`
        : `Senior-high pressures like FOMO, past-midnight scrolling, and online gambling/unsafe app lures require steady 7 KAIH boundaries.`
    );
  } else {
    threats.push(
      isId
        ? `Masa transisi SD ke SMP (Fase D) rentan memicu canggung sosial, ejekan candaan berlebihan di grup chat, atau ikut-ikutan agar diterima kelompok.`
        : `Transitioning from elementary to SMP (Phase D) can spark peer awkwardness, careless group-chat teasing, or conforming just to fit in.`
    );
  }
  threats.push(
    isId
      ? `Tradisi senioritas terselubung di luar pengawasan guru maupun misinformasi di media sosial dapat mengikis rasa aman bila siswa memilih diam alih-alih melapor ke TPPK.`
      : `Hidden off-campus seniority rituals or viral misinformation can erode school safety if students stay silent instead of alerting TPPK.`
  );

  return {
    overallScore,
    gradeLetter: grade.letter,
    gradeLabel: grade.label,
    dominant,
    lowest,
    pillars,
    completedArcs,
    strengths: strengths.slice(0, 3),
    weaknesses: weaknesses.slice(0, 3),
    opportunities: opportunities.slice(0, 3),
    threats: threats.slice(0, 3),
  };
}
