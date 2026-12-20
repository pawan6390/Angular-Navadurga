// Checks local image paths and reports remote Wikimedia references separately.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = join(root, 'src/app/data/image-assets.data.ts');
const source = readFileSync(dataFile, 'utf8');
const localPaths = [...source.matchAll(/src:\s*'(images\/[^']+)'/g)].map((match) => match[1]);
const remoteImageCount = (source.match(/commonsImage\(/g) ?? []).length;
const missing = localPaths.filter((path) => !existsSync(join(root, 'public', path)));

console.log(`Remote Wikimedia image references: ${remoteImageCount}`);
console.log(`Local image references: ${localPaths.length}`);
if (missing.length) {
  console.log('Missing local files:');
  missing.forEach((path) => console.log(`  public/${path}`));
  process.exitCode = 1;
} else {
  console.log('No missing local image files. Remote URLs still need an internet connection.');
}
