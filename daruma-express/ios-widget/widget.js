// Daruma Express: Serie, Tagesziel und Wortquiz auf dem Home-Bildschirm.
// Wortlisten: node tools/widget-woerter.mjs (gleiche Wörter wie in der App)
// HIRA: 114
const HIRA = "あお=Blau|うえ=oben|あい=Liebe|いい=gut|おい=Neffe|いう=sagen|かお=Gesicht|あき=Herbst|えき=Bahnhof|こえ=Stimme|いけ=Teich|かい=Muschel|あかい=rot|きく=hören|かく=schreiben|ここ=hier|おおきい=groß|すし=Sushi|あさ=Morgen|いす=Stuhl|うし=Kuh|しお=Salz|かさ=Regenschirm|せかい=Welt|すき=gern mögen|おいしい=lecker|すこし=ein bisschen|て=Hand|くち=Mund|つき=Mond|くつ=Schuhe|そと=draußen|ちかてつ=U-Bahn|とけい=Uhr|いち=eins|あつい=heiß|した=unten|ちいさい=klein|ねこ=Katze|いぬ=Hund|さかな=Fisch|なに=was|にく=Fleisch|おかね=Geld|なつ=Sommer|くに=Land|なな=sieben|おかし=Süßigkeiten|はな=Blume|ひと=Mensch|ほし=Stern|ふね=Schiff|ひくい=niedrig|へた=ungeschickt|ふたつ=zwei Stück|はは=meine Mutter|おはし=Essstäbchen|みみ=Ohr|め=Auge|やま=Berg|ゆき=Schnee|うみ=Meer|むし=Insekt|もも=Pfirsich|あめ=Regen|まち=Stadt|ゆめ=Traum|よむ=lesen|のみもの=Getränk|さくら=Kirschblüte|くるま=Auto|とり=Vogel|わたし=ich|ほん=Buch|これ=das hier|よる=Nacht|そら=Himmel|にほん=Japan|しろい=weiß|くろい=schwarz|みんな=alle|みず=Wasser|たまご=Ei|でんわ=Telefon|かぞく=Familie|ともだち=Freund:in|かばん=Tasche|てがみ=Brief|くだもの=Obst|てんぷら=Tempura|えんぴつ=Bleistift|ぶどう=Weintrauben|きょう=heute|おちゃ=grüner Tee|がっこう=Schule|きっぷ=Fahrkarte|せんせい=Lehrer:in|じしょ=Wörterbuch|ひゃく=hundert|りょこう=Reise|ざっし=Zeitschrift|しゃしん=Foto|はい=ja|いいえ=nein|あそこ=dort drüben|どこ=wo|いつも=immer|とても=sehr|それから=danach|できる=können|りんご=Apfel|どうして=warum|まっすぐ=geradeaus|すれば=wenn man tut";
// KATA: 54
const KATA = "ココア=Kakao|キウイ=Kiwi|オーケー=okay|イカ=Tintenfisch|テスト=Test|スキー=Ski|タクシー=Taxi|セーター=Pullover|スーツ=Anzug|シーツ=Bettlaken|ステーキ=Steak|ソース=Soße|コート=Mantel|サッカー=Fußball|コーヒー=Kaffee|ノート=Heft|ネクタイ=Krawatte|ナイフ=Messer|テニス=Tennis|ハーフ=halb|ヒーター=Heizung|ラーメン=Ramen|ワイン=Wein|カメラ=Kamera|メロン=Melone|トイレ=Toilette|ホテル=Hotel|タオル=Handtuch|ロシア=Russland|アメリカ=USA|レモン=Zitrone|ドイツ=Deutschland|パン=Brot|バス=Bus|ビール=Bier|テレビ=Fernseher|カフェ=Café|シャツ=Hemd|ジュース=Saft|パソコン=Computer|スマホ=Smartphone|ピザ=Pizza|チーズ=Käse|ベッド=Bett|シャワー=Dusche|スポーツ=Sport|メニュー=Speisekarte|サイズ=Größe|ピアノ=Klavier|ギター=Gitarre|ペンギン=Pinguin|ボタン=Knopf|ドア=Tür|マンゴー=Mango";
// KANJI: 335
const KANJI = "私=ich=わたし|学生=Student:in=がくせい|先生=Lehrer:in=せんせい|名前=Name=なまえ|日本人=Japaner:in=にほんじん|ドイツ人=Deutsche:r=ドイツじん|友達=Freund:in=ともだち|何=was=なに|誰=wer=だれ|日本=Japan=にほん|英語=Englisch=えいご|中国=China=ちゅうごく|韓国=Südkorea=かんこく|国=Land=くに|本=Buch=ほん|車=Auto=くるま|傘=Regenschirm=かさ|鍵=Schlüssel=かぎ|財布=Geldbeutel=さいふ|時計=Uhr=とけい|自転車=Fahrrad=じてんしゃ|辞書=Wörterbuch=じしょ|机=Schreibtisch=つくえ|椅子=Stuhl=いす|電話=Telefon=でんわ|一=eins=いち|二=zwei=に|三=drei=さん|四=vier=よん|五=fünf=ご|六=sechs=ろく|七=sieben=なな|八=acht=はち|九=neun=きゅう|十=zehn=じゅう|百=hundert=ひゃく|千=tausend=せん|一万=zehntausend=いちまん|円=Yen=えん|安い=billig=やすい|駅=Bahnhof=えき|銀行=Bank=ぎんこう|病院=Krankenhaus=びょういん|郵便局=Postamt=ゆうびんきょく|学校=Schule=がっこう|公園=Park=こうえん|右=rechts=みぎ|左=links=ひだり|出口=Ausgang=でぐち|今=jetzt=いま|何時=wie viel Uhr=なんじ|半=halb=はん|午前=vormittags=ごぜん|午後=nachmittags=ごご|月曜日=Montag=げつようび|火曜日=Dienstag=かようび|水曜日=Mittwoch=すいようび|木曜日=Donnerstag=もくようび|金曜日=Freitag=きんようび|土曜日=Samstag=どようび|日曜日=Sonntag=にちようび|今日=heute=きょう|明日=morgen=あした|昨日=gestern=きのう|家族=Familie=かぞく|父=mein Vater=ちち|母=meine Mutter=はは|子供=Kind=こども|犬=Hund=いぬ|猫=Katze=ねこ|男の人=Mann=おとこのひと|女の人=Frau=おんなのひと|近く=in der Nähe=ちかく|部屋=Zimmer=へや|家=Haus=いえ|窓=Fenster=まど|冷蔵庫=Kühlschrank=れいぞうこ|箱=Kiste=はこ|食べます=essen=たべます|飲みます=trinken=のみます|読みます=lesen=よみます|書きます=schreiben=かきます|話します=sprechen=はなします|買います=kaufen=かいます|朝ご飯=Frühstück=あさごはん|昼ご飯=Mittagessen=ひるごはん|晩ご飯=Abendessen=ばんごはん|水=Wasser=みず|お茶=grüner Tee=おちゃ|音楽=Musik=おんがく|映画=Film=えいが|来ます=kommen=きます|新幹線=Shinkansen=しんかんせん|地下鉄=U-Bahn=ちかてつ|飛行機=Flugzeug=ひこうき|船=Schiff=ふね|歩いて=zu Fuß=あるいて|空港=Flughafen=くうこう|図書館=Bibliothek=としょかん|一人で=allein=ひとりで|一緒に=zusammen=いっしょに|起きます=aufstehen=おきます|働きます=arbeiten=はたらきます|朝=Morgen=あさ|昼=Mittag=ひる|毎日=jeden Tag=まいにち|毎朝=jeden Morgen=まいあさ|毎週=jede Woche=まいしゅう|週末=Wochenende=しゅうまつ|時々=manchmal=ときどき|趣味=Hobby=しゅみ|泳ぎます=schwimmen=およぎます|歌います=singen=うたいます|写真=Foto=しゃしん|山=Berg=やま|川=Fluss=かわ|海=Meer=うみ|温泉=heiße Quelle=おんせん|先週=letzte Woche=せんしゅう|去年=letztes Jahr=きょねん|今年=dieses Jahr=ことし|旅行=Reise=りょこう|買い物=Einkauf=かいもの|誕生日=Geburtstag=たんじょうび|花火=Feuerwerk=はなび|大きい=groß=おおきい|小さい=klein=ちいさい|新しい=neu=あたらしい|長い=lang=ながい|短い=kurz=みじかい|難しい=schwierig=むずかしい|楽しい=spaßig=たのしい|忙しい=beschäftigt=いそがしい|良い=gut=いい|悪い=schlecht=わるい|嫌い=nicht mögen=きらい|上手=gut in etwas=じょうず|有名=berühmt=ゆうめい|便利=praktisch=べんり|町=Stadt=まち|歌=Lied=うた|動物=Tier=どうぶつ|天気=Wetter=てんき|雨=Regen=あめ|雪=Schnee=ゆき|晴れ=sonnig=はれ|曇り=bewölkt=くもり|風=Wind=かぜ|春=Frühling=はる|夏=Sommer=なつ|秋=Herbst=あき|冬=Winter=ふゆ|暖かい=warm=あたたかい|桜=Kirschblüte=さくら|座ります=sich setzen=すわります|入ります=eintreten=はいります|出ます=hinausgehen=でます|見せます=zeigen=みせます|使います=benutzen=つかいます|注文=Bestellung=ちゅうもん|服=Kleidung=ふく|眼鏡=Brille=めがね|開けます=öffnen=あけます|閉めます=schließen=しめます|触ります=berühren=さわります|借ります=ausleihen=かります|返します=zurückgeben=かえします|忘れます=vergessen=わすれます|大丈夫=in Ordnung=だいじょうぶ|危ない=gefährlich=あぶない|美術館=Kunstmuseum=びじゅつかん|靴=Schuhe=くつ|脱ぎます=ausziehen=ぬぎます|欲しい=haben wollen=ほしい|行きたい=gehen wollen=いきたい|食べたい=essen wollen=たべたい|お土産=Mitbringsel=おみやげ|切手=Briefmarke=きって|色=Farbe=いろ|赤い=rot=あかい|青い=blau=あおい|白い=weiß=しろい|黒い=schwarz=くろい|売ります=verkaufen=うります|始めます=anfangen=はじめます|乾杯=Prost=かんぱい|残念=schade=ざんねん|一つ=ein Stück=ひとつ|二つ=zwei Stück=ふたつ|三つ=drei Stück=みっつ|四つ=vier Stück=よっつ|五つ=fünf Stück=いつつ|一人=eine Person=ひとり|一回=einmal=いっかい|全部で=insgesamt=ぜんぶで|切符=Fahrkarte=きっぷ|多い=viele=おおい|少ない=wenige=すくない|速い=schnell=はやい|早い=früh=はやい|近い=nah=ちかい|重い=schwer=おもい|同じ=gleich=おなじ|世界=Welt=せかい|洗います=waschen=あらいます|乗ります=einsteigen=のります|歯=Zahn=は|顔=Gesicht=かお|頭=Kopf=あたま|お腹=Bauch=おなか|痛い=schmerzhaft=いたい|薬=Medikament=くすり|病気=Krankheit=びょうき|屋台=Imbissstand=やたい|行く=gehen=いく|運転する=Auto fahren=うんてんする|漢字=Kanji=かんじ|外国語=Fremdsprache=がいこくご|自分で=selbst=じぶんで|少し=ein wenig=すこし|心配する=sich sorgen=しんぱいする|急ぐ=sich beeilen=いそぐ|払う=bezahlen=はらう|無くす=verlieren=なくす|答える=antworten=こたえる|覚える=sich merken=おぼえる|宿題=Hausaufgabe=しゅくだい|試験=Prüfung=しけん|残業=Überstunden=ざんぎょう|島=Insel=しま|登る=besteigen=のぼる|富士山=Berg Fuji=ふじさん|経験=Erfahrung=けいけん|着物=Kimono=きもの|相撲=Sumo=すもう|泊まる=übernachten=とまる|言う=sagen=いう|意見=Meinung=いけん|必要=notwendig=ひつよう|正しい=richtig=ただしい|間違い=Fehler=まちがい|疲れる=müde werden=つかれる|事故=Unfall=じこ|熱=Fieber=ねつ|眠い=schläfrig=ねむい|理由=Grund=りゆう|蟹=Krabbe=かに|所=Ort=ところ|雪まつり=Schneefest=ゆきまつり|有名人=Promi=ゆうめいじん|育つ=aufwachsen=そだつ|歌手=Sänger:in=かしゅ|味噌=Miso=みそ|牛乳=Milch=ぎゅうにゅう|工場=Fabrik=こうじょう|見学する=besichtigen=けんがくする|暗い=dunkel=くらい|若い=jung=わかい|将来=Zukunft=しょうらい|夢=Traum=ゆめ|歳=Jahre alt=さい|急に=plötzlich=きゅうに|運河=Kanal=うんが|変わる=sich ändern=かわる|読める=lesen können=よめる|目=Auge=め|耳=Ohr=みみ|口=Mund=くち|動物園=Zoo=どうぶつえん|辛い=scharf=からい|遠く=Ferne=とおく|送る=schicken=おくる|貸す=verleihen=かす|花束=Blumenstrauß=はなたば|指輪=Ring=ゆびわ|人形=Puppe=にんぎょう|手紙=Brief=てがみ|お金=Geld=おかね|直す=reparieren=なおす|案内する=herumführen=あんないする|調べる=nachschlagen=しらべる|壊れる=kaputtgehen=こわれる|熊=Bär=くま|本当に=wirklich=ほんとうに|嬉しい=froh=うれしい|悲しい=traurig=かなしい|着く=ankommen=つく|押す=drücken=おす|引く=ziehen=ひく|曲がる=abbiegen=まがる|交差点=Kreuzung=こうさてん|信号=Ampel=しんごう|橋=Brücke=はし|角=Ecke=かど|地図=Landkarte=ちず|宝くじ=Lotterie=たからくじ|空=Himmel=そら|音=Geräusch=おと|太る=zunehmen=ふとる|痩せる=abnehmen=やせる|野菜=Gemüse=やさい|体=Körper=からだ|健康=Gesundheit=けんこう|相談する=sich beraten=そうだんする|諦める=aufgeben=あきらめる|計画=Plan=けいかく|予約する=reservieren=よやくする|準備する=vorbereiten=じゅんびする|決める=entscheiden=きめる|続ける=fortsetzen=つづける|引っ越す=umziehen=ひっこす|火山=Vulkan=かざん|灰=Asche=はい|夏休み=Sommerferien=なつやすみ|貯金する=Geld sparen=ちょきんする|森=Wald=もり|木=Baum=き|石=Stein=いし|葉=Blatt=は|台風=Taifun=たいふう|猿=Affe=さる|褒める=loben=ほめる|叱る=schimpfen=しかる|盗む=stehlen=ぬすむ|建てる=bauen=たてる|踏む=treten auf=ふむ|笑う=lachen=わらう|泣く=weinen=なく|招待する=einladen=しょうたいする|東=Osten=ひがし|西=Westen=にし|南=Süden=みなみ|北=Norden=きた|警察=Polizei=けいさつ|泥棒=Dieb=どろぼう";
const split = s => s.split("|").map(x => { const [jp, de, kana] = x.split("="); return { jp, de, kana }; });
const POOLS = { "Nur Hiragana": [split(HIRA)], "Nur Katakana": [split(KATA)], "Nur Kanji": [split(KANJI)] };
POOLS.Gemischt = [...POOLS["Nur Hiragana"], ...POOLS["Nur Katakana"], ...POOLS["Nur Kanji"]];
const SENTENCES = [["水をください。", "みず を ください", "Wasser, bitte."], ["駅はどこですか。", "えき は どこ ですか", "Wo ist der Bahnhof?"], ["今日は暑いですね。", "きょう は あつい ですね", "Heute ist es heiß, oder?"],
  ["猫が好きです。", "ねこ が すき です", "Ich mag Katzen."], ["これはいくらですか。", "これ は いくら ですか", "Wie viel kostet das?"], ["日本語を勉強します。", "にほんご を べんきょう します", "Ich lerne Japanisch."],
  ["一緒に行きましょう。", "いっしょ に いきましょう", "Gehen wir zusammen!"], ["もう一度お願いします。", "もう いちど おねがいします", "Noch einmal, bitte."], ["ラーメンを食べました。", "ラーメン を たべました", "Ich habe Ramen gegessen."],
  ["明日は休みです。", "あした は やすみ です", "Morgen habe ich frei."], ["写真を撮ってもいいですか。", "しゃしん を とっても いいですか", "Darf ich ein Foto machen?"]];
