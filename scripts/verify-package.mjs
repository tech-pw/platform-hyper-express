import { accessSync, constants } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const requiredFiles = [
  'dist/index.js',
  'dist/index.d.ts',
  'dist/adapters/hyper-express-adapter.js',
  'dist/adapters/hyper-express-adapter.d.ts',
];

for (const file of requiredFiles) {
  try {
    accessSync(`${root}${file}`, constants.R_OK);
  } catch {
    throw new Error(`Package output is missing ${file}`);
  }
}
