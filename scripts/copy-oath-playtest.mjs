import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const source = new URL('../assets/oath-and-thorn/', import.meta.url);
const target = new URL('../dist/downloads/', import.meta.url);
const filename = 'Oath_and_Thorn_Free_Playtest_Starter_v0.1.pdf';

// The repository upload limit required the PDF to be checked in as binary parts.
const parts = await Promise.all(Array.from({ length: 8 }, (_, index) =>
  readFile(new URL(`playtest-${String(index + 1).padStart(2, '0')}.part`, source)),
));
const pdf = Buffer.concat(parts);
const sha256 = createHash('sha256').update(pdf).digest('hex');
if (sha256 !== '577093fa53a68d9023a4dc62fd953a52a04bcb239b1368cff8289ab16e0dfe46') {
  throw new Error('The Oath & Thorn playtest PDF did not pass its checksum.');
}

await mkdir(target, { recursive: true });
await writeFile(new URL(filename, target), pdf);
