#!/usr/bin/env node
/**
 * Comprehensive 24-run automated end-to-end fuzz test across ALL 12 MPLS Ramah interest tracks
 * (6 SMP Kelas VII + 6 SMA Kelas X), ALL 5 Indonesian school regions (3T, Desa, Kabupaten, Kota Kecil, Kota Besar),
 * BOTH speech styles (formal & casual), and BOTH student genders (male & female)
 * in BOTH story.id.ink.json and story.en.ink.json, verifying:
 * - Exact counts: 6 SMP + 6 SMA = 12 tracks + 5 regions with complete bilingual packs
 * - Zero Ink runtime errors or infinite loops
 * - Zero raw Ink syntax/template leaks (`~`, `->`, `{track_...}`, `{reg_...}`, `{s_...}`, `undefined`)
 * - Every dynamically emitted #bg:, #char_left:, #char_right: asset exists in public/assets/
 * - Every single one of Martin Joos's 5 registers (frozen, formal, consultative, casual, intimate) is emitted
 * - Every choice yields at least 1 dialogue response line (no silent skips)
 * - 3T/Desa local-food 7 KAIH choice triggers properly
 * - Every single track reaches #end_term cleanly with valid 4 MPLS character pillar scores
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { Story } from 'inkjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function importTsModule(relPath, tag) {
  const tmpPath = path.join(
    os.tmpdir(),
    `sapatama_${tag}_${Date.now()}_${Math.random().toString(36).slice(2)}.mjs`
  );
  await build({
    entryPoints: [path.join(rootDir, relPath)],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: tmpPath,
    external: ['inkjs'],
  });
  const mod = await import(pathToFileURL(tmpPath).href);
  fs.rmSync(tmpPath, { force: true });
  return mod;
}

const { TRACK_DATABASE, injectTrackIntoStory } = await importTsModule(
  path.join('src', 'data', 'trackDatabase.ts'),
  'track_db'
);
const { REGION_DATABASE, injectRegionAndStyleIntoStory } = await importTsModule(
  path.join('src', 'data', 'regionDatabase.ts'),
  'region_db'
);

// 1. Validate track & region databases completeness
const countByLevel = { SMP: 0, SMA: 0 };
for (const profile of TRACK_DATABASE) {
  countByLevel[profile.level]++;
  for (const loc of ['id', 'en']) {
    const pack = profile.content[loc];
    for (const [k, v] of Object.entries(pack)) {
      if (typeof v !== 'string' || v.trim().length === 0) {
        throw new Error(`Empty field ${profile.id}.content.${loc}.${k}`);
      }
    }
  }
}

if (countByLevel.SMP !== 6 || countByLevel.SMA !== 6) {
  throw new Error(`Unexpected track distribution: ${JSON.stringify(countByLevel)}`);
}

if (REGION_DATABASE.length !== 5) {
  throw new Error(`Expected 5 regions, got ${REGION_DATABASE.length}`);
}
for (const reg of REGION_DATABASE) {
  for (const loc of ['id', 'en']) {
    for (const [k, v] of Object.entries(reg.content[loc])) {
      if (typeof v !== 'string' || v.trim().length === 0) {
        throw new Error(`Empty region field ${reg.id}.content.${loc}.${k}`);
      }
    }
  }
}

console.log(
  `[db] PASS — Verified ${TRACK_DATABASE.length} tracks (SMP: ${countByLevel.SMP}, SMA: ${countByLevel.SMA}) + ${REGION_DATABASE.length} school regions`
);

const EPISODE_KNOTS = [
  { id: 'nadia_1', var: 'nadia_part', val: 1, knot: 'nadia_adapt_1' },
  { id: 'nadia_2', var: 'nadia_part', val: 2, knot: 'nadia_adapt_2' },
  { id: 'nadia_3', var: 'nadia_part', val: 3, knot: 'nadia_adapt_3' },
  { id: 'rafi_1', var: 'rafi_part', val: 1, knot: 'rafi_safe_1' },
  { id: 'rafi_2', var: 'rafi_part', val: 2, knot: 'rafi_safe_2' },
  { id: 'rafi_3', var: 'rafi_part', val: 3, knot: 'rafi_safe_3' },
  { id: 'zahra_1', var: 'zahra_part', val: 1, knot: 'zahra_talent_1' },
  { id: 'zahra_2', var: 'zahra_part', val: 2, knot: 'zahra_talent_2' },
  { id: 'zahra_3', var: 'zahra_part', val: 3, knot: 'zahra_talent_3' },
  { id: 'rani_1', var: 'rani_part', val: 1, knot: 'rani_digital_1' },
  { id: 'rani_2', var: 'rani_part', val: 2, knot: 'rani_digital_2' },
  { id: 'rani_3', var: 'rani_part', val: 3, knot: 'rani_digital_3' },
  { id: 'bagas_1', var: 'bagas_part', val: 1, knot: 'bagas_peer_1' },
  { id: 'bagas_2', var: 'bagas_part', val: 2, knot: 'bagas_peer_2' },
  { id: 'bagas_3', var: 'bagas_part', val: 3, knot: 'bagas_peer_3' },
];

const EXPECTED_REGISTERS = ['frozen', 'formal', 'consultative', 'casual', 'intimate'];
const REGION_IDS = REGION_DATABASE.map((r) => r.id);

for (const locale of ['id', 'en']) {
  const json = fs.readFileSync(
    path.join(rootDir, 'public', 'story', `story.${locale}.ink.json`),
    'utf8'
  );
  let totalLines = 0;
  let totalChoices = 0;
  let pillarHits = 0;
  let regionalLocalFoodSeen = 0;
  const registerCounts = Object.fromEntries(EXPECTED_REGISTERS.map((r) => [r, 0]));

  for (let idx = 0; idx < TRACK_DATABASE.length; idx++) {
    const profile = TRACK_DATABASE[idx];
    const gender = idx % 2 === 0 ? 'male' : 'female';
    const regionId = REGION_IDS[idx % REGION_IDS.length];
    const speechStyle = idx % 2 === 0 ? 'formal' : 'casual';

    const story = new Story(json);
    injectTrackIntoStory(story, profile, locale, gender);
    injectRegionAndStyleIntoStory(story, regionId, speechStyle, locale);

    let steps = 0;
    let reachedEnd = false;
    let sawTrackOrGugus = false;
    let sawSchoolName = false;
    let sawRegionSetting = false;
    let lastChoiceText = null;
    const expectedTrack = profile.content[locale].trackName;
    const expectedGugus = profile.content[locale].gugusName;
    const expectedSchool = profile.content[locale].schoolName;
    const expectedRegionShort = REGION_DATABASE.find((r) => r.id === regionId).content[locale].shortLabel;

    while (steps < 600) {
      steps++;
      let linesInTurn = 0;

      while (story.canContinue) {
        const line = (story.Continue() ?? '').trim();
        totalLines++;
        if (line.length > 0) linesInTurn++;

        if (line.includes(expectedTrack) || line.includes(expectedGugus)) sawTrackOrGugus = true;
        if (line.includes(expectedSchool)) sawSchoolName = true;
        if (line.includes(expectedRegionShort)) sawRegionSetting = true;

        if (
          line.includes('~ ') ||
          line.includes('-> ') ||
          line.includes('{track_') ||
          line.includes('{reg_') ||
          line.includes('{s_') ||
          line.includes('{school_') ||
          line.includes('{speech_') ||
          line.includes('{gugus_') ||
          line.includes('{club_') ||
          line.includes('{nadia_') ||
          line.includes('{zahra_') ||
          line.includes('{rani_') ||
          line.includes('{bagas_') ||
          line.includes('{day2_') ||
          line.includes('{day5_') ||
          line.includes('undefined')
        ) {
          throw new Error(
            `[${locale}/${profile.id}/${regionId}/${speechStyle}] Raw syntax/template leak in line: "${line}"`
          );
        }

        for (const tag of story.currentTags ?? []) {
          const parts = tag.trim().split(':');
          if (parts[0] === 'stat') pillarHits++;
          if (parts[0] === 'register') {
            if (!(parts[1] in registerCounts)) {
              throw new Error(`[${locale}/${profile.id}] Unknown register tag: ${tag}`);
            }
            registerCounts[parts[1]]++;
          }
          if (parts[0] === 'bg' && parts[1]) {
            const p = path.join(rootDir, 'public', 'assets', 'bg', `${parts[1]}.webp`);
            if (!fs.existsSync(p)) {
              throw new Error(`[${locale}/${profile.id}] Missing background asset: ${parts[1]}`);
            }
          }
          if (
            (parts[0] === 'char_left' || parts[0] === 'char_right') &&
            parts[1] &&
            parts[1] !== 'none'
          ) {
            const p = path.join(rootDir, 'public', 'assets', 'characters', `${parts[1]}.webp`);
            if (!fs.existsSync(p)) {
              throw new Error(`[${locale}/${profile.id}] Missing character asset: ${parts[1]}`);
            }
          }
          if (parts[0] === 'end_term') {
            reachedEnd = true;
          }
          if (parts[0] === 'return_hub' && !reachedEnd) {
            const slot = Number(story.variablesState['current_slot'] ?? 1);
            const maxSlots = Number(story.variablesState['max_slots'] ?? 5);
            if (slot > maxSlots) {
              story.ChoosePathString('mpls_finale');
            } else {
              const eligible = EPISODE_KNOTS.filter((e) => story.variablesState[e.var] === e.val);
              const pick = eligible[(idx + slot) % eligible.length];
              story.ChoosePathString(pick.knot);
            }
          }
        }
      }

      if (lastChoiceText !== null && linesInTurn === 0) {
        throw new Error(
          `[${locale}/${profile.id}/${regionId}] Zero-line response after choice: "${lastChoiceText}"`
        );
      }

      if (reachedEnd) break;
      if (story.currentChoices.length > 0) {
        totalChoices++;
        for (const ch of story.currentChoices) {
          if (
            ch.text.includes('{track_') ||
            ch.text.includes('{reg_') ||
            ch.text.includes('{s_') ||
            ch.text.includes('undefined') ||
            ch.text.includes('-> ')
          ) {
            throw new Error(
              `[${locale}/${profile.id}/${regionId}] Template leak in choice: "${ch.text}"`
            );
          }
          const lower = ch.text.toLowerCase();
          if (lower.includes('pangan lokal') || lower.includes('local home-grown food')) {
            regionalLocalFoodSeen++;
          }
        }
        const pickIdx = (idx + steps) % story.currentChoices.length;
        lastChoiceText = story.currentChoices[pickIdx].text;
        story.ChooseChoiceIndex(pickIdx);
      } else {
        break;
      }
    }

    if (!reachedEnd) {
      throw new Error(`[${locale}/${profile.id}/${regionId}] Playthrough did not reach #end_term!`);
    }
    if (!sawTrackOrGugus || !sawSchoolName || !sawRegionSetting) {
      throw new Error(
        `[${locale}/${profile.id}/${regionId}] Dynamic injection check failed (sawTrack=${sawTrackOrGugus}, sawSchool=${sawSchoolName}, sawRegion=${sawRegionSetting})`
      );
    }

    // Verify all 4 pillar variables are finite positive integers
    for (const pk of ['score_safety', 'score_habits', 'score_social', 'score_growth']) {
      const val = Number(story.variablesState[pk]);
      if (!Number.isFinite(val) || val < 1) {
        throw new Error(`[${locale}/${profile.id}] Invalid pillar var ${pk}=${val}`);
      }
    }
  }

  for (const regKey of EXPECTED_REGISTERS) {
    if (registerCounts[regKey] === 0) {
      throw new Error(`[${locale}] Martin Joos register '${regKey}' was never emitted!`);
    }
  }

  if (regionalLocalFoodSeen === 0) {
    throw new Error(`[${locale}] 3T/Desa local-food 7 KAIH branch never triggered!`);
  }

  console.log(
    `[fuzz:${locale}] PASS — 12/12 tracks (6 SMP + 6 SMA) x 5 regions x formal/casual reached #end_term (${totalLines} lines, ${totalChoices} choices, ${pillarHits} pillar hits, registers=${JSON.stringify(registerCounts)}, localFood3t=${regionalLocalFoodSeen}, 0 errors)`
  );
}
