import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Info,
  MapPin,
  Maximize2,
  MessageSquare,
  Minimize2,
  Monitor,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { LEVEL_TAB_LABELS, UI_STRINGS } from '../data/uiStrings';
import {
  CATEGORY_LABELS,
  getTrackProfile,
  getTracksByLevel,
  resolveSchoolName,
} from '../data/trackDatabase';
import { getRegionProfile, REGION_DATABASE } from '../data/regionDatabase';
import { CHARACTERS } from '../data/characters';
import { generateSwotReport } from '../core/swotAnalyzer';
import { assetUrl } from '../core/assetUrl';
import { useFullscreen } from '../core/fullscreen';
import { CertificateModal } from './modals/CertificateModal';
import { AboutModal } from './modals/AboutModal';
import { SchoolLevel, SpeechStyle, StudentGender, ThemeMode } from '../types/game';

const LEVELS: SchoolLevel[] = ['SMP', 'SMA'];

export function TitleScreen() {
  const {
    locale,
    story,
    currentSlot,
    maxSlots,
    hasSavedGame,
    savedTrackId,
    selectedTrackId,
    studentGender,
    selectedRegion,
    speechStyle,
    studentName,
    customSchoolName,
    settings,
    loading,
    setLocale,
    setSelectedTrack,
    setStudentGender,
    setSelectedRegion,
    setSpeechStyle,
    setStudentName,
    setCustomSchoolName,
    updateSettings,
    startNewGame,
    continueSavedGame,
  } = useGameStore();

  const [certPreviewOpen, setCertPreviewOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const { isFullscreen, hintVisible, dismissHint, toggleFullscreen } = useFullscreen();

  const t = UI_STRINGS[locale];
  const activeProfile = getTrackProfile(selectedTrackId);
  const activeLevel: SchoolLevel = activeProfile.level;
  const tracksForLevel = getTracksByLevel(activeLevel);
  const activeContent = activeProfile.content[locale];
  const activeCat = CATEGORY_LABELS[activeProfile.category];
  const activeRegion = getRegionProfile(selectedRegion);
  const regionContent = activeRegion.content[locale];
  const savedProfile = savedTrackId ? getTrackProfile(savedTrackId) : null;
  const activeStudentRole = studentGender === 'male' ? t.maleStudent : t.femaleStudent;
  const effectiveSchoolName = resolveSchoolName(activeProfile, locale, customSchoolName);
  const playerChar =
    studentGender === 'male' ? CHARACTERS.player_male : CHARACTERS.player_female;

  const handleSelectLevel = (level: SchoolLevel) => {
    if (level === activeLevel) return;
    const list = getTracksByLevel(level);
    if (list[0]) {
      setSelectedTrack(list[0].id);
    }
  };

  const genderOptions: {
    id: StudentGender;
    label: string;
    sub: string;
    avatar: string;
    accent: string;
  }[] = [
    {
      id: 'male',
      label: t.maleStudent,
      sub: t.maleRoleTag,
      avatar: CHARACTERS.player_male.avatarUrl,
      accent: '#38BDF8',
    },
    {
      id: 'female',
      label: t.femaleStudent,
      sub: t.femaleRoleTag,
      avatar: CHARACTERS.player_female.avatarUrl,
      accent: '#F472B6',
    },
  ];

  const isCompletedRun = Boolean(story && currentSlot > maxSlots);
  const previewReport = certPreviewOpen
    ? (() => {
        const base = generateSwotReport(
          isCompletedRun ? story : null,
          activeProfile,
          locale,
          selectedRegion,
          speechStyle
        );
        if (!isCompletedRun) {
          return {
            ...base,
            overallScore: 90,
            gradeLetter: 'A' as const,
            gradeLabel:
              locale === 'id' ? 'Pelajar Hebat MPLS Ramah (Contoh)' : 'Friendly MPLS Exemplar (Sample)',
            pillars: [
              { key: 'safety' as const, raw: 10, score: 92, status: 'excellent' as const },
              { key: 'habits' as const, raw: 9, score: 88, status: 'excellent' as const },
              { key: 'social' as const, raw: 10, score: 91, status: 'excellent' as const },
              { key: 'growth' as const, raw: 9, score: 89, status: 'excellent' as const },
            ],
          };
        }
        return base;
      })()
    : null;

  return (
    <main className="title-screen">
      <img
        src={assetUrl('assets/hub/campus_base.webp?v=spt2')}
        alt={effectiveSchoolName}
        className="title-bg"
      />
      <div className="title-vignette" />

      <section className="title-card title-card-wide">
        {/* Top bar: Single-row Apple Toolbar (Crest + Theme + Lang + About) */}
        <div className="title-top-row">
          <div className="title-crest-badge" style={{ marginBottom: 0 }}>
            <ShieldCheck size={14} />
            <span>{t.badgeRole}</span>
          </div>

          <div className="title-controls-cluster">
            <div className="apple-segmented" role="group" aria-label={t.themeLabel}>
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
                  title={label}
                >
                  <Icon size={13} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="apple-segmented" role="group" aria-label="Language">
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

            <button
              type="button"
              className="apple-toolbar-pill"
              onClick={() => setAboutOpen(true)}
              aria-label={t.aboutTitle}
              title={t.aboutTitle}
            >
              <Info size={13} />
              <span>{t.aboutBtnLabel}</span>
            </button>

            <button
              type="button"
              className={`apple-toolbar-pill apple-toolbar-fs-btn ${isFullscreen ? 'active' : ''}`}
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
              title={isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
              aria-pressed={isFullscreen}
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span className="toolbar-fs-label">
                {isFullscreen ? t.fullscreenExitShort : t.fullscreenLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Title + Subtitle */}
        <div className="title-header-block">
          <h1 className="title-heading">{t.gameTitle}</h1>
          <p className="title-sub">{t.gameSubtitle}</p>
        </div>

        {/* Row 1: Student Name + School Name Inputs */}
        <div className="identity-inputs-row">
          <label className="apple-input-wrap">
            <User size={14} className="apple-input-icon" />
            <input
              type="text"
              className="apple-input"
              value={studentName}
              maxLength={64}
              placeholder={t.studentNamePlaceholder}
              aria-label={t.studentNameLabel}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </label>

          <label className="apple-input-wrap">
            <Building2 size={14} className="apple-input-icon" />
            <input
              type="text"
              className="apple-input"
              value={customSchoolName}
              maxLength={64}
              placeholder={t.schoolNamePlaceholder(activeContent.schoolName)}
              aria-label={t.schoolNameLabel}
              onChange={(e) => setCustomSchoolName(e.target.value)}
            />
          </label>
        </div>

        {/* Row 2: School Region (3T..Kota Besar) + Speech Style (Formal / Kasual) */}
        <div className="context-strip-row">
          <div className="context-group-box">
            <span className="context-group-label">
              <MapPin size={12} />
              <span>{t.regionLabel}</span>
            </span>
            <div className="apple-segmented region-segmented" role="group" aria-label={t.regionLabel}>
              {REGION_DATABASE.map((reg) => {
                const isActive = reg.id === selectedRegion;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    className={`apple-seg-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedRegion(reg.id)}
                    title={reg.content[locale].tagline}
                  >
                    <span
                      className="region-dot"
                      style={{ backgroundColor: reg.accentColor }}
                    />
                    <span>{reg.content[locale].shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="context-group-box">
            <span className="context-group-label">
              <MessageSquare size={12} />
              <span>{t.speechStyleLabel}</span>
            </span>
            <div className="apple-segmented" role="group" aria-label={t.speechStyleLabel}>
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
        </div>

        {/* Row 3: Student Gender (Siswa/Siswi Baru) + Level Tabs (SMP / SMA) */}
        <div className="title-setup-row">
          <div
            className="gender-picker-row"
            role="radiogroup"
            aria-label={t.selectStudentGender}
          >
            {genderOptions.map((opt) => {
              const isSelected = studentGender === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`gender-card-btn ${isSelected ? 'active' : ''}`}
                  style={
                    isSelected
                      ? {
                          borderColor: opt.accent,
                          background: `${opt.accent}24`,
                          boxShadow: `0 4px 16px ${opt.accent}33`,
                        }
                      : undefined
                  }
                  onClick={() => setStudentGender(opt.id)}
                >
                  <img
                    src={opt.avatar}
                    alt={opt.label}
                    className="gender-card-avatar"
                    style={isSelected ? { borderColor: opt.accent } : undefined}
                  />
                  <div className="gender-card-copy">
                    <span className="gender-card-title">{opt.label}</span>
                    <span className="gender-card-sub">{opt.sub}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="level-tabs-row level-tabs-two"
            role="tablist"
            aria-label={t.selectLevelAndTrack}
          >
            {LEVELS.map((lv) => {
              const meta = LEVEL_TAB_LABELS[lv][locale];
              const isActive = lv === activeLevel;
              return (
                <button
                  key={lv}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`level-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectLevel(lv)}
                >
                  <span className="level-tab-title">{meta.title}</span>
                  <span className="level-tab-sub">{meta.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6-Track MPLS Interest & Club Selector Grid (3x2 crisp zero-scroll layout!) */}
        <div className="subject-grid track-grid-3col" role="listbox" aria-label={t.selectLevelAndTrack}>
          {tracksForLevel.map((trk) => {
            const isSelected = trk.id === activeProfile.id;
            return (
              <button
                key={trk.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`subject-chip ${isSelected ? 'selected' : ''}`}
                style={
                  isSelected
                    ? {
                        borderColor: trk.accentColor,
                        boxShadow: `0 0 0 1px ${trk.accentColor}, 0 6px 16px rgba(0,0,0,0.22)`,
                      }
                    : undefined
                }
                onClick={() => setSelectedTrack(trk.id)}
              >
                <div className="subject-chip-top">
                  <span
                    className="subject-chip-dot"
                    style={{ backgroundColor: trk.accentColor }}
                  />
                  <span className="subject-chip-name">{trk.content[locale].trackName}</span>
                </div>
                <span className="subject-chip-tag">{trk.shortTag[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Live Selected Context Preview Strip */}
        <div className="subject-preview-bar">
          <div className="subject-preview-meta">
            <span
              className="subject-rumpun-pill"
              style={{
                borderColor: activeRegion.accentColor,
                background: `${activeRegion.accentColor}20`,
              }}
            >
              {regionContent.shortLabel}
            </span>
            <span
              className="subject-rumpun-pill"
              style={{
                borderColor: activeCat.color,
                background: `${activeCat.color}20`,
              }}
            >
              {activeCat[locale]}
            </span>
            <span className="subject-school-line">
              <BookOpen size={13} />
              <strong>{effectiveSchoolName}</strong>
              <span>•</span>
              <span>{activeContent.gradeLabel}</span>
              <span>•</span>
              <span>{activeContent.gugusName}</span>
            </span>
          </div>
          <div className="subject-logic-line">
            <Sparkles size={13} style={{ color: 'var(--apple-gold-text)', flexShrink: 0 }} />
            <span>
              <strong>{t.trackShowcaseLabel}:</strong> {activeContent.day5ShowcaseTitle}
            </span>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="title-actions" style={{ marginBottom: 0 }}>
          {hasSavedGame && savedProfile && (
            <button
              type="button"
              className="btn-secondary-glass compact-btn"
              disabled={loading}
              onClick={() => void continueSavedGame()}
            >
              <RotateCcw size={15} />
              <span>
                {t.continueGame}
                <span className="cta-long-suffix">
                  {' '}({savedProfile.level} • {savedProfile.content[locale].gugusName})
                </span>
              </span>
            </button>
          )}

          <button
            type="button"
            className="btn-primary-gold"
            disabled={loading}
            onClick={() => void startNewGame()}
          >
            <span>
              {t.startNew}
              <span className="cta-long-suffix">
                {' '}({activeStudentRole} {activeLevel}) — {activeContent.gugusName}
              </span>
            </span>
            <ArrowRight size={18} />
          </button>

          <button
            type="button"
            className="btn-secondary-glass compact-btn"
            onClick={() => setCertPreviewOpen(true)}
          >
            <Award size={15} />
            <span>{t.previewCertBtn}</span>
          </button>
        </div>
      </section>

      {previewReport && (
        <CertificateModal
          open={certPreviewOpen}
          onClose={() => setCertPreviewOpen(false)}
          payload={{
            studentName,
            studentGender,
            customSchoolName,
            regionId: selectedRegion,
            speechStyle,
            avatarUrl: playerChar.avatarUrl,
            profile: activeProfile,
            locale,
            report: previewReport,
            predicateText:
              locale === 'id'
                ? 'Profil Pelajar: Duta Sekolah Aman & 7 KAIH'
                : 'Student Profile: Safe-School & 7 Habits Ambassador',
            isSamplePreview: !isCompletedRun,
          }}
        />
      )}

      <AboutModal
        open={aboutOpen}
        locale={locale}
        onClose={() => setAboutOpen(false)}
      />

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
    </main>
  );
}