const APP = "https://claude.ai/artifact/UGgNVfLCFjgEDN17KAfT4Z";
// aus start.js, unverändert
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;                                           // month: 1 to 12. dayAt(2026, 11, 31) is Dec 1
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };   // each format is made 1 time: to make one is slow
const dayOf = (when, zone) => {   // NaN when there is no date: null, "", a text that is no date. Guard it, and show a dash
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;   // a day already
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};   // 1e9 to 4e9 are the seconds of 2001 to 2096. As ms they would be 5 weeks of 1970
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };   // weekday: 0 is Sunday
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);                                      // a forecast: daysFrom(dayOf(now, zone), 5)
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);         // the 7 days of the week that holds the day. firstWeekday: 0 Sunday, 1 Monday
const streak = (markOf, today) => { if (markOf(today) === false) return 0; let n = 0; for (let day = markOf(today) ? today : today - 1; markOf(day) && n < 3660; day--) n++; return n; };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" }, WIDE = { maxWidth: "infinity" };
const DAYLIGHT = system({ ground: P("#FFD49A", "#14162E"), well: P("#FFE3BE", "#262A4C"), ink: P("#2B1420", "#FFF1DE"), gray: P("#2B1420CC", "#FFF1DEB3"), accent: P("#B3142A", "#FF8A8F") });
const EVENING = system({ ground: P("#1B1F3B", "#14162E"), well: P("#2E3359", "#262A4C"), ink: P("#FFF1DE", "#FFF1DE"), gray: P("#FFF1DEB3", "#FFF1DEB3"), accent: P("#FF8A8F", "#FF8A8F") });

