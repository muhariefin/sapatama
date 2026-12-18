import { ArrowRight } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { HUB_ZONES } from '../../data/zones';
import { CHARACTERS } from '../../data/characters';
import { UI_STRINGS } from '../../data/uiStrings';
import { formatEpisodeBlurb } from '../../data/episodes';
import { getTrackProfile, resolveSchoolName } from '../../data/trackDatabase';
import { getRegionProfile } from '../../data/regionDatabase';
import { assetUrl } from '../../core/assetUrl';

export function CampusHub() {
  const {
    locale,
    selectedTrackId,
    studentGender,
    selectedRegion,
    studentName,
    customSchoolName,
    currentSlot,
    maxSlots,
    eligibleEpisodes,
    selectedHubEpisodeId,
    selectHubEpisode,
    launchSelectedEpisode,
  } = useGameStore();

  const t = UI_STRINGS[locale];
  const profile = getTrackProfile(selectedTrackId);
  const trackContent = profile.content[locale];
  const effectiveSchool = resolveSchoolName(profile, locale, customSchoolName);
  const regionProfile = getRegionProfile(selectedRegion);
  const playerChar =
    studentGender === 'male' ? CHARACTERS.player_male : CHARACTERS.player_female;
  const displayStudent = studentName.trim() || playerChar.displayName;

  const activeEpisode =
    eligibleEpisodes.find((e) => e.id === selectedHubEpisodeId) ?? eligibleEpisodes[0];
  const activeZone = activeEpisode ? HUB_ZONES[activeEpisode.hubZoneId] : null;
  const activeChar = activeEpisode ? CHARACTERS[activeEpisode.focusCharacterId] : null;

  return (
    <main className="campus-hub" aria-label="Campus Hub">
      {/* Layer 0: Base Illustrated Sapatama Campus Panorama */}
      <img
        src={assetUrl('assets/hub/campus_base.webp?v=spt2')}
        alt={effectiveSchool}
        className="hub-base-img"
      />

      {/* Layer 1: Subtle Zone Halo + Slowly Animated Apple Map Location Pointers */}
      <svg
        className="hub-zone-svg"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Object.values(HUB_ZONES).map((zone) => {
          const isActive = activeZone?.id === zone.id;
          const hasEligibleInZone = eligibleEpisodes.some((ep) => ep.hubZoneId === zone.id);
          return (
            <g key={zone.id}>
              <path
                d={zone.svgPathData}
                className={`hub-zone-path ${isActive ? 'active' : ''}`}
                fill={zone.accentHex}
                fillOpacity={isActive ? 0.11 : 0}
                stroke={zone.accentHex}
                strokeWidth={isActive ? 2.2 : 0}
                strokeOpacity={isActive ? 0.72 : 0}
                strokeLinejoin="round"
                style={{
                  filter: isActive ? `drop-shadow(0 0 10px ${zone.accentHex}88)` : 'none',
                }}
              />

              {!isActive && hasEligibleInZone && (
                <g transform={`translate(${zone.pinX}, ${zone.pinY})`} className="hub-waypoint-group">
                  <circle
                    r="16"
                    fill={zone.accentHex}
                    fillOpacity="0.22"
                    className="hub-waypoint-pulse"
                  />
                  <circle
                    r="7"
                    fill={zone.accentHex}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                </g>
              )}

              {isActive && (
                <g transform={`translate(${zone.pinX}, ${zone.pinY})`}>
                  <circle
                    r="18"
                    fill="none"
                    stroke={zone.accentHex}
                    strokeWidth="2.5"
                    className="hub-pin-ripple"
                  />
                  <ellipse cx="0" cy="3" rx="14" ry="5" fill="rgba(0,0,0,0.28)" />
                  <circle r="6" fill={zone.accentHex} stroke="#ffffff" strokeWidth="2.2" />

                  <g className="hub-pin-float">
                    <path
                      d="M 0,-6 C -15,-22 -24,-34 -24,-48 C -24,-61.5 -13.2,-72 0,-72 C 13.2,-72 24,-61.5 24,-48 C 24,-34 15,-22 0,-6 Z"
                      fill={zone.accentHex}
                      stroke="#ffffff"
                      strokeWidth="3.2"
                      style={{ filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.34))' }}
                    />
                    <circle cx="0" cy="-48" r="8.5" fill="#ffffff" />
                  </g>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Layer 2: Top Prompt Header Banner */}
      <header className="hub-top-banner">
        <p className="hub-prompt-text">{t.hubPrompt}</p>
        <div className="hub-sub-row">
          <span
            className="hub-subject-pill"
            style={{ borderColor: profile.accentColor }}
          >
            <img
              src={playerChar.avatarUrl}
              alt={playerChar.displayName}
              className="hub-teacher-mini-avatar"
            />
            <span>
              {displayStudent} • {effectiveSchool} ({regionProfile.content[locale].shortLabel}) •{' '}
              {trackContent.gradeLabel} ({trackContent.gugusName})
            </span>
          </span>
          <span className="hub-week-pill">
            {t.slotCounter(currentSlot, maxSlots)}
          </span>
          <span>{t.hubSubPrompt}</span>
        </div>
      </header>

      {/* Layer 3: Dynamic Row of Peer Check-In Avatar Tokens */}
      <nav className="hub-token-bar" aria-label="Available MPLS Peers">
        {eligibleEpisodes.map((ep) => {
          const char = CHARACTERS[ep.focusCharacterId];
          const zone = HUB_ZONES[ep.hubZoneId];
          const isSelected = activeEpisode?.id === ep.id;
          if (!char) return null;

          return (
            <button
              key={ep.id}
              type="button"
              className={`hub-token-btn ${isSelected ? 'selected' : ''}`}
              style={
                isSelected
                  ? {
                      borderColor: zone.accentHex,
                      boxShadow: `0 0 0 3px ${zone.accentHex}44, 0 10px 24px rgba(0, 0, 0, 0.36)`,
                    }
                  : undefined
              }
              onClick={() => selectHubEpisode(ep.id)}
              aria-pressed={isSelected}
              aria-label={`${ep.title[locale]} (${char.displayName})`}
              title={ep.title[locale]}
            >
              <span className="hub-token-circle">
                <img src={char.avatarUrl} alt={char.displayName} className="hub-token-img" />
                <span
                  className="hub-token-tint"
                  style={{ backgroundColor: zone.accentHex }}
                />
              </span>
              {isSelected && (
                <span
                  className="hub-token-pointer"
                  style={{ borderTopColor: zone.accentHex }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Layer 4: Glassmorphic Episode Preview Card + Overlapping Gold CTA */}
      {activeEpisode && activeChar && activeZone && (
        <section className="hub-card-wrap" key={activeEpisode.id}>
          <div className="hub-preview-card">
            <div className="hub-card-copy">
              <div className="hub-zone-tag" style={{ color: activeZone.accentHex }}>
                <span
                  className="hub-zone-dot"
                  style={{ backgroundColor: activeZone.accentHex }}
                />
                <span>{activeZone.label[locale]}</span>
              </div>
              <h2 className="hub-card-title">{activeEpisode.title[locale]}</h2>
              <p className="hub-card-blurb">
                {formatEpisodeBlurb(
                  activeEpisode.blurb[locale],
                  profile,
                  locale,
                  customSchoolName
                )}
              </p>
            </div>

            <div className="hub-card-portrait-box">
              <img
                src={activeChar.portraitUrl}
                alt={activeChar.displayName}
                className="hub-card-portrait"
              />
            </div>

            <button
              type="button"
              className="gold-next-btn hub-launch-btn"
              onClick={launchSelectedEpisode}
              aria-label={t.chooseCheckinHint}
              title={t.chooseCheckinHint}
            >
              <span className="hub-launch-label">{t.hubLaunchCta}</span>
              <ArrowRight size={28} strokeWidth={2.8} />
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
