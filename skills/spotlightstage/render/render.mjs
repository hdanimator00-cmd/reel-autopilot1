// Headless render of a Spotlight Stage page (built with --local).
//   node render/render.mjs stills out/x.html out/sb_ 0.5,4,9 [w] [h] [samples]     -> out/sb_<t>.jpg
//   node render/render.mjs video  out/x.html out/x.mp4 [w] [h] [samples] [from] [to] -> silent mp4 frames from..to (seconds)
//   node render/render.mjs audio  out/x.html out/x.wav                              -> SOUND.renderOffline of style.sound
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { chromium } from 'playwright-core';
const [mode, page, out, ...rest] = process.argv.slice(2), here = path.dirname(new URL(import.meta.url).pathname);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/node_modules/') ? path.join(here, u) : path.resolve(page);
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const port = srv.address().port;
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const W = +(mode === 'stills' ? rest[1] : rest[0]) || 1080, H = +(mode === 'stills' ? rest[2] : rest[1]) || 1920, N = +(mode === 'stills' ? rest[3] : rest[2]) || 16;
const p = await b.newPage({ viewport: { width: 600, height: 900 } }); p.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text().slice(0, 300)); }); p.on('pageerror', (e) => console.log('[pageerror]', e.message));
await p.goto(`http://localhost:${port}/index.html?w=${W}&h=${H}&samples=${N}`); await p.waitForFunction(() => window.READY, null, { timeout: 600000 });
const grab = async (t) => Buffer.from((await p.evaluate(async ([t, n]) => { window.seek(t, n); const c = document.getElementById('c'); return c.toDataURL('image/jpeg', 0.92); }, [t, N])).split(',')[1], 'base64');
if (mode === 'stills') { for (const t of rest[0].split(',').map(Number)) { const t0 = Date.now(); fs.writeFileSync(`${out}${t}.jpg`, await grab(t)); console.log('still', t, ((Date.now() - t0) / 1000).toFixed(1) + 's'); } }
if (mode === 'video') {
  const D = await p.evaluate(() => window.DURATION), a = +(rest[3] || 0), z = +(rest[4] || D), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = Math.round(a * 30); i < Math.round(z * 30); i++) { ff.stdin.write(await grab(i / 30)); if (i % 30 === 0) console.log('frame', i); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
}
if (mode === 'audio') {
  const pcm = await p.evaluate(async () => { const r = await SOUND.renderOffline((k) => STYLE.sound(k), DURATION, 48000, { voiceover: !!STYLE.voiceover }); return Array.from(new Int16Array(r.inter.map((x) => Math.max(-1, Math.min(1, x)) * 32767))); });
  const buf = Buffer.alloc(44 + pcm.length * 2); buf.write('RIFF', 0); buf.writeUInt32LE(36 + pcm.length * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(48000, 24); buf.writeUInt32LE(192000, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(pcm.length * 2, 40);
  pcm.forEach((v, i) => buf.writeInt16LE(v, 44 + i * 2)); fs.writeFileSync(out, buf);
}
await b.close(); srv.close();
