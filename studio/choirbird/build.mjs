import * as esbuild from 'esbuild'; import fs from 'fs';
const STAMP = Date.now().toString(36), ART = process.argv[2] === 'art', o = ART ? 'dist-art' : 'dist';  fs.mkdirSync(o + '/fonts', { recursive: true }); fs.mkdirSync(o + '/voice', { recursive: true });
const b = { bundle: true, minify: true, format: 'esm', target: 'es2022', logLevel: 'error', legalComments: 'none', define: { ART: String(ART), V: JSON.stringify(ART ? '' : '-' + STAMP) } };
await esbuild.build({ ...b, entryPoints: { app: 'src/app.js' }, outdir: o, splitting: false });
await esbuild.build({ ...b, format: 'iife', entryPoints: { 'ear.worklet': 'src/ear.worklet.js', 'choir.worker': 'src/choir.worker.js' }, outdir: o });
fs.copyFileSync('src/app.css', o + '/app.css'); fs.copyFileSync('sing/index.html', o + '/index.html');
fs.copyFileSync('node_modules/@fontsource/caprasimo/files/caprasimo-latin-400-normal.woff2', o + '/fonts/caprasimo.woff2'); fs.copyFileSync('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2', o + '/fonts/hanken.woff2');
fs.copyFileSync('src/site.css', o + '/site.css');
if (fs.existsSync('public')) fs.cpSync('public', o, { recursive: true });
if (ART) { // the copy that runs as a claude.ai artifact
  for (const f of ['sw.js', 'manifest.webmanifest', 'share.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png']) fs.rmSync(o + '/' + f, { force: true });
  let h = fs.readFileSync(o + '/index.html', 'utf8').replace(/<title>[^<]*<\/title>/, '<title>Choirbird</title>\n<meta name="claude:search" content="Choirbird, a singing game. The player hums into the microphone to steer a red bird over a teal river at sunset, follows the notes of old songs, plays five short training games that measure steadiness, speed, ear, range and breath, sees progress over time, and sings the lead in front of a recorded choir. Also works with a finger. Karaoke-style voice trainer.">').replace(/<link rel="(canonical|manifest|apple-touch-icon)"[^>]*>\n/g, '').replace(/<meta (property="og|name="twitter|name="description)[^\n]*\n/g, '').replace(/<dialog id="box"[\s\S]*?<\/dialog>/, '<dialog id="box"><video></video></dialog>');
  fs.writeFileSync(o + '/index.html', h); }
for (const f of ['app.js', 'choir.worker.js']) console.log(f, (fs.statSync(o + '/' + f).size / 1024) | 0, 'KB');

// every build gives its files new names, so an old copy in someone's cache can never meet a new page
const STAMPED = ['app.js', 'app.css', 'site.css', 'choir.worker.js', 'ear.worklet.js'], named = (f) => f.replace(/\.(\w+)$/, `-${STAMP}.$1`), rename = (t) => STAMPED.reduce((a, f) => a.replaceAll(`"${f}"`, `"${named(f)}"`).replaceAll(`'${f}'`, `'${named(f)}'`), t);
if (!ART) { for (const f of fs.readdirSync(o)) if (/-m[a-z0-9]{7}\.(js|css)$/.test(f)) fs.rmSync(o + '/' + f); for (const f of STAMPED) fs.renameSync(o + '/' + f, o + '/' + named(f)); fs.writeFileSync(o + '/index.html', rename(fs.readFileSync(o + '/index.html', 'utf8'))); }
const sw = o + '/sw.js'; if (!ART) fs.writeFileSync(sw, rename(fs.readFileSync(sw, 'utf8').replace('BUILD', STAMP)));
