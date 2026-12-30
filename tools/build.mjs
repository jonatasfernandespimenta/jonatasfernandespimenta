// Renders the pictures of the README to assets/, with the pixel art and the theme of gamelings.app.
// Animations are WebP: with transparent corners, a GIF would store every frame whole (15 MB for the hero). Needs Chrome, ffmpeg and gif2webp.
// usage: GAMELINGS=<gamelings-web checkout> SHOTS=<folder with the screenshots> node tools/build.mjs [name filter]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const { GAMELINGS, SHOTS } = process.env, filter = process.argv[2] ?? '', OUT = path.join(import.meta.dirname, '../assets');
const { launch, serve } = await import(path.join(GAMELINGS, 'tools/browser.mjs')), server = await serve(GAMELINGS);
const img = f => `data:image/${path.extname(f).slice(1)};base64,${fs.readFileSync(f).toString('base64')}`, shot = n => img(path.join(SHOTS, n + '.png')), still = n => img(path.join(GAMELINGS, `dist/stills/${n}.webp`));

const CSS = `
html,body{background:none!important}body{margin:0;width:max-content}
#art{position:relative;padding:0 9px 9px 0;width:max-content}
.win{border:3px solid var(--line);border-radius:8px;overflow:hidden;background:var(--panel);box-shadow:7px 7px 0 var(--shade)}
.bar{display:flex;justify-content:space-between;box-sizing:border-box;height:32px;min-height:0;padding:0 12px;font-size:14.5px;border-bottom:3px solid var(--line)}
.view{position:relative;overflow:hidden}.view>img,.view>canvas{display:block}
.bubble{position:absolute;border:2px solid var(--ink);background:var(--cream);color:var(--ink);font:400 25px/1 var(--pix);padding:.4em .6em;box-shadow:3px 3px 0 var(--ink)}.bubble:empty{display:none}
.hero{width:868px;background:var(--bg) radial-gradient(var(--dots) 1.5px,transparent 1.6px) 0 0/18px 18px;box-shadow:none}
.top{display:flex;align-items:center;justify-content:space-between;height:56px;padding:0 26px;background:var(--orange);color:var(--ink);border-bottom:3px solid var(--line);font-weight:650;font-size:15px}
.top b{font-size:23px;font-weight:850;font-stretch:125%;letter-spacing:-.03em}
.hero .in{display:flex;align-items:center;justify-content:space-between;padding:34px 34px 40px 26px}
h1{margin:0;width:300px;font-size:37px;line-height:1.05;font-stretch:125%;font-weight:850;letter-spacing:-.035em}
.px{image-rendering:pixelated}
.btn{padding:10px 20px;font-size:17px;border-width:3px;box-shadow:4px 4px 0 var(--shade)}#art:has(>.btn){padding:0 5px 5px 0}
.rep{box-sizing:border-box;width:400px;height:240px;padding:16px 18px;font-size:14px;background:var(--panel)}.rep h4{margin:0 0 8px;font-size:18px;font-weight:800;font-stretch:112%}
.rep div{display:flex;justify-content:space-between;padding:6px 0;border-top:2px solid var(--seam);font-family:var(--mono);font-size:12.5px}.rep div b{color:var(--fail)}.rep p{margin:8px 0 0;font:400 20px/1.05 var(--pix);color:var(--accent)}`;
const win = (title, body, right = '') => `<div class="win"><div class="bar"><span>${title}</span><span>${right}</span></div><div class="view">${body}</div></div>`;
const pic = (src, w, h, style = '') => `<div class="view" style="width:${w}px;height:${h}px"><img src="${src}" style="${style}"></div>`;
// Several screenshots in one window, one after another. Each: [picture, css of the picture].
const slides = (title, list) => ({ html: win(title, `<div style="width:400px;height:240px;background:#1d1f29">${list.map(([src, css], i) => `<img class="slide" src="${src}" style="position:absolute;${css};visibility:${i ? 'hidden' : 'visible'}">`).join('')}</div>`), fps: .5, frames: list.length, step: `(i => document.querySelectorAll('.slide').forEach((e, k) => e.style.visibility = k === i ? 'visible' : 'hidden'))` });
const button = (text, go) => ({ html: `<span class="btn${go ? ' go' : ''}">${text}</span>` });