// Der Daruma. Linkes Auge: Tag gezählt. Rechtes Auge: Tagesziel erreicht. Koordinaten wie im App-Bild (140 x 140)
const at = (...v) => v.map((n, i) => (n - (i % 2 ? 14 : 10)) / 140);
const BODY = [["M", ...at(80, 14)], ["C", ...at(122, 14, 150, 44, 150, 90)], ["C", ...at(150, 130, 128, 154, 80, 154)], ["C", ...at(32, 154, 10, 130, 10, 90)], ["C", ...at(10, 44, 38, 14, 80, 14)], ["Z"]];
const FACE = [["M", ...at(80, 36)], ["C", ...at(108, 27, 134, 44, 134, 76)], ["C", ...at(134, 104, 114, 122, 80, 122)], ["C", ...at(46, 122, 26, 104, 26, 76)], ["C", ...at(26, 44, 52, 27, 80, 36)], ["Z"]];
const LINES = [["M", ...at(38, 52)], ["Q", ...at(52, 39, 70, 55)], ["M", ...at(122, 52)], ["Q", ...at(108, 39, 90, 55)], ["M", ...at(71, 107)], ["Q", ...at(80, 114, 89, 107)]];
const GOLD = [["M", ...at(30, 128)], ["Q", ...at(42, 142, 56, 145)], ["M", ...at(130, 128)], ["Q", ...at(118, 142, 104, 145)], ["M", ...at(80, 129)], ["L", ...at(80, 147)], ["M", ...at(71, 136)], ["L", ...at(89, 136)]];
const eye = (x, r) => [["A", ...at(x, 78), r, 0, 360], ["Z"]];
const daruma = (d, one, two) => {
  const part = (path, paint) => Path({ d: path, width: d, height: d, ...paint }), line = (stroke, w) => ({ stroke, lineWidth: d * w, lineCap: "round" });
  return ZStack({ width: d, height: d, label: "Daruma, " + (two ? "beide Augen bemalt" : one ? "ein Auge bemalt" : "Augen noch leer") },
    part(BODY, { fill: "#D9283B", accentable: true }), part(FACE, { fill: "#FFE3C4" }), part([...eye(57, 0.115), ...eye(103, 0.115)], { fill: "#FFFFFF" }),
    one ? part([...eye(57, 0.066), ...(two ? eye(103, 0.066) : [])], { fill: "#1B1F3B" }) : null, part(LINES, line("#1B1F3B", 0.045)), part(GOLD, line("#F6C445", 0.03)));
};

