// Geschichten: at = ab dieser Station offen. Zeilen: Sprecher | Japanisch = Deutsch. Fragen: ? Frage = richtig = falsch, falsch
window.DX = window.DX || {};
DX.storiesRaw = [
{id:'st1',at:'t2',title:'Das erste Treffen',jp:'{初|はじ}めまして',scene:'Im Sprachcafé in Shinjuku',cast:{A:'Anna',K:'Ken'},t:`
K | {初|はじ}めまして 。 ケン です = Freut mich. Ich bin Ken.
A | {初|はじ}めまして 。 アンナ です 。 よろしく お{願|ねが}いします = Freut mich. Ich bin Anna. Auf gute Bekanntschaft!
K | アンナさん は アメリカ{人|じん} です か = Bist du Amerikanerin, Anna?
? Was fragt Ken? = Ob Anna Amerikanerin ist = Ob Anna Englisch spricht,Wo Anna wohnt
A | いいえ 、 アメリカ{人|じん} じゃありません 。 ドイツ{人|じん} です = Nein, ich bin keine Amerikanerin. Ich bin Deutsche.
K | そうです か 。 {学生|がくせい} です か = Ach so. Bist du Studentin?
A | はい 、 {学生|がくせい} です 。 ケンさん も {学生|がくせい} です か = Ja, ich bin Studentin. Bist du auch Student, Ken?
K | いいえ 、 {私|わたし} は {日本語|にほんご} の {先生|せんせい} です = Nein, ich bin Japanischlehrer.
? Was ist Ken von Beruf? = Japanischlehrer = Student,Arzt
A | えっ 、 {先生|せんせい} = Was, Lehrer?!`},
{id:'st2',at:'t4',title:'Der teure Regenschirm',jp:'{高|たか}い {傘|かさ}',scene:'Ein Laden in Akihabara, draußen gießt es',cast:{A:'Anna',V:'Verkäufer'},t:`
A | すみません 。 この {傘|かさ} は いくら です か = Entschuldigung. Was kostet dieser Schirm?
V | {一万円|いちまんえん} です = 10.000 Yen.
A | {一万円|いちまんえん} です か 。 {高|たか}い です ね = 10.000 Yen? Das ist aber teuer.
? Wie findet Anna den Preis? = zu hoch = genau richtig,sehr günstig
V | あの {傘|かさ} は {五百円|ごひゃくえん} です = Der Schirm dort drüben kostet 500 Yen.
A | {五百円|ごひゃくえん} … {安|やす}い です ね 。 あれ を ください = 500 Yen … das ist günstig. Den da, bitte.
V | はい 。 でも 、 あれ は {子供|こども} の {傘|かさ} です よ = Gern. Aber das ist ein Kinderschirm.
? Was ist das Besondere am günstigen Schirm? = Er ist für Kinder = Er ist kaputt,Er gehört dem Verkäufer
A | {大丈夫|だいじょうぶ} です = Das macht nichts!`},
{id:'st3',at:'t8',title:'Wo ist die Katze?',jp:'{猫|ねこ} は どこ',scene:'Zu Hause bei Familie Sato',cast:{M:'Mutter',S:'Sohn'},t:`
M | タマ は どこ です か = Wo ist Tama?
S | タマ は ベッド の {下|した} に います = Tama ist unter dem Bett.
M | いいえ 、 いません よ = Nein, da ist sie nicht.
S | じゃあ 、 {冷蔵庫|れいぞうこ} の {上|うえ} に います = Dann ist sie auf dem Kühlschrank.
? Wo sucht der Sohn als Zweites? = auf dem Kühlschrank = im Kühlschrank,unter dem Tisch
M | {冷蔵庫|れいぞうこ} の {上|うえ} に も いません = Auf dem Kühlschrank ist sie auch nicht.
S | あ 、 お{母|かあ}さん 。 {後|うし}ろ = Oh, Mama. Hinter dir!
M | え = Hm?
S | お{母|かあ}さん の {後|うし}ろ に います = Sie ist hinter dir.
? Wo ist die Katze wirklich? = hinter der Mutter = vor dem Haus,im Bett`},
{id:'st4',at:'d2',title:'Mit dem Zug nach Kyoto',jp:'{京都|きょうと} へ',scene:'Am Bahnhof Tokio',cast:{A:'Anna',B:'Bahnmitarbeiter'},t:`
A | すみません 。 {京都|きょうと} に {行|い}きます 。 {何|なに} で {行|い}きます か = Entschuldigung. Ich möchte nach Kyoto. Womit fährt man da?
B | {新幹線|しんかんせん} で {行|い}きます 。 {二時間|にじかん} です = Mit dem Shinkansen. Es dauert zwei Stunden.
? Wie lange dauert die Fahrt? = zwei Stunden = zwölf Stunden,zwanzig Minuten
A | {何時|なんじ} です か = Um wie viel Uhr?
B | {十時半|じゅうじはん} です = Um halb elf.
? Wann fährt der Zug? = 10:30 = 11:30,10:00
A | {十時半|じゅうじはん} … {今|いま} {何時|なんじ} です か = Halb elf … Wie spät ist es jetzt?
B | {十時二十九分|じゅうじにじゅうきゅうふん} です = 10 Uhr 29.
A | あ = Ah!!`},
{id:'st5',at:'d5',title:'Ein seltsamer Sonntag',jp:'{変|へん} な {日曜日|にちようび}',scene:'Aus Annas Tagebuch',cast:{A:'Anna'},t:`
A | {昨日|きのう} は {日曜日|にちようび} でした = Gestern war Sonntag.
A | {朝|あさ} {七時|しちじ} に {起|お}きました = Ich bin morgens um sieben aufgestanden.
A | {朝|あさ}ご{飯|はん} を {食|た}べて 、 {会社|かいしゃ} に {行|い}きました = Ich habe gefrühstückt und bin zur Firma gefahren.
? Was hat Anna nach dem Frühstück gemacht? = Sie ist zur Firma gefahren = Sie ist wieder ins Bett gegangen,Sie hat einen Freund getroffen
A | でも 、 {会社|かいしゃ} に {誰|だれ}も いませんでした = Aber in der Firma war niemand.
A | {一時間|いちじかん} {待|ま}ちました = Ich habe eine Stunde gewartet.
A | そして 、 わかりました 。 {日曜日|にちようび} は {休|やす}み です = Dann habe ich es begriffen. Sonntag ist frei.
? Warum war niemand da? = Weil Sonntag war = Weil es zu früh war,Weil die Firma umgezogen ist`},
{id:'st6',at:'d8',title:'Hanami im Regen',jp:'お{花見|はなみ}',scene:'Im Park unter Kirschbäumen',cast:{A:'Anna',K:'Ken'},t:`
K | {桜|さくら} が {綺麗|きれい} です ね = Die Kirschblüten sind schön, nicht wahr?
A | はい 、 とても {綺麗|きれい} です 。 でも 、 {少|すこ}し {寒|さむ}い です = Ja, sehr schön. Aber es ist etwas kalt.
K | {昨日|きのう} は {暖|あたた}かかった です よ = Gestern war es warm.
? Wie war das Wetter gestern? = warm = kalt,regnerisch
A | あ 、 {雨|あめ} です = Oh, es regnet.
K | {大丈夫|だいじょうぶ} です 。 {大|おお}きい {傘|かさ} が あります = Kein Problem. Ich habe einen großen Schirm.
A | ケンさん 、 それ は {傘|かさ} じゃない です 。 {地図|ちず} です = Ken, das ist kein Schirm. Das ist eine Landkarte.
? Was hält Ken in der Hand? = eine Landkarte = einen Regenschirm,eine Zeitung
K | … {帰|かえ}りましょう = … Gehen wir heim.`},
{id:'st7',at:'s1',title:'Im Restaurant',jp:'レストラン で',scene:'Ein kleines Lokal in Osaka',cast:{V:'Kellnerin',A:'Anna'},t:`
V | いらっしゃいませ 。 {何名様|なんめいさま} です か = Willkommen. Wie viele Personen?
A | {一人|ひとり} です = Ich bin allein.
V | こちら へ どうぞ = Hierher, bitte.
A | すみません 、 メニュー を {見|み}せて ください = Entschuldigung, zeigen Sie mir bitte die Speisekarte.
? Worum bittet Anna? = um die Speisekarte = um die Rechnung,um einen Tisch am Fenster
A | お{好|この}み{焼|や}き を {一|ひと}つ と お{茶|ちゃ} を ください = Ein Okonomiyaki und einen Tee, bitte.
V | はい 。 {少々|しょうしょう} お{待|ま}ち ください = Gern. Einen Moment bitte.
A | おいしかった です 。 お{会計|かいけい} を お{願|ねが}いします = Das war lecker. Die Rechnung, bitte.
V | {千二百円|せんにひゃくえん} です = Das macht 1.200 Yen.
? Wie viel bezahlt Anna? = 1.200 Yen = 2.100 Yen,120 Yen`},
{id:'st8',at:'s2',title:'Der Hirsch von Nara',jp:'{奈良|なら} の {鹿|しか}',scene:'Im Park von Nara',cast:{A:'Anna',K:'Ken'},t:`
A | {見|み}て ください 。 {鹿|しか} が {寝|ね}て います = Schau mal! Der Hirsch schläft.
K | かわいい です ね 。 あの {鹿|しか} は {何|なに} を して います か = Süß! Was macht der Hirsch dort?
A | {何|なに} か {食|た}べて います = Er frisst irgendetwas.
? Was macht der zweite Hirsch? = Er frisst = Er schläft,Er läuft weg
K | {何|なに} を {食|た}べて います か = Was frisst er denn?
A | {紙|かみ} です 。 {白|しろ}い {紙|かみ} を {食|た}べて います = Papier. Er frisst weißes Papier.
K | あ 、 {私|わたし} の {切符|きっぷ} です = Oh, das ist meine Fahrkarte!
? Was frisst der Hirsch? = Kens Fahrkarte = Annas Landkarte,ein Hirschkeks`},
{id:'st9',at:'s5',title:'Die Verabredung',jp:'{約束|やくそく}',scene:'Chat am Donnerstagabend',cast:{K:'Ken',A:'Anna'},t:`
K | {土曜日|どようび} 、 {一緒|いっしょ}に {映画|えいが} を {見|み}ません か = Möchtest du am Samstag mit mir einen Film sehen?
A | いい です ね 。 でも 、 {土曜日|どようび} は ちょっと … = Schöne Idee. Aber Samstag ist etwas …
? Was meint Anna mit „ちょっと…“? = Samstag passt ihr nicht = Sie kommt ein bisschen später,Sie freut sich ein wenig
K | じゃあ 、 {日曜日|にちようび} は どう です か = Wie wäre es dann mit Sonntag?
A | {日曜日|にちようび} は {大丈夫|だいじょうぶ} です 。 {何時|なんじ} に {会|あ}いましょう か = Sonntag geht. Wann treffen wir uns?
K | {二時|にじ} に {駅|えき} の {前|まえ} で {会|あ}いましょう = Treffen wir uns um zwei vor dem Bahnhof.
A | はい 。 {楽|たの}しみ に して います = Ja. Ich freue mich darauf!
? Wo treffen sie sich? = vor dem Bahnhof = im Kino,bei Anna zu Hause`},
{id:'st10',at:'s8',title:'Beim Arzt',jp:'{病院|びょういん} で',scene:'In einer Praxis in Fukuoka',cast:{D:'Ärztin',K:'Ken'},t:`
D | どう しました か = Was fehlt Ihnen?
K | {昨日|きのう} から お{腹|なか} が {痛|いた}い です = Ich habe seit gestern Bauchschmerzen.
? Seit wann hat Ken Schmerzen? = seit gestern = seit heute Morgen,seit einer Woche
D | {昨日|きのう} {何|なに} を {食|た}べました か = Was haben Sie gestern gegessen?
K | ラーメン を {四杯|よんはい} {食|た}べました 。 それから アイス を {食|た}べました = Ich habe vier Schalen Ramen gegessen. Danach Eis.
D | … {食|た}べ{過|す}ぎ です = … Sie haben zu viel gegessen.
D | この {薬|くすり} を {飲|の}んで から {寝|ね}て ください = Nehmen Sie dieses Medikament und schlafen Sie dann.
? Was soll Ken zuerst tun? = das Medikament nehmen = schlafen,Tee trinken
K | {先生|せんせい} 、 ラーメン を {食|た}べて も いい です か = Frau Doktor, darf ich Ramen essen?
D | いけません = Nein!`},
{id:'st11',at:'n4',title:'Unter Freunden',jp:'{友達|ともだち} {同士|どうし}',scene:'Anna und Ken duzen sich jetzt',cast:{A:'Anna',K:'Ken'},t:`
A | ケン 、 {今|いま} {何|なに} してる = Ken, was machst du gerade?
K | {家|いえ} で テレビ {見|み}てる 。 {暇|ひま} だ よ = Ich schaue zu Hause fern. Mir ist langweilig.
A | カラオケ {行|い}く = Kommst du mit zum Karaoke?
K | うん 、 {行|い}く 。 でも 、 {歌|うた} は {下手|へた} だ よ = Ja, klar. Aber ich singe schlecht.
? Was sagt Ken über sich? = Er singt schlecht = Er hat keine Zeit,Er hat Hunger
A | {大丈夫|だいじょうぶ} 。 {私|わたし} も {下手|へた} だ と {思|おも}う = Kein Problem. Ich glaube, ich singe auch schlecht.
K | じゃあ 、 {隣|となり} の {人|ひと} が {大変|たいへん} だ ね = Dann haben es die Leute nebenan schwer.
? Wen bedauert Ken? = die Leute im Nebenraum = sich selbst,Anna`},
{id:'st12',at:'n7',title:'Der Schneemann',jp:'{雪|ゆき}だるま',scene:'Ein Wintermärchen aus Otaru',cast:{E:'Erzähler',D:'Schneedaruma'},t:`
E | {昔々|むかしむかし} 、 {北|きた} の {町|まち} に {雪|ゆき}だるま が いました = Es war einmal ein Schneemann in einer Stadt im Norden.
E | {雪|ゆき}だるま は {毎日|まいにち} {海|うみ} を {見|み}て いました = Der Schneemann schaute jeden Tag aufs Meer.
D | {海|うみ} に {行|い}きたい なあ = Ich möchte so gern ans Meer.
? Was wünscht sich der Schneemann? = ans Meer zu gehen = einen Freund,einen Hut
E | {春|はる} に なって 、 {暖|あたた}かく なりました = Es wurde Frühling und warm.
E | {雪|ゆき}だるま は だんだん {小|ちい}さく なりました = Der Schneemann wurde nach und nach kleiner.
E | そして 、 {水|みず} に なりました = Und er wurde zu Wasser.
E | {水|みず} は {川|かわ} に {入|はい}って 、 {川|かわ} は {海|うみ} に {行|い}きました = Das Wasser floss in den Fluss, und der Fluss floss ins Meer.
? Wie erreicht der Schneemann das Meer? = Er schmilzt und fließt dorthin = Kinder tragen ihn,Er fährt mit dem Zug
D | {夢|ゆめ} が {叶|かな}った = Mein Traum ist wahr geworden!`},
{id:'st13',at:'m3',title:'Der Weg zur heißen Quelle',jp:'{温泉|おんせん} へ の {道|みち}',scene:'Ken fragt in Beppu nach dem Weg',cast:{K:'Ken',O:'Großmutter'},t:`
K | すみません 、 {温泉|おんせん} に {行|い}きたい ん です が … = Entschuldigung, ich möchte zur heißen Quelle …
O | まっすぐ {行|い}く と 、 {橋|はし} が あります = Wenn Sie geradeaus gehen, kommt eine Brücke.
O | {橋|はし} を {渡|わた}ったら 、 {左|ひだり} に {曲|ま}がって ください = Biegen Sie nach der Brücke links ab.
? Wo muss Ken abbiegen? = nach der Brücke links = vor der Brücke links,an der Ampel rechts
K | {左|ひだり} です ね 。 ありがとう ございます = Links also. Vielen Dank.
O | でも 、 {今日|きょう} は {行|い}かない ほう が いい です よ = Aber heute sollten Sie lieber nicht hingehen.
K | どうして です か = Warum denn?
O | {猿|さる} が たくさん {入|はい}って います から = Weil gerade viele Affen drin sitzen.
? Warum soll Ken heute nicht gehen? = Affen baden dort = Die Quelle ist geschlossen,Es regnet bald`},
{id:'st14',at:'m8',title:'Abschied und Aufbruch',jp:'また {会|あ}う {日|ひ} まで',scene:'Am Flughafen Naha',cast:{A:'Anna',K:'Ken'},t:`
K | もう {帰|かえ}る ん だ ね = Du fliegst also schon heim.
A | うん 。 {日本|にほん} に {来|き}て 、 {本当|ほんとう}に よかった = Ja. Ich bin wirklich froh, dass ich nach Japan gekommen bin.
K | {日本語|にほんご} 、 すごく {上手|じょうず} に なった ね = Dein Japanisch ist richtig gut geworden.
A | ケン が {教|おし}えて くれた から だ よ = Weil du es mir beigebracht hast.
? Wem dankt Anna für ihr Japanisch? = Ken = ihrer Lehrerin,einer App
K | これ 、 あげる 。 だるま だ よ = Hier, für dich. Ein Daruma.
A | {目|め} が {一|ひと}つ しか ない ね = Er hat ja nur ein Auge.
K | {夢|ゆめ} が {叶|かな}ったら 、 もう {一|ひと}つ {描|か}く ん だ = Wenn dein Traum wahr wird, malst du das zweite.
? Wann malt man das zweite Auge? = wenn der Wunsch erfüllt ist = an Neujahr,sofort
A | じゃあ 、 また {日本|にほん} に {来|く}る とき に {描|か}く ね = Dann male ich es, wenn ich wieder nach Japan komme.`},
{id:'st15',at:'s1',title:'Momotaro, der Pfirsichjunge',jp:'{桃太郎|ももたろう}',scene:'Ein altes Märchen aus Okayama',cast:{E:'Erzähler',O:'Großmutter',M:'Momotaro'},t:`
E | {昔|むかし} 、 おじいさん と おばあさん が いました = Es waren einmal ein alter Mann und eine alte Frau.
E | おばあさん は {川|かわ} で {大|おお}きい {桃|もも} を {見|み}ました = Die alte Frau sah am Fluss einen großen Pfirsich.
O | {大|おお}きい {桃|もも} です ね 。 {家|いえ} で {食|た}べましょう = Was für ein großer Pfirsich! Essen wir ihn zu Hause.
? Wo findet die Großmutter den Pfirsich? = am Fluss = im Wald,auf dem Markt
E | {桃|もも} の {中|なか} に {男|おとこ} の {子|こ} が いました = In dem Pfirsich war ein Junge.
O | {名前|なまえ} は {桃太郎|ももたろう} です = Er soll Momotaro heißen.
M | {鬼|おに} の {島|しま} へ {行|い}きます = Ich gehe zur Insel der Dämonen.
O | この きびだんご を {持|も}って {行|い}って ください = Nimm bitte diese Hirseklöße mit.
? Was bekommt Momotaro mit auf den Weg? = Hirseklöße = ein Schwert,Geld
E | {犬|いぬ} と {猿|さる} と {鳥|とり} も {一緒|いっしょ} に {行|い}きました = Ein Hund, ein Affe und ein Vogel gingen auch mit.
E | そして 、 {鬼|おに} に {勝|か}ちました = Und sie besiegten die Dämonen.
? Wie viele Tiere begleiten ihn? = drei = zwei,vier`},
{id:'st16',at:'n3',title:'Die Schirmhüte der Jizo',jp:'{笠地蔵|かさじぞう}',scene:'Ein altes Märchen, Silvester im Schnee',cast:{E:'Erzähler',M:'Großvater',F:'Großmutter'},t:`
E | {昔|むかし} 、 とても {貧|まず}しい おじいさん と おばあさん が いました = Es waren einmal ein sehr armer alter Mann und eine alte Frau.
M | {町|まち} で {笠|かさ} を {売|う}って 、 お{餅|もち} を {買|か}って くる よ = Ich verkaufe in der Stadt Strohhüte und kaufe Reiskuchen.
E | でも 、 {一|ひと}つ も {売|う}れませんでした = Aber er verkaufte keinen einzigen.
? Was wollte der Großvater verkaufen? = Strohhüte = Reiskuchen,Brennholz
E | {帰|かえ}り{道|みち} 、 {雪|ゆき} の {中|なか} に お{地蔵|じぞう}さん が {六|むっ}つ {立|た}って いました = Auf dem Heimweg standen sechs Jizo-Figuren im Schnee.
M | {寒|さむ}い でしょう 。 この {笠|かさ} を どうぞ = Ihr friert bestimmt. Nehmt bitte diese Hüte.
E | おじいさん は {笠|かさ} を {全部|ぜんぶ} あげて しまいました = Der Großvater verschenkte alle Hüte.
F | それ は いい こと を しました ね = Das hast du gut gemacht.
? Wie reagiert die Großmutter? = Sie lobt ihn = Sie schimpft,Sie weint
E | その {夜|よる} 、 {家|いえ} の {前|まえ} に お{餅|もち} や {野菜|やさい} が たくさん ありました = In jener Nacht lagen vor dem Haus viele Reiskuchen und Gemüse.
? Wer hat die Geschenke wohl gebracht? = die Jizo-Figuren = die Nachbarn,der Händler`},
{id:'st17',at:'y1',title:'Der verlorene Pass',jp:'パスポート が ない',scene:'Am Flughafen von Takamatsu',cast:{A:'Anna',P:'Beamter'},t:`
A | すみません 、 パスポート を {落|お}として しまいました = Entschuldigung, ich habe leider meinen Pass verloren.
P | いつ {落|お}としました か = Wann haben Sie ihn verloren?
A | さっき トイレ に {行|い}った {時|とき} だ と {思|おも}います = Ich glaube, vorhin, als ich auf der Toilette war.
? Wo hat Anna den Pass vermutlich verloren? = auf der Toilette = im Taxi,im Flugzeug
P | {名前|なまえ} を {書|か}いて いただけません か = Könnten Sie bitte Ihren Namen aufschreiben?
A | はい 。 コピー は {取|と}って おきました = Ja. Eine Kopie habe ich vorher gemacht.
P | それ は よかった です 。 あ 、 これ です か = Das ist gut. Oh, ist es dieser hier?
A | それ です 。 {本当|ほんとう} に ありがとう ございます = Ja, genau! Vielen, vielen Dank.
? Was hatte Anna vorsorglich gemacht? = eine Kopie = ein Foto vom Beamten,eine Anzeige`},
{id:'st18',at:'y3',title:'Der Tanz im August',jp:'{阿波|あわ}おどり',scene:'Eine Übungshalle in Tokushima',cast:{L:'Lehrerin',T:'Tom'},t:`
L | {手|て} を もっと {上|うえ} に {上|あ}げて ください = Nehmen Sie die Hände bitte höher.
T | {難|むずか}しい です ね 。 {足|あし} も {動|うご}かす ん です か = Schwierig. Muss ich auch die Füße bewegen?
L | はい 。 でも 、 {毎日|まいにち} {練習|れんしゅう}すれば {踊|おど}れる ように なります よ = Ja. Aber wenn Sie jeden Tag üben, können Sie es bald tanzen.
? Was rät die Lehrerin? = jeden Tag zu üben = Musik zu hören,eine Pause zu machen
T | {八月|はちがつ} の {祭|まつ}り で {踊|おど}る ために {来|き}ました = Ich bin gekommen, um beim Fest im August zu tanzen.
L | じゃあ 、 あと {二週間|にしゅうかん} です ね = Dann haben Sie noch zwei Wochen.
? Wie viel Zeit bleibt Tom? = zwei Wochen = zwei Tage,zwei Monate
T | {間|ま}に{合|あ}わない かもしれません = Vielleicht schaffe ich es nicht rechtzeitig.
L | {大丈夫|だいじょうぶ} 。 {踊|おど}る {人|ひと} も {見|み}る {人|ひと} も {楽|たの}しければ いい ん です = Keine Sorge. Hauptsache, Tänzer und Zuschauer haben Spaß.`},
{id:'st19',at:'y5',title:'Das leere Haus',jp:'{誰|だれ}も いない {家|いえ}',scene:'Spätabends auf dem Land in Kochi',cast:{K:'Ken',A:'Anna'},t:`
A | この {家|いえ} 、 {誰|だれ}も いない みたい だ ね = In diesem Haus scheint niemand zu sein.
K | でも 、 {中|なか} から {声|こえ} が {聞|き}こえる よ = Aber von drinnen hört man eine Stimme.
A | {怖|こわ}い 。 {帰|かえ}ろう よ = Gruselig. Lass uns gehen!
? Was hört Ken? = eine Stimme = Musik,einen Hund
K | {待|ま}って 。 {窓|まど} が {開|あ}いて いる = Warte. Das Fenster ist offen.
A | あれ 、 {何|なに} か {光|ひか}って いる = Nanu, da leuchtet etwas.
K | なんだ 、 テレビ が ついた まま だ = Ach so, der Fernseher ist noch an.
? Woher kam die Stimme? = aus dem Fernseher = von einem Geist,vom Nachbarn
A | びっくりした 。 でも 、 どうして {誰|だれ}も いない の = Hab ich mich erschreckt. Aber warum ist keiner da?
K | お{祭|まつ}り に {行|い}った らしい よ 。 ほら 、 {花火|はなび} だ = Die sind wohl zum Fest gegangen. Schau, Feuerwerk!
? Wo sind die Bewohner wohl? = auf dem Fest = im Urlaub,im Bett`},
{id:'st20',at:'y8',title:'Im ältesten Bad',jp:'{道後|どうご} の {湯|ゆ}',scene:'Am Empfang von Dogo Onsen',cast:{A:'Anna',F:'Frau am Empfang'},t:`
F | いらっしゃいませ 。 お{一人様|ひとりさま} です か = Willkommen. Sind Sie allein?
A | はい 。 {入|はい}り{方|かた} を {教|おし}えて いただけません か = Ja. Könnten Sie mir erklären, wie man badet?
F | まず {体|からだ} を {洗|あら}って から 、 お{湯|ゆ} に {入|はい}って ください = Waschen Sie sich bitte zuerst, und gehen Sie dann ins Wasser.
? Was macht man zuerst? = sich waschen = ins Wasser gehen,Tee trinken
F | タオル は お{湯|ゆ} に {入|い}れない ように して ください = Achten Sie bitte darauf, das Handtuch nicht ins Wasser zu tauchen.
A | わかりました 。 {写真|しゃしん} を {撮|と}って も いい です か = Verstanden. Darf ich fotografieren?
F | {申|もう}し{訳|わけ}ありません 。 {中|なか} では ご{遠慮|えんりょ} ください = Es tut mir leid. Drinnen bitte nicht.
? Was ist drinnen nicht erlaubt? = fotografieren = reden,Tee trinken
A | では 、 {外|そと} で {撮|と}らせて ください = Dann lassen Sie mich bitte draußen fotografieren.
F | もちろん です 。 {私|わたし} が お{撮|と}り しましょう か = Natürlich. Soll ich ein Foto von Ihnen machen?
A | ありがとう ございます 。 いい {旅|たび} の {終|お}わり です = Vielen Dank. Ein schönes Ende für eine Reise.`},
];
