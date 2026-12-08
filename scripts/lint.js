import { parseSync } from '@babel/core';
import fs from 'fs';
import path from 'path';

const SRC_DIR = path.resolve(process.cwd(), 'src');

function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath));
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.jsx')) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = collectFiles(SRC_DIR);
for (const file of files) {
  const code = fs.readFileSync(file, 'utf8');
  parseSync(code, {
    filename: file,
    presets: [['@babel/preset-react', { runtime: 'automatic' }]],
  });
}

console.log(`Checked ${files.length} JS/JSX files with zero syntax errors.`);
