import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = 'I asked my landlord if the apartment walls were really soundproof, and my neighbor yelled through the drywall that they are practically a vault.';

const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 200 || text.includes('\n') || text.includes('\r')) {
  throw new Error('Entry must be a single line of 1 to 200 characters');
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR || '/output');
const outputFile = resolve(outputDir, 'entry.txt');
const expected = Buffer.from(`${text}\n`, 'utf8');
await mkdir(outputDir, { recursive: true });
await writeFile(outputFile, expected);
const actual = await readFile(outputFile);
if (!actual.equals(expected)) {
  throw new Error('Entry file does not match expected bytes');
}
