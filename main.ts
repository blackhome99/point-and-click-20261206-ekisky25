// main.ts — hands The Keeper's Lantern in to make.fun.
// It copies game/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from the kit's
// vendor/makefun-game.ts, unchanged. It never deletes the output directory:
// in the grader /output is a volume mount, so it only creates and copies.

import { cpSync, mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(repoRoot, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

// Verify the hand-in before reporting success: the game, the screenshots
// and the dossier must all be present in the output directory.
const expected = [
  join(outDir, 'game', 'index.html'),
  join(outDir, 'screenshots'),
  join(outDir, 'dossier.json'),
];
for (const path of expected) {
  if (!existsSync(path)) throw new Error(`hand-in incomplete: missing ${path}`);
}
const dossierBytes = statSync(join(outDir, 'dossier.json')).size;
console.log(`The Keeper's Lantern handed in to ${outDir} (dossier ${dossierBytes} bytes)`);
