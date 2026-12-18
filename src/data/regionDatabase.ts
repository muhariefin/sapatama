import { Story } from 'inkjs';
import { Locale, SchoolRegion, SpeechStyle } from '../types/game';

export interface RegionMplsContent {
  shortLabel: string;
  fullLabel: string;
  tagline: string;
  openingArrival: string;
  campusTourNote: string;
  digitalReality: string;
  healthyFoodContext: string;
  riskContext: string;
  swotOpportunity: string;
  swotThreat: string;
}

export interface RegionProfile {
  id: SchoolRegion;
  accentColor: string;
  content: Record<Locale, RegionMplsContent>;
}

export const DEFAULT_REGION_ID: SchoolRegion = 'kabupaten';

export const REGION_DATABASE: RegionProfile[] = [
  {
    id: '3t',
    accentColor: '#14B8A6',
    content: {
      id: {
        shortLabel: 'Daerah 3T',
        fullLabel: 'Sekolah Daerah 3T (Terdepan, Terluar, Tertinggal)',
        tagline: 'Kebersamaan hangat, alam lokal kaya, sinyal & akses terbatas',
        openingArrival:
          'Pagi berkabut tipis menyambutmu di gerbang sekolah daerah 3T — sebagian teman barumu baru tiba berjalan kaki melintasi bukit atau turun dari perahu penyeberangan dengan senyum antusias.',
        campusTourNote:
          'Di sekolah daerah 3T ini, ruang kelas sederhana, kebun sekolah, dan perpustakaan mini kita rawat bersama dengan semangat gotong royong dan kebersamaan yang sangat erat.',
        digitalReality:
          'meski sinyal internet hanya muncul di titik tertentu halaman sekolah, sebagian kakak kelas mulai membawa gawai dan membuat grup pesan singkat saat turun ke pasar kecamatan',
        healthyFoodContext:
          'bekal pangan lokal segar seperti ubi rebus, ikan laut/sungai, sayur kebun, dan buah lokal dari rumah masing-masing',
        riskContext:
          'beberapa anak muda di dermaga atau warung ujung kampung sering mengajak nongkrong bolos dan mencoba rokok maupun aplikasi game berhadiah uang saat ada sinyal',
        swotOpportunity:
          'Ikatan persaudaraan khas sekolah daerah 3T dan kekayaan alam lokal menjadi modal luar biasa untuk menumbuhkan gotong royong, kemandirian, dan kreativitas tanpa harus bergantung pada gawai.',
        swotThreat:
          'Jarak tempuh sekolah yang jauh serta minimnya akses informasi positif di luar sekolah menuntut kehati-hatian agar tidak mudah terpengaruh ajakan bolos atau pergaulan berisiko.',
      },
      en: {
        shortLabel: '3T Frontier',
        fullLabel: '3T Frontier & Remote School',
        tagline: 'Close-knit warmth, rich nature, limited signal & access',
        openingArrival:
          'Cool morning mist greets you at the frontier 3T school gate — several new classmates just arrived on foot over hillside trails or by morning river boat with bright smiles.',
        campusTourNote:
          'In this 3T school, our modest classrooms, school garden, and community reading corner thrive on shared care and close-knit mutual support.',
        digitalReality:
          'even though mobile signal only reaches one corner of the schoolyard, some older students share group chats whenever they visit the sub-district market',
        healthyFoodContext:
          'fresh local home-packed meals like steamed cassava, river fish, garden greens, and seasonal fruit',
        riskContext:
          'older youths near the roadside stall sometimes tempt newcomers to skip school or try risky betting apps whenever Wi-Fi is available',
        swotOpportunity:
          'Tight-knit 3T community spirit and rich local nature offer a powerful launchpad for teamwork, resilience, and grounded creativity.',
        swotThreat:
          'Long commutes and limited digital literacy support require strong self-awareness against risky peer invitations.',
      },
    },
  },
  {
    id: 'desa',
    accentColor: '#22C55E',
    content: {
      id: {
        shortLabel: 'Desa',
        fullLabel: 'Sekolah Pedesaan',
        tagline: 'Asri, guyub gotong royong, tradisi 5S kuat',
        openingArrival:
          'Udara segar persawahan menyambutmu di gerbang sekolah pedesaan — teman-teman barumu berdatangan mengayuh sepeda atau diantar motor sambil saling melempar senyum ramah.',
        campusTourNote:
          'Lingkungan sekolah desa yang rindang dengan taman toga, mushala bersih, dan lapangan luas adalah rumah kedua kita untuk belajar tenang dan saling menghormati.',
        digitalReality:
          'grup WhatsApp angkatan dan status media sosial sudah aktif digunakan teman-teman desa untuk saling mengenal, sehingga sopan santun digital tetap sangat penting',
        healthyFoodContext:
          'bekal nasi hangat, tempe-tahu, sayur bening bayam, dan buah segar dari kebun desa',
        riskContext:
          'sekelompok tongkrongan di pos ronda atau warkop pinggir sawah kerap mengajak anak baru begadang main game daring dan memasang taruhan receh',
        swotOpportunity:
          'Budaya guyub dan tradisi sopan santun (5S) di sekolah pedesaan mempermudahmu membangun persahabatan tulus dan kontribusi nyata di masyarakat.',
        swotThreat:
          'Rasa sungkan berlebihan dan godaan begadang di tongkrongan sekitar desa bisa mengganggu kebiasaan tidur cepat serta fokus belajar bila tidak dibatasi sejak MPLS.',
      },
      en: {
        shortLabel: 'Rural Village',
        fullLabel: 'Rural Village School',
        tagline: 'Green campus, strong gotong royong & warm 5S culture',
        openingArrival:
          'Fresh morning air from surrounding rice fields greets you at the village school gate as new students roll in on bicycles with warm greetings.',
        campusTourNote:
          'Our shaded rural campus with its herbal garden, prayer room, and wide courtyard is our shared second home built on mutual respect.',
        digitalReality:
          'batch WhatsApp groups and social stories are already buzzing among village peers, making digital kindness just as vital here',
        healthyFoodContext:
          'warm home-cooked rice, tempeh, fresh leafy greens, and local village fruit',
        riskContext:
          'late-night hangout spots by the roadside stall sometimes lure newcomers into staying up late gaming or trying small online bets',
        swotOpportunity:
          'Warm rural solidarity and strong 5S courtesy make it natural to build sincere friendships and community leadership.',
        swotThreat:
          'Peer reluctance to say no and late-night hangouts can erode healthy sleep habits unless boundaries are set early.',
      },
    },
  },
  {
    id: 'kabupaten',
    accentColor: '#0EA5E9',
    content: {
      id: {
        shortLabel: 'Kabupaten',
        fullLabel: 'Sekolah Wilayah Kabupaten (Semi-Urban)',
        tagline: 'Murid beragam lintas kecamatan, fasilitas berkembang',
        openingArrival:
          'Suasana pagi di gerbang sekolah wilayah kabupaten tampak semarak — murid baru datang dari berbagai desa dan kelurahan sekitar membawa latar belakang serta logat yang beragam.',
        campusTourNote:
          'Di sekolah kabupaten ini, kalian datang dari puluhan sekolah asal yang berbeda; keberagaman latar belakang justru menjadikan laboratorium, perpustakaan, dan aula kita semakin hidup.',
        digitalReality:
          'grup WhatsApp gugus, Instagram, dan TikTok sekolah sangat ramai sejak hari pengumuman penerimaan sehingga etika bermedia sosial harus langsung diterapkan',
        healthyFoodContext:
          'bekal gizi seimbang dari rumah dan pilihan jajanan kantin sehat yang bersih tanpa pemanis berlebih',
        riskContext:
          'godaan nongkrong di kafe pinggir jalan raya selepas sekolah serta tautan situs judi online berkedok game sering beredar di grup obrolan remaja',
        swotOpportunity:
          'Keberagaman teman baru dari berbagai kecamatan melatih toleransi, empati lintas latar belakang, dan kolaborasi ekstrakurikuler yang kaya.',
        swotThreat:
          'Terbentuknya kelompok eksklusif berdasarkan asal sekolah lama (geng) dan gesekan komentar di grup chat dapat memicu perundungan bila tidak dicegah bersama.',
      },
      en: {
        shortLabel: 'Regency',
        fullLabel: 'Regency / Semi-Urban School',
        tagline: 'Diverse cross-district students, growing facilities',
        openingArrival:
          'Morning energy buzzes at the regency school gate as incoming students arrive from dozens of neighboring villages and towns with rich diverse backgrounds.',
        campusTourNote:
          'Because classmates come from many different previous schools, our labs, library, and hall thrive when everyone welcomes differences with respect.',
        digitalReality:
          'group chats, Instagram, and TikTok feeds have been buzzing since admissions day, making mindful digital citizenship essential from day one',
        healthyFoodContext:
          'balanced home-packed lunches and clean, nutritious school canteen choices',
        riskContext:
          'after-school hangouts along the main road and disguised online betting links circulating in teen chats pose real temptations',
        swotOpportunity:
          'Meeting peers from across the regency builds genuine empathy, inclusion, and lively club collaboration.',
        swotThreat:
          'Cliques formed by former school origin and careless group-chat jokes can turn into exclusion without active 5S inclusion.',
      },
    },
  },
  {
    id: 'kota_kecil',
    accentColor: '#8B5CF6',
    content: {
      id: {
        shortLabel: 'Kota Kecil',
        fullLabel: 'Sekolah Kota Kecil',
        tagline: 'Komunitas akrab, kegiatan OSIS & ekskul aktif',
        openingArrival:
          'Pagi yang tertib dan hangat menyambutmu di sekolah kota kecil — pohon trembesi menaungi gerbang sementara guru dan pengurus OSIS menyapa setiap murid baru dengan budaya 5S.',
        campusTourNote:
          'Sekolah kota kecil kita dikenal akrab dan aktif di berbagai lomba karya ilmiah, seni, serta olahraga — semua murid baru punya peluang setara untuk berkembang.',
        digitalReality:
          'aktivitas media sosial dan unggahan reels kegiatan sekolah cepat menyebar di kalangan pelajar sekota sehingga menjaga privasi serta kehormatan teman sangat krusial',
        healthyFoodContext:
          'bekal sehat seimbang dari rumah dan menu kantin sekolah yang higienis serta terjangkau',
        riskContext:
          'tekanan gaya hidup remaja kota kecil, ajakan membolos ke pusat permainan, dan promosi ilegal judi online di media sosial mulai menyasar pelajar',
        swotOpportunity:
          'Ekosistem ekstrakurikuler yang aktif dan dukungan guru yang dekat memberi ruang ideal untuk menemukan bakat dan melatih kepemimpinan ramah.',
        swotThreat:
          'Budaya *FOMO* media sosial dan perbandingan diri antarteman sebaya bisa menurunkan kepercayaan diri bila tidak diimbangi kesadaran diri.',
      },
      en: {
        shortLabel: 'Small Town',
        fullLabel: 'Small Town School',
        tagline: 'Warm tight community, vibrant clubs & student council',
        openingArrival:
          'A calm, welcoming morning greets you at the small-town school gate as teachers and student council mentors welcome newcomers with warm 5S greetings.',
        campusTourNote:
          'Our small-town school is proud of its active clubs in science, arts, and sports — every newcomer has an equal space to shine.',
        digitalReality:
          'local school reels and teen posts travel quickly across town, making privacy and respectful posting essential',
        healthyFoodContext:
          'balanced home-packed lunches and hygienic, affordable healthy school canteen meals',
        riskContext:
          'peer FOMO, skipping out to arcades, and aggressive social-media gambling ads increasingly target teens',
        swotOpportunity:
          'Active student clubs and approachable teachers create an ideal setting to explore talents and practice kind leadership.',
        swotThreat:
          'Social-media FOMO and comparison can chip away at confidence if healthy digital boundaries are neglected.',
      },
    },
  },
  {
    id: 'kota_besar',
    accentColor: '#EC4899',
    content: {
      id: {
        shortLabel: 'Kota Besar',
        fullLabel: 'Sekolah Kota Besar (Metropolitan)',
        tagline: 'Serba digital, ritme cepat, dinamika medsos tinggi',
        openingArrival:
          'Hiruk-pikuk pagi kota besar langsung terasa di depan gerbang sekolah — deretan transportasi umum dan antar-jemput mengiringi langkah murid baru memasuki lingkungan yang modern dan dinamis.',
        campusTourNote:
          'Di sekolah metropolitan yang serba cepat dengan fasilitas digital lengkap ini, tantangan terbesar kita bukan sekadar prestasi, melainkan menjaga hati tetap hangat, inklusif, dan bebas perundungan siber.',
        digitalReality:
          'akun menfess angkatan, grup WhatsApp besar, dan TikTok langsung aktif sejak menit pertama — satu komentar sinis atau video tanpa izin bisa viral dalam hitungan menit',
        healthyFoodContext:
          'memilih bekal bergizi dan air putih di tengah gempuran minuman manis kekinian serta makanan cepat saji',
        riskContext:
          'paparan *cyberbullying* akun anonim, tren begadang *doomscrolling*, rokok elektrik (vape), dan iklan judi online terselubung sangat dekat dengan keseharian pelajar kota besar',
        swotOpportunity:
          'Akses luas ke teknologi, komunitas kreatif, dan jejaring kompetisi memberi peluang besar mengasah inovasi digital serta kepemimpinan inklusif.',
        swotThreat:
          'Ritme hidup cepat, tekanan validasi media sosial (*cyberbullying* & *FOMO*), serta kebiasaan tidur larut dapat menguras kesehatan mental bila 7 KAIH tidak dijaga.',
      },
      en: {
        shortLabel: 'Big City',
        fullLabel: 'Metropolitan Big City School',
        tagline: 'Fast-paced, highly digital, intense social-media dynamics',
        openingArrival:
          'Big-city morning energy buzzes outside the modern school gate as commuters and families drop off incoming students into a fast-moving urban campus.',
        campusTourNote:
          'In this fast-paced metropolitan school with rich digital labs, our biggest strength is keeping empathy, inclusion, and cyber-safety alive amid busy schedules.',
        digitalReality:
          'anonymous school confession accounts, huge batch chats, and TikTok reels move fast — one thoughtless clip can go viral in minutes',
        healthyFoodContext:
          'choosing nutritious home lunches and water amid trendy sugary drinks and fast food',
        riskContext:
          'anonymous cyberbullying, late-night doomscrolling, vaping pressure, and disguised online gambling ads sit just one tap away',
        swotOpportunity:
          'Rich access to digital tools, creative clubs, and competitions opens vast paths for innovation and inclusive leadership.',
        swotThreat:
          'Fast urban pace, online comparison, cyberbullying, and late-night screen habits can drain mental wellbeing without strong 7 KAIH routines.',
      },
    },
  },
];

export function getRegionProfile(id?: string): RegionProfile {
  return (
    REGION_DATABASE.find((r) => r.id === id) ??
    REGION_DATABASE.find((r) => r.id === DEFAULT_REGION_ID) ??
    REGION_DATABASE[0]
  );
}

export function injectRegionAndStyleIntoStory(
  story: Story,
  regionId: SchoolRegion,
  speechStyle: SpeechStyle,
  locale: Locale
): void {
  const reg = getRegionProfile(regionId);
  const c = reg.content[locale];

  const vars: Record<string, string> = {
    school_region: reg.id,
    speech_style: speechStyle,
    reg_label: c.shortLabel,
    reg_full_label: c.fullLabel,
    reg_opening: c.openingArrival,
    reg_tour: c.campusTourNote,
    reg_digital: c.digitalReality,
    reg_food: c.healthyFoodContext,
    reg_risk: c.riskContext,
  };

  for (const [k, v] of Object.entries(vars)) {
    try {
      story.variablesState[k] = v;
    } catch {
      // Ignore undeclared variables safely
    }
  }
}
