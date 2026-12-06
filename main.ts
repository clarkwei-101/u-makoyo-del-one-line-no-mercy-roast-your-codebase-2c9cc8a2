import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function run(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), 'The api is a half-baked shell of an api, so I wrote a fresh one', 'utf8');
}

run();
