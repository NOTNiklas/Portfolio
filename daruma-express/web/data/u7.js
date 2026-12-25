// Strecke 8: Shikoku-Linie (Feinheiten bis zum Ende der Grundstufe)
DX.lines.push({id:'sh',name:'Shikoku-Linie',jp:'{四国|しこく}の{線|せん}',code:'Y',color:'#a8356f',about:'Die Feinschliff-Runde: vorsorgen, bedauern, übertreiben, Zwecke, Widersprüche, Eindrücke und jemanden etwas tun lassen.'});
(() => { const U = u => DX.units.push(u);
U({id:'y1',line:'sh',st:'{高松|たかまつ}',ro:'Takamatsu',title:'Schon mal erledigt, leider passiert',k:'部屋洗',
g:`Zwei kleine Verben hinter der te-Form ändern den Ton eines Satzes.
**て おく** heißt: Ich tue es jetzt schon, damit es später passt.
> ホテル を {予約|よやく}して おきます = Ich reserviere schon mal das Hotel.
**て しまう** hat zwei Bedeutungen:
| ganz fertig | {本|ほん} を {全部|ぜんぶ} {読|よ}んで しまいました | Ich habe das Buch ganz ausgelesen. |
| leider passiert | {鍵|かぎ} を {忘|わす}れて しまいました | Ich habe leider den Schlüssel vergessen. |
Im lockeren Gespräch schrumpfen beide:
| ておく | とく | {買|か}っとく |
| てしまう | ちゃう | {忘|わす}れちゃった |
| でしまう | じゃう | {飲|の}んじゃった |
! Ob „fertig“ oder „leider“ gemeint ist, verrät der Zusammenhang. Bei Missgeschicken ist es fast immer „leider“.`,
v:`{洗濯|せんたく}する = Wäsche waschen = 🧺
{掃除|そうじ}する = putzen = 🧹
{片付|かたづ}ける = aufräumen = 🗄️
{調|しら}べる = nachschlagen, untersuchen = 🔎
{落|お}とす = fallen lassen, verlieren
{割|わ}れる = zerbrechen
パスポート = Reisepass = 🛂
{宿|やど} = Unterkunft = 🏨
ごみ = Müll = 🗑️
うどん = Udon-Nudeln = 🍜
{冷|ひ}やす = kühlen = 🧊
{皿|さら} = Teller = 🍽️`,
s:`{旅行|りょこう} の {前|まえ} に {宿|やど} を {予約|よやく}して おきます = Vor der Reise reserviere ich schon mal die Unterkunft.
ビール を {冷|ひ}やして おきました = Ich habe das Bier schon mal kalt gestellt.
{部屋|へや} を {掃除|そうじ}して おいて ください = Putzen Sie bitte schon mal das Zimmer.
{電車|でんしゃ} に {傘|かさ} を {忘|わす}れて しまいました = Ich habe leider den Schirm im Zug vergessen.
パスポート を {落|お}として しまいました = Ich habe leider meinen Reisepass verloren.
お{皿|さら} が {割|わ}れて しまいました = Der Teller ist leider zerbrochen.
{宿題|しゅくだい} は もう {全部|ぜんぶ} して しまいました = Die Hausaufgaben habe ich schon alle fertig.
{行|い}き{方|かた} を {調|しら}べて おきます = Ich schlage den Weg schon mal nach.`,
d:`ホテル を {予約|よやく}して ＿ = おきます = しまいます,みます,います = Ich reserviere schon mal das Hotel.
{財布|さいふ} を {忘|わす}れて ＿ = しまいました = おきました,みました,ください = Ich habe leider den Geldbeutel vergessen.
パーティー の {前|まえ} に {飲|の}み{物|もの} を {買|か}って ＿ = おきました = しまいました,ありません,いました = Vor der Party habe ich schon mal Getränke gekauft.
{忘|わす}れてしまった, locker = ＿ = {忘|わす}れちゃった = {忘|わす}れとった,{忘|わす}れじゃった,{忘|わす}れった = leider vergessen`});
U({id:'y2',line:'sh',st:'{琴平|ことひら}',ro:'Kotohira',title:'Zu viel, leicht und schwer',k:'重軽漢字',
g:`Endungen am **Verbstamm** (der Teil vor ます) geben dem Verb eine neue Farbe.
| Stamm + **すぎる** | zu viel tun | {食|た}べすぎる, zu viel essen |
| Stamm + **やすい** | leicht zu tun | {読|よ}みやすい, gut lesbar |
| Stamm + **にくい** | schwer zu tun | {歩|ある}きにくい, schlecht zu gehen |
| Stamm + **{始|はじ}める** | anfangen zu | {習|なら}い{始|はじ}める, zu lernen beginnen |
| Stamm + **{終|お}わる** | fertig werden | {読|よ}み{終|お}わる, zu Ende lesen |
Bei Adjektiven fällt vor すぎる das い oder な weg:
> この スーツケース は {重|おも}すぎます = Dieser Koffer ist zu schwer.
> この {町|まち} は {静|しず}かすぎます = Diese Stadt ist zu ruhig.
! やすい und にくい beugst du wie jedes i-Adjektiv: {読|よ}みやすくない, {使|つか}いにくかった.`,
v:`スーツケース = Koffer = 🧳
{階段|かいだん} = Treppe = 🪜
{軽|かる}い = leicht (Gewicht) = 🪶
{字|じ} = Schriftzeichen = ✍️
{説明|せつめい} = Erklärung = 💬
{分|わ}かりやすい = leicht verständlich
{食|た}べ{過|す}ぎる = zu viel essen = 🤢
{飲|の}み{過|す}ぎる = zu viel trinken = 🥴
{習|なら}う = lernen (bei jemandem) = 🧑‍🏫
{濃|こ}い = kräftig, dunkel = ☕
{固|かた}い = hart = 🪨
{細|ほそ}い = dünn, schmal`,
s:`{昨日|きのう} ケーキ を {食|た}べすぎました = Gestern habe ich zu viel Kuchen gegessen.
この スーツケース は {重|おも}すぎます = Dieser Koffer ist zu schwer.
{先生|せんせい} の {説明|せつめい} は {分|わ}かりやすい です = Die Erklärung des Lehrers ist leicht verständlich.
この {靴|くつ} は {歩|ある}きにくい です = In diesen Schuhen kann man schlecht gehen.
{小|ちい}さい {字|じ} は {読|よ}みにくい です = Kleine Schrift ist schwer zu lesen.
{去年|きょねん} {日本語|にほんご} を {習|なら}い{始|はじ}めました = Letztes Jahr habe ich angefangen, Japanisch zu lernen.
この {本|ほん} を {読|よ}み{終|お}わりました = Ich habe dieses Buch zu Ende gelesen.
この {階段|かいだん} は {長|なが}すぎます = Diese Treppe ist zu lang.`,
d:`お{酒|さけ} を {飲|の}み＿ました = すぎ = やすい,にくい,おわ = Ich habe zu viel getrunken.
この ペン は {書|か}き＿ です = やすい = すぎる,はじめる,たい の = Mit diesem Stift schreibt es sich gut.
この {部屋|へや} は {高|たか}＿ = すぎます = いすぎます,くすぎます,なすぎます = Dieses Zimmer ist zu teuer.
{本|ほん} を {読|よ}み＿ました = {終|お}わり = {終|お}わる,{終|お}わって,{終|お}わら = Ich habe das Buch zu Ende gelesen.`});
U({id:'y3',line:'sh',st:'{徳島|とくしま}',ro:'Tokushima',title:'Wozu? Zwecke und Ziele',k:'病院医',
g:`„Um zu“ und „damit“ teilen sich im Japanischen zwei Wörter.
**ために** steht nach Dingen, die du willentlich tust. Beide Sätze haben dieselbe Person:
> {家|いえ} を {買|か}う ために {働|はたら}いて います = Ich arbeite, um ein Haus zu kaufen.
> {健康|けんこう} の ために {走|はし}ります = Ich laufe für die Gesundheit.
**ように** steht nach Zuständen, Können und nach ない:
> よく {見|み}える ように {前|まえ} に {座|すわ}ります = Ich setze mich nach vorn, damit ich gut sehe.
> {忘|わす}れない ように {書|か}きます = Ich schreibe es auf, damit ich es nicht vergesse.
| ように **する** | darauf achten | {毎日|まいにち} {歩|ある}く ように して います |
| ように **なる** | dahin kommen, dass | {話|はな}せる ように なりました |
! Faustregel: Kannst du es direkt entscheiden, nimm ために. Kannst du es nur hoffen, nimm ように.`,
v:`{踊|おど}り = Tanz = 💃
{踊|おど}る = tanzen = 🕺
{練習|れんしゅう}する = üben = 🎯
{合格|ごうかく}する = eine Prüfung bestehen = 💮
{風邪|かぜ}を{引|ひ}く = sich erkälten = 🤧
{医者|いしゃ} = Arzt, Ärztin = 🩺
{間|ま}に{合|あ}う = rechtzeitig kommen = ⏱️
{起|お}こす = wecken = ⏰
{見|み}える = sichtbar sein = 👀
{聞|き}こえる = hörbar sein = 👂
{将来|しょうらい} = Zukunft = 🔮
{運動|うんどう}する = Sport machen = 🏃`,
s:`{日本|にほん} へ {行|い}く ために お{金|かね} を {貯|た}めて います = Ich spare Geld, um nach Japan zu gehen.
{健康|けんこう} の ために {毎日|まいにち} {運動|うんどう}します = Für die Gesundheit mache ich jeden Tag Sport.
{電車|でんしゃ} に {間|ま}に{合|あ}う ように {早|はや}く {出|で}ました = Ich bin früh gegangen, damit ich den Zug noch bekomme.
{風邪|かぜ} を {引|ひ}かない ように コート を {着|き}ます = Ich ziehe einen Mantel an, damit ich mich nicht erkälte.
{漢字|かんじ} が {読|よ}める ように なりました = Ich kann jetzt Kanji lesen.
{毎晩|まいばん} {早|はや}く {寝|ね}る ように して います = Ich achte darauf, jeden Abend früh zu schlafen.
{医者|いしゃ} に なる ために {勉強|べんきょう}して います = Ich lerne, um Arzt zu werden.
{試験|しけん} に {合格|ごうかく}する ために {練習|れんしゅう}しました = Ich habe geübt, um die Prüfung zu bestehen.`,
d:`{家|いえ} を {買|か}う ＿ {働|はたら}きます = ために = ように,ところ,のに = Ich arbeite, um ein Haus zu kaufen.
{忘|わす}れない ＿ メモ を します = ように = ために,ながら,までに = Ich mache eine Notiz, damit ich es nicht vergesse.
{日本語|にほんご} が {話|はな}せる ように ＿ = なりました = ありました,おきました,いました = Ich kann jetzt Japanisch sprechen.
{家族|かぞく} ＿ ために {料理|りょうり}します = の = が,に,を = Ich koche für die Familie.`});
U({id:'y4',line:'sh',st:'{鳴門|なると}',ro:'Naruto',title:'Selbst wenn und obwohl',k:'走終始乗',
g:`**ても** heißt „auch wenn, selbst wenn“. Du bildest es aus der te-Form plus も:
| Verb | {降|ふ}って, {降|ふ}っても |
| i-Adjektiv | {高|たか}くて, {高|たか}くても |
| na-Adjektiv, Nomen | {雨|あめ}で, {雨|あめ}でも |
> {雨|あめ} が {降|ふ}っても {行|い}きます = Auch wenn es regnet, gehe ich.
**のに** heißt „obwohl“ und klingt enttäuscht oder überrascht. Davor steht die Kurzform, nach Nomen und na-Adjektiven **な**:
> {薬|くすり} を {飲|の}んだ のに {治|なお}りません = Obwohl ich Medizin genommen habe, werde ich nicht gesund.
> {日曜日|にちようび} な のに {働|はたら}きます = Obwohl Sonntag ist, arbeite ich.
Mit Fragewort wird ても zu „egal was“: {何|なに} を {食|た}べても おいしい です.
! ても spricht über Möglichkeiten, のに über Tatsachen.`,
v:`{治|なお}る = gesund werden = 💊
{渦|うず} = Strudel = 🌀
{頑張|がんば}る = sich anstrengen = 💪
{負|ま}ける = verlieren (Spiel)
{勝|か}つ = gewinnen = 🏆
{約束|やくそく} = Versprechen, Verabredung = 🤝
{遅|おく}れる = sich verspäten = 🐌
{足|た}りる = ausreichen
{泳|およ}ぐ = schwimmen = 🏊
{親切|しんせつ} = hilfsbereit, freundlich = 😊
たとえ = selbst wenn, angenommen
{試合|しあい} = Spiel, Wettkampf = 🏟️`,
s:`{雨|あめ} が {降|ふ}っても {試合|しあい} を します = Auch wenn es regnet, findet das Spiel statt.
{高|たか}くても この {時計|とけい} を {買|か}いたい です = Auch wenn sie teuer ist, möchte ich diese Uhr kaufen.
{約束|やくそく}した のに {彼|かれ} は {来|き}ませんでした = Obwohl wir verabredet waren, ist er nicht gekommen.
{薬|くすり} を {飲|の}んだ のに {治|なお}りません = Obwohl ich Medizin genommen habe, werde ich nicht gesund.
{走|はし}っても {電車|でんしゃ} に {間|ま}に{合|あ}いません = Selbst wenn wir rennen, erreichen wir den Zug nicht.
{日曜日|にちようび} な のに {会社|かいしゃ} に {行|い}きます = Obwohl Sonntag ist, gehe ich in die Firma.
{負|ま}けても {泣|な}きません = Auch wenn ich verliere, weine ich nicht.
{何|なに} を {食|た}べても おいしい です = Egal was ich esse, es schmeckt.`,
d:`{雨|あめ} が {降|ふ}＿ {行|い}きます = っても = ったら,って,るのに = Auch wenn es regnet, gehe ich.
{頑張|がんば}った ＿ {負|ま}けました = のに = ても,ので,ために = Obwohl ich mich angestrengt habe, habe ich verloren.
{休|やす}み ＿ のに {忙|いそが}しい です = な = だ,の,で = Obwohl ich frei habe, bin ich beschäftigt.
{安|やす}い, auch wenn = ＿ = {安|やす}くても = {安|やす}いでも,{安|やす}ても,{安|やす}かっても = auch wenn es billig ist`});
U({id:'y5',line:'sh',st:'{高知|こうち}',ro:'Kochi',title:'Es scheint so: よう, みたい, らしい',k:'風声地図',
g:`Du ziehst einen Schluss aus dem, was du siehst oder hörst.
| **よう です** | anscheinend (eigener Eindruck, höflich) | {誰|だれ}も いない よう です |
| **みたい です** | anscheinend (dasselbe, locker) | {誰|だれ}も いない みたい です |
| **らしい です** | wie man hört, offenbar (von anderen) | {有名|ゆうめい} らしい です |
Nomen brauchen vor よう ein **の**, vor みたい und らしい nichts:
> {事故|じこ} の よう です = Es scheint ein Unfall zu sein.
> {事故|じこ} みたい です = Sieht nach einem Unfall aus.
**の ような** und **みたいな** vergleichen: „wie ein …“
> {夢|ゆめ} の ような {景色|けしき} です = Das ist eine Landschaft wie im Traum.
! {春|はる}らしい direkt am Nomen heißt „typisch für“: {春|はる}らしい {天気|てんき}, richtiges Frühlingswetter.`,
v:`{景色|けしき} = Landschaft, Aussicht = 🏞️
{声|こえ} = Stimme = 🗣️
{地図|ちず} = Landkarte = 🗺️
{風|かぜ} = Wind = 🍃
{留守|るす} = nicht zu Hause = 🚪
{誰|だれ}も = niemand
{隣|となり}の{人|ひと} = Nachbar, Nachbarin
{似|に}る = ähneln = 👯
{噂|うわさ} = Gerücht = 🤫
{鰹|かつお} = Bonito = 🐟
{天使|てんし} = Engel = 👼
{別|べつ}の = anderer`,
s:`{隣|となり} の {人|ひと} は {留守|るす} の よう です = Die Nachbarn scheinen nicht da zu sein.
{外|そと} は {風|かぜ} が {強|つよ}い みたい です = Draußen scheint der Wind stark zu sein.
この {店|みせ} は とても {有名|ゆうめい} らしい です = Dieses Lokal ist offenbar sehr bekannt.
{夢|ゆめ} の ような {景色|けしき} です ね = Das ist eine Landschaft wie im Traum, nicht wahr?
{事故|じこ} が あった みたい です = Es scheint einen Unfall gegeben zu haben.
{彼女|かのじょ} の {声|こえ} は {天使|てんし} の よう です = Ihre Stimme ist wie die eines Engels.
{田中|たなか}さん は {会社|かいしゃ} を {辞|や}める らしい です = Tanaka kündigt anscheinend.
{今日|きょう} は {春|はる}らしい {天気|てんき} です = Heute ist richtiges Frühlingswetter.`,
d:`{誰|だれ}も いない ＿ です = みたい = そうな,ほしい,つもりな = Es scheint niemand da zu sein.
{彼|かれ} は {病気|びょうき} ＿ よう です = の = な,だ,が = Er scheint krank zu sein.
{雪|ゆき} ＿ {白|しろ}い です = のように = のような,みたいな,らしい = Es ist weiß wie Schnee.
{子供|こども} ＿ {人|ひと} です = みたいな = みたいに,のように,ような = Er ist wie ein Kind.`});
U({id:'y6',line:'sh',st:'{中村|なかむら}',ro:'Nakamura',title:'Gerade eben, gerade jetzt',k:'起寝宿',
g:`Mit **ところ** („Stelle“) zeigst du genau, wo eine Handlung gerade steht:
| {食|た}べる ところ です | ich will gerade essen |
| {食|た}べて いる ところ です | ich esse gerade |
| {食|た}べた ところ です | ich habe eben gegessen |
**た ばかり** heißt auch „eben erst“, aber nach Gefühl. Es darf Monate her sein:
> {日本|にほん} に {来|き}た ばかり です = Ich bin erst vor Kurzem nach Japan gekommen.
**まま** heißt: Der Zustand bleibt, wie er ist.
> {電気|でんき} を つけた まま {寝|ね}ました = Ich habe bei brennendem Licht geschlafen.
**ながら** verbindet zwei Dinge zur selben Zeit, am Verbstamm:
> {音楽|おんがく} を {聞|き}きながら {歩|ある}きます = Ich gehe und höre dabei Musik.
! Bei ながら steht die Hauptsache am Ende.`,
v:`つける = einschalten = 💡
{消|け}す = ausschalten, löschen = 🔌
{電気|でんき} = Licht, Strom = ⚡
{引|ひ}っ{越|こ}し = Umzug = 📦
{出|で}かける = ausgehen, losgehen = 🚶
{川下|かわくだ}り = Flussfahrt = 🛶
{眼鏡|めがね}をかける = eine Brille tragen = 👓
{立|た}ったまま = im Stehen
{今|いま}から = ab jetzt
さっき = vorhin
{釣|つ}り = Angeln = 🎣
{焼|や}く = braten, backen = 🍳`,
s:`{今|いま} から {出|で}かける ところ です = Ich will gerade losgehen.
{今|いま} {晩|ばん}ご{飯|はん} を {作|つく}って いる ところ です = Ich mache gerade Abendessen.
{電車|でんしゃ} は {今|いま} {出|で}た ところ です = Der Zug ist gerade eben abgefahren.
{先週|せんしゅう} {引|ひ}っ{越|こ}した ばかり です = Ich bin erst letzte Woche umgezogen.
{電気|でんき} を つけた まま {寝|ね}て しまいました = Ich bin bei brennendem Licht eingeschlafen.
{音楽|おんがく} を {聞|き}きながら {勉強|べんきょう}します = Ich lerne und höre dabei Musik.
{立|た}った まま {食|た}べない で ください = Essen Sie bitte nicht im Stehen.
この {魚|さかな} は {焼|や}いた ばかり です = Dieser Fisch ist frisch gebraten.`,
d:`{今|いま} {食|た}べて ＿ ところ です = いる = ある,おく,みる = Ich esse gerade.
{日本|にほん} に {来|き}た ＿ です = ばかり = まま,ながら,だけに = Ich bin erst vor Kurzem nach Japan gekommen.
{窓|まど} を {開|あ}けた ＿ {寝|ね}ました = まま = ながら,ばかり,ように = Ich habe bei offenem Fenster geschlafen.
テレビ を {見|み}＿ {食|た}べます = ながら = るながら,てながら,たまま = Ich esse und sehe dabei fern.`});
U({id:'y7',line:'sh',st:'{宇和島|うわじま}',ro:'Uwajima',title:'Kausativ: jemanden tun lassen',k:'親習教室',
g:`Der **Kausativ** heißt „jemanden etwas tun lassen“ oder „dazu bringen“. Ob Zwang oder Erlaubnis, sagt der Zusammenhang.
| Gruppe 1 | u-Laut wird a-Laut + せる | {書|か}く, {書|か}かせる |
| Gruppe 2 | る wird させる | {食|た}べる, {食|た}べさせる |
| unregelmäßig | | させる, {来|こ}させる |
Hat der Satz ein Objekt mit を, bekommt die Person **に**, sonst **を**:
> {母|はは} は {子供|こども} に {野菜|やさい} を {食|た}べさせます = Die Mutter lässt das Kind Gemüse essen.
> {母|はは} は {子供|こども} を {買|か}い{物|もの} に {行|い}かせました = Die Mutter hat das Kind einkaufen geschickt.
Erlaubnis hörst du an **て あげる** oder **て くれる**:
> {父|ちち} は {留学|りゅうがく}させて くれました = Mein Vater hat mich im Ausland studieren lassen.
! Gegenüber Höhergestellten klingt der Kausativ grob. Dort sagst du lieber ていただく.`,
v:`{親|おや} = Eltern, Elternteil = 👪
{教室|きょうしつ} = Klassenzimmer = 🏫
{留学|りゅうがく}する = im Ausland studieren = 🌍
{手伝|てつだ}う = helfen = 🤲
{運|はこ}ぶ = tragen, transportieren = 📦
{闘牛|とうぎゅう} = Stierkampf = 🐂
{真珠|しんじゅ} = Perle = 🦪
{部長|ぶちょう} = Abteilungsleiter:in = 💼
{習|なら}い{事|ごと} = Hobbykurs = 🎹
{自由|じゆう}に = frei, nach Belieben = 🕊️
びっくりする = erschrecken, staunen = 😲
{塾|じゅく} = Nachhilfeschule = 📚`,
s:`{母|はは} は {弟|おとうと} に {部屋|へや} を {掃除|そうじ}させました = Meine Mutter ließ meinen Bruder das Zimmer putzen.
{先生|せんせい} は {学生|がくせい} に {漢字|かんじ} を {書|か}かせます = Der Lehrer lässt die Schüler Kanji schreiben.
{親|おや} は {子供|こども} を {塾|じゅく} に {行|い}かせました = Die Eltern haben das Kind zur Nachhilfe geschickt.
{父|ちち} は {私|わたし} を {留学|りゅうがく}させて くれました = Mein Vater hat mich im Ausland studieren lassen.
{部長|ぶちょう} は {私|わたし} に {荷物|にもつ} を {運|はこ}ばせました = Der Abteilungsleiter ließ mich das Gepäck tragen.
{友達|ともだち} を びっくりさせました = Ich habe meinen Freund überrascht.
{子供|こども} に {野菜|やさい} を {食|た}べさせます = Ich lasse das Kind Gemüse essen.
{子供|こども} を {自由|じゆう} に {遊|あそ}ばせて あげます = Ich lasse die Kinder frei spielen.`,
d:`{先生|せんせい} は {学生|がくせい} ＿ {本|ほん} を {読|よ}ませます = に = を,で,が = Der Lehrer lässt die Schüler ein Buch lesen.
{母|はは} は {子供|こども} ＿ {学校|がっこう} に {行|い}かせます = を = で,が,へ = Die Mutter schickt das Kind in die Schule.
{待|ま}つ, Kausativ = ＿ = {待|ま}たせる = {待|ま}てる,{待|ま}たれる,{待|ま}ちさせる = warten lassen
{父|ちち} は {車|くるま} を {使|つか}わせて ＿ = くれました = しました,おりました,ありました = Mein Vater ließ mich das Auto benutzen.`,
f:'caus'});
U({id:'y8',line:'sh',st:'{道後温泉|どうごおんせん}',ro:'Dogo Onsen',title:'Gezwungen und höflich gebeten',k:'写真問題',
g:`Endstation! Zwei Bausteine fehlen noch.
Der **Kausativ-Passiv** sagt: Ich musste, ob ich wollte oder nicht.
| Gruppe 1 | a-Laut + される | {待|ま}つ, {待|ま}たされる |
| Gruppe 1 auf す | a-Laut + せられる | {話|はな}す, {話|はな}させられる |
| Gruppe 2 | させられる | {食|た}べさせられる |
| unregelmäßig | | させられる, {来|こ}させられる |
> {一時間|いちじかん} {待|ま}たされました = Man ließ mich eine Stunde warten.
Aus Kausativ plus **て ください** wird eine höfliche Bitte um Erlaubnis:
> {私|わたし} に {払|はら}わせて ください = Lassen Sie mich bitte bezahlen.
Noch höflicher bittest du andere so:
| て くれませんか | könntest du |
| て いただけませんか | könnten Sie bitte |
> {写真|しゃしん} を {撮|と}って いただけませんか = Könnten Sie bitte ein Foto machen?
! ていただけませんか ist der sicherste Satz auf Reisen. Er passt bei jedem Fremden.`,
v:`{写真|しゃしん}を{撮|と}る = fotografieren = 📸
{問題|もんだい} = Aufgabe, Problem = ❓
{残|のこ}る = übrig bleiben, dableiben
{片道|かたみち} = einfache Fahrt = ➡️
{往復|おうふく} = Hin- und Rückfahrt = 🔁
{浴衣|ゆかた} = Sommerkimono = 👘
{貸|か}し{切|き}り = zur privaten Nutzung
{自己紹介|じこしょうかい} = Selbstvorstellung = 🙋
{手|て}を{貸|か}す = helfen, zur Hand gehen = 🫱
{遠慮|えんりょ}する = sich zurückhalten
{湯|ゆ} = heißes Wasser, Bad = ♨️
{完成|かんせい}する = fertig werden = 🎉`,
s:`{病院|びょういん} で {一時間|いちじかん} {待|ま}たされました = Im Krankenhaus ließ man mich eine Stunde warten.
{子供|こども} の {時|とき} 、 {野菜|やさい} を {食|た}べさせられました = Als Kind musste ich Gemüse essen.
{今日|きょう} は {私|わたし} に {払|はら}わせて ください = Lassen Sie mich heute bitte bezahlen.
{写真|しゃしん} を {撮|と}って いただけません か = Könnten Sie bitte ein Foto machen?
すみません 、 {道|みち} を {教|おし}えて いただけません か = Entschuldigung, könnten Sie mir den Weg zeigen?
{毎日|まいにち} {残業|ざんぎょう}させられて います = Ich muss jeden Tag Überstunden machen.
{自己紹介|じこしょうかい}させて ください = Darf ich mich bitte vorstellen?
{難|むずか}しい {問題|もんだい} を {答|こた}えさせられました = Ich musste eine schwierige Aufgabe beantworten.`,
d:`{駅|えき} で {二時間|にじかん} {待|ま}た＿ました = され = せ,れる,し = Am Bahnhof ließ man mich zwei Stunden warten.
{私|わたし} に {手伝|てつだ}わせて ＿ = ください = いただけます,あげます,います = Lassen Sie mich bitte helfen.
{写真|しゃしん} を {撮|と}って ＿ = いただけませんか = いただきませんか,あげませんか,おきませんか = Könnten Sie bitte ein Foto machen?
{飲|の}む, Kausativ-Passiv = ＿ = {飲|の}まされる = {飲|の}ませる,{飲|の}まれる,{飲|の}めさせる = trinken müssen`,
f:'causpass'});
})();
