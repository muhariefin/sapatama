import {
  CharacterExpression,
  ChoiceSide,
  MartinJoosRegister,
  PillarKey,
  StageState,
} from '../types/game';

export interface ParsedTagResult {
  nextStage: StageState;
  sfxToPlay: string[];
  pillarHit?: PillarKey;
  completedArc?: { arcId: string; part: number };
  returnToHub: boolean;
  endTerm: boolean;
}

const VALID_EXPRS = new Set<CharacterExpression>([
  'neutral',
  'happy',
  'worried',
  'annoyed',
  'thoughtful',
  'amused',
]);

const VALID_PILLARS = new Set<PillarKey>(['safety', 'habits', 'social', 'growth']);

const VALID_REGISTERS = new Set<MartinJoosRegister>([
  'frozen',
  'formal',
  'consultative',
  'casual',
  'intimate',
]);

function normalizeExpr(raw?: string): CharacterExpression {
  if (raw && VALID_EXPRS.has(raw as CharacterExpression)) {
    return raw as CharacterExpression;
  }
  return 'neutral';
}

export function parseInkTags(tags: string[], current: StageState): ParsedTagResult {
  const nextStage: StageState = {
    ...current,
    choiceSide: 'auto',
  };
  const sfxToPlay: string[] = [];
  let pillarHit: PillarKey | undefined;
  let completedArc: { arcId: string; part: number } | undefined;
  let returnToHub = false;
  let endTerm = false;

  for (const rawTag of tags) {
    const trimmed = rawTag.trim();
    if (!trimmed) continue;
    const parts = trimmed.split(':');
    const key = parts[0];

    switch (key) {
      case 'bg': {
        if (parts[1]) {
          nextStage.backgroundId = parts[1];
          nextStage.backgroundBlurred = parts[2] !== 'sharp';
        }
        break;
      }
      case 'char_left': {
        if (parts[1] === 'none' || !parts[1]) {
          nextStage.leftSlot = null;
        } else {
          nextStage.leftSlot = {
            characterId: parts[1],
            expression: normalizeExpr(parts[2]),
          };
        }
        break;
      }
      case 'char_right': {
        if (parts[1] === 'none' || !parts[1]) {
          nextStage.rightSlot = null;
        } else {
          nextStage.rightSlot = {
            characterId: parts[1],
            expression: normalizeExpr(parts[2]),
          };
        }
        break;
      }
      case 'char_clear': {
        nextStage.leftSlot = null;
        nextStage.rightSlot = null;
        break;
      }
      case 'speaker': {
        nextStage.speakerId = parts[1] === 'none' || !parts[1] ? null : parts[1];
        break;
      }
      case 'choice_side': {
        if (parts[1] === 'left' || parts[1] === 'right' || parts[1] === 'auto') {
          nextStage.choiceSide = parts[1] as ChoiceSide;
        }
        break;
      }
      case 'bgm': {
        nextStage.bgmTrackId = parts[1] === 'stop' ? null : parts[1] ?? null;
        break;
      }
      case 'sfx': {
        if (parts[1]) sfxToPlay.push(parts[1]);
        break;
      }
      case 'stat': {
        if (parts[1] && VALID_PILLARS.has(parts[1] as PillarKey)) {
          pillarHit = parts[1] as PillarKey;
        }
        break;
      }
      case 'complete_arc': {
        if (parts[1] && parts[2]) {
          completedArc = { arcId: parts[1], part: Number(parts[2]) };
        }
        break;
      }
      case 'return_hub': {
        returnToHub = true;
        break;
      }
      case 'end_term': {
        endTerm = true;
        break;
      }
      case 'register': {
        if (parts[1] && VALID_REGISTERS.has(parts[1] as MartinJoosRegister)) {
          nextStage.register = parts[1] as MartinJoosRegister;
        }
        break;
      }
      default:
        break;
    }
  }

  return { nextStage, sfxToPlay, pillarHit, completedArc, returnToHub, endTerm };
}
