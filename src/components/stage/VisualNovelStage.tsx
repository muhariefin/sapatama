import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { BACKGROUND_LABELS, BACKGROUND_URLS } from '../../data/zones';
import { CHARACTERS } from '../../data/characters';
import { PILLAR_META, UI_STRINGS } from '../../data/uiStrings';
import { getTrackProfile, resolveSchoolName } from '../../data/trackDatabase';
import { getRegionProfile } from '../../data/regionDatabase';
import { MARTIN_JOOS_REGISTERS } from '../../data/mplsMeta';

type SocialStagingLayout =
  | 'staging-classroom'
  | 'staging-face-to-face'
  | 'staging-open-social'
  | 'staging-forum';

function resolveSocialStaging(backgroundId: string): SocialStagingLayout {
  if (
    backgroundId === 'classroom_empty' ||
    backgroundId === 'classroom_students' ||
    backgroundId === 'science_lab'
  ) {
    return 'staging-classroom';
  }
  if (backgroundId === 'staffroom' || backgroundId === 'home_living') {
    return 'staging-face-to-face';
  }
  if (backgroundId === 'debate_hall') {
    return 'staging-forum';
  }
  return 'staging-open-social';
}

const FACES_SLIGHTLY_RIGHT = new Set([
  'abby',
  'anandita',
  'anais',
  'ethan',
  'grace',
  'maria',
  'natalie',
  'zoe',
]);

