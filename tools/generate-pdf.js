const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlPath = 'file:///' + path.resolve('public/pitch/index.html').replace(/\\/g, '/');
const outPdf = path.resolve('public/pitch/The-Flowst-Experience-Pitch-Deck.pdf');
const tmpProfile = path.join(os.tmpdir(), 'chrome_pitch_profile_' + Date.now());

if (fs.existsSync(outPdf)) {
  fs.unlinkSync(outPdf);
  console.log('Deleted existing PDF to guarantee fresh creation.');
}

console.log('Generating deck PDF with fresh isolated profile (120s budget):', tmpProfile);
const startTime = Date.now();

const res = spawnSync(chromePath, [
  '--headless',
  '--no-sandbox',
  '--disable-gpu',
  '--disable-software-rasterizer',
  '--disable-extensions',
  '--disable-background-networking',
  '--disable-sync',
  `--user-data-dir=${tmpProfile}`,
  '--print-to-pdf-no-header',
  `--print-to-pdf=${outPdf}`,
  htmlPath
], { encoding: 'utf8', timeout: 120000 });

console.log('Execution finished in', ((Date.now() - startTime) / 1000).toFixed(1), 'seconds.');
console.log('Status:', res.status);

if (fs.existsSync(outPdf)) {
  const s = fs.statSync(outPdf);
  console.log(`SUCCESS! Generated FRESH PDF: ${s.size} bytes at ${s.mtime.toISOString()}`);
} else {
  console.log('PDF not generated. Stderr:', res.stderr);
}

try {
  fs.rmSync(tmpProfile, { recursive: true, force: true });
} catch (e) {}
