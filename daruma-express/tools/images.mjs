// node tools/images.mjs : zeichnet App-Symbole und Widget-Bilder aus dem Daruma-SVG (braucht Playwright)
import {createRequire} from 'module'; import fs from 'fs'; import path from 'path';
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const root = path.resolve(import.meta.dirname, '..'), web = root + '/web/', res = root + '/android/app/src/main/res/drawable-nodpi/';
fs.mkdirSync(web + 'img', {recursive:true}); fs.mkdirSync(res, {recursive:true});
const b = await chromium.launch(), p = await b.newPage(); await p.setContent('<body style="margin:0;background:transparent"><div id="x"></div>');
await p.evaluate(fs.readFileSync(web + 'js/art.js', 'utf8').replace(/^/, 'window.DX=window.DX||{};'));
const shot = async (w, html, file, bg) => { await p.setViewportSize({width:w, height:w}); await p.evaluate(([h, w, bg]) => { x.style.cssText = `width:${w}px;height:${w}px;overflow:hidden;background:${bg || 'transparent'};display:grid;place-items:center`; x.innerHTML = h; }, [html, w, bg]); await p.screenshot({path:file, omitBackground:true}); };
const D = o => p.evaluate(o => DX.daruma({hat:'', ...o}).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), o);
const face = await D({color:'red', eyes:2, mood:'happy'}), inner = face.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/<ellipse class="shade"[^>]*\/>/, '');
const icon = r => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="200" height="200" rx="${r}" fill="#f6c445"/><rect y="150" width="200" height="12" fill="#1b1f3b"/><rect y="162" width="200" height="38" fill="#e3a91c"/><g transform="translate(24 14) scale(.95)">${inner}</g></svg>`;
fs.writeFileSync(web + 'img/icon.svg', icon(44));
for (const s of [180, 192, 512]) await shot(s, icon(0), `${web}img/icon-${s}.png`);
await shot(432, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="66%" height="66%"><g transform="translate(18 14)">${inner}</g></svg>`, res + 'ic_fg.png');
for (const c of ['red','gold','white','green','blue','black']) for (const [n, o] of Object.entries({e0:{eyes:0}, worry:{eyes:0, mood:'worry'}, e1:{eyes:1}, e2:{eyes:2, mood:'happy'}, sleep:{eyes:2, mood:'sleep'}, fallen:{eyes:0, mood:'fallen'}}))
  await shot(300, (await D({color:c, ...o})).replace('<svg ', `<svg style="width:94%${n === 'fallen' ? ';transform:rotate(72deg) scale(.92)' : ''}" `).replace(/<ellipse class="shade"[^>]*\/>/, ''), `${res}d_${c}_${n}.png`);
await b.close();