export function VisualNovelStage() {
  const {
    locale,
    selectedTrackId,
    studentGender,
    selectedRegion,
    customSchoolName,
    stageState,
    currentText,
    currentChoices,
    pillarToast,
    beatId,
    settings,
    advanceStory,
    selectChoice,
  } = useGameStore();

  const [revealedCount, setRevealedCount] = useState(0);
  const [choicesLocked, setChoicesLocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const isTyping = !settings.instantText && revealedCount < currentText.length;

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (settings.instantText) {
      setRevealedCount(currentText.length);
      return;
    }

    setRevealedCount(0);
    if (!currentText) return;

    timerRef.current = window.setInterval(() => {
      setRevealedCount((prev) => {
        const next = prev + 2;
        if (next >= currentText.length) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          return currentText.length;
        }
        return next;
      });
    }, 18);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [beatId, currentText, settings.instantText]);

  useEffect(() => {
    if (currentChoices.length === 0) {
      setChoicesLocked(false);
      return;
    }
    setChoicesLocked(true);
    const id = window.setTimeout(() => setChoicesLocked(false), 250);
    return () => window.clearTimeout(id);
  }, [beatId, currentChoices.length]);

  const handleBoxTap = () => {
    if (isTyping) {
      setRevealedCount(currentText.length);
      return;
    }
    if (currentChoices.length === 0) {
      advanceStory();
    }
  };

  const handleStageTap = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, .vn-choice-stack, .vn-text-box')) {
      return;
    }
    if (isTyping || currentChoices.length === 0) {
      handleBoxTap();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (currentChoices.length === 0) {
          e.preventDefault();
          handleBoxTap();
        }
      } else if (!choicesLocked && !isTyping && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentChoices[idx]) {
          e.preventDefault();
          selectChoice(currentChoices[idx].index);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const bgUrl = BACKGROUND_URLS[stageState.backgroundId] ?? BACKGROUND_URLS.classroom_empty;
  const leftChar = stageState.leftSlot ? CHARACTERS[stageState.leftSlot.characterId] : null;
  const rightChar = stageState.rightSlot ? CHARACTERS[stageState.rightSlot.characterId] : null;
  const speakerChar = stageState.speakerId ? CHARACTERS[stageState.speakerId] : null;

  const playerChar =
    studentGender === 'male' ? CHARACTERS.player_male : CHARACTERS.player_female;
  const activeProfile = getTrackProfile(selectedTrackId);
  const schoolName = resolveSchoolName(activeProfile, locale, customSchoolName);
  const activeRegion = getRegionProfile(selectedRegion);
  const activeRegister =
    stageState.register ? MARTIN_JOOS_REGISTERS[stageState.register] : MARTIN_JOOS_REGISTERS.consultative;

  const hasSpeaker = Boolean(speakerChar);
  const hasChoices = currentChoices.length > 0 && !isTyping;

  const resolvedChoiceSide: 'left' | 'right' =
    stageState.choiceSide === 'auto'
      ? hasSpeaker
        ? 'left'
        : 'right'
      : stageState.choiceSide;

  let boxStateClass = 'state-narration';
  if (hasSpeaker && hasChoices && resolvedChoiceSide === 'left') {
    boxStateClass = 'state-dialogue-choices';
  } else if (!hasSpeaker && hasChoices && resolvedChoiceSide === 'right') {
    boxStateClass = 'state-narration-choices';
  } else if (hasSpeaker) {
    boxStateClass = 'state-dialogue';
  }

  const isSoloNarration = !leftChar && !rightChar;
  const showPlayerOnLeft =
    !leftChar && !(hasChoices && resolvedChoiceSide === 'left');

  const dualActive = Boolean((leftChar || showPlayerOnLeft) && rightChar);
  const stagingLayout = resolveSocialStaging(stageState.backgroundId);

  let leftDepth: 'role-foreground' | 'role-background' | 'role-balanced' = 'role-balanced';
  let rightDepth: 'role-foreground' | 'role-background' | 'role-balanced' = 'role-balanced';

  if (dualActive) {
    if (leftChar) {
      if (stageState.speakerId === leftChar.id) {
        leftDepth = 'role-foreground';
        rightDepth = 'role-background';
      } else if (rightChar && stageState.speakerId === rightChar.id) {
        leftDepth = 'role-background';
        rightDepth = 'role-foreground';
      } else {
        leftDepth = 'role-foreground';
        rightDepth = 'role-background';
      }
    } else if (showPlayerOnLeft && rightChar) {
      if (stageState.speakerId === rightChar.id && !hasChoices) {
        leftDepth = 'role-background';
        rightDepth = 'role-foreground';
      } else {
        leftDepth = 'role-foreground';
        rightDepth = 'role-background';
      }
    }
  } else {
    leftDepth = 'role-foreground';
    rightDepth = 'role-foreground';
  }

  const leftDimmed = dualActive && leftDepth === 'role-background';
  const rightDimmed = dualActive && rightDepth === 'role-background';

  const sceneVisualPhotoUrl =
    stageState.backgroundId === 'staffroom'
      ? BACKGROUND_URLS.convo_general
      : bgUrl;
  const sceneVisualLabel =
    stageState.backgroundId === 'staffroom'
      ? BACKGROUND_LABELS.convo_general[locale]
      : (BACKGROUND_LABELS[stageState.backgroundId]?.[locale] ??
        BACKGROUND_LABELS.convo_general[locale]);

  const displayedText = currentText.slice(0, revealedCount);
  const renderFormattedText = (raw: string) => {
    const segments = raw.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return segments.map((seg, i) => {
      if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
        return <strong key={i}>{seg.slice(2, -2)}</strong>;
      }
      if (seg.startsWith('*') && seg.endsWith('*') && seg.length > 2) {
        return <em key={i}>{seg.slice(1, -1)}</em>;
      }
      return <span key={i}>{seg}</span>;
    });
  };
  const toastMeta = pillarToast ? PILLAR_META[pillarToast.key] : null;
  const t = UI_STRINGS[locale];

  return (
    <main className="vn-stage" aria-label="MPLS Story Scene" onClick={handleStageTap}>
      {/* Z-0: Blurred Depth-of-Field Background */}
      <img
        key={stageState.backgroundId}
        src={bgUrl}
        alt=""
        aria-hidden="true"
        className={`vn-bg-img ${stageState.backgroundBlurred ? 'blurred' : ''}`}
      />

      {/* Top-left subtle Location, Region & Martin Joos Register Pills */}
      <div className="vn-top-left-stack">
        <div className="vn-top-pill-row">
          <div className="vn-location-pill">
            <img
              src={playerChar.avatarUrl}
              alt={playerChar.displayName}
              className="vn-location-avatar"
            />
            <MapPin size={13} style={{ color: 'var(--apple-accent)', flexShrink: 0 }} />
            <span>
              <strong>{BACKGROUND_LABELS[stageState.backgroundId]?.[locale] ?? schoolName}</strong>
              {' • '}
              {schoolName} ({activeRegion.content[locale].shortLabel})
            </span>
          </div>

          <div
            className="vn-register-pill"
            style={{ borderColor: `${activeRegister.color}88` }}
            title={`${activeRegister.label[locale]} — ${activeRegister.traits[locale]}`}
          >
            <span
              className="vn-register-dot"
              style={{ backgroundColor: activeRegister.color }}
            />
            <span>{activeRegister.shortPill[locale]}</span>
          </div>
        </div>

        {/* Subtle Non-Intrusive MPLS Pillar Reflection Pill */}
        {pillarToast && toastMeta && (
          <div
            key={pillarToast.id}
            className="competency-toast"
            style={{ borderColor: toastMeta.color }}
            role="status"
            aria-live="polite"
          >
            <Sparkles size={14} style={{ color: toastMeta.color, flexShrink: 0 }} />
            <span>
              <strong style={{ color: toastMeta.color }}>{t.pillarToastPrefix}:</strong>{' '}
              {toastMeta.label[locale]}
            </span>
          </div>
        )}
      </div>

      {/* Z-8: Crisp Unblurred General Scene Card (during solo/narration beats) */}
      {isSoloNarration && (
        <figure
          key={`photo-${stageState.backgroundId}`}
          className={`vn-scene-photo-card ${hasChoices ? 'compact-for-choices' : ''}`}
        >
          <img
            src={sceneVisualPhotoUrl}
            alt={sceneVisualLabel}
            className="vn-scene-photo-img"
          />
          <figcaption className="vn-scene-photo-caption">
            <span className="vn-scene-photo-kicker">{t.sceneVisualTag}</span>
            <span>
              {sceneVisualLabel} • {schoolName}
            </span>
          </figcaption>
        </figure>
      )}

      {/* Z-10: Proportional Social-Location Character Stage (Depan-Belakang & Berhadapan) */}
      <div
        className={`vn-portraits-layer ${stagingLayout} ${dualActive ? 'dual-cast' : 'solo-cast'} ${
          hasChoices ? 'with-choices' : ''
        }`}
      >
        {leftChar && (
          <div
            key={`left-${leftChar.id}`}
            className={`vn-portrait-slot npc-slot left ${leftDepth} ${leftDimmed ? 'dimmed' : ''}`}
          >
            <img
              src={leftChar.portraitUrl}
              alt={leftChar.displayName}
              className="vn-portrait-img"
            />
          </div>
        )}

        {showPlayerOnLeft && (
          <div
            key={`player-${playerChar.id}`}
            className={`vn-portrait-slot left player-slot ${leftDepth} ${leftDimmed ? 'dimmed' : ''}`}
          >
            <img
              src={playerChar.portraitUrl}
              alt={playerChar.displayName}
              className="vn-portrait-img"
            />
          </div>
        )}

        {rightChar && (
          <div
            key={`right-${rightChar.id}`}
            className={`vn-portrait-slot npc-slot right ${rightDepth} ${rightDimmed ? 'dimmed' : ''}`}
          >
            <img
              src={rightChar.portraitUrl}
              alt={rightChar.displayName}
              className={`vn-portrait-img ${
                dualActive && FACES_SLIGHTLY_RIGHT.has(rightChar.id) ? 'face-inward' : ''
              }`}
            />
          </div>
        )}
      </div>

      {/* Z-25 / Z-40: Dialogue / Narration Box + Choice Stack IN FRONT + Gold Next CTA */}
      <div
        className={`vn-dialogue-region ${
          hasChoices ? `has-choices choices-side-${resolvedChoiceSide}` : ''
        }`}
      >
        <div className={`vn-text-box-wrapper ${boxStateClass}`}>
          {speakerChar && (
            <div
              className={`vn-speaker-row ${
                rightChar && stageState.speakerId === rightChar.id && (!leftChar || stageState.speakerId !== leftChar.id)
                  ? 'align-right'
                  : 'align-left'
              }`}
            >
              <div className="vn-speaker-pill">{speakerChar.displayName}</div>
            </div>
          )}
          <div
            className="vn-text-box"
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              handleBoxTap();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleBoxTap();
            }}
          >
            <p className="vn-text-content" aria-live="polite">
              {renderFormattedText(displayedText)}
            </p>
          </div>
        </div>

        {currentChoices.length === 0 && (
          <button
            type="button"
            className="gold-next-btn vn-next-arrow"
            onClick={(e) => {
              e.stopPropagation();
              handleBoxTap();
            }}
            aria-label="Next"
          >
            <ArrowRight size={28} strokeWidth={2.8} />
          </button>
        )}

        {hasChoices && (
          <div
            key={`choices-${beatId}`}
            className={`vn-choice-stack side-${resolvedChoiceSide}`}
            role="group"
            aria-label={t.playerChoiceHeading(playerChar.displayName)}
          >
            <div className="vn-choice-header">
              <img
                src={playerChar.avatarUrl}
                alt={playerChar.displayName}
                className="vn-choice-header-avatar"
              />
              <span>{t.playerChoiceHeading(playerChar.displayName)}</span>
            </div>

            {currentChoices.map((choice, idx) => (
              <button
                key={choice.index}
                type="button"
                disabled={choicesLocked}
                className="vn-choice-pill"
                onClick={() => selectChoice(choice.index)}
              >
                <span className="vn-choice-num">{idx + 1}</span>
                <span className="vn-choice-label">{choice.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
