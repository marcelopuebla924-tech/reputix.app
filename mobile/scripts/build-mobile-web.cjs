const fs = require('node:fs');
const path = require('node:path');

const mobileRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(mobileRoot, '..');
const outputRoot = path.join(mobileRoot, 'www');

const rootFiles = [
  'index.html',
  'mapa.html',
  'app.js',
  'checkout.js',
  'styles.css'
];
const assetDirectories = ['assets', 'business'];

function copyFile(relativePath) {
  const source = path.join(repoRoot, relativePath);
  const destination = path.join(outputRoot, relativePath);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
    throw new Error(`Required Reputix web file is missing: ${relativePath}`);
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

function copyDirectory(relativePath) {
  const source = path.join(repoRoot, relativePath);
  if (!fs.existsSync(source)) return;
  fs.cpSync(source, path.join(outputRoot, relativePath), {
    recursive: true,
    dereference: false
  });
}

fs.rmSync(outputRoot, { recursive: true, force: true });
fs.mkdirSync(outputRoot, { recursive: true });

for (const file of rootFiles) copyFile(file);
for (const directory of assetDirectories) copyDirectory(directory);

const requiredEntry = path.join(outputRoot, 'index.html');
const html = fs.readFileSync(requiredEntry, 'utf8');
if (!/<head[\s>]/i.test(html)) {
  throw new Error('Reputix mobile entry point must contain a head element.');
}

console.log('Reputix mobile web bundle prepared at mobile/www');