// Welche Frage dran ist, folgt nur aus dem Zustand. Falsche Wörter kommen nach vier Fragen wieder.
const dice = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
const question = ctx => {
  const s = ctx.state, lists = POOLS[settingsOf(ctx).option] ?? POOLS.Gemischt, list = lists[s.n % lists.length], turn = Math.floor(s.n / lists.length);
  const due = s.again.find(a => a.at <= s.n), old = due && Object.values(POOLS).flat(2).find(w => w.jp === due.jp), word = old || list[(turn * 37 + 11) % list.length];
  const home = POOLS.Gemischt.find(l => l.includes(word)), wrong = [];
  for (let k = 1; wrong.length < 2; k++) { const w = home[Math.floor(dice(s.n * 7 + k) * home.length)]; if (w.de !== word.de && !wrong.includes(w.de)) wrong.push(w.de); }
  return { word, wrong, again: old ? due : null };
};
const answers = (q, n, size) => { const all = q.wrong.slice(0, size - 1); all.splice(Math.floor(dice(n + 0.5) * size), 0, q.word.de); return all; };
const today = ctx => dayOf(ctx.now, ctx.timeZone);
const right = ctx => ctx.state.log[today(ctx)] ?? 0;
const run = ctx => streak(day => (ctx.state.log[day] > 0 ? true : undefined), today(ctx));
const days = n => n + (n === 1 ? " Tag" : " Tage");
const goalOf = ctx => settingsOf(ctx).dailyGoal;
const late = ctx => new Date(ctx.now).getHours() >= 18 && !right(ctx);
const score = ctx => { const d = today(ctx); ctx.state.log[d] = (ctx.state.log[d] ?? 0) + 1; for (const k of Object.keys(ctx.state.log)) if (+k < d - 800) delete ctx.state.log[k]; };
const miss = (ctx, jp) => { ctx.state.again = [...ctx.state.again.filter(a => a.jp !== jp), { jp, at: ctx.state.n + 5 }].slice(-20); };
const forward = (ctx, q) => { if (q.again) ctx.state.again = ctx.state.again.filter(a => a.jp !== q.again.jp || a.at > ctx.state.n); ctx.state.n++; ctx.state.pick = null; ctx.state.shown = false; };

