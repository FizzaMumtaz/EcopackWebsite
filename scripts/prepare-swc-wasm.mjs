/**
 * Runs before `next build` (see the "build" script in package.json).
 *
 * WHY: Hostinger's build server has an older Linux system library (glibc).
 * Next.js's normal compiler for Linux (@next/swc-linux-x64-gnu) needs
 * GLIBC 2.29+, so it cannot load there ("GLIBC_2.29 not found"), and the
 * build then fails with "Failed to load next.config.ts".
 *
 * Next.js can fall back to its WebAssembly compiler, but it only looks for it
 * in node_modules/next/wasm/ and otherwise tries to download it during the
 * build. This copies the installed @next/swc-wasm-nodejs (a devDependency,
 * same version as next) into that folder, so the fallback works offline.
 *
 * Harmless where the normal compiler works (Windows, Mac, newer Linux): Next
 * uses the normal compiler first and never touches this folder.
 */
import { cpSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const nextDir = dirname(require.resolve('next/package.json'));
const nextVersion = JSON.parse(readFileSync(join(nextDir, 'package.json'), 'utf8')).version;

let source;
try {
  source = dirname(require.resolve('@next/swc-wasm-nodejs/package.json'));
} catch {
  console.warn('[prepare-swc-wasm] @next/swc-wasm-nodejs is not installed; skipping.');
  process.exit(0);
}

const wasmVersion = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8')).version;
if (wasmVersion !== nextVersion) {
  console.error(`[prepare-swc-wasm] Version mismatch: next ${nextVersion} but @next/swc-wasm-nodejs ${wasmVersion}. Install the same version.`);
  process.exit(1);
}

const target = join(nextDir, 'wasm', '@next', 'swc-wasm-nodejs');
mkdirSync(target, { recursive: true });
for (const file of ['package.json', 'wasm.js', 'wasm_bg.wasm']) {
  cpSync(join(source, file), join(target, file));
}
console.log(`[prepare-swc-wasm] WebAssembly compiler ${wasmVersion} ready${existsSync(join(target, 'wasm_bg.wasm')) ? '' : ' (copy failed)'}.`);
