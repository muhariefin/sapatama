import { AccessibilitySettings, GameSnapshot } from '../types/game';

const SAVE_KEY = 'sapatama_mpls_save_v1';
const SETTINGS_KEY = 'sapatama_mpls_settings_v1';

export function saveGameSnapshot(snapshot: GameSnapshot): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadGameSnapshot(): GameSnapshot | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameSnapshot;
    if (
      parsed.schemaVersion !== 1 ||
      !parsed.inkStateJson ||
      !parsed.trackId ||
      !parsed.studentGender ||
      !parsed.region ||
      !parsed.speechStyle
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearGameSnapshot(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore
  }
}

export function saveAccessibilitySettings(settings: AccessibilitySettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}

export function loadAccessibilitySettings(): AccessibilitySettings {
  const defaults: AccessibilitySettings = {
    dyslexiaFont: false,
    textScale: 1,
    instantText: false,
    muted: false,
    musicTheme: 'auto',
    musicVolume: 0.6,
    themeMode: 'system',
    studentName: '',
    customSchoolName: '',
    selectedRegion: 'kabupaten',
    speechStyle: 'casual',
  };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...(JSON.parse(raw) as Partial<AccessibilitySettings>) };
  } catch {
    return defaults;
  }
}
