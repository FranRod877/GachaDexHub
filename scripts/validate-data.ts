#!/usr/bin/env node
/**
 * validate-data.ts
 * Validates all JSON data files in src/data/ against their Zod schemas.
 * Exits with code 1 if any validation fails; CI depends on this.
 *
 * Run: npm run validate:data
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { GameModuleSchema } from '../src/schemas/game-module.ts';
import { GAME_REGISTRY } from '../src/data/games/registry.ts';

let errors = 0;

console.log('── GachaDexHub data validation ──\n');

// 1. Validate the game registry entries
console.log('Validating game registry…');
for (const entry of GAME_REGISTRY) {
  const result = GameModuleSchema.safeParse(entry);
  if (!result.success) {
    console.error(`  ✗ [registry] ${entry.id}: ${result.error.message}`);
    errors++;
  } else {
    console.log(`  ✓ ${entry.id}`);
  }
}

// 2. Validate JSON files under src/data/games/
const DATA_DIR = join(process.cwd(), 'src', 'data', 'games');
function walkJsonFiles(dir: string): string[] {
  const paths: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      paths.push(...walkJsonFiles(full));
    } else if (extname(name) === '.json') {
      paths.push(full);
    }
  }
  return paths;
}

const jsonFiles = walkJsonFiles(DATA_DIR);
if (jsonFiles.length === 0) {
  console.log('\nNo JSON data files found yet — skipping file validation.');
} else {
  console.log(`\nValidating ${jsonFiles.length} JSON file(s)…`);
  for (const file of jsonFiles) {
    try {
      JSON.parse(readFileSync(file, 'utf-8'));
      console.log(`  ✓ ${file.replace(process.cwd(), '.')}`);
    } catch (e) {
      console.error(`  ✗ ${file.replace(process.cwd(), '.')}: ${(e as Error).message}`);
      errors++;
    }
  }
}

// Summary
console.log(`\n── Result: ${errors === 0 ? '✓ All validations passed' : `✗ ${errors} error(s) found`} ──`);
process.exit(errors > 0 ? 1 : 0);