widget = {
  layout: 2,
  settings: {
    dailyGoal: { title: "Tagesziel", type: "number", min: 1, max: 50, step: 1, default: 5 },
    option: { title: "Wörter", type: "list", choices: ["Gemischt", "Nur Hiragana", "Nur Katakana", "Nur Kanji"], default: "Gemischt" },
  },
  initialState: { log: {}, n: 0, again: [], pick: null, shown: false }, refreshMinutes: 360,
  actions: {
    answer(ctx, { de }) { const q = question(ctx); if (ctx.state.pick) return; ctx.state.pick = de; de === q.word.de ? score(ctx) : miss(ctx, q.word.jp); },
    next(ctx) { forward(ctx, question(ctx)); },
    show(ctx) { ctx.state.shown = true; },
    know(ctx, { ok }) { const q = question(ctx); if (!ctx.state.pick) ok ? score(ctx) : miss(ctx, q.word.jp); forward(ctx, q); },
  },
  leftOut: { small: ["answer", "next"], medium: ["show", "know"], large: ["show", "know"], extraLarge: ["show", "know"] },
  timeline(ctx) { const d = new Date(ctx.now), when = (add, h) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + add, h).getTime() + 1000; return [when(0, 18), when(1, 0), when(1, 18), when(2, 0), when(2, 18)].filter(t => t > ctx.now).map(t => ({ at: t, state: {} })); },
  relevantNow(ctx) { return late(ctx) && run(ctx) > 0; },
  render(ctx) {
    const f = ctx.family, s = ctx.state, q = question(ctx), n = right(ctx), goal = goalOf(ctx), count = run(ctx), done = n >= goal, evening = late(ctx);
    const { t, second, main, quiet, box, root, ink, well, accent } = evening ? EVENING : DAYLIGHT, col = { ...root, align: "leading", spacing: 0 }, gap = min => Spacer({ minLength: min });
    const amount = done ? "Ziel erreicht" : n + " von " + goal + " heute", serie = count ? days(count) : "Tag 1", face = d => daruma(d, n > 0, done);
    const word = (font, o) => t(q.word.jp, font, "bold", { accentable: true, minScale: 0.7, ...LEFT, ...o }), kana = q.word.kana ?? "Was heißt das?";
    if (f === "small") return VStack(col, HStack({ spacing: 8 }, face(38), VStack({ align: "leading", spacing: 4, ...LEFT }, t(serie, 15, "bold", { minScale: 0.75, contentTransition: "numericText" }), second(done ? "Geschafft" : n + " von " + goal, 13))),
      gap(2), VStack({ align: "leading", spacing: 4, ...LEFT }, word(20), second(s.shown || s.pick ? q.word.de : q.word.kana ?? "Bedeutung?", 15, { minScale: 0.87, ...LEFT })), gap(8),
      s.shown || s.pick ? HStack({ spacing: 8, margin: { horizontal: -4, bottom: -4 } }, main("Gewusst", "know", { ok: true }, { height: 32, ...WIDE, padding: { horizontal: 4 } }), Button({ action: "know", args: { ok: false } }, Icon("x", { label: "Nicht gewusst", font: 17, color: ink, width: 32, height: 32, background: well, clip: "circle" })))
        : VStack({ margin: { horizontal: -4, bottom: -4 } }, main("Aufdecken", "show", undefined, { height: 32, ...WIDE })));

    const tall = f === "extraLarge", wide = f === "extraWide", h = f === "medium" ? 36 : wide ? 60 : 40, size = f === "medium" ? 2 : 3, ok = s.pick === q.word.de;
    const result = HStack({ spacing: 8, height: size === 2 ? h : h * 2 + 8, ...LEFT, padding: { horizontal: 16 }, background: well, cornerRadius: 16 }, Icon(ok ? "check-circle" : "x-circle", { style: "fill", font: 20, color: ok ? P(evening ? "#7BE0A0" : "#17653A", "#7BE0A0") : accent }),
      t(ok ? "Richtig: " + q.word.de : "Nein: " + q.word.de, 15, "semibold", { minScale: 0.75, ...LEFT }));
    const choose = VStack({ spacing: 8, margin: { horizontal: -4, bottom: tall ? 0 : -4 } }, s.pick ? [result, main("Nächstes Wort", "next", undefined, { height: h, ...WIDE })]
      : answers(q, s.n, size).map(de => quiet(de, "answer", { de }, { height: h, ...WIDE })));
    if (f === "medium") return HStack({ ...root, spacing: 20 }, VStack({ align: "center", spacing: 6, width: 92 }, Link(APP, face(84)), VStack({ spacing: 0 }, t(serie, 17, "bold", { minScale: 0.75, contentTransition: "numericText" }))),
      VStack({ align: "leading", spacing: 0, ...FULL }, HStack({ spacing: 8, height: 34 }, word(q.word.jp.length > 3 ? 20 : 28), VStack({ align: "trailing", spacing: 0, fixedSize: true }, second(amount, 13), q.word.kana ? second(q.word.kana, 13) : null)), gap(4), choose));

    const week = weekOf(today(ctx), 1), marks = VStack({ spacing: 4, width: 170 }, HStack({ spacing: 0, width: 170 }, ["M", "D", "M", "D", "F", "S", "S"].map((l, i) => t(l, 15, week[i] === today(ctx) ? "bold" : "regular", WIDE))),
      Dots({ data: week.map(d => (s.log[d] > 0 ? 1 : 0)), columns: 7, gap: 0.45, color: accent, today: week.indexOf(today(ctx)), width: 170, height: 25, label: "Tage dieser Woche" }));
    const hero = HStack({ spacing: 16 }, Link(APP, face(108)), VStack({ align: "leading", spacing: 0, ...WIDE, frameAlign: "leading" }, second(count ? "Serie" : "Deine Serie", 15), t(serie, 28, "bold", { contentTransition: "numericText", padding: { bottom: 4 } }), marks));
    const ask = VStack({ align: "leading", spacing: 2 }, HStack({ spacing: 8 }, word(wide ? 48 : 28), second(amount, 15, { fixedSize: true })), second(kana, 15, LEFT));
    if (!tall && !wide) return VStack(col, hero, gap(8), ask, gap(8), choose);
    const say = SENTENCES[today(ctx) % SENTENCES.length], sentence = box({ spacing: 8, ...LEFT, padding: { horizontal: 16, vertical: 10 }, margin: { horizontal: -4 } }, second("Satz des Tages", 15), t(say[0], 17, "semibold", { minScale: 0.75 }), second(say[1], 15), t(say[2], 15, "regular"));
    const open = Link(APP, HStack({ spacing: 6, height: 40, ...WIDE, background: ink, clip: "capsule", margin: { horizontal: -4, bottom: -4 } }, t("App öffnen", 15, "semibold", { color: (evening ? EVENING : DAYLIGHT).ground })));
    if (tall) return VStack(col, hero, gap(12), ask, gap(10), choose, gap(12), sentence, gap(12), open);
    return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 0, ...FULL }, hero, gap(16), sentence, gap(12), open), VStack({ align: "leading", spacing: 0, ...FULL }, ask, gap(12), choose));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => Gauge({ value: Math.min(right(ctx), goalOf(ctx)), max: goalOf(ctx), valueLabel: String(run(ctx)), label: "Tage", style: "circularCapacity" }),
    rectangular: ctx => VStack({ align: "leading", spacing: 3, maxWidth: "infinity", frameAlign: "leading" }, HStack({ spacing: 4 }, Icon("fire", { font: 14, style: "fill" }), Text("Serie: " + days(run(ctx)), { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
      Text(right(ctx) + " von " + goalOf(ctx) + " heute", { font: 15, lineLimit: 1 }), Progress({ value: Math.min(right(ctx), goalOf(ctx)), total: goalOf(ctx) })),
    inline: ctx => Text("Japanisch: " + days(run(ctx)), { lineLimit: 1 }),
  },
};
