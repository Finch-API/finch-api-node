// @ts-check
// Emits dist/**/*.{js,d.ts} (CommonJS) and dist/**/*.{mjs,d.mts} (ESM) from dist/src with two tsc runs.
// Usage: node build-dual.cjs [--share-helpers]   (run from the package root; TSC overrides the path to typescript/bin/tsc)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = process.cwd();
const distDir = path.join(root, 'dist');
const srcDir = path.join(distDir, 'src');
const tsc = process.env['TSC'] || path.join(root, 'node_modules', 'typescript', 'bin', 'tsc');
const shareHelpers = process.argv.includes('--share-helpers');

const ESM = { module: 'esnext', js: '.mjs', dts: '.d.mts' };
const CJS = { module: 'commonjs', js: '.js', dts: '.d.ts' };

function runTsc(target) {
  const args = ['-p', 'tsconfig.build.json', '--module', target.module];
  if (shareHelpers) args.push('--importHelpers');
  execFileSync(process.execPath, [tsc, ...args], { stdio: 'inherit' });
}

function* walkOutput(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full === srcDir || full === path.join(distDir, 'bin')) continue;
      yield* walkOutput(full);
      continue;
    }
    yield full;
  }
}

// tsc always writes .js/.d.ts; the ESM run is renamed before the CommonJS run writes the same names.
function renameEsmOutput() {
  for (const file of [...walkOutput(distDir)]) {
    let renamed = null;
    if (file.endsWith('.d.ts')) renamed = file.slice(0, -'.d.ts'.length) + '.d.mts';
    else if (file.endsWith('.d.ts.map')) renamed = file.slice(0, -'.d.ts.map'.length) + '.d.mts.map';
    else if (file.endsWith('.js')) renamed = file.slice(0, -'.js'.length) + '.mjs';
    else if (file.endsWith('.js.map')) renamed = file.slice(0, -'.js.map'.length) + '.mjs.map';
    if (!renamed) continue;
    fs.renameSync(file, renamed);
  }
}

function sourceDirFor(outFile) {
  const rel = path.relative(distDir, path.dirname(outFile));
  return path.join(srcDir, rel);
}

function resolveSpecifier(outFile, specifier, ext) {
  if (/\.(mjs|cjs|json)$/.test(specifier)) return specifier;
  const base = specifier.replace(/\.js$/, '');
  const sourceBase = path.resolve(sourceDirFor(outFile), base);
  const isFile = fs.existsSync(sourceBase + '.ts') || fs.existsSync(sourceBase + '.js');
  if (!isFile && fs.existsSync(path.join(sourceBase, 'index.ts'))) return `${specifier}/index${ext}`;
  return `${base}${ext}`;
}

const SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|^import\s+)(["'])(\.\.?\/[^"'\n]*)\2/gm;
const TSLIB = /(\bfrom\s*|\brequire\s*\(\s*)(["'])tslib\2/g;

function helpersSpecifier(outFile, ext) {
  const nativeRel = path.relative(path.dirname(outFile), path.join(distDir, 'internal', 'tslib' + ext));
  const rel = nativeRel.split(path.sep).join('/');
  return rel.startsWith('.') ? rel : './' + rel;
}

function rewriteFile(file, target, mapExt) {
  let code = fs.readFileSync(file, 'utf8');
  code = code.replace(SPECIFIER, (match, lead, quote, spec) => {
    const resolved = resolveSpecifier(file, spec, target.js);
    if (resolved === spec) return match;
    return `${lead}"${resolved}"`;
  });
  if (shareHelpers) {
    code = code.replace(TSLIB, (_, lead) => `${lead}"${helpersSpecifier(file, target.js)}"`);
  }
  code = code.replace(/(\/\/# sourceMappingURL=.*?)\.(d\.ts|js)\.map$/m, `$1${mapExt}`);
  fs.writeFileSync(file, code);
}

function rewriteMap(mapFile, outFile) {
  const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
  map.file = path.basename(outFile);
  fs.writeFileSync(mapFile, JSON.stringify(map));
}

function rewriteOutput(target) {
  for (const file of [...walkOutput(distDir)]) {
    if (file.endsWith(target.dts)) {
      rewriteFile(file, target, target.dts + '.map');
      if (fs.existsSync(file + '.map')) rewriteMap(file + '.map', file);
      continue;
    }
    if (file.endsWith(target.js) && !file.endsWith('.d' + target.js)) {
      rewriteFile(file, target, target.js + '.map');
      if (fs.existsSync(file + '.map')) rewriteMap(file + '.map', file);
    }
  }
}

// tslib.es6.mjs defines every helper without touching globals, unlike tslib.js.
function writeHelpers() {
  const esm = fs.readFileSync(require.resolve('tslib/tslib.es6.mjs', { paths: [root] }), 'utf8');
  const body = esm.replace(/^export default \{[\s\S]*?\};\s*$/m, '');
  const names = [...body.matchAll(/^export (?:function|var) (\w+)/gm)].map((match) => match[1]);
  const cjs =
    '"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\n' +
    body.replace(/^export (function|var) /gm, '$1 ') +
    names.map((name) => `exports.${name} = ${name};`).join('\n') +
    '\n';
  fs.mkdirSync(path.join(distDir, 'internal'), { recursive: true });
  fs.writeFileSync(path.join(distDir, 'internal', 'tslib.mjs'), body);
  fs.writeFileSync(path.join(distDir, 'internal', 'tslib.js'), cjs);
}

runTsc(ESM);
renameEsmOutput();
rewriteOutput(ESM);
runTsc(CJS);
rewriteOutput(CJS);
if (shareHelpers) writeHelpers();
