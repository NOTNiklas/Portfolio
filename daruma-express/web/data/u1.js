// Strecke 1 und 2: Hiragana und Katakana
window.DX = window.DX || {}; DX.units = [];
DX.lines = [
 {id:'hi',name:'Hiragana-Linie',jp:'ひらがな{線|せん}',code:'H',color:'#d9283b',about:'46 Grundzeichen und ihre Kombinationen. Danach kannst du jedes japanische Wort laut vorlesen.'},
 {id:'ka',name:'Katakana-Linie',jp:'カタカナ{線|せん}',code:'K',color:'#0a7fc2',about:'Die zweite Silbenschrift, für Fremdwörter, Namen und Speisekarten.'},
 {id:'ya',name:'Tokio-Ringlinie',jp:'{東京|とうきょう}{環状線|かんじょうせん}',code:'T',color:'#2f9e44',about:'Erste Sätze: dich vorstellen, fragen, einkaufen, die Uhr lesen, deine Familie zeigen.'},
 {id:'to',name:'Tokaido-Linie',jp:'{東海道線|とうかいどうせん}',code:'D',color:'#e8710a',about:'Verben und Adjektive: Alltag, Ausflüge, Vergangenheit, Vorlieben.'},
 {id:'sa',name:'Sanyo-Linie',jp:'{山陽線|さんようせん}',code:'S',color:'#1c4fb8',about:'Die te-Form und was sie alles kann. Bitten, Wünsche, Vergleiche, Zählen.'},
 {id:'no',name:'Nord-Linie',jp:'{北|きた}の{線|せん}',code:'N',color:'#6b3fa0',about:'Kurzformen, lockere Sprache, Meinungen, Gründe und Relativsätze.'},
 {id:'ky',name:'Süd-Linie',jp:'{南|みなみ}の{線|せん}',code:'M',color:'#00857a',about:'Geben und Bekommen, Bedingungen, Pläne, Vermutungen, Passiv und Höflichkeit.'},
];
const U = u => DX.units.push(u);
U({id:'h1',line:'hi',st:'{相生|あいおい}',ro:'Aioi',title:'Die fünf Vokale',kana:'あいうえお',
g:`Japanisch hat fünf Vokale: a, i, u, e, o. Diese Reihenfolge ist auch das „Alphabet“ im Wörterbuch.
| Zeichen | Aussprache |
| あ | a wie in „Affe“ |
| い | i wie in „Igel“, aber kurz |
| う | u mit entspannten, kaum gerundeten Lippen |
| え | e wie in „Eltern“ |
| お | o wie in „offen“ |
Jedes Zeichen dauert genau einen Schlag. Zwei gleiche Vokale hintereinander klingen doppelt so lang: いい hat zwei Schläge.
! Hör auf die Länge. おい ist „Neffe“, おおい ist „viele“.`,
v:`いえ = Haus, Zuhause = 🏠
あお = Blau = 🔵
うえ = oben = ⬆️
あい = Liebe = ❤️
いい = gut = 👍
おい = Neffe
いう = sagen
ええ = ja (sanft)`});
U({id:'h2',line:'hi',st:'{菊川|きくかわ}',ro:'Kikukawa',title:'K-Reihe',kana:'かきくけこ',
g:`Japanische Zeichen sind Silben: Konsonant plus Vokal. Setz ein K vor die fünf Vokale und du hast die K-Reihe: ka, ki, ku, ke, ko.
Das K ist etwas weicher und weniger gehaucht als im Deutschen.
! In vielen Wörtern verschwindet das u fast ganz. きく klingt oft wie „kik“, wenn schnell gesprochen wird.`,
v:`かお = Gesicht = 🙂
あき = Herbst = 🍁
えき = Bahnhof = 🚉
こえ = Stimme = 🗣️
いけ = Teich
かい = Muschel = 🐚
あかい = rot = 🔴
きく = hören = 👂
かく = schreiben = ✍️
ここ = hier = 📍
おおきい = groß = 🐘`});
U({id:'h3',line:'hi',st:'{笹島|ささしま}',ro:'Sasashima',title:'S-Reihe',kana:'さしすせそ',
g:`In der S-Reihe tanzt ein Zeichen aus der Reihe: し heißt nicht „si“, sondern „shi“, fast wie deutsches „schi“, nur mit flacherer Zunge.
Das S selbst ist immer stimmlos, wie in „Wasser“, nie wie in „Sonne“.
! す am Wortende klingt oft nur wie „s“. Das brauchst du gleich für です („dess“).`,
v:`すし = Sushi = 🍣
さけ = Reiswein, Alkohol = 🍶
あさ = Morgen = 🌅
いす = Stuhl = 🪑
うし = Kuh = 🐄
しお = Salz = 🧂
かさ = Regenschirm = ☂️
せかい = Welt = 🌍
すき = gern mögen = 💕
あし = Fuß, Bein = 🦶
おいしい = lecker = 😋
すこし = ein bisschen`});
U({id:'h4',line:'hi',st:'{立川|たちかわ}',ro:'Tachikawa',title:'T-Reihe',kana:'たちつてと',
g:`Zwei Ausnahmen: ち ist „chi“ (wie „tschi“) und つ ist „tsu“ (wie das „z“ in „zu“, also „tsu“).
Für つ hilft: Sag „Katzu“ und lass das „Ka“ weg.
! し, ち und つ sind die drei Ausnahmen, die du dir merken musst. Der Rest ist regelmäßig, bis auf ふ.`,
v:`て = Hand = ✋
くち = Mund = 👄
つき = Mond = 🌙
くつ = Schuhe = 👟
そと = draußen = 🌳
ちかてつ = U-Bahn = 🚇
たかい = hoch, teuer = 🏔️
とけい = Uhr = ⌚
いち = eins = 1️⃣
あつい = heiß = 🥵
した = unten = ⬇️
ちいさい = klein = 🐜`});
U({id:'h5',line:'hi',st:'{七尾|ななお}',ro:'Nanao',title:'N-Reihe und erste Grüße',kana:'なにぬねの',
g:`Die N-Reihe ist ganz regelmäßig. Achtung bei ぬ und め (kommt bald) sowie ね, れ und わ: Die Schlaufe am Ende macht den Unterschied.
> なに = Was?
> おかね = Geld
! お vor einem Wort macht es höflich: かね ist „Geld“, おかね sagt man im Alltag.`,
v:`ねこ = Katze = 🐈
いぬ = Hund = 🐕
さかな = Fisch = 🐟
なに = was = ❓
にく = Fleisch = 🥩
おかね = Geld = 💴
なつ = Sommer = 🏖️
くに = Land = 🗾
たのしい = lustig, macht Spaß = 🎉
なな = sieben = 7️⃣
おかし = Süßigkeiten = 🍬
あに = mein älterer Bruder`});
U({id:'h6',line:'hi',st:'{八戸|はちのへ}',ro:'Hachinohe',title:'H-Reihe',kana:'はひふへほ',
g:`ふ schreibt man „fu“, aber es ist weder F noch H: Puste sanft, als würdest du eine Kerze ausblasen.
は und へ haben ein Doppelleben. Als Partikel (kleine Wörter, die Satzteile markieren) liest man は als „wa“ und へ als „e“.
> わたしは = ich (Thema des Satzes, gelesen „watashi wa“)
! In normalen Wörtern bleibt es bei „ha“ und „he“: はな ist „hana“.`,
v:`はな = Blume = 🌸
ひと = Mensch = 🧍
ほし = Stern = ⭐
ふね = Schiff = 🚢
はこ = Kiste, Schachtel = 📦
ひくい = niedrig
はち = acht, auch: Biene = 🐝
へた = ungeschickt
ふたつ = zwei Stück
はは = meine Mutter = 👩
ほそい = dünn, schmal
おはし = Essstäbchen = 🥢`});
U({id:'h7',line:'hi',st:'{松山|まつやま}',ro:'Matsuyama',title:'M- und Y-Reihe',kana:'まみむめもやゆよ',
g:`Die M-Reihe ist regelmäßig. Die Y-Reihe hat nur drei Zeichen: や, ゆ, よ. Das Y klingt wie deutsches J in „Jacke“.
! め und ぬ: ぬ hat die Schlaufe, め nicht.`,
v:`みみ = Ohr = 👂
め = Auge = 👁️
やま = Berg = ⛰️
ゆき = Schnee = ❄️
うみ = Meer = 🌊
むし = Insekt = 🐛
もも = Pfirsich = 🍑
あめ = Regen = 🌧️
まち = Stadt = 🏙️
ゆめ = Traum = 💭
よむ = lesen = 📖
のみもの = Getränk = 🥤
やすみ = Pause, freier Tag = 😌
おやすみ = Gute Nacht (locker) = 😴`});
U({id:'h8',line:'hi',st:'{蕨|わらび}',ro:'Warabi',title:'R-, W-Reihe und N',kana:'らりるれろわをん',
g:`Das japanische R liegt zwischen R und L: Die Zungenspitze tippt einmal kurz hinter die Zähne, wie das schnelle „tt“ im englischen „butter“.
を liest man „o“. Es kommt nur als Partikel vor und markiert das Objekt: das, womit etwas getan wird.
ん ist der einzige Konsonant ohne Vokal und dauert einen ganzen Schlag.
! こんにちは schreibt man mit は, spricht es aber „konnichiwa“.`,
v:`さくら = Kirschblüte = 🌸
くるま = Auto = 🚗
とり = Vogel = 🐦
わたし = ich = 🙋
ほん = Buch = 📕
これ = das hier = 👇
よる = Nacht = 🌃
そら = Himmel = ☁️
にほん = Japan = 🇯🇵
しろい = weiß = ⚪
くろい = schwarz = ⚫
みんな = alle = 👨‍👩‍👧‍👦
こんにちは = Guten Tag = 👋
すみません = Entschuldigung = 🙇`});
U({id:'h9',line:'hi',st:'{千葉|ちば}',ro:'Chiba',title:'Strichlein und Kringel',kana:'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ',
g:`Zwei kleine Striche (゛, Dakuten) machen den Konsonanten stimmhaft. Ein Kringel (゜, Handakuten) gibt es nur bei der H-Reihe.
| ohne | mit |
| か ka | が ga |
| さ sa | ざ za |
| た ta | だ da |
| は ha | ば ba, ぱ pa |
じ klingt wie „dschi“. ぢ und づ klingen genauso wie じ und ず, sind aber selten.
! Keine neuen Formen: Du kennst alle Zeichen schon, nur der Klang ändert sich.`,
v:`みず = Wasser = 💧
ごはん = Reis, Mahlzeit = 🍚
たまご = Ei = 🥚
でんわ = Telefon = 📞
かぞく = Familie = 👪
ともだち = Freund:in = 🤝
かばん = Tasche = 👜
てがみ = Brief = ✉️
くだもの = Obst = 🍎
てんぷら = Tempura = 🍤
えんぴつ = Bleistift = ✏️
ぶどう = Weintrauben = 🍇
ありがとう = Danke = 🙏
おはようございます = Guten Morgen = 🌞`});
U({id:'h10',line:'hi',st:'{京橋|きょうばし}',ro:'Kyobashi',title:'Kleine Zeichen, lange Vokale',kana:'きゃきゅきょしゃしゅしょちゃちゅちょにゃにゅにょひゃひゅひょみゃみゅみょりゃりゅりょぎゃぎゅぎょじゃじゅじょびゃびゅびょぴゃぴゅぴょ',
g:`Ein kleines ゃ, ゅ oder ょ verschmilzt mit dem Zeichen davor zu einer Silbe.
| Groß | Klein |
| きや ki-ya (zwei Schläge) | きゃ kya (ein Schlag) |
| しよ shi-yo | しょ sho |
Das kleine っ ist eine Pause: Es verdoppelt den folgenden Konsonanten. きって heißt „kitte“, mit einem Schlag Stille in der Mitte.
Lange Vokale: Ein う nach einem o-Laut verlängert ihn. とう liest man „tō“, nicht „to-u“. Ein い nach einem e-Laut verlängert ebenso: せんせい klingt „sensē“.
! Länge zählt: おばさん ist die Tante, おばあさん die Großmutter.`,
v:`きょう = heute = 📅
おちゃ = grüner Tee = 🍵
がっこう = Schule = 🏫
きっぷ = Fahrkarte = 🎫
びょういん = Krankenhaus = 🏥
でんしゃ = Zug, Bahn = 🚃
せんせい = Lehrer:in = 🧑‍🏫
じしょ = Wörterbuch = 📚
ひゃく = hundert = 💯
りょこう = Reise = 🧳
ざっし = Zeitschrift = 📰
ぎゅうにゅう = Milch = 🥛
しゃしん = Foto = 📷
だいじょうぶ = alles in Ordnung = 👌
さようなら = Auf Wiedersehen = 👋
いってきます = Ich gehe jetzt (beim Verlassen des Hauses) = 🚪`});
U({id:'k1',line:'ka',st:'テレコムセンター',ro:'Telecom Center',title:'ア- und カ-Reihe',kana:'アイウエオカキクケコ',
g:`Katakana steht für dieselben Laute wie Hiragana, sieht aber eckiger aus. Man nutzt es für Fremdwörter, ausländische Namen, Tierlaute und zur Betonung.
Lange Vokale schreibt man hier mit einem Strich: ー. コーヒー ist „kōhī“.
! Sprich Fremdwörter laut aus. Viele kennst du schon: ケーキ ist „kēki“, also Cake.`,
v:`ケーキ = Kuchen, Torte = 🍰
ココア = Kakao = ☕
カーキ = Khaki
キウイ = Kiwi = 🥝
エコ = umweltfreundlich = ♻️
オーケー = okay = 🆗
カカオ = Kakaobohne = 🍫
コア = Kern
イカ = Tintenfisch = 🦑`});
U({id:'k2',line:'ka',st:'ニセコ',ro:'Niseko',title:'サ- und タ-Reihe',kana:'サシスセソタチツテト',
g:`Hier wohnen die berüchtigten Zwillinge シ und ツ.
| Zeichen | Merkmal |
| シ shi | kurze Striche fast waagerecht, der lange Strich geht von unten nach oben |
| ツ tsu | kurze Striche fast senkrecht, der lange Strich geht von oben nach unten |
! Denk an die Hiragana: し endet nach oben, つ endet nach unten. Genau so schwingen シ und ツ.`,
v:`テスト = Test = 📝
スキー = Ski = ⛷️
タクシー = Taxi = 🚕
セーター = Pullover = 🧥
スーツ = Anzug = 🕴️
シーツ = Bettlaken = 🛏️
ツアー = Tour = 🚌
ステーキ = Steak = 🥩
ソース = Soße = 🥫
コート = Mantel = 🧥
サッカー = Fußball = ⚽`});
U({id:'k3',line:'ka',st:'トマム',ro:'Tomamu',title:'ナ- und ハ-Reihe',kana:'ナニヌネノハヒフヘホ',
g:`ヘ und へ sehen in beiden Schriften gleich aus. ノ ist der einfachste Strich überhaupt.
ノ ist Baustein für viele andere Zeichen: Nimm ihn mal zwei und kreuze ihn, schon hast du メ (nächste Station).
! フ, ク, ワ und ケ ähneln sich. フ hat nur einen Strich, ク links einen kurzen dazu.`,
v:`コーヒー = Kaffee = ☕
ノート = Heft = 📓
ネクタイ = Krawatte = 👔
ナイフ = Messer = 🔪
テニス = Tennis = 🎾
カヌー = Kanu = 🛶
スニーカー = Turnschuhe = 👟
ハーフ = halb
ヒーター = Heizung = 🔥
ツナ = Thunfisch (aus der Dose) = 🐟`});
U({id:'k4',line:'ka',st:'ユーカリが{丘|おか}',ro:'Yukarigaoka',title:'マ- bis ワ-Reihe und ン',kana:'マミムメモヤユヨラリルレロワヲン',
g:`Noch ein Zwillingspaar: ソ und ン.
| Zeichen | Merkmal |
| ソ so | Strich von oben nach unten |
| ン n | Strich von unten nach oben |
Weil es kein L gibt, wird jedes L zu R: ミルク ist „miruku“, also Milk.
! Konsonanten brauchen einen Vokal. Meist wird ein u ergänzt, nach t und d ein o: アイスクリーム, „aisu kurīmu“.`,
v:`アイスクリーム = Eis = 🍨
ミルク = Milch (Kaffeesahne) = 🥛
ラーメン = Ramen = 🍜
ワイン = Wein = 🍷
レストラン = Restaurant = 🍽️
カメラ = Kamera = 📷
メロン = Melone = 🍈
トイレ = Toilette = 🚻
ホテル = Hotel = 🏨
ホームラン = Homerun = ⚾
タオル = Handtuch = 🧖
ロシア = Russland = 🇷🇺
アメリカ = USA = 🇺🇸
レモン = Zitrone = 🍋`});
U({id:'k5',line:'ka',st:'ハウステンボス',ro:'Huis Ten Bosch',title:'Stimmhaft, klein und besonders',kana:'ガギグゲゴザジズゼゾダデドバビブベボパピプペポシャシュショチャチュチョジャジュジョ',
g:`Dakuten, Handakuten und kleine Zeichen funktionieren wie bei Hiragana. Dazu kommen Sonderkombinationen für fremde Laute:
| Schrift | Laut |
| ファ フィ フェ フォ | fa, fi, fe, fo |
| ティ ディ | ti, di |
| ウィ ウェ | wi, we |
| チェ シェ ジェ | che, she, je |
> パーティー = Party
> カフェ = Café
! ドイツ (Deutschland) kommt vom Wort „Deutsch“, アルバイト (Nebenjob) vom deutschen „Arbeit“.`,
v:`ドイツ = Deutschland = 🇩🇪
パン = Brot = 🍞
バス = Bus = 🚌
ビール = Bier = 🍺
テレビ = Fernseher = 📺
カフェ = Café = ☕
シャツ = Hemd = 👔
ジュース = Saft = 🧃
チョコレート = Schokolade = 🍫
コンビニ = Convenience Store (24-Stunden-Laden) = 🏪
パソコン = Computer = 💻
アルバイト = Nebenjob = 💼
スマホ = Smartphone = 📱
ゲーム = Spiel, Videospiel = 🎮
ピザ = Pizza = 🍕
チーズ = Käse = 🧀
マンション = Wohnung (im Betonbau) = 🏢
パーティー = Party = 🥳`});
