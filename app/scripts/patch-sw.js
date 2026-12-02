// CRA's service worker answers every extensionless navigation with the app's
// index.html. Static pages served next to the app (the landing) must bypass it,
// otherwise returning visitors get the app instead of the landing.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'build', 'service-worker.js');
const BYPASS = ['/^\\/landing/'];

const source = fs.readFileSync(file, 'utf8');
const marker = 'blacklist: [';
if (!source.includes(marker)) {
  console.error(`patch-sw: "${marker}" not found in ${file}; the landing would be shadowed by the app.`);
  process.exit(1);
}
fs.writeFileSync(file, source.replace(marker, marker + BYPASS.join(',') + ','));
console.log('patch-sw: service worker now bypasses', BYPASS.join(' '));
