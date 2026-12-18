import { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Info,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Music,
  RotateCcw,
  Settings,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { UI_STRINGS } from '../../data/uiStrings';
import { getTrackProfile, resolveSchoolName } from '../../data/trackDatabase';
import { getRegionProfile, REGION_DATABASE } from '../../data/regionDatabase';
import { audioManager, REGIONAL_MUSIC_PALETTES } from '../../core/audioManager';
import { useFullscreen } from '../../core/fullscreen';
import { CHARACTERS } from '../../data/characters';
import { AboutModal } from '../modals/AboutModal';
import { MusicThemeMode, SpeechStyle, ThemeMode } from '../../types/game';

interface GlobalHudProps {
  effectiveTheme: 'light' | 'dark';
}

export function GlobalHud({ effectiveTheme }: GlobalHudProps) {
  const {
    locale,
    mode,
    selectedTrackId,
    studentGender,
    selectedRegion,
    speechStyle,
    studentName,
    customSchoolName,
    settings,
    settingsOpen,
    backlogOpen,
    dialogueLog,
    toggleMute,
    setLocale,
    setStudentGender,
    setSelectedRegion,
    setSpeechStyle,
    setStudentName,
    setCustomSchoolName,
    updateSettings,
    setSettingsOpen,
    setBacklogOpen,
    startNewGame,
    returnToTitle,
  } = useGameStore();

  const [aboutOpen, setAboutOpen] = useState(false);
  const { isFullscreen, hintVisible, dismissHint, toggleFullscreen } = useFullscreen();

  const t = UI_STRINGS[locale];
  const profile = getTrackProfile(selectedTrackId);
  const trackContent = profile.content[locale];
  const effectiveSchool = resolveSchoolName(profile, locale, customSchoolName);
  const activeRegion = getRegionProfile(selectedRegion);
  const playerChar =
    studentGender === 'male' ? CHARACTERS.player_male : CHARACTERS.player_female;
  const displayStudent = studentName.trim() || playerChar.displayName;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleMute, toggleFullscreen]);

  const cycleTheme = () => {
    const order: ThemeMode[] = ['system', 'light', 'dark'];
    const next = order[(order.indexOf(settings.themeMode) + 1) % order.length];
    updateSettings({ themeMode: next });
  };

  const ThemeIcon =
    settings.themeMode === 'system'
      ? Monitor
      : effectiveTheme === 'light'
        ? Sun
        : Moon;
  const themeTooltip =
    settings.themeMode === 'system'
      ? `${t.themeLabel}: ${t.themeSystem}`
      : settings.themeMode === 'light'
        ? `${t.themeLabel}: ${t.themeLight}`
        : `${t.themeLabel}: ${t.themeDark}`;

  const activePalette =
    REGIONAL_MUSIC_PALETTES[
      settings.musicTheme && settings.musicTheme !== 'auto'
        ? settings.musicTheme
        : selectedRegion
    ] ?? REGIONAL_MUSIC_PALETTES.kabupaten;
  const musicVolPct = Math.round((settings.musicVolume ?? 0.6) * 100);

  return (
    <>
      <div className="global-hud">
        <div className="global-hud-capsule">
          {mode !== 'TITLE' && (
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => setBacklogOpen(!backlogOpen)}
              aria-label={t.backlogTitle}
              title={t.backlogTitle}
            >
              <BookOpen size={17} />
            </button>
          )}

          {mode !== 'TITLE' && (
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
              title={isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
              aria-pressed={isFullscreen}
            >
              {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </button>
          )}

          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => {
              audioManager.unlock();
              setSettingsOpen(!settingsOpen);
            }}
            aria-label={t.settingsTitle}
            title={t.settingsTitle}
          >
            <Settings size={17} />
          </button>

          {mode !== 'TITLE' && (
            <button
              type="button"
              className="hud-icon-btn"
              onClick={cycleTheme}
              aria-label={themeTooltip}
              title={themeTooltip}
            >
              <ThemeIcon size={17} />
            </button>
          )}
        </div>
      </div>

      {hintVisible && (
        <div className="fullscreen-hint-toast" role="status" aria-live="polite">
          <Maximize2 size={14} style={{ flexShrink: 0, color: 'var(--apple-accent)' }} />
          <span>{t.fullscreenIosHint}</span>
          <button
            type="button"
            className="fullscreen-hint-close"
            onClick={dismissHint}
            aria-label={t.close}
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Universal Apple-style Grouped Settings & Accessibility Modal */}
      {settingsOpen && (
        <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}>
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t.settingsTitle}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 className="modal-title">{t.settingsTitle}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSettingsOpen(false)}
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>

            {/* Active Student Summary */}
            <div
              className="settings-subject-card"
              style={{ borderLeftColor: profile.accentColor }}
            >
              <img
                src={playerChar.avatarUrl}
                alt={playerChar.displayName}
                className="settings-teacher-avatar"
              />
              <div>
                <div className="settings-subject-kicker">
                  {t.activeAssignmentLabel} • {displayStudent}
                </div>
                <div className="settings-subject-main">
                  {effectiveSchool} • {trackContent.gradeLabel} ({trackContent.gugusName})
                </div>
                <div className="settings-subject-sub">
                  {trackContent.phaseLabel} • {activeRegion.content[locale].shortLabel} •{' '}
                  {trackContent.trackName}
                </div>
              </div>
            </div>

            {/* Universal Music & Regional Non-Copyright Soundscape Controls */}
            <div className="apple-settings-group">
              <div className="setting-row">
                <div className="music-label-col">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                    {settings.muted ? <VolumeX size={15} /> : <Music size={15} style={{ color: 'var(--apple-accent)' }} />}
                    <span>{t.musicLabel}</span>
                  </span>
                  <small className="music-sub-note">
                    {activePalette.label[locale]} • {activePalette.instrumentTag[locale]}
                  </small>
                </div>
                <div className="apple-segmented" role="group" aria-label={t.musicLabel}>
                  <button
                    type="button"
                    className={`apple-seg-btn ${!settings.muted ? 'active' : ''}`}
                    onClick={() => {
                      audioManager.unlock();
                      updateSettings({ muted: false });
                    }}
                  >
                    <Volume2 size={13} />
                    <span>{t.musicOn}</span>
                  </button>
                  <button
                    type="button"
                    className={`apple-seg-btn ${settings.muted ? 'active' : ''}`}
                    onClick={() => updateSettings({ muted: true })}
                  >
                    <VolumeX size={13} />
                    <span>{t.musicOff}</span>
                  </button>
                </div>
              </div>

              <div className="setting-row" style={{ flexWrap: 'wrap' }}>
                <span>{t.musicStyleLabel}</span>
                <div className="apple-segmented" style={{ flexWrap: 'wrap' }}>
                  {(
                    [
                      { id: 'auto', label: t.musicAutoLabel },
                      ...REGION_DATABASE.map((r) => ({
                        id: r.id as MusicThemeMode,
                        label: r.content[locale].shortLabel,
                      })),
                    ] as { id: MusicThemeMode; label: string }[]
                  ).map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      className={`apple-seg-btn ${(settings.musicTheme ?? 'auto') === id ? 'active' : ''}`}
                      onClick={() => updateSettings({ musicTheme: id })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-row">
                <span>
                  {t.musicVolumeLabel} ({musicVolPct}%)
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={musicVolPct}
                  aria-label={t.musicVolumeLabel}
                  className="apple-volume-slider"
                  onChange={(e) => {
                    const nextVol = Number(e.target.value) / 100;
                    audioManager.unlock();
                    updateSettings({ musicVolume: nextVol, muted: nextVol === 0 ? true : settings.muted });
                  }}
                />
              </div>
            </div>

            <div className="apple-settings-group">
              <div className="setting-row">
                <span>{t.studentNameLabel}</span>
                <input
                  type="text"
                  className="apple-inline-input"
                  value={studentName}
                  maxLength={64}
                  placeholder={playerChar.displayName}
                  aria-label={t.studentNameLabel}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>
              <div className="setting-row">
                <span>{t.schoolNameLabel}</span>
                <input
                  type="text"
                  className="apple-inline-input"
                  value={customSchoolName}
                  maxLength={64}
                  placeholder={trackContent.schoolName}
                  aria-label={t.schoolNameLabel}
                  onChange={(e) => setCustomSchoolName(e.target.value)}
                />
              </div>
            </div>

            <div className="apple-settings-group">
              <div className="setting-row">
                <span>{t.fullscreenLabel}</span>
                <button
                  type="button"
                  className="btn-secondary-glass compact-btn"
                  style={{ minHeight: 34, padding: '5px 12px', fontSize: 12.5 }}
                  onClick={() => void toggleFullscreen()}
                >
                  {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  <span>{isFullscreen ? t.fullscreenExit : t.fullscreenEnter}</span>
                </button>
              </div>

              <div className="setting-row">
                <span>{t.themeLabel}</span>
                <div className="apple-segmented">
                  {(
                    [
                      { id: 'system', label: t.themeSystem, icon: Monitor },
                      { id: 'light', label: t.themeLight, icon: Sun },
                      { id: 'dark', label: t.themeDark, icon: Moon },
                    ] as { id: ThemeMode; label: string; icon: typeof Monitor }[]
                  ).map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className={`apple-seg-btn ${settings.themeMode === id ? 'active' : ''}`}
                      onClick={() => updateSettings({ themeMode: id })}
                    >
                      <Icon size={13} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-row">
                <span>{t.selectStudentGender}</span>
                <div className="apple-segmented">
                  <button
                    type="button"
                    className={`apple-seg-btn ${studentGender === 'male' ? 'active' : ''}`}
                    onClick={() => setStudentGender('male')}
                  >
                    {t.maleStudent}
                  </button>
                  <button
                    type="button"
                    className={`apple-seg-btn ${studentGender === 'female' ? 'active' : ''}`}
                    onClick={() => setStudentGender('female')}
                  >
                    {t.femaleStudent}
                  </button>
                </div>
              </div>

              <div className="setting-row">
                <span>{t.speechStyleLabel}</span>
                <div className="apple-segmented">
                  {(
                    [
                      { id: 'formal', label: t.speechFormal },
                      { id: 'casual', label: t.speechCasual },
                    ] as { id: SpeechStyle; label: string }[]
                  ).map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      className={`apple-seg-btn ${speechStyle === id ? 'active' : ''}`}
                      onClick={() => setSpeechStyle(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-row" style={{ flexWrap: 'wrap' }}>
                <span>{t.regionLabel}</span>
                <div className="apple-segmented">
                  {REGION_DATABASE.map((reg) => (
                    <button
                      key={reg.id}
                      type="button"
                      className={`apple-seg-btn ${selectedRegion === reg.id ? 'active' : ''}`}
                      onClick={() => setSelectedRegion(reg.id)}
                    >
                      {reg.content[locale].shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-row">
                <span>{t.languageLabel}</span>
                <div className="apple-segmented">
                  <button
                    type="button"
                    className={`apple-seg-btn ${locale === 'id' ? 'active' : ''}`}
                    onClick={() => void setLocale('id')}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    className={`apple-seg-btn ${locale === 'en' ? 'active' : ''}`}
                    onClick={() => void setLocale('en')}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>

            <div className="apple-settings-group">
              <div className="setting-row">
                <span>{t.dyslexiaLabel}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.dyslexiaFont}
                  aria-label={t.dyslexiaLabel}
                  className={`apple-switch ${settings.dyslexiaFont ? 'on' : ''}`}
                  onClick={() => updateSettings({ dyslexiaFont: !settings.dyslexiaFont })}
                >
                  <span className="apple-switch-thumb" />
                </button>
              </div>

              <div className="setting-row">
                <span>{t.textSizeLabel}</span>
                <div className="apple-segmented">
                  {([1, 1.15, 1.3] as const).map((scale) => (
                    <button
                      key={scale}
                      type="button"
                      className={`apple-seg-btn ${settings.textScale === scale ? 'active' : ''}`}
                      onClick={() => updateSettings({ textScale: scale })}
                    >
                      {Math.round(scale * 100)}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-row">
                <span>{t.instantTextLabel}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.instantText}
                  aria-label={t.instantTextLabel}
                  className={`apple-switch ${settings.instantText ? 'on' : ''}`}
                  onClick={() => updateSettings({ instantText: !settings.instantText })}
                >
                  <span className="apple-switch-thumb" />
                </button>
              </div>
            </div>

            <div className="modal-footer-row">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  className="btn-secondary-glass compact-btn"
                  onClick={() => {
                    setSettingsOpen(false);
                    setAboutOpen(true);
                  }}
                >
                  <Info size={15} />
                  <span>{t.aboutBtnLabel}</span>
                </button>
                {mode !== 'TITLE' && (
                  <>
                    <button
                      type="button"
                      className="btn-secondary-glass compact-btn"
                      onClick={returnToTitle}
                    >
                      <Compass size={15} />
                      <span>{t.changeTrack}</span>
                    </button>
                    <button
                      type="button"
                      className="btn-secondary-glass compact-btn"
                      onClick={() => void startNewGame()}
                    >
                      <RotateCcw size={15} />
                      <span>{t.restartGame}</span>
                    </button>
                  </>
                )}
              </div>
              <button
                type="button"
                className="btn-primary-gold compact-btn"
                onClick={() => setSettingsOpen(false)}
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dialogue Backlog Modal */}
      {backlogOpen && (
        <div className="modal-backdrop" onClick={() => setBacklogOpen(false)}>
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t.backlogTitle}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 className="modal-title">{t.backlogTitle}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setBacklogOpen(false)}
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>

            {dialogueLog.length === 0 ? (
              <p style={{ color: 'var(--apple-text-secondary)', fontSize: 14 }}>{t.backlogEmpty}</p>
            ) : (
              <div className="backlog-list">
                {dialogueLog.map((entry) => (
                  <div
                    key={entry.id}
                    className={`backlog-item ${entry.isChoice ? 'is-choice' : ''}`}
                  >
                    <div className="backlog-speaker">
                      {entry.speakerName ?? t.narrationLabel}
                    </div>
                    <div className="backlog-text">{entry.text}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <AboutModal
        open={aboutOpen}
        locale={locale}
        onClose={() => setAboutOpen(false)}
      />
    </>
  );
}
