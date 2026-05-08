import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ignoredDirs = new Set([
  '.git',
  '.github',
  'allure-results',
  'apps',
  'node_modules',
  'reports',
]);

function collectJavaScriptFiles(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      if (!ignoredDirs.has(entry.name)) {
        files.push(...collectJavaScriptFiles(fullPath));
      }
      continue;
    }

    if (entry.isFile() && /\.(cjs|mjs|js)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

const files = collectJavaScriptFiles(rootDir);

for (const file of files) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

console.log(`Checked ${files.length} JavaScript files.`);
