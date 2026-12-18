export type Locale = 'id' | 'en';

export type ThemeMode = 'system' | 'light' | 'dark';

export type StudentGender = 'male' | 'female';

export type SchoolLevel = 'SMP' | 'SMA';

export type SchoolRegion = '3t' | 'desa' | 'kabupaten' | 'kota_kecil' | 'kota_besar';

export type MusicThemeMode = 'auto' | SchoolRegion;

export type SpeechStyle = 'formal' | 'casual';

export type MartinJoosRegister =
  | 'frozen'
  | 'formal'
  | 'consultative'
  | 'casual'
  | 'intimate';

export type TrackCategory =
  | 'sains_riset'
  | 'literasi_bahasa'
  | 'organisasi_kepemimpinan'
  | 'olahraga_kebugaran'
  | 'seni_budaya'
  | 'digital_inovasi';

export type HubZoneId = 'main_wing' | 'central_block' | 'sports_annex';

export type GameMode = 'TITLE' | 'HUB' | 'SCENE' | 'SUMMARY';

export type ChoiceSide = 'left' | 'right' | 'auto';

// 4 Core MPLS Ramah Character Pillars (integrating Permendikdasmen 12/2026, PPKSP 46/2023, 7 KAIH & 8 Dimensi Profil Lulusan)
export type PillarKey = 'safety' | 'habits' | 'social' | 'growth';

export type CharacterExpression =
  | 'neutral'
  | 'happy'
  | 'worried'
  | 'annoyed'
  | 'thoughtful'
  | 'amused';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface TrackDialogPack {
  trackName: string;
  schoolName: string;
  gradeLabel: string;
  phaseLabel: string;
  gugusName: string;
  clubShowcase: string;
  // Arc 1: Nadia (kecemasan adaptasi murid baru)
  nadiaWorryTopic: string;
  nadiaSharedActivity: string;
  // Arc 3: Zahra (eksplorasi potensi diri & minat-bakat)
  zahraExploreIdea: string;
  zahraShowcaseRole: string;
  // Arc 4: Rani (etika medsos & begadang)
  raniViralTemption: string;
  // Arc 5: Bagas (tekanan pergaulan berisiko)
  bagasPositiveAnchor: string;
  // Daily MPLS activities
  day2Activity: string;
  day5ShowcaseTitle: string;
  signatureGrowthFocus: string;
}

export interface StudentTrackProfile {
  id: string;
  level: SchoolLevel;
  category: TrackCategory;
  primaryRoomBg: string;
  accentColor: string;
  shortTag: LocalizedText;
  content: Record<Locale, TrackDialogPack>;
}

export interface HubZoneConfig {
  id: HubZoneId;
  label: LocalizedText;
  accentHex: string;
  svgPathData: string;
  pinX: number;
  pinY: number;
}

export interface CharacterDefinition {
  id: string;
  displayName: string;
  roleLabel: LocalizedText;
  portraitUrl: string;
  avatarUrl: string;
  accentColor: string;
}

export interface EpisodeUnlockConditions {
  minSlot?: number;
  maxSlot?: number;
  requiredCompletedIds?: string[];
  requiredInkVars?: Record<string, string | number | boolean>;
}

export interface StoryletEpisode {
  id: string;
  arcId: 'nadia' | 'rafi' | 'zahra' | 'rani' | 'bagas';
  partNumber: number;
  title: LocalizedText;
  blurb: LocalizedText;
  focusCharacterId: string;
  hubZoneId: HubZoneId;
  inkKnotName: string;
  prefetchBackgrounds: string[];
  prefetchCharacters: string[];
  unlockConditions: EpisodeUnlockConditions;
  priority: number;
}

export interface StageSlot {
  characterId: string;
  expression: CharacterExpression;
}

export interface StageState {
  backgroundId: string;
  backgroundBlurred: boolean;
  leftSlot: StageSlot | null;
  rightSlot: StageSlot | null;
  speakerId: string | null;
  choiceSide: ChoiceSide;
  bgmTrackId: string | null;
  register?: MartinJoosRegister;
}

export interface InkChoiceView {
  index: number;
  text: string;
}

export interface DialogueLogEntry {
  id: string;
  speakerName: string | null;
  text: string;
  isChoice?: boolean;
}

export interface PillarToast {
  id: number;
  key: PillarKey;
}

export interface AccessibilitySettings {
  dyslexiaFont: boolean;
  textScale: 1 | 1.15 | 1.3;
  instantText: boolean;
  muted: boolean;
  musicTheme?: MusicThemeMode;
  musicVolume?: number;
  themeMode: ThemeMode;
  studentName?: string;
  customSchoolName?: string;
  selectedRegion?: SchoolRegion;
  speechStyle?: SpeechStyle;
}

export interface GameSnapshot {
  schemaVersion: 1;
  savedAtIso: string;
  locale: Locale;
  trackId: string;
  studentGender: StudentGender;
  region: SchoolRegion;
  speechStyle: SpeechStyle;
  studentName?: string;
  customSchoolName?: string;
  mode: Exclude<GameMode, 'TITLE'>;
  currentSlot: number;
  maxSlots: number;
  completedEpisodeIds: string[];
  inkStateJson: string;
  stageState: StageState;
  currentText: string;
  currentChoices: InkChoiceView[];
  dialogueLog: DialogueLogEntry[];
}
