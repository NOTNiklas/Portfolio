// Beugungslehre: bildet alle Formen aus der Wörterbuchform
(() => {
const V = `{食|た}べる 2 essen
{見|み}る 2 sehen
{起|お}きる 2 aufstehen
{寝|ね}る 2 schlafen
{教|おし}える 2 lehren
{開|あ}ける 2 öffnen
{閉|し}める 2 schließen
{借|か}りる 2 ausleihen
{着|き}る 2 anziehen
{覚|おぼ}える 2 sich merken
{忘|わす}れる 2 vergessen
{出|で}る 2 hinausgehen
{飲|の}む 1 trinken
{読|よ}む 1 lesen
{休|やす}む 1 sich ausruhen
{住|す}む 1 wohnen
{行|い}く 1 gehen
{書|か}く 1 schreiben
{聞|き}く 1 hören
{歩|ある}く 1 zu Fuß gehen
{働|はたら}く 1 arbeiten
{泳|およ}ぐ 1 schwimmen
{急|いそ}ぐ 1 sich beeilen
{話|はな}す 1 sprechen
{貸|か}す 1 verleihen
{買|か}う 1 kaufen
{会|あ}う 1 treffen
{使|つか}う 1 benutzen
{歌|うた}う 1 singen
{待|ま}つ 1 warten
{立|た}つ 1 aufstehen, stehen
{持|も}つ 1 halten
{作|つく}る 1 herstellen
{乗|の}る 1 einsteigen
{帰|かえ}る 1 heimgehen
{入|はい}る 1 eintreten
{走|はし}る 1 rennen
{遊|あそ}ぶ 1 spielen
{呼|よ}ぶ 1 rufen
{死|し}ぬ 1 sterben
する 3 tun
{来|く}る 3 kommen`;
const A = `{大|おお}きい i groß
{小|ちい}さい i klein
{高|たか}い i hoch, teuer
{安|やす}い i billig
{新|あたら}しい i neu
{寒|さむ}い i kalt
{面白|おもしろ}い i interessant
{忙|いそが}しい i beschäftigt
いい i gut
{静|しず}か na ruhig
{元気|げんき} na munter
{有名|ゆうめい} na berühmt
{便利|べんり} na praktisch
{綺麗|きれい} na schön`;
const rd = s => s.split('\n').map(l => { const [jp, c, ...d] = l.split(' '); return {jp, c, de: d.join(' ')}; });
DX.verbs = rd(V); DX.adjs = rd(A);
const row = {う:'わいうえお',く:'かきくけこ',ぐ:'がぎぐげご',す:'さしすせそ',つ:'たちつてと',ぬ:'なにぬねの',ぶ:'ばびぶべぼ',む:'まみむめも',る:'らりるれろ'};
const TE = {う:'って',つ:'って',る:'って',む:'んで',ぶ:'んで',ぬ:'んで',く:'いて',ぐ:'いで',す:'して'};
DX.formNames = {masu:'ます-Form (höflich)', te:'te-Form', ta:'ta-Form (Vergangenheit)', nai:'nai-Form (verneint)', pot:'Potentialform (können)', vol:'Absichtsform (lass uns)', ba:'ba-Form (wenn)', pass:'Passiv', caus:'Kausativ (tun lassen)', causpass:'Kausativ-Passiv (tun müssen)', dict:'Wörterbuchform'};
DX.conj = (v, f) => {
  const jp = v.jp, s = jp.slice(0, -1), e = jp.slice(-1);
  if (f === 'dict') return jp;
  if (v.c === '3') {
    const k = jp !== 'する', r = x => k ? `{来|${x[0]}}${x.slice(1)}` : x;
    return k ? r({masu:'きます',te:'きて',ta:'きた',nai:'こない',pot:'こられる',vol:'こよう',ba:'くれば',pass:'こられる',caus:'こさせる',causpass:'こさせられる'}[f])
             : {masu:'します',te:'して',ta:'した',nai:'しない',pot:'できる',vol:'しよう',ba:'すれば',pass:'される',caus:'させる',causpass:'させられる'}[f];
  }
  if (v.c === '2') return s + {masu:'ます',te:'て',ta:'た',nai:'ない',pot:'られる',vol:'よう',ba:'れば',pass:'られる',caus:'させる',causpass:'させられる'}[f];
  const te = jp.includes('{行|') ? 'って' : TE[e];
  if (f === 'te') return s + te;
  if (f === 'ta') return s + te.replace('て', 'た').replace('で', 'だ');
  const R = row[e];
  return s + {masu:R[1]+'ます', nai:R[0]+'ない', pot:R[3]+'る', vol:R[4]+'う', ba:R[3]+'ば', pass:R[0]+'れる', caus:R[0]+'せる', causpass:R[0]+(e === 'す' ? 'せられる' : 'される')}[f];
};
DX.why = (v, f) => {
  if (f === 'dict' && v.c !== '3') return v.c === '2' ? 'Gruppe 2 (ichidan): ます fällt weg, dafür kommt る.' : `Gruppe 1 (godan): Vor ます steht ein i-Laut. Er wird zum u-Laut, hier ${v.jp.slice(-1)}.`;
  if (v.c === '3') return 'Unregelmäßig. Diese beiden Verben (する und 来る) musst du dir merken.';
  if (v.c === '2') return `Gruppe 2 (ichidan): る fällt weg, dann kommt die Endung dran.`;
  if (jp行(v) && (f === 'te' || f === 'ta')) return '行く ist die einzige Ausnahme: 行って und 行った.';
  const e = v.jp.slice(-1);
  if (f === 'te' || f === 'ta') return `Gruppe 1 mit Endung ${e}: ${e} wird zu ${f === 'te' ? TE[e] : TE[e].replace('て','た').replace('で','だ')}.`;
  return `Gruppe 1 mit Endung ${e}: Der u-Laut wechselt in die ${ {masu:'i',nai:'a',pot:'e',vol:'o',ba:'e',pass:'a',caus:'a',causpass:'a'}[f] }-Reihe${'nai pass caus causpass'.includes(f) && e === 'う' ? ' (う wird hier zu わ)' : ''}.`;
};
const jp行 = v => v.jp.includes('{行|');
DX.adjForms = {neg:'verneint', past:'Vergangenheit', negpast:'Vergangenheit, verneint', te:'verbindend (und)'};
DX.conjA = (a, f) => {
  if (a.c === 'na') return a.jp + {neg:'じゃない', past:'だった', negpast:'じゃなかった', te:'で'}[f];
  const s = a.jp === 'いい' ? 'よ' : a.jp.endsWith('い') ? a.jp.slice(0, -1) : a.jp;
  return s + {neg:'くない', past:'かった', negpast:'くなかった', te:'くて'}[f];
};
})();
