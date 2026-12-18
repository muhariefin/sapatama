import { HubZoneConfig, HubZoneId } from '../types/game';
import { assetUrl } from '../core/assetUrl';

export const HUB_ZONES: Record<HubZoneId, HubZoneConfig> = {
  main_wing: {
    id: 'main_wing',
    label: { id: 'Gedung Utama Sapatama', en: 'Sapatama Main Building' },
    accentHex: '#D93829',
    svgPathData:
      'M 0,144 L 268,86 L 508,244 L 714,376 L 678,640 L 262,690 L 0,660 Z',
    pinX: 352,
    pinY: 366,
  },
  central_block: {
    id: 'central_block',
    label: { id: 'Blok Ruang Kelas & Gugus', en: 'Classrooms & Squad Wing' },
    accentHex: '#2BBCE3',
    svgPathData:
      'M 680,414 L 1006,396 L 1112,456 L 1102,624 L 680,636 Z',
    pinX: 895,
    pinY: 452,
  },
  sports_annex: {
    id: 'sports_annex',
    label: { id: 'Aula Pentas & Lapangan Pagi Ceria', en: 'Showcase Hall & Pagi Ceria Field' },
    accentHex: '#E5C130',
    svgPathData:
      'M 1170,504 L 1366,434 L 1572,504 L 1540,636 L 1192,638 Z',
    pinX: 1368,
    pinY: 486,
  },
};

export const BACKGROUND_URLS: Record<string, string> = {
  classroom_empty: assetUrl('assets/bg/classroom_empty.webp?v=spt1'),
  classroom_students: assetUrl('assets/bg/classroom_students.webp?v=spt1'),
  science_lab: assetUrl('assets/bg/science_lab.webp?v=spt1'),
  staffroom: assetUrl('assets/bg/staffroom.webp?v=spt1'),
  hallway_crowded: assetUrl('assets/bg/hallway_crowded.webp?v=spt1'),
  hallway_empty: assetUrl('assets/bg/hallway_empty.webp?v=spt1'),
  sports_field: assetUrl('assets/bg/sports_field.webp?v=spt1'),
  school_exterior: assetUrl('assets/bg/school_exterior.webp?v=spt2'),
  debate_hall: assetUrl('assets/bg/debate_hall.webp?v=spt1'),
  home_living: assetUrl('assets/bg/home_living.webp?v=spt1'),
  convo_general: assetUrl('assets/bg/convo_general.webp?v=spt1'),
};

export const BACKGROUND_LABELS: Record<string, { id: string; en: string }> = {
  classroom_empty: { id: 'Ruang Gugus MPLS', en: 'MPLS Squad Room' },
  classroom_students: { id: 'Suasana Gugus Kelas', en: 'Active MPLS Room' },
  science_lab: { id: 'Ruang Praktik & Lab', en: 'Discovery Lab' },
  staffroom: { id: 'Ruang Guru & Pos TPPK', en: 'Teachers’ Room & TPPK Desk' },
  hallway_crowded: { id: 'Selasar & Lorong Sekolah', en: 'Busy School Corridor' },
  hallway_empty: { id: 'Selasar Tenang', en: 'Quiet Corridor' },
  sports_field: { id: 'Lapangan Pagi Ceria', en: 'Pagi Ceria Courtyard' },
  school_exterior: { id: 'Gerbang Utama Sekolah', en: 'School Front Gate' },
  debate_hall: { id: 'Aula Pentas & Forum', en: 'Assembly & Showcase Hall' },
  home_living: { id: 'Rumah (Malam 7 KAIH)', en: 'Home (7 Habits Evening)' },
  convo_general: { id: 'Suasana Lingkungan Sekolah', en: 'Campus Scene' },
};
