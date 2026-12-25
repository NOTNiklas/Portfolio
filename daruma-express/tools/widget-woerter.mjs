// Gibt die Wortlisten für ios-widget/widget.js aus: kurze Wörter der App, nach Schrift getrennt
import fs from 'fs'; import vm from 'vm'; import path from 'path';
const web = path.resolve(import.meta.dirname, '../web'), c = {console}; c.window = c; vm.createContext(c);
for (const f of ['data/u1','data/u2','data/u3','data/u4','data/u5','data/u6','data/u7','data/reise','data/pruefung','data/kana','data/kanji','data/stories','data/extras','js/text','js/content']) vm.runInContext(fs.readFileSync(`${web}/${f}.js`, 'utf8'), c);
const g = {HIRA:[], KATA:[], KANJI:[]}, skip = /^(から|けど|する|くれる|もらう|なる|つもり|コア|カーキ|カヌー|ホームラン|ツアー|カカオ|会|お中|もう)/;
for (const w of c.DX.words) { const p = w.plain, de = w.de; if (de.length > 12 || /[,(/~]/.test(de) || p.length > 4 || skip.test(p)) continue;
  const k = /[\u4e00-\u9fff]/.test(p) ? 'KANJI' : /^[\u30a0-\u30ff]+$/.test(p) ? 'KATA' : /^[\u3040-\u309f]+$/.test(p) ? 'HIRA' : 0; if (k && !g[k].some(x => x[1] === de || x[0] === p)) g[k].push([p, de, w.kana]); }
for (const k in g) { console.log(`// ${k}: ${g[k].length}`); console.log(`const ${k} = "${g[k].map(x => x[0] + '=' + x[1] + (k === 'KANJI' ? '=' + x[2] : '')).join('|')}";`); }
