import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY: string = 'Good Girl inspired, 20g: almond 4g, coffee 3g, tuberose 1g, jasmine sambac 1g, tonka bean 3g, cacao 3g, vanilla 5g. Mix in a jar, seal, macerate 2 weeks; cure 1 week; patch-test.';

function outputDirs(): string[] {
  const dirs: string[] = [];
  const fromEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    dirs.push(fromEnv.trim());
  }
  dirs.push('/output');
  if (existsSync('/work')) {
    dirs.push('/work/.worker-contract-output');
  }
  return Array.from(new Set(dirs));
}

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
    throw new Error('entry text is outside the 1-1000 character, not-only-whitespace gate');
  }
  let written = 0;
  let failure: unknown = null;
  for (const dir of outputDirs()) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'entry.txt'), ENTRY, 'utf8');
      written += 1;
    } catch (error) {
      failure = error;
    }
  }
  if (written === 0) {
    throw failure instanceof Error ? failure : new Error('no writable output directory');
  }
}

main();