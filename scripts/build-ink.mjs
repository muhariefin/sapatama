#!/usr/bin/env node
/**
 * Compiles narrative/story.en.ink and narrative/story.id.ink into public/story/*.ink.json
 * using inkjs/full's built-in Compiler (no external binary required).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Compiler, CompilerOptions } from 'inkjs/full';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const narrativeDir = path.join(rootDir, 'narrative');
const outDir = path.join(rootDir, 'public', 'story');

fs.mkdirSync(outDir, { recursive: true });

const targets = [
  { locale: 'en', input: 'story.en.ink', output: 'story.en.ink.json' },
  { locale: 'id', input: 'story.id.ink', output: 'story.id.ink.json' },
];

let hadError = false;

for (const t of targets) {
  const inputPath = path.join(narrativeDir, t.input);
  if (!fs.existsSync(inputPath)) {
    console.warn(`[build-ink] Skipping missing ${t.input}`);
    continue;
  }

  const source = fs.readFileSync(inputPath, 'utf8');
  const errors = [];
  const fileHandler = {
    ResolveInkFilename: (filename) => path.resolve(narrativeDir, filename),
    LoadInkFileContents: (fullPath) => fs.readFileSync(fullPath, 'utf8'),
  };

  const options = new CompilerOptions(
    inputPath,
    [],
    false,
    (msg, type) => {
      if (type === 2) errors.push(msg);
      else console.warn(`[ink:${t.locale}] ${msg}`);
    },
    fileHandler
  );

  const compiler = new Compiler(source, options);
  const story = compiler.Compile();

  if (errors.length > 0 || !story) {
    hadError = true;
    console.error(`[build-ink] Failed to compile ${t.input}:`);
    for (const e of errors) console.error(`  - ${e}`);
    continue;
  }

  const json = story.ToJson();
  const outPath = path.join(outDir, t.output);
  fs.writeFileSync(outPath, json, 'utf8');
  console.log(`[build-ink] Compiled ${t.input} -> public/story/${t.output} (${(json.length / 1024).toFixed(1)} KB)`);
}

if (hadError) process.exit(1);
