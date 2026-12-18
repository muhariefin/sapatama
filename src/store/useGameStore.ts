import { create } from 'zustand';
import { Story } from 'inkjs';
import {
  AccessibilitySettings,
  DialogueLogEntry,
  GameMode,
  GameSnapshot,
  InkChoiceView,
  Locale,
  PillarKey,
  PillarToast,
  SchoolRegion,
  SpeechStyle,
  StageState,
  StoryletEpisode,
  StudentGender,
} from '../types/game';
import { parseInkTags } from '../core/tagParser';
import { assetUrl } from '../core/assetUrl';
import { getEligibleEpisodes } from '../core/storyletScheduler';
import { audioManager } from '../core/audioManager';
import {
  clearGameSnapshot,
  loadAccessibilitySettings,
  loadGameSnapshot,
  saveAccessibilitySettings,
  saveGameSnapshot,
} from '../core/saveManager';
import { CHARACTERS } from '../data/characters';
import { BACKGROUND_URLS } from '../data/zones';
import {
  DEFAULT_TRACK_ID,
  getTrackProfile,
  injectTrackIntoStory,
} from '../data/trackDatabase';
import {
  DEFAULT_REGION_ID,
  injectRegionAndStyleIntoStory,
} from '../data/regionDatabase';

const INITIAL_STAGE: StageState = {
  backgroundId: 'school_exterior',
  backgroundBlurred: true,
  leftSlot: null,
  rightSlot: null,
  speakerId: null,
  choiceSide: 'auto',
  bgmTrackId: 'school_morning',
  register: 'frozen',
};

const storyCache: Partial<Record<Locale, string>> = {};

async function fetchStoryJson(locale: Locale): Promise<string> {
  if (storyCache[locale]) return storyCache[locale]!;
  const res = await fetch(assetUrl(`story/story.${locale}.ink.json?v=spt1`));
  if (!res.ok) throw new Error(`Failed to load story.${locale}.ink.json`);
  const text = await res.text();
  storyCache[locale] = text;
  return text;
}

export interface PillarScores {
  safety: number;
  habits: number;
  social: number;
  growth: number;
  dominant: PillarKey;
  completedArcs: string[];
}

interface GameStore {
  locale: Locale;
  mode: GameMode;
  loading: boolean;
  error: string | null;
  hasSavedGame: boolean;
  savedTrackId: string | null;
  selectedTrackId: string;
  studentGender: StudentGender;
  selectedRegion: SchoolRegion;
  speechStyle: SpeechStyle;
  studentName: string;
  customSchoolName: string;

  story: Story | null;
  currentSlot: number;
  maxSlots: number;
  completedEpisodeIds: string[];
  eligibleEpisodes: StoryletEpisode[];
  selectedHubEpisodeId: string | null;

  stageState: StageState;
  currentText: string;
  currentChoices: InkChoiceView[];
  dialogueLog: DialogueLogEntry[];
  pillarToast: PillarToast | null;
  beatId: number;

  settings: AccessibilitySettings;
  settingsOpen: boolean;
  backlogOpen: boolean;

  initApp: () => void;
  setSelectedTrack: (trackId: string) => void;
  setStudentGender: (gender: StudentGender) => void;
  setSelectedRegion: (region: SchoolRegion) => void;
  setSpeechStyle: (style: SpeechStyle) => void;
  setStudentName: (name: string) => void;
  setCustomSchoolName: (schoolName: string) => void;
  returnToTitle: () => void;
  setLocale: (locale: Locale) => Promise<void>;
  startNewGame: () => Promise<void>;
  continueSavedGame: () => Promise<void>;
  selectHubEpisode: (episodeId: string) => void;
  launchSelectedEpisode: () => void;
  advanceStory: () => void;
  selectChoice: (choiceIndex: number) => void;
  toggleMute: () => void;
  updateSettings: (partial: Partial<AccessibilitySettings>) => void;
  setSettingsOpen: (open: boolean) => void;
  setBacklogOpen: (open: boolean) => void;
  getPillarScores: () => PillarScores;
}

