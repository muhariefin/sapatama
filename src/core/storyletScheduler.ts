import { Story } from 'inkjs';
import { STORYLET_EPISODES } from '../data/episodes';
import { StoryletEpisode } from '../types/game';

export function getEligibleEpisodes(
  story: Story | null,
  completedIds: string[],
  currentSlot: number
): StoryletEpisode[] {
  if (!story) return [];
  const completedSet = new Set(completedIds);

  const eligible = STORYLET_EPISODES.filter((ep) => {
    if (completedSet.has(ep.id)) return false;
    const cond = ep.unlockConditions;
    if (cond.minSlot !== undefined && currentSlot < cond.minSlot) return false;
    if (cond.maxSlot !== undefined && currentSlot > cond.maxSlot) return false;
    if (cond.requiredCompletedIds) {
      for (const req of cond.requiredCompletedIds) {
        if (!completedSet.has(req)) return false;
      }
    }
    if (cond.requiredInkVars) {
      for (const [k, expected] of Object.entries(cond.requiredInkVars)) {
        const actual = story.variablesState[k];
        if (actual !== expected) return false;
      }
    }
    return true;
  });

  // Sort by priority descending and cap to 5 icons (matching reference hub UI)
  eligible.sort((a, b) => b.priority - a.priority);
  return eligible.slice(0, 5);
}
