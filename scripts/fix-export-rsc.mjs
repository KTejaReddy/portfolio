import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('out');

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('__next.')) {
        for (const sub of fs.readdirSync(full, { withFileTypes: true })) {
          if (sub.isFile() && sub.name.endsWith('.txt')) {
            const src = path.join(full, sub.name);
            const dest = path.join(dir, `${entry.name}.${sub.name}`);
            if (!fs.existsSync(dest)) {
              fs.copyFileSync(src, dest);
            }
          } else if (sub.isDirectory()) {
            walkNested(full, entry.name, dir);
          }
        }
      }
      walk(full);
    }
  }
}

function walkNested(currentDir, prefix, baseDir) {
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const full = path.join(currentDir, entry.name);
    if (entry.isFile() && entry.name.endsWith('.txt')) {
      const dest = path.join(baseDir, `${prefix}.${entry.name}`);
      if (!fs.existsSync(dest)) {
        fs.copyFileSync(full, dest);
      }
    } else if (entry.isDirectory()) {
      walkNested(full, `${prefix}.${entry.name}`, baseDir);
    }
  }
}

walk(outDir);
console.log('Verified/aliased Next.js RSC segment .txt files in out/');