function prefetchEpisodeAssets(ep: StoryletEpisode) {
  for (const bg of ep.prefetchBackgrounds) {
    const url = BACKGROUND_URLS[bg];
    if (url) {
      const img = new Image();
      img.src = url;
    }
  }
  for (const charId of ep.prefetchCharacters) {
    const c = CHARACTERS[charId];
    if (c) {
      const img = new Image();
      img.src = c.portraitUrl;
    }
  }
}

export const useGameStore = create<GameStore>((set, get) => {
  const persistCurrent = () => {
    const s = get();
    if (!s.story || s.mode === 'TITLE') return;
    const snap: GameSnapshot = {
      schemaVersion: 1,
      savedAtIso: new Date().toISOString(),
      locale: s.locale,
      trackId: s.selectedTrackId,
      studentGender: s.studentGender,
      region: s.selectedRegion,
      speechStyle: s.speechStyle,
      studentName: s.studentName,
      customSchoolName: s.customSchoolName,
      mode: s.mode,
      currentSlot: s.currentSlot,
      maxSlots: s.maxSlots,
      completedEpisodeIds: s.completedEpisodeIds,
      inkStateJson: s.story.state.ToJson(),
      stageState: s.stageState,
      currentText: s.currentText,
      currentChoices: s.currentChoices,
      dialogueLog: s.dialogueLog.slice(-60),
    };
    saveGameSnapshot(snap);
    set({ hasSavedGame: true, savedTrackId: s.selectedTrackId });
  };

  const refreshHub = (story: Story, completedIds: string[], slot: number) => {
    const eligible = getEligibleEpisodes(story, completedIds, slot);
    const firstId = eligible[0]?.id ?? null;
    if (eligible[0]) prefetchEpisodeAssets(eligible[0]);
    return { eligible, firstId };
  };

  const stepInkForward = () => {
    const state = get();
    const story = state.story;
    if (!story) return;

    let stage = state.stageState;
    let completedIds = [...state.completedEpisodeIds];
    let log = [...state.dialogueLog];
    let pendingToast: PillarToast | null = null;

    while (story.canContinue) {
      const rawLine = story.Continue() ?? '';
      const text = rawLine.trim();
      const tags = story.currentTags ?? [];
      const parsed = parseInkTags(tags, stage);
      stage = parsed.nextStage;

      for (const sfx of parsed.sfxToPlay) {
        audioManager.playSfx(sfx);
      }
      if (stage.bgmTrackId !== state.stageState.bgmTrackId) {
        audioManager.setBgm(stage.bgmTrackId);
      }
      if (parsed.pillarHit) {
        pendingToast = { id: Date.now() + state.beatId, key: parsed.pillarHit };
      }

      if (parsed.completedArc) {
        const epId = `${parsed.completedArc.arcId}_${parsed.completedArc.part}`;
        if (!completedIds.includes(epId)) completedIds.push(epId);
      }

      if (parsed.endTerm) {
        set({
          mode: 'SUMMARY',
          stageState: stage,
          completedEpisodeIds: completedIds,
          currentChoices: [],
          pillarToast: null,
          beatId: state.beatId + 1,
        });
        persistCurrent();
        return;
      }

      if (parsed.returnToHub) {
        const slot = Number(story.variablesState['current_slot'] ?? state.currentSlot);
        const maxSlots = Number(story.variablesState['max_slots'] ?? state.maxSlots);
        if (slot > maxSlots) {
          story.ChoosePathString('mpls_finale');
          continue;
        }
        const { eligible, firstId } = refreshHub(story, completedIds, slot);
        if (eligible.length === 0) {
          story.ChoosePathString('mpls_finale');
          continue;
        }
        audioManager.setBgm('school_morning');
        set({
          mode: 'HUB',
          currentSlot: slot,
          maxSlots,
          completedEpisodeIds: completedIds,
          eligibleEpisodes: eligible,
          selectedHubEpisodeId: firstId,
          stageState: stage,
          currentText: '',
          currentChoices: [],
          pillarToast: null,
          beatId: state.beatId + 1,
        });
        persistCurrent();
        return;
      }

      if (text.length > 0) {
        const choices: InkChoiceView[] = story.currentChoices.map((c) => ({
          index: c.index,
          text: c.text.trim(),
        }));
        const speakerName = stage.speakerId
          ? CHARACTERS[stage.speakerId]?.displayName ?? stage.speakerId
          : null;
        log.push({
          id: `${Date.now()}-${state.beatId}`,
          speakerName,
          text,
        });
        set({
          mode: 'SCENE',
          stageState: stage,
          completedEpisodeIds: completedIds,
          currentText: text,
          currentChoices: choices,
          dialogueLog: log.slice(-60),
          pillarToast: pendingToast,
          beatId: state.beatId + 1,
        });
        persistCurrent();
        return;
      }
    }

    if (story.currentChoices.length > 0) {
      const choices: InkChoiceView[] = story.currentChoices.map((c) => ({
        index: c.index,
        text: c.text.trim(),
      }));
      set({
        mode: 'SCENE',
        stageState: stage,
        completedEpisodeIds: completedIds,
        currentChoices: choices,
        pillarToast: pendingToast,
        beatId: state.beatId + 1,
      });
      persistCurrent();
      return;
    }

    const slot = Number(story.variablesState['current_slot'] ?? state.currentSlot);
    const { eligible, firstId } = refreshHub(story, completedIds, slot);
    set({
      mode: eligible.length > 0 ? 'HUB' : 'SUMMARY',
      currentSlot: slot,
      completedEpisodeIds: completedIds,
      eligibleEpisodes: eligible,
      selectedHubEpisodeId: firstId,
      currentChoices: [],
      pillarToast: null,
      beatId: state.beatId + 1,
    });
    persistCurrent();
  };

  return {
    locale: 'id',
    mode: 'TITLE',
    loading: false,
    error: null,
    hasSavedGame: false,
    savedTrackId: null,
    selectedTrackId: DEFAULT_TRACK_ID,
    studentGender: 'male',
    selectedRegion: DEFAULT_REGION_ID,
    speechStyle: 'casual',
    studentName: '',
    customSchoolName: '',

    story: null,
    currentSlot: 1,
    maxSlots: 5,
    completedEpisodeIds: [],
    eligibleEpisodes: [],
    selectedHubEpisodeId: null,

    stageState: INITIAL_STAGE,
    currentText: '',
    currentChoices: [],
    dialogueLog: [],
    pillarToast: null,
    beatId: 0,

    settings: loadAccessibilitySettings(),
    settingsOpen: false,
    backlogOpen: false,

    initApp: () => {
      const settings = loadAccessibilitySettings();
      const saved = loadGameSnapshot();
      const resolvedRegion = saved?.region ?? settings.selectedRegion ?? DEFAULT_REGION_ID;
      audioManager.setVolume(settings.musicVolume ?? 0.6);
      audioManager.setRegionTheme(resolvedRegion, settings.musicTheme ?? 'auto');
      audioManager.setMuted(settings.muted);
      audioManager.setBgm('school_morning');
      set({
        settings,
        hasSavedGame: saved !== null,
        savedTrackId: saved?.trackId ?? null,
        selectedTrackId: saved?.trackId ?? DEFAULT_TRACK_ID,
        studentGender: saved?.studentGender ?? 'male',
        selectedRegion: resolvedRegion,
        speechStyle: saved?.speechStyle ?? settings.speechStyle ?? 'casual',
        studentName: saved?.studentName ?? settings.studentName ?? '',
        customSchoolName: saved?.customSchoolName ?? settings.customSchoolName ?? '',
        locale: saved?.locale ?? 'id',
      });
    },

    setSelectedTrack: (trackId: string) => {
      audioManager.unlock();
      audioManager.playSfx('hub_select');
      set({ selectedTrackId: trackId });
    },

    setStudentGender: (gender: StudentGender) => {
      audioManager.unlock();
      audioManager.playSfx('hub_select');
      const s = get();
      if (s.story) {
        injectTrackIntoStory(
          s.story,
          getTrackProfile(s.selectedTrackId),
          s.locale,
          gender,
          s.customSchoolName
        );
      }
      set({ studentGender: gender });
      if (s.story && s.mode !== 'TITLE') {
        persistCurrent();
      }
    },

    setSelectedRegion: (region: SchoolRegion) => {
      audioManager.unlock();
      audioManager.playSfx('hub_select');
      const s = get();
      audioManager.setRegionTheme(region, s.settings.musicTheme ?? 'auto');
      const nextSettings = { ...s.settings, selectedRegion: region };
      saveAccessibilitySettings(nextSettings);
      if (s.story) {
        injectRegionAndStyleIntoStory(s.story, region, s.speechStyle, s.locale);
      }
      set({ selectedRegion: region, settings: nextSettings });
      if (s.story && s.mode !== 'TITLE') {
        persistCurrent();
      }
    },

    setSpeechStyle: (style: SpeechStyle) => {
      audioManager.unlock();
      audioManager.playSfx('hub_select');
      const s = get();
      const nextSettings = { ...s.settings, speechStyle: style };
      saveAccessibilitySettings(nextSettings);
      if (s.story) {
        injectRegionAndStyleIntoStory(s.story, s.selectedRegion, style, s.locale);
      }
      set({ speechStyle: style, settings: nextSettings });
      if (s.story && s.mode !== 'TITLE') {
        persistCurrent();
      }
    },

    setStudentName: (name: string) => {
      const s = get();
      const nextSettings = { ...s.settings, studentName: name };
      saveAccessibilitySettings(nextSettings);
      set({ studentName: name, settings: nextSettings });
      if (s.story && s.mode !== 'TITLE') {
        persistCurrent();
      }
    },

    setCustomSchoolName: (schoolName: string) => {
      const s = get();
      const nextSettings = { ...s.settings, customSchoolName: schoolName };
      saveAccessibilitySettings(nextSettings);
      if (s.story) {
        injectTrackIntoStory(
          s.story,
          getTrackProfile(s.selectedTrackId),
          s.locale,
          s.studentGender,
          schoolName
        );
      }
      set({ customSchoolName: schoolName, settings: nextSettings });
      if (s.story && s.mode !== 'TITLE') {
        persistCurrent();
      }
    },

    returnToTitle: () => {
      audioManager.playSfx('tap');
      set({ mode: 'TITLE', settingsOpen: false, backlogOpen: false });
    },

    setLocale: async (locale: Locale) => {
      const prev = get();
      if (prev.locale === locale) return;
      set({ locale });

      if (prev.story && prev.mode !== 'TITLE') {
        try {
          const json = await fetchStoryJson(locale);
          const fresh = new Story(json);
          const profile = getTrackProfile(prev.selectedTrackId);
          injectTrackIntoStory(fresh, profile, locale, prev.studentGender, prev.customSchoolName);
          injectRegionAndStyleIntoStory(fresh, prev.selectedRegion, prev.speechStyle, locale);

          const syncVars = [
            'current_slot',
            'score_safety',
            'score_habits',
            'score_social',
            'score_growth',
            'nadia_part',
            'rafi_part',
            'zahra_part',
            'rani_part',
            'bagas_part',
            'trust_nadia',
            'trust_rafi',
            'trust_zahra',
            'trust_rani',
            'trust_bagas',
            'flag_pledge_reflected',
            'flag_welcomed_nadia',
            'flag_stood_for_rafi',
            'flag_reported_tppk',
            'flag_joined_showcase',
            'flag_digital_wise',
            'flag_helped_bagas',
            'flag_refused_fee',
            'flag_7kaih_commit',
            'flag_register_wise',
            'flag_rejected_hazing',
            'flag_joined_bad_habit',
          ];
          for (const v of syncVars) {
            try {
              const val = prev.story.variablesState[v];
              if (val !== undefined) fresh.variablesState[v] = val;
            } catch {
              // Ignore missing var
            }
          }

          const { eligible, firstId } = refreshHub(fresh, prev.completedEpisodeIds, prev.currentSlot);
          set({
            story: fresh,
            mode: prev.mode === 'SUMMARY' ? 'SUMMARY' : 'HUB',
            eligibleEpisodes: eligible,
            selectedHubEpisodeId: firstId,
            currentText: '',
            currentChoices: [],
            pillarToast: null,
          });
          persistCurrent();
        } catch (err) {
          set({ error: String(err) });
        }
      }
    },

    startNewGame: async () => {
      audioManager.unlock();
      audioManager.playSfx('launch');
      set({ loading: true, error: null, settingsOpen: false });
      try {
        clearGameSnapshot();
        const {
          locale,
          selectedTrackId,
          studentGender,
          selectedRegion,
          speechStyle,
          customSchoolName,
        } = get();
        const profile = getTrackProfile(selectedTrackId);
        const json = await fetchStoryJson(locale);
        const story = new Story(json);
        injectTrackIntoStory(story, profile, locale, studentGender, customSchoolName);
        injectRegionAndStyleIntoStory(story, selectedRegion, speechStyle, locale);

        audioManager.setBgm('school_morning');
        set({
          story,
          loading: false,
          mode: 'SCENE',
          hasSavedGame: false,
          savedTrackId: null,
          currentSlot: 1,
          maxSlots: Number(story.variablesState['max_slots'] ?? 5),
          completedEpisodeIds: [],
          eligibleEpisodes: [],
          selectedHubEpisodeId: null,
          stageState: INITIAL_STAGE,
          currentText: '',
          currentChoices: [],
          dialogueLog: [],
          pillarToast: null,
          beatId: 1,
        });
        stepInkForward();
      } catch (err) {
        set({ loading: false, error: `Could not start MPLS story: ${String(err)}` });
      }
    },

    continueSavedGame: async () => {
      audioManager.unlock();
      audioManager.playSfx('launch');
      const snap = loadGameSnapshot();
      if (!snap) {
        await get().startNewGame();
        return;
      }
      set({ loading: true, error: null });
      try {
        const json = await fetchStoryJson(snap.locale);
        const story = new Story(json);
        story.state.LoadJson(snap.inkStateJson);
        const profile = getTrackProfile(snap.trackId);
        injectTrackIntoStory(story, profile, snap.locale, snap.studentGender, snap.customSchoolName);
        injectRegionAndStyleIntoStory(story, snap.region, snap.speechStyle, snap.locale);

        const { eligible, firstId } = refreshHub(story, snap.completedEpisodeIds, snap.currentSlot);
        audioManager.setRegionTheme(snap.region, get().settings.musicTheme ?? 'auto');
        audioManager.setBgm(snap.stageState.bgmTrackId ?? 'school_morning');

        set({
          locale: snap.locale,
          selectedTrackId: snap.trackId,
          studentGender: snap.studentGender,
          selectedRegion: snap.region,
          speechStyle: snap.speechStyle,
          studentName: snap.studentName ?? get().studentName,
          customSchoolName: snap.customSchoolName ?? get().customSchoolName,
          story,
          loading: false,
          mode: snap.mode,
          currentSlot: snap.currentSlot,
          maxSlots: snap.maxSlots,
          completedEpisodeIds: snap.completedEpisodeIds,
          eligibleEpisodes: eligible,
          selectedHubEpisodeId: firstId,
          stageState: snap.stageState,
          currentText: snap.currentText,
          currentChoices: snap.currentChoices,
          dialogueLog: snap.dialogueLog,
          pillarToast: null,
          beatId: get().beatId + 1,
        });
      } catch (err) {
        set({ loading: false, error: `Could not restore saved MPLS run: ${String(err)}` });
      }
    },

    selectHubEpisode: (episodeId: string) => {
      audioManager.unlock();
      audioManager.playSfx('hub_select');
      const ep = get().eligibleEpisodes.find((e) => e.id === episodeId);
      if (ep) prefetchEpisodeAssets(ep);
      set({ selectedHubEpisodeId: episodeId });
    },

    launchSelectedEpisode: () => {
      audioManager.unlock();
      audioManager.playSfx('launch');
      const { story, eligibleEpisodes, selectedHubEpisodeId } = get();
      if (!story) return;
      const ep =
        eligibleEpisodes.find((e) => e.id === selectedHubEpisodeId) ??
        eligibleEpisodes[0];
      if (!ep) return;
      story.ChoosePathString(ep.inkKnotName);
      set({
        mode: 'SCENE',
        currentText: '',
        currentChoices: [],
        pillarToast: null,
      });
      stepInkForward();
    },

    advanceStory: () => {
      const { currentChoices, mode } = get();
      if (mode !== 'SCENE' || currentChoices.length > 0) return;
      audioManager.unlock();
      audioManager.playSfx('tap');
      stepInkForward();
    },

    selectChoice: (choiceIndex: number) => {
      const { story, currentChoices, dialogueLog, locale, mode, selectedTrackId, studentGender } =
        get();
      if (!story || mode !== 'SCENE') return;
      const chosen = currentChoices.find((c) => c.index === choiceIndex);
      const profile = getTrackProfile(selectedTrackId);
      const gradeLabel = profile.content[locale].gradeLabel;
      const roleTitle =
        locale === 'id'
          ? studentGender === 'male'
            ? 'Siswa Baru'
            : 'Siswi Baru'
          : studentGender === 'male'
            ? 'New Student'
            : 'New Student';
      audioManager.unlock();
      audioManager.playSfx('choice');

      if (chosen) {
        set({
          dialogueLog: [
            ...dialogueLog,
            {
              id: `choice-${Date.now()}`,
              speakerName:
                locale === 'id'
                  ? `Kamu (${roleTitle} • ${gradeLabel})`
                  : `You (${roleTitle} • ${gradeLabel})`,
              text: chosen.text,
              isChoice: true,
            },
          ].slice(-60),
        });
      }
      story.ChooseChoiceIndex(choiceIndex);
      stepInkForward();
    },

    toggleMute: () => {
      const nextMuted = !get().settings.muted;
      audioManager.setMuted(nextMuted);
      const next = { ...get().settings, muted: nextMuted };
      saveAccessibilitySettings(next);
      set({ settings: next });
    },

    updateSettings: (partial) => {
      const prev = get();
      const next = { ...prev.settings, ...partial };
      if (partial.muted !== undefined) audioManager.setMuted(partial.muted);
      if (partial.musicVolume !== undefined) audioManager.setVolume(partial.musicVolume);
      if (partial.musicTheme !== undefined) {
        audioManager.unlock();
        audioManager.setRegionTheme(prev.selectedRegion, partial.musicTheme);
      }
      saveAccessibilitySettings(next);
      set({ settings: next });
    },

    setSettingsOpen: (open) =>
      set({ settingsOpen: open, backlogOpen: open ? false : get().backlogOpen }),
    setBacklogOpen: (open) =>
      set({ backlogOpen: open, settingsOpen: open ? false : get().settingsOpen }),

    getPillarScores: (): PillarScores => {
      const s = get().story;
      const safety = Number(s?.variablesState['score_safety'] ?? 3);
      const habits = Number(s?.variablesState['score_habits'] ?? 3);
      const social = Number(s?.variablesState['score_social'] ?? 3);
      const growth = Number(s?.variablesState['score_growth'] ?? 3);

      const ranked: { key: PillarKey; score: number }[] = [
        { key: 'safety', score: safety },
        { key: 'habits', score: habits },
        { key: 'social', score: social },
        { key: 'growth', score: growth },
      ];
      ranked.sort((a, b) => b.score - a.score);

      const completedArcs: string[] = [];
      if (s) {
        if (Number(s.variablesState['nadia_part']) === 99) completedArcs.push('Nadia');
        if (Number(s.variablesState['rafi_part']) === 99) completedArcs.push('Rafi');
        if (Number(s.variablesState['zahra_part']) === 99) completedArcs.push('Zahra');
        if (Number(s.variablesState['rani_part']) === 99) completedArcs.push('Rani');
        if (Number(s.variablesState['bagas_part']) === 99) completedArcs.push('Bagas');
      }

      return {
        safety,
        habits,
        social,
        growth,
        dominant: ranked[0].key,
        completedArcs,
      };
    },
  };
});
