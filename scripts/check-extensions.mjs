// Checks that package.json and README.md list the same extensions,
// and that each one is still in the Marketplace and not deprecated.
import { readFile } from 'node:fs/promises';

const MARKETPLACE_URL = 'https://marketplace.visualstudio.com/items?itemName=';

const manifest = JSON.parse(await readFile('package.json', 'utf8'));
const readme = await readFile('README.md', 'utf8');

const packIds = manifest.extensionPack.map((id) => id.toLowerCase());
const readmeIds = [...readme.matchAll(/itemName=([\w.-]+)/g)].map((match) => match[1].toLowerCase());

const errors = [];

for (const id of new Set(packIds)) {
  if (packIds.filter((packId) => packId === id).length > 1) {
    errors.push(`${id} is repeated in package.json`);
  }
  if (!readmeIds.includes(id)) {
    errors.push(`${id} is missing in README.md`);
  }
}

for (const id of new Set(readmeIds)) {
  if (!packIds.includes(id)) {
    errors.push(`${id} is in README.md but not in package.json`);
  }
}

for (const id of new Set(packIds)) {
  try {
    const response = await fetch(MARKETPLACE_URL + id, { signal: AbortSignal.timeout(30_000) });
    if (response.status === 404) {
      errors.push(`${id} is not in the Marketplace`);
    } else if (!response.ok) {
      console.warn(`Warning: could not check ${id} (HTTP ${response.status})`);
    } else if ((await response.text()).includes('This extension is deprecated')) {
      errors.push(`${id} is deprecated`);
    }
  } catch (error) {
    console.warn(`Warning: could not check ${id} (${error.message})`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${packIds.length} extensions checked, no errors found.`);
}