// The hero is the landing page of Gamelings: it cuts between the face and the view over the shoulder. [seconds, mood, bubble, program on the screen]
const CUTS = [[4, 'idle', 'What if y grows down?'], [4, null, '', 'cube'], [2.5, 'puzzled', '3 of 12 tests...'], [4, null, '', 'iso'], [1.5, 'surprised', 'It was the sign!'], [3, 'satisfied', '12 of 12!']];
const PIECES = {
  hero: { fps: 12, frames: 12 * CUTS.reduce((s, c) => s + c[0], 0),
    html: `<div class="win hero"><div class="top"><b>jônatas pimenta</b><span>São Paulo, Brazil</span></div><div class="in"><h1>From the architec&shy;ture to the last pixel</h1>${win('<span id="shift"></span>', '<canvas id="scene" width="320" height="180" class="px" style="width:480px;height:270px"></canvas><div class="bubble" id="say" style="left:16px;top:152px;max-width:120px"></div>')}</div></div>`,
    setup: `const { Buf, front, rear, daytime } = await import('/src/art.js'), b = new Buf(320, 180), g = scene.getContext('2d'), CUTS = ${JSON.stringify(CUTS)}; shift.textContent = daytime() ? 'Daylight shift' : 'Night shift';
      window.step = i => { const t = i / 12; let u = t, k = 0; while (u >= CUTS[k][0]) u -= CUTS[k++][0]; const [, mood, text, prog] = CUTS[k]; say.textContent = text; mood ? front(b, { t, mood, look: mood === 'puzzled' ? [-.5, -.6] : [0, 0], prog: 'cube' }) : rear(b, { t, prog }); g.putImageData(new ImageData(new Uint8ClampedArray(b.p.buffer), 320, 180), 0, 0); };`, step: 'step' },
  gamelings: slides('Gamelings', ['290', '418', '219'].map(n => [still(n), 'left:0;top:0;width:400px'])),
  jorge: { html: win('Jorge', pic(shot('jorge'), 400, 240, 'width:400px')) },
  pocketbooks: { html: win('PocketBooks', pic(shot('pb'), 400, 240, 'width:400px')) },
  cronock: { html: win('Cronock', pic(shot('cronock'), 400, 240, 'width:400px')) },
  pocketfarm: slides('PocketFarm 3DS', [['title', 0], ['farm', 0], ['factory', 0], ['gacha', -240]].map(([n, y]) => [shot(n), `left:0;top:${y}px;image-rendering:pixelated`])),
  cmdmmo: slides('CmdMMO', [['house_editor', 'left:0;top:0;width:596px'], ['city', 'left:-10px;top:-174px;width:900px'], ['combat', 'left:0;top:0;width:560px']].map(([n, css]) => [shot(n), css])),
  archfitness: { html: win('Architecture fitness review', `<div class="rep"><h4>Risk: medium</h4><div><span>OrderProcessor.process()</span><span>CC 7 → <b>16</b></span></div><div><span>billing, instability</span><span>0.31 → <b>0.68</b></span></div><div><span style="font-size:11.5px">orders → billing → notifications → orders</span><b>new cycle</b></div><p>Should it be split?<br>Invert the cycle with an event?</p></div>`) },
  claudia: { html: win('ClaudIA', pic(shot('home_screen'), 400, 240, 'width:462px')) },
  'btn-site': button('pimentadev.com', true), 'btn-linkedin': button('LinkedIn'), 'btn-medium': button('Medium'), 'btn-email': button('Email')
};

const ff = args => { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]); if (r.status) throw new Error(String(r.stderr)); };
async function render([name, { html, setup = '', step, fps, frames }, theme]) {
  const c = await launch(), file = path.join(OUT, `${name}-${theme}`); await c.goto(server.url + '/dist/404-blank'); await c.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }); await c.send('Emulation.setDeviceMetricsOverride', { width: 1000, height: 700, deviceScaleFactor: 2, mobile: false });
  await c.js(`(async () => { document.documentElement.dataset.theme = ${JSON.stringify(theme)}; document.head.innerHTML = '<link rel="stylesheet" href="/dist/theme.css"><style>' + ${JSON.stringify(CSS)} + '</style>'; document.body.innerHTML = '<div id="art">' + ${JSON.stringify(html)} + '</div>';
    await new Promise(ok => document.querySelector('link').onload = ok); await Promise.all([document.fonts.load('850 20px Archivo'), document.fonts.load('20px VT323'), ...[...document.images].map(i => i.decode())]); ${setup} })()`);
  const [width, height] = await c.js('[art.offsetWidth, art.offsetHeight]'), frame = async f => fs.writeFileSync(f, Buffer.from((await c.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width, height, scale: 1 } })).data, 'base64'));
  if (!frames) await frame(file + '.png');
  else { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'art-')); for (let i = 0; i < frames; i++) { await c.js(`${step}(${i})`); await frame(`${dir}/${String(i).padStart(4, '0')}.png`); }
    ff(['-framerate', String(fps), '-i', `${dir}/%04d.png`, '-vf', 'split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=none:alpha_threshold=128', dir + '/all.gif']); const r = spawnSync('gif2webp', ['-quiet', '-min_size', '-m', '3', dir + '/all.gif', '-o', file + '.webp']); if (r.status) throw new Error(String(r.stderr)); fs.rmSync(dir, { recursive: true }); }
  await c.close(); console.log(name, theme, width, height);
}
const jobs = Object.entries(PIECES).filter(([n]) => n.includes(filter)).flatMap(([n, p]) => ['dark', 'light'].map(t => [n, p, t]));
await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = jobs.shift());) await render(j); }));   // four browsers at a time
server.close(); process.exit(0);
