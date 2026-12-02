// Runs after `react-scripts build`. Fails the build if an expected pattern is
// missing, so a CRA or template change can't silently break the site.
const fs = require('fs');
const path = require('path');

const BUILD = path.join(__dirname, '..', 'build');
const SITE = 'https://team-generator.github.io';

function replaceOnce(source, pattern, replacement, what) {
  const matches = source.match(new RegExp(pattern.source, 'g')) || [];
  if (matches.length !== 1) {
    console.error(`postbuild: expected exactly one ${what}, found ${matches.length}`);
    process.exit(1);
  }
  return source.replace(pattern, replacement);
}

// 1. CRA's service worker answers every extensionless navigation with the
// app's index.html. Static pages next to the app (the landing) must bypass it,
// otherwise returning visitors get the app instead of the landing.
{
  const file = path.join(BUILD, 'service-worker.js');
  const BYPASS = ['/^\\/landing/'];
  const source = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, replaceOnce(source, /blacklist: \[/, 'blacklist: [' + BYPASS.join(',') + ',', 'service worker blacklist'));
  console.log('postbuild: service worker bypasses', BYPASS.join(' '));
}

// 2. /en/index.html: same app shell with English metadata, so /en/ is a real,
// indexable URL. The app itself picks the language from the path (src/i18n.js).
{
  const en = {
    title: 'Team Generator App: Split Any Group into Fair Teams',
    ogTitle: 'Team Generator: split players into fair teams',
    description: 'Add your players, choose how many teams you need and generate fair teams by skill level or at random. Free, no sign-up, works on your phone.',
  };
  let html = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');
  html = replaceOnce(html, /<html lang="es">/, '<html lang="en">', '<html lang="es">');
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${en.title}</title>`, '<title>');
  html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${en.description}"`, 'meta description');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE}/en/"`, 'canonical');
  html = replaceOnce(html, /<meta property="og:locale" content="[^"]*"/, '<meta property="og:locale" content="en_US"', 'og:locale');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE}/en/"`, 'og:url');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${en.ogTitle}"`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${en.description}"`, 'og:description');
  fs.mkdirSync(path.join(BUILD, 'en'), {recursive: true});
  fs.writeFileSync(path.join(BUILD, 'en', 'index.html'), html);
  console.log('postbuild: wrote build/en/index.html');
}
