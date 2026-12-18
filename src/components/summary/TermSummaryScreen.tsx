import { useState } from 'react';
import {
  Award,
  BookMarked,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { PILLAR_META, UI_STRINGS } from '../../data/uiStrings';
import {
  CATEGORY_LABELS,
  getTrackProfile,
  resolveSchoolName,
} from '../../data/trackDatabase';
import { getRegionProfile } from '../../data/regionDatabase';
import {
  EIGHT_DIMENSIONS_LIST,
  MARTIN_JOOS_REGISTERS,
  MPLS_REGULATIONS,
  SEVEN_HABITS_LIST,
} from '../../data/mplsMeta';
import { CHARACTERS } from '../../data/characters';
import { generateSwotReport } from '../../core/swotAnalyzer';
import { assetUrl } from '../../core/assetUrl';
import { CertificateModal } from '../modals/CertificateModal';
import { PillarKey } from '../../types/game';

const PREDICATE_LABELS: Record<PillarKey, { id: string; en: string }> = {
  safety: {
    id: 'Profil Pelajar: Duta Sekolah Aman & Anti-Perundungan',
    en: 'Student Profile: Safe-School & Anti-Bullying Ambassador',
  },
  habits: {
    id: 'Profil Pelajar: Teladan 7 Kebiasaan Anak Indonesia Hebat',
    en: 'Student Profile: 7 Great Indonesian Habits Role Model',
  },
  social: {
    id: 'Profil Pelajar: Sahabat Budaya 5S & Komunikator Santun',
    en: 'Student Profile: 5S Hospitality & Poised Communicator',
  },
  growth: {
    id: 'Profil Pelajar: Inovator Muda Kritis & Bijak Digital',
    en: 'Student Profile: Critical Young Innovator & Digital Citizen',
  },
};

export function TermSummaryScreen() {
  const {
    locale,
    story,
    selectedTrackId,
    studentGender,
    selectedRegion,
    speechStyle,
    studentName,
    customSchoolName,
    startNewGame,
    returnToTitle,
  } = useGameStore();

  const [certOpen, setCertOpen] = useState(false);

  const t = UI_STRINGS[locale];
  const profile = getTrackProfile(selectedTrackId);
  const c = profile.content[locale];
  const effectiveSchool = resolveSchoolName(profile, locale, customSchoolName);
  const activeRegion = getRegionProfile(selectedRegion);
  const category = CATEGORY_LABELS[profile.category];
  const playerChar =
    studentGender === 'male' ? CHARACTERS.player_male : CHARACTERS.player_female;
  const displayStudent = studentName.trim() || playerChar.displayName;

  const report = generateSwotReport(story, profile, locale, selectedRegion, speechStyle);
  const predicateText = PREDICATE_LABELS[report.dominant][locale];

  // Circular score ring geometry
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - report.overallScore / 100);

  const statusText = (status: 'excellent' | 'good' | 'improve') => {
    if (status === 'excellent') return t.statusExcellent;
    if (status === 'good') return t.statusGood;
    return t.statusImprove;
  };

  return (
    <main className="summary-screen">
      <img
        src={assetUrl('assets/bg/school_exterior.webp?v=spt2')}
        alt=""
        aria-hidden="true"
        className="vn-bg-img blurred"
      />
      <div className="title-vignette" />

      <section className="summary-card">
        {/* Top Hero: Student Identity + Circular Overall Score Ring */}
        <header className="summary-hero">
          <div className="summary-hero-left">
            <div className="title-crest-badge" style={{ marginBottom: 8 }}>
              <Award size={14} />
              <span>
                {displayStudent} • {t.summaryBadge} • {c.phaseLabel}
              </span>
            </div>

            <div className="summary-identity-row">
              <img
                src={playerChar.avatarUrl}
                alt={displayStudent}
                className="summary-teacher-avatar"
              />
              <div>
                <h1 className="summary-title">{t.summaryTitle(effectiveSchool)}</h1>
                <p className="summary-subtitle">
                  {t.summarySubtitle(c.gradeLabel, c.trackName)}
                </p>
              </div>
            </div>

            <div className="summary-badge-row">
              <span className="summary-predicate-pill">{predicateText}</span>
              <span
                className="subject-rumpun-pill"
                style={{
                  borderColor: activeRegion.accentColor,
                  background: `${activeRegion.accentColor}20`,
                }}
              >
                {activeRegion.content[locale].shortLabel} •{' '}
                {speechStyle === 'formal' ? t.speechFormal : t.speechCasual}
              </span>
              <span
                className="subject-rumpun-pill"
                style={{
                  borderColor: category.color,
                  background: `${category.color}20`,
                }}
              >
                {category[locale]} • {c.gugusName}
              </span>
            </div>
          </div>

          {/* Apple Health-style Overall Score Ring */}
          <div className="score-ring-card" aria-label={`${t.finalScoreTitle}: ${report.overallScore}`}>
            <div className="score-ring-wrap">
              <svg viewBox="0 0 112 112" className="score-ring-svg">
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  className="score-ring-track"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  className="score-ring-fill"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="score-ring-center">
                <span className="score-ring-num">{report.overallScore}</span>
                <span className="score-ring-grade">{report.gradeLetter}</span>
              </div>
            </div>
            <div className="score-ring-caption">
              <div className="score-ring-kicker">{t.finalScoreTitle}</div>
              <div className="score-ring-label">{report.gradeLabel}</div>
            </div>
          </div>
        </header>

        {/* Character & Interest Focus Strip */}
        <div className="summary-focus-note">
          <Sparkles size={14} style={{ color: 'var(--apple-gold-text)', flexShrink: 0 }} />
          <span>
            <strong>{t.growthFocusLabel}:</strong> {c.signatureGrowthFocus} ({c.clubShowcase})
          </span>
        </div>

        {/* 4 Core MPLS Character Pillars with 0-100 Score & Status Pill */}
        <div className="summary-grid">
          {report.pillars.map(({ key, score, status }) => {
            const meta = PILLAR_META[key];
            return (
              <div key={key} className="metric-box">
                <div className="metric-top-row">
                  <span className="metric-name">{meta.label[locale]}</span>
                  <div className="metric-score-cluster">
                    <span className={`metric-status-pill status-${status}`}>
                      {statusText(status)}
                    </span>
                    <span className="metric-score-num" style={{ color: meta.color }}>
                      {score}
                    </span>
                  </div>
                </div>
                <div className="metric-bar-track">
                  <div
                    className="metric-bar-fill"
                    style={{
                      width: `${score}%`,
                      background: meta.color,
                    }}
                  />
                </div>
                <div className="metric-desc">{meta.shortDesc[locale]}</div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Student SWOT Reflection Analysis */}
        <section className="swot-section" aria-label={t.swotHeading}>
          <div className="swot-header">
            <h2 className="swot-title">{t.swotHeading}</h2>
            <p className="swot-sub">{t.swotSubheading}</p>
          </div>

          <div className="swot-grid">
            <article className="swot-card swot-s">
              <div className="swot-card-head">
                <span className="swot-letter">S</span>
                <CheckCircle2 size={16} />
                <h3>{t.swotStrengths}</h3>
              </div>
              <ul className="swot-list">
                {report.strengths.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="swot-card swot-w">
              <div className="swot-card-head">
                <span className="swot-letter">W</span>
                <TrendingUp size={16} />
                <h3>{t.swotWeaknesses}</h3>
              </div>
              <ul className="swot-list">
                {report.weaknesses.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="swot-card swot-o">
              <div className="swot-card-head">
                <span className="swot-letter">O</span>
                <Compass size={16} />
                <h3>{t.swotOpportunities}</h3>
              </div>
              <ul className="swot-list">
                {report.opportunities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="swot-card swot-t">
              <div className="swot-card-head">
                <span className="swot-letter">T</span>
                <ShieldAlert size={16} />
                <h3>{t.swotThreats}</h3>
              </div>
              <ul className="swot-list">
                {report.threats.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Collapsible Official MPLS Regulations, 7 KAIH, 8 Dimensions & Martin Joos Reference */}
        <details className="apple-ref-details">
          <summary className="apple-ref-summary">
            <BookMarked size={15} style={{ color: 'var(--apple-accent)' }} />
            <span>
              {t.regReferenceTitle} &amp; {t.joosReferenceTitle}
            </span>
          </summary>

          <div className="apple-ref-body">
            <div className="ref-reg-list">
              {MPLS_REGULATIONS.map((reg) => (
                <a
                  key={reg.code}
                  href={reg.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ref-reg-item"
                >
                  <div className="ref-reg-head">
                    <strong>{reg.title[locale]}</strong>
                    <ExternalLink size={13} />
                  </div>
                  <span>{reg.summary[locale]}</span>
                </a>
              ))}
            </div>

            <div className="ref-framework-grid">
              <div className="ref-framework-box">
                <div className="ref-framework-head">
                  <HeartHandshake size={13} style={{ color: '#10B981' }} />
                  <strong>
                    {locale === 'id'
                      ? 'Gerakan 7 Kebiasaan Anak Indonesia Hebat (7 KAIH)'
                      : '7 Habits of Great Indonesian Children (7 KAIH)'}
                  </strong>
                </div>
                <div className="ref-chips-strip">
                  {SEVEN_HABITS_LIST.map((item, idx) => (
                    <span key={idx} className="ref-chip-pill ref-chip-habits">
                      {item[locale]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="ref-framework-box">
                <div className="ref-framework-head">
                  <Sparkles size={13} style={{ color: '#3B82F6' }} />
                  <strong>
                    {locale === 'id'
                      ? '8 Dimensi Profil Lulusan'
                      : '8 Graduate Profile Dimensions'}
                  </strong>
                </div>
                <div className="ref-chips-strip">
                  {EIGHT_DIMENSIONS_LIST.map((item, idx) => (
                    <span key={idx} className="ref-chip-pill ref-chip-profile">
                      {item[locale]}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="ref-joos-grid">
              {Object.values(MARTIN_JOOS_REGISTERS).map((r) => (
                <div key={r.id} className="ref-joos-card" style={{ borderTopColor: r.color }}>
                  <strong style={{ color: r.color }}>{r.label[locale]}</strong>
                  <p>{r.traits[locale]}</p>
                  <small>{r.contextExample[locale]}</small>
                </div>
              ))}
            </div>
          </div>
        </details>

        {/* Completed Friendships & Footer CTAs */}
        <footer className="summary-footer">
          <div>
            <div className="metric-label">{t.arcsCompleted(c.gugusName)}</div>
            <div className="arc-badges">
              {report.completedArcs.length > 0 ? (
                report.completedArcs.map((name) => (
                  <span key={name} className="arc-badge">
                    ✓ {name}
                  </span>
                ))
              ) : (
                <span className="arc-badge">
                  {locale === 'id'
                    ? `Eksplorasi Lintas Teman Baru (${c.gugusName})`
                    : `Cross-Friend Exploration (${c.gugusName})`}
                </span>
              )}
            </div>
          </div>

          <div className="summary-cta-row">
            <button
              type="button"
              className="btn-primary-gold"
              onClick={() => setCertOpen(true)}
            >
              <Download size={17} />
              <span>{t.downloadCertBtn}</span>
            </button>

            <button
              type="button"
              className="btn-secondary-glass"
              onClick={() => void startNewGame()}
            >
              <RotateCcw size={16} />
              <span>{t.playAgain}</span>
            </button>

            <button
              type="button"
              className="btn-secondary-glass"
              onClick={returnToTitle}
            >
              <GraduationCap size={16} />
              <span>{t.changeTrack}</span>
            </button>
          </div>
        </footer>
      </section>

      <CertificateModal
        open={certOpen}
        onClose={() => setCertOpen(false)}
        payload={{
          studentName,
          studentGender,
          customSchoolName,
          regionId: selectedRegion,
          speechStyle,
          avatarUrl: playerChar.avatarUrl,
          profile,
          locale,
          report,
          predicateText,
          isSamplePreview: false,
        }}
      />
    </main>
  );
}
