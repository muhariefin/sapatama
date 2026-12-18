import { CharacterDefinition } from '../types/game';
import { assetUrl } from '../core/assetUrl';

const makeChar = (
  id: string,
  displayName: string,
  roleId: string,
  roleEn: string,
  accentColor: string
): CharacterDefinition => ({
  id,
  displayName,
  roleLabel: { id: roleId, en: roleEn },
  portraitUrl: assetUrl(`assets/characters/${id}.webp?v=spt1`),
  avatarUrl: assetUrl(`assets/characters/avatars/${id}.webp?v=spt1`),
  accentColor,
});

// Cast tailored to Indonesian Friendly MPLS (Permendikdasmen 12/2026 & PPKSP 46/2023)
export const CHARACTERS: Record<string, CharacterDefinition> = {
  abby: makeChar('abby', 'Nadia', 'Teman Baru • Satu Gugus', 'New Classmate • Same Squad', '#2BBCE3'),
  connor: makeChar('connor', 'Rafi', 'Teman Baru • Satu Gugus', 'New Classmate • Same Squad', '#D93829'),
  zoe: makeChar('zoe', 'Zahra', 'Teman Baru • Antusias Ekskul', 'New Classmate • Club Explorer', '#D93829'),
  anandita: makeChar('anandita', 'Rani', 'Teman Baru • Aktif Medsos', 'New Classmate • Social Media Fan', '#E5C130'),
  ethan: makeChar('ethan', 'Bagas', 'Teman Baru • Pendiam', 'New Classmate • Quiet Peer', '#5B9CF5'),
  grace: makeChar('grace', 'Dina', 'Teman Baru • Satu Gugus', 'New Classmate • Same Squad', '#4DA6FF'),
  steven: makeChar('steven', 'Bima', 'Teman Baru • Satu Gugus', 'New Classmate • Same Squad', '#4DA6FF'),
  rahul: makeChar('rahul', 'Kak Dito', 'Kakak Kelas (Gaya MOS Lama)', 'Older Student (Old Hazing Mindset)', '#D93829'),
  anais: makeChar('anais', 'Kak Laras', 'Ketua OSIS • Pendamping MPLS Ramah', 'Student Council Chair • Friendly MPLS Mentor', '#E5C130'),
  jamie: makeChar('jamie', 'Pak Arif', 'Ketua Panitia MPLS & Wali Kelas', 'MPLS Lead Teacher & Homeroom Advisor', '#4DA6FF'),
  julia: makeChar('julia', 'Bu Ratna', 'Guru BK & Koordinator TPPK', 'Counsellor & TPPK Anti-Violence Lead', '#E58E73'),
  natalie: makeChar('natalie', 'Bu Sinta', 'Pembina Ekskul & 7 KAIH', 'Clubs & 7 Habits Coordinator', '#2BBCE3'),
  mark: makeChar('mark', 'Pak Darmawan', 'Kepala Sekolah', 'School Principal', '#94A3B8'),
  kyle: makeChar('kyle', 'Pak Rian', 'Waka Kesiswaan', 'Vice Principal for Student Affairs', '#6FB3E0'),
  maria: makeChar('maria', 'Bu Dewi', 'Guru Pendamping Gugus', 'Squad Co-Advisor Teacher', '#E59A3C'),
  oscar: makeChar('oscar', 'Pak Hendra', 'Komite Sekolah / Orang Tua', 'Parent & School Committee Rep', '#6488B4'),
  player_male: {
    id: 'player_male',
    displayName: 'Siswa Baru',
    roleLabel: { id: 'Murid Baru (Laki-laki)', en: 'New Student (Boy)' },
    portraitUrl: assetUrl('assets/characters/player_male.webp?v=spt2'),
    avatarUrl: assetUrl('assets/characters/avatars/player_male.webp?v=spt2'),
    accentColor: '#38BDF8',
  },
  player_female: {
    id: 'player_female',
    displayName: 'Siswi Baru',
    roleLabel: { id: 'Murid Baru (Perempuan)', en: 'New Student (Girl)' },
    portraitUrl: assetUrl('assets/characters/player_female.webp?v=spt2'),
    avatarUrl: assetUrl('assets/characters/avatars/player_female.webp?v=spt2'),
    accentColor: '#F472B6',
  },
};
