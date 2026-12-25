// Kanji = Bedeutung = on = kun = Merkhilfe = Beispielwörter
window.DX = window.DX || {};
DX.kanjiRaw = `
人 = Mensch = ジン,ニン = ひと = Zwei Beine, mitten im Schritt. = {人|ひと}:Mensch; {日本人|にほんじん}:Japaner:in; {三人|さんにん}:drei Personen
日 = Sonne, Tag = ニチ,ジツ = ひ,か = Früher ein Kreis mit Punkt: die Sonne. Mit dem Pinsel wurde sie eckig. = {日本|にほん}:Japan; {毎日|まいにち}:jeden Tag; {日曜日|にちようび}:Sonntag
本 = Ursprung, Buch = ホン = もと = Ein Baum (木) mit markierter Wurzel: der Ursprung. Bücher sind der Ursprung des Wissens. = {本|ほん}:Buch; {日本|にほん}:Japan; {本屋|ほんや}:Buchhandlung
学 = lernen = ガク = まな(ぶ) = Ein Kind (子) unter einem Dach, dem die Ideen aus dem Kopf sprühen. = {学生|がくせい}:Student:in; {学校|がっこう}:Schule; {大学|だいがく}:Universität
生 = Leben, geboren = セイ,ショウ = い(きる),う(まれる) = Ein Pflänzchen bricht aus der Erde. = {先生|せんせい}:Lehrer:in; {学生|がくせい}:Student:in; {生|う}まれる:geboren werden
国 = Land = コク = くに = Ein Juwel (玉) innerhalb von Grenzen: das Königreich. = {国|くに}:Land; {外国|がいこく}:Ausland; {中国|ちゅうごく}:China
語 = Sprache = ゴ = かた(る) = Links Worte (言), rechts fünf (五) Münder (口): Alle reden. = {日本語|にほんご}:Japanisch; {英語|えいご}:Englisch; {単語|たんご}:Vokabel
何 = was = カ = なに,なん = Ein Mensch (亻) trägt etwas auf der Schulter: Was ist das? = {何|なに}:was; {何時|なんじ}:wie viel Uhr; {何人|なんにん}:wie viele Leute
車 = Wagen = シャ = くるま = Ein Karren von oben: Achse, Räder, Ladefläche. = {車|くるま}:Auto; {電車|でんしゃ}:Bahn; {自転車|じてんしゃ}:Fahrrad
書 = schreiben = ショ = か(く) = Eine Hand hält den Pinsel über das Papier. = {書|か}く:schreiben; {辞書|じしょ}:Wörterbuch; {図書館|としょかん}:Bibliothek
一 = eins = イチ,イツ = ひと(つ) = Ein Strich. = {一|いち}:eins; {一|ひと}つ:ein Stück; {一人|ひとり}:eine Person
二 = zwei = ニ = ふた(つ) = Zwei Striche. = {二|に}:zwei; {二|ふた}つ:zwei Stück; {二月|にがつ}:Februar
三 = drei = サン = みっ(つ) = Drei Striche. = {三|さん}:drei; {三|みっ}つ:drei Stück; {三月|さんがつ}:März
四 = vier = シ = よん,よっ(つ) = Ein Fenster mit Vorhang, vier Ecken. = {四|よん}:vier; {四時|よじ}:vier Uhr; {四月|しがつ}:April
五 = fünf = ゴ = いつ(つ) = Zähl die Linien: Mit etwas Fantasie sind es fünf Stäbe. = {五|ご}:fünf; {五|いつ}つ:fünf Stück; {五月|ごがつ}:Mai
六 = sechs = ロク = むっ(つ) = Ein Hut auf zwei Beinen: Er ist schon um sechs Uhr unterwegs. = {六|ろく}:sechs; {六|むっ}つ:sechs Stück; {六百|ろっぴゃく}:600
七 = sieben = シチ = なな = Eine umgedrehte 7. = {七|なな}:sieben; {七時|しちじ}:sieben Uhr; {七月|しちがつ}:Juli
八 = acht = ハチ = やっ(つ) = Zwei Teile, die auseinanderfallen: durch acht teilen geht gut. = {八|はち}:acht; {八百|はっぴゃく}:800; {八時|はちじ}:acht Uhr
九 = neun = キュウ,ク = ここの(つ) = Ein Mensch macht neun Liegestütze und knickt ein. = {九|きゅう}:neun; {九時|くじ}:neun Uhr; {九月|くがつ}:September
十 = zehn = ジュウ = とお = Ein Pluszeichen: Zehn Finger, gekreuzt. = {十|じゅう}:zehn; {十月|じゅうがつ}:Oktober; {二十歳|はたち}:20 Jahre alt
百 = hundert = ヒャク = — = Eins (一) über weiß (白): Hundert Jahre machen das Haar weiß. = {百|ひゃく}:hundert; {三百|さんびゃく}:300; {百円|ひゃくえん}:100 Yen
千 = tausend = セン = ち = Zehn (十) mit einem Hut: aufgestockt auf tausend. = {千|せん}:tausend; {三千|さんぜん}:3.000; {千円|せんえん}:1.000 Yen
万 = zehntausend = マン,バン = — = Sieht aus wie ein schräges T: Zehn-T-ausend. = {一万|いちまん}:10.000; {一万円|いちまんえん}:10.000 Yen; {万年筆|まんねんひつ}:Füller
円 = Yen, Kreis = エン = まる(い) = Ein Bankschalter mit Gitter. = {円|えん}:Yen; {五百円|ごひゃくえん}:500 Yen; {円|まる}い:rund
駅 = Bahnhof = エキ = — = Links ein Pferd (馬), rechts eine Station: Früher wechselte man hier die Pferde. = {駅|えき}:Bahnhof; {駅員|えきいん}:Bahnhofspersonal; {駅前|えきまえ}:Bahnhofsvorplatz
右 = rechts = ウ,ユウ = みぎ = Die Hand, die zum Mund (口) führt: rechts. = {右|みぎ}:rechts; {右手|みぎて}:rechte Hand; {左右|さゆう}:links und rechts
左 = links = サ = ひだり = Die Hand, die das Werkzeug (工) hält: links. = {左|ひだり}:links; {左手|ひだりて}:linke Hand; {左側|ひだりがわ}:linke Seite
時 = Zeit, Stunde = ジ = とき = Die Sonne (日) neben dem Tempel (寺): Seine Glocke schlägt die Stunde. = {時|とき}:Zeit; {時間|じかん}:Zeit, Stunde; {三時|さんじ}:drei Uhr
半 = halb = ハン = なか(ば) = Ein Stab teilt etwas genau in der Mitte. = {半分|はんぶん}:Hälfte; {三時半|さんじはん}:halb vier; {半年|はんとし}:halbes Jahr
分 = Minute, teilen = ブン,フン = わ(かる) = Ein Messer (刀) teilt etwas in zwei Hälften (八). = {五分|ごふん}:fünf Minuten; {分|わ}かる:verstehen; {自分|じぶん}:selbst
月 = Mond, Monat = ゲツ,ガツ = つき = Eine Mondsichel mit zwei Kratern. = {月|つき}:Mond; {月曜日|げつようび}:Montag; {一月|いちがつ}:Januar
火 = Feuer = カ = ひ = Ein Mensch steht in Flammen und wirft Funken. = {火|ひ}:Feuer; {火曜日|かようび}:Dienstag; {花火|はなび}:Feuerwerk
水 = Wasser = スイ = みず = Ein Strom mit Spritzern links und rechts. = {水|みず}:Wasser; {水曜日|すいようび}:Mittwoch; {水泳|すいえい}:Schwimmen
木 = Baum, Holz = モク,ボク = き = Stamm, Äste und Wurzeln. = {木|き}:Baum; {木曜日|もくようび}:Donnerstag; {木村|きむら}:Kimura (Name)
金 = Gold, Geld = キン = かね = Unter dem Dach liegen Goldklumpen in der Erde. = お{金|かね}:Geld; {金曜日|きんようび}:Freitag; {金色|きんいろ}:golden
土 = Erde = ド,ト = つち = Ein Trieb wächst aus dem Boden. = {土|つち}:Erde; {土曜日|どようび}:Samstag; {土地|とち}:Grundstück
今 = jetzt = コン = いま = Unter dem Dach zeigt ein Zeiger auf jetzt. = {今|いま}:jetzt; {今日|きょう}:heute; {今週|こんしゅう}:diese Woche
父 = Vater = フ = ちち,とう = Zwei Hände mit gekreuzten Äxten: Vater arbeitet. = {父|ちち}:mein Vater; お{父|とう}さん:Vater; {祖父|そふ}:mein Großvater
母 = Mutter = ボ = はは,かあ = Eine Brust mit zwei Punkten: Sie stillt ihr Kind. = {母|はは}:meine Mutter; お{母|かあ}さん:Mutter; {祖母|そぼ}:meine Großmutter
子 = Kind = シ,ス = こ = Ein Baby mit ausgebreiteten Armen, die Beine eingewickelt. = {子供|こども}:Kind; {女|おんな}の{子|こ}:Mädchen; {椅子|いす}:Stuhl
男 = Mann = ダン,ナン = おとこ = Kraft (力) im Reisfeld (田). = {男|おとこ}の{人|ひと}:Mann; {男|おとこ}の{子|こ}:Junge; {男性|だんせい}:Mann (förmlich)
女 = Frau = ジョ = おんな = Eine Frau verschränkt die Arme beim Knien. = {女|おんな}の{人|ひと}:Frau; {彼女|かのじょ}:sie, Freundin; {女性|じょせい}:Frau (förmlich)
犬 = Hund = ケン = いぬ = Groß (大) mit einem Punkt: ein großer Hund mit Ball. = {犬|いぬ}:Hund; {子犬|こいぬ}:Welpe; {番犬|ばんけん}:Wachhund
上 = oben = ジョウ = うえ,あ(がる) = Etwas ragt über die Linie hinaus. = {上|うえ}:oben; {上着|うわぎ}:Jacke; {上手|じょうず}:gut in etwas
下 = unten = カ,ゲ = した,さ(がる) = Etwas hängt unter der Linie. = {下|した}:unten; {地下鉄|ちかてつ}:U-Bahn; {下手|へた}:schlecht in etwas
中 = Mitte, innen = チュウ = なか = Ein Pfeil mitten durchs Ziel. = {中|なか}:innen; {中国|ちゅうごく}:China; {一日中|いちにちじゅう}:den ganzen Tag
外 = außen = ガイ = そと = Links der Abend (夕), rechts eine Wahrsagerin (卜), die draußen sitzt. = {外|そと}:draußen; {外国|がいこく}:Ausland; {外国人|がいこくじん}:Ausländer:in
前 = vor = ゼン = まえ = Ein Boot schneidet vorne durchs Wasser. = {前|まえ}:vor; {名前|なまえ}:Name; {午前|ごぜん}:vormittags
後 = nach, hinten = ゴ,コウ = うし(ろ),あと = Jemand geht langsam und zieht einen Faden hinter sich her. = {後|うし}ろ:hinten; {後|あと}で:später; {午後|ごご}:nachmittags
食 = essen = ショク = た(べる) = Ein Dach über etwas Gutem (良): die Küche. = {食|た}べる:essen; {食堂|しょくどう}:Kantine; {食事|しょくじ}:Mahlzeit
飲 = trinken = イン = の(む) = Links essen (食), rechts ein offener Mund (欠), der schlürft. = {飲|の}む:trinken; {飲|の}み{物|もの}:Getränk; {飲食店|いんしょくてん}:Lokal
見 = sehen = ケン = み(る) = Ein Auge (目) auf zwei Beinen. = {見|み}る:sehen; {見|み}せる:zeigen; {花見|はなみ}:Kirschblütenschau
聞 = hören = ブン = き(く) = Ein Ohr (耳) am Tor (門): Da lauscht jemand. = {聞|き}く:hören, fragen; {新聞|しんぶん}:Zeitung; {聞|き}こえる:zu hören sein
読 = lesen = ドク = よ(む) = Worte (言), die sich gut verkaufen (売), werden gelesen. = {読|よ}む:lesen; {読書|どくしょ}:Lesen (Hobby); {音読|おんどく}:lautes Lesen
話 = sprechen = ワ = はな(す) = Worte (言) kommen von der Zunge (舌). = {話|はな}す:sprechen; {電話|でんわ}:Telefon; {会話|かいわ}:Gespräch
行 = gehen = コウ,ギョウ = い(く) = Eine Straßenkreuzung von oben. = {行|い}く:gehen; {銀行|ぎんこう}:Bank; {旅行|りょこう}:Reise
来 = kommen = ライ = く(る) = Ein Baum mit Reiskörnern: Die Ernte kommt. = {来|く}る:kommen; {来週|らいしゅう}:nächste Woche; {来年|らいねん}:nächstes Jahr
帰 = heimkehren = キ = かえ(る) = Mit dem Besen (帚) wird daheim gefegt: Wir kommen zurück. = {帰|かえ}る:heimgehen; {帰国|きこく}:Heimkehr ins eigene Land; {日帰|ひがえ}り:Tagesausflug
電 = Strom = デン = — = Regen (雨) über dem Feld, aus dem ein Blitz fährt. = {電車|でんしゃ}:Bahn; {電話|でんわ}:Telefon; {電気|でんき}:Strom, Licht
朝 = Morgen = チョウ = あさ = Die Sonne steigt (十日十), der Mond (月) steht noch da. = {朝|あさ}:Morgen; {毎朝|まいあさ}:jeden Morgen; {朝|あさ}ご{飯|はん}:Frühstück
昼 = Mittag = チュウ = ひる = Die Sonne steht unter einem Vordach: Pause im Schatten. = {昼|ひる}:Mittag; {昼|ひる}ご{飯|はん}:Mittagessen; {昼休|ひるやす}み:Mittagspause
夜 = Nacht = ヤ = よる = Ein Mensch unter dem Dach schläft, wenn der Abend (夕) kommt. = {夜|よる}:Nacht; {今夜|こんや}:heute Abend; {夜中|よなか}:mitten in der Nacht
毎 = jeder = マイ = — = Eine Mutter (母) mit Hut: Sie ist jeden Tag da. = {毎日|まいにち}:jeden Tag; {毎朝|まいあさ}:jeden Morgen; {毎年|まいとし}:jedes Jahr
週 = Woche = シュウ = — = Einmal im Kreis herum: die Runde einer Woche. = {今週|こんしゅう}:diese Woche; {来週|らいしゅう}:nächste Woche; {週末|しゅうまつ}:Wochenende
休 = ausruhen = キュウ = やす(む) = Ein Mensch (亻) lehnt sich an einen Baum (木). = {休|やす}む:sich ausruhen; {休|やす}み:Pause; {休日|きゅうじつ}:freier Tag
山 = Berg = サン = やま = Drei Gipfel. = {山|やま}:Berg; {富士山|ふじさん}:Fuji; {火山|かざん}:Vulkan
川 = Fluss = セン = かわ = Drei Strömungen. = {川|かわ}:Fluss; {小川|おがわ}:Bach; {川口|かわぐち}:Flussmündung
海 = Meer = カイ = うみ = Wasser (氵), das jeden (毎) erreicht. = {海|うみ}:Meer; {海外|かいがい}:Übersee; {北海道|ほっかいどう}:Hokkaido
年 = Jahr = ネン = とし = Ein Bauer trägt die Jahresernte. = {今年|ことし}:dieses Jahr; {来年|らいねん}:nächstes Jahr; {去年|きょねん}:letztes Jahr
先 = vorher = セン = さき = Wer mit den Beinen (儿) vorausgeht, ist zuerst da. = {先生|せんせい}:Lehrer:in; {先週|せんしゅう}:letzte Woche; お{先|さき}に:nach Ihnen, ich gehe schon
会 = treffen = カイ = あ(う) = Unter einem Dach kommen zwei zusammen. = {会|あ}う:treffen; {会社|かいしゃ}:Firma; {会議|かいぎ}:Besprechung
大 = groß = ダイ,タイ = おお(きい) = Ein Mensch breitet die Arme aus: sooo groß! = {大|おお}きい:groß; {大学|だいがく}:Universität; {大切|たいせつ}:wichtig
小 = klein = ショウ = ちい(さい),こ = Ein Mensch zieht die Arme ein und macht sich klein. = {小|ちい}さい:klein; {小学校|しょうがっこう}:Grundschule; {小鳥|ことり}:Vögelchen
高 = hoch, teuer = コウ = たか(い) = Ein hoher Turm mit Fenster und Dach. = {高|たか}い:hoch, teuer; {高校|こうこう}:Oberschule; {最高|さいこう}:das Beste
安 = billig, ruhig = アン = やす(い) = Eine Frau (女) unter dem Dach: Alles ist friedlich. = {安|やす}い:billig; {安心|あんしん}:Erleichterung; {安全|あんぜん}:Sicherheit
新 = neu = シン = あたら(しい) = Mit der Axt (斤) wird frisches Holz gehauen. = {新|あたら}しい:neu; {新聞|しんぶん}:Zeitung; {新幹線|しんかんせん}:Shinkansen
古 = alt = コ = ふる(い) = Zehn (十) Generationen lang von Mund (口) zu Mund erzählt. = {古|ふる}い:alt; {中古|ちゅうこ}:gebraucht; {古代|こだい}:Altertum
長 = lang, Leiter = チョウ = なが(い) = Ein alter Mann mit langem, wehendem Haar. = {長|なが}い:lang; {社長|しゃちょう}:Firmenchef:in; {身長|しんちょう}:Körpergröße
好 = mögen = コウ = す(き) = Eine Frau (女) und ihr Kind (子): Liebe. = {好|す}き:mögen; {大好|だいす}き:lieben; {好物|こうぶつ}:Lieblingsessen
手 = Hand = シュ = て = Eine Hand mit mehreren Fingern. = {手|て}:Hand; {手紙|てがみ}:Brief; {上手|じょうず}:gut in etwas
元 = Ursprung = ゲン,ガン = もと = Ein Kopf auf zwei Beinen: Damit fängt alles an. = {元気|げんき}:munter; {元日|がんじつ}:Neujahrstag; {地元|じもと}:Heimatort
気 = Geist, Stimmung = キ = — = Dampf steigt vom Reis auf: Energie in der Luft. = {元気|げんき}:munter; {天気|てんき}:Wetter; {人気|にんき}:Beliebtheit
雨 = Regen = ウ = あめ = Tropfen fallen aus einer Wolke am Fenster vorbei. = {雨|あめ}:Regen; {大雨|おおあめ}:Starkregen; {梅雨|つゆ}:Regenzeit
雪 = Schnee = セツ = ゆき = Regen (雨), den man mit der Hand (ヨ) auffangen kann. = {雪|ゆき}:Schnee; {大雪|おおゆき}:starker Schneefall; {雪国|ゆきぐに}:Schneeland
花 = Blume = カ = はな = Gras (艹), das sich verwandelt (化). = {花|はな}:Blume; {花火|はなび}:Feuerwerk; {花見|はなみ}:Kirschblütenschau
春 = Frühling = シュン = はる = Drei (三) Menschen (人) genießen die Sonne (日). = {春|はる}:Frühling; {春休|はるやす}み:Frühlingsferien; {青春|せいしゅん}:Jugendzeit
夏 = Sommer = カ = なつ = Jemand mit schwerem Kopf schleppt sich durch die Hitze. = {夏|なつ}:Sommer; {夏休|なつやす}み:Sommerferien; {真夏|まなつ}:Hochsommer
秋 = Herbst = シュウ = あき = Das Korn (禾) leuchtet wie Feuer (火). = {秋|あき}:Herbst; {秋葉原|あきはばら}:Akihabara; {秋田|あきた}:Akita
冬 = Winter = トウ = ふゆ = Jemand stapft vorsichtig, unten liegen zwei Eisstücke. = {冬|ふゆ}:Winter; {冬休|ふゆやす}み:Winterferien; {真冬|まふゆ}:tiefster Winter
天 = Himmel = テン = あま = Über dem großen (大) Menschen ist noch eine Linie: der Himmel. = {天気|てんき}:Wetter; {天国|てんごく}:Paradies; {天|あま}の{川|がわ}:Milchstraße
出 = hinausgehen = シュツ = で(る),だ(す) = Zwei Berge übereinander: Ein Trieb drängt heraus. = {出|で}る:hinausgehen; {出口|でぐち}:Ausgang; {出|で}かける:ausgehen
入 = hineingehen = ニュウ = はい(る),い(れる) = Jemand beugt sich, um durch die niedrige Tür zu gehen. = {入|はい}る:eintreten; {入口|いりぐち}:Eingang; {入|い}れる:hineintun
立 = stehen = リツ = た(つ) = Ein Mensch steht auf dem Boden. = {立|た}つ:aufstehen; {国立|こくりつ}:staatlich; {役|やく}に{立|た}つ:nützlich sein
待 = warten = タイ = ま(つ) = Jemand steht auf dem Weg (彳) vor dem Tempel (寺) und wartet. = {待|ま}つ:warten; {招待|しょうたい}:Einladung; {期待|きたい}:Erwartung
住 = wohnen = ジュウ = す(む) = Ein Mensch (亻) beim Herrn (主) des Hauses. = {住|す}む:wohnen; {住所|じゅうしょ}:Adresse; {住民|じゅうみん}:Bewohner
知 = wissen = チ = し(る) = Wer es weiß, dessen Antwort kommt wie ein Pfeil (矢) aus dem Mund (口). = {知|し}る:erfahren; {知|し}り{合|あ}い:Bekannte:r; {知識|ちしき}:Wissen
言 = sagen = ゲン = い(う) = Worte steigen in Linien aus dem Mund (口). = {言|い}う:sagen; {言葉|ことば}:Wort, Sprache; {方言|ほうげん}:Dialekt
止 = anhalten = シ = と(まる) = Ein Fußabdruck: Hier blieb jemand stehen. = {止|と}まる:anhalten; {中止|ちゅうし}:Abbruch; {禁止|きんし}:Verbot
開 = öffnen = カイ = あ(ける),ひら(く) = Zwei Hände schieben den Riegel vom Tor (門). = {開|あ}ける:öffnen; {開店|かいてん}:Ladenöffnung; {開|ひら}く:aufgehen
閉 = schließen = ヘイ = し(める) = Ein Balken verriegelt das Tor (門). = {閉|し}める:schließen; {閉店|へいてん}:Ladenschluss; {閉館|へいかん}:Schließung (Museum)
欲 = Wunsch = ヨク = ほ(しい) = Ein Tal (谷) und ein offener Mund (欠): Man kann nicht genug kriegen. = {欲|ほ}しい:haben wollen; {食欲|しょくよく}:Appetit; {意欲|いよく}:Motivation
売 = verkaufen = バイ = う(る) = Ein Händler (士) steht auf seinem Tisch und ruft. = {売|う}る:verkaufen; {売店|ばいてん}:Kiosk; {売|う}り{切|き}れ:ausverkauft
買 = kaufen = バイ = か(う) = Ein Netz (罒) voller Muscheln (貝), dem alten Geld. = {買|か}う:kaufen; {買|か}い{物|もの}:Einkauf; {売買|ばいばい}:Handel
店 = Laden = テン = みせ = Unter dem Vordach (广) sagt eine Wahrsagerin (占) die Preise voraus. = {店|みせ}:Laden; {店員|てんいん}:Verkäufer:in; {喫茶店|きっさてん}:Café
友 = Freund = ユウ = とも = Zwei Hände greifen ineinander. = {友達|ともだち}:Freund:in; {友人|ゆうじん}:Freund (förmlich); {親友|しんゆう}:beste:r Freund:in
茶 = Tee = チャ,サ = — = Gras (艹) über einem Menschen und Baum: Teeblätter. = お{茶|ちゃ}:Tee; {茶色|ちゃいろ}:braun; {喫茶店|きっさてん}:Café
枚 = Blatt (Zählwort) = マイ = — = Von Holz (木) schlägt man dünne Scheiben ab. = {一枚|いちまい}:ein Blatt; {二枚|にまい}:zwei Blatt; {何枚|なんまい}:wie viele Blatt
名 = Name = メイ = な = Abends (夕) ruft der Mund (口) den Namen, denn man sieht nichts. = {名前|なまえ}:Name; {有名|ゆうめい}:berühmt; {名人|めいじん}:Meister:in
回 = Mal, drehen = カイ = まわ(る) = Ein Kreis im Kreis: Es dreht sich. = {一回|いっかい}:einmal; {回|まわ}る:sich drehen; {回転|かいてん}ずし:Fließband-Sushi
多 = viele = タ = おお(い) = Abend (夕) über Abend: viele Abende. = {多|おお}い:viele; {多分|たぶん}:wahrscheinlich; {多数|たすう}:Mehrzahl
少 = wenig = ショウ = すく(ない),すこ(し) = Klein (小) und davon wird noch etwas abgeschnitten. = {少|すこ}し:ein wenig; {少|すく}ない:wenige; {少年|しょうねん}:Junge
早 = früh = ソウ = はや(い) = Die Sonne (日) steht gerade erst über der Blume (十). = {早|はや}い:früh; {早朝|そうちょう}:früher Morgen; {早口|はやくち}:schnelles Sprechen
体 = Körper = タイ = からだ = Der Mensch (亻) und sein Ursprung (本): der Körper. = {体|からだ}:Körper; {体重|たいじゅう}:Gewicht; {全体|ぜんたい}:das Ganze
薬 = Medizin = ヤク = くすり = Kräuter (艹), die Freude (楽) zurückbringen. = {薬|くすり}:Medikament; {薬局|やっきょく}:Apotheke; {目薬|めぐすり}:Augentropfen
作 = herstellen = サク = つく(る) = Ein Mensch (亻) mit einer Säge. = {作|つく}る:herstellen; {作文|さくぶん}:Aufsatz; {作品|さくひん}:Werk
使 = benutzen = シ = つか(う) = Ein Mensch (亻), der als Bote gebraucht wird. = {使|つか}う:benutzen; {大使館|たいしかん}:Botschaft; {使用中|しようちゅう}:besetzt
歌 = Lied = カ = うた = Der weit offene Mund (欠) rechts singt. = {歌|うた}:Lied; {歌手|かしゅ}:Sänger:in; {歌|うた}う:singen
急 = eilen = キュウ = いそ(ぐ) = Das Herz (心) klopft unter der Hand: Beeilung! = {急|いそ}ぐ:sich beeilen; {急行|きゅうこう}:Schnellzug; {急|きゅう}に:plötzlich
答 = Antwort = トウ = こた(える) = Auf Bambus (竹) schreibt man die passende (合) Antwort. = {答|こた}える:antworten; {答|こた}え:Antwort; {回答|かいとう}:Antwort (förmlich)
度 = Mal, Grad = ド = たび = Unter dem Dach wird abgemessen, wieder und wieder. = {一度|いちど}:einmal; {今度|こんど}:nächstes Mal; {温度|おんど}:Temperatur
登 = besteigen = トウ,ト = のぼ(る) = Zwei Füße oben, darunter der Podest. = {登|のぼ}る:besteigen; {登山|とざん}:Bergsteigen; {登録|とうろく}:Anmeldung
思 = denken = シ = おも(う) = Das Reisfeld (田) liegt mir am Herzen (心). = {思|おも}う:denken; {思|おも}い{出|で}:Erinnerung; {不思議|ふしぎ}:seltsam
夕 = Abend = セキ = ゆう = Ein halb verdeckter Mond. = {夕方|ゆうがた}:später Nachmittag; {夕食|ゆうしょく}:Abendessen; {七夕|たなばた}:Sternenfest
着 = tragen, ankommen = チャク = き(る),つ(く) = Das Auge (目) prüft den Schafspelz (羊): Steht er mir? = {着|き}る:anziehen; {着物|きもの}:Kimono; {着|つ}く:ankommen
道 = Weg = ドウ = みち = Ein Hals (首) mit Kopf bewegt sich den Weg entlang. = {道|みち}:Weg; {書道|しょどう}:Kalligrafie; {北海道|ほっかいどう}:Hokkaido
色 = Farbe = ショク = いろ = Ein Pinsel tupft Farbe auf einen Beutel. = {色|いろ}:Farbe; {茶色|ちゃいろ}:braun; {景色|けしき}:Landschaft
赤 = rot = セキ = あか(い) = Erde (土) über dem Feuer: Sie glüht rot. = {赤|あか}い:rot; {赤|あか}ちゃん:Baby; {赤道|せきどう}:Äquator
青 = blau = セイ = あお(い) = Pflanzen über dem Mond (月): blaugrün. = {青|あお}い:blau; {青空|あおぞら}:blauer Himmel; {青森|あおもり}:Aomori
白 = weiß = ハク = しろ(い) = Die Sonne (日) mit einem Strahl: gleißend weiß. = {白|しろ}い:weiß; {白鳥|はくちょう}:Schwan; {面白|おもしろ}い:interessant
黒 = schwarz = コク = くろ(い) = Unter dem Kamin brennt Feuer (灬): alles voller Ruß. = {黒|くろ}い:schwarz; {黒板|こくばん}:Tafel; {白黒|しろくろ}:schwarz-weiß
目 = Auge = モク = め = Ein Auge, hochkant gestellt. = {目|め}:Auge; {目薬|めぐすり}:Augentropfen; {目的|もくてき}:Zweck
耳 = Ohr = ジ = みみ = Ein Ohr mit Ohrläppchen. = {耳|みみ}:Ohr; {耳鼻科|じびか}:HNO-Arzt; {空耳|そらみみ}:Hörtäuschung
口 = Mund = コウ = くち = Ein offener Mund. = {口|くち}:Mund; {出口|でぐち}:Ausgang; {人口|じんこう}:Bevölkerung
足 = Fuß = ソク = あし,た(りる) = Knie, Schienbein und Fuß. = {足|あし}:Fuß, Bein; {足|た}りる:ausreichen; {一足|いっそく}:ein Paar Schuhe
物 = Ding = ブツ,モツ = もの = Eine Kuh (牛) war früher das wertvollste Ding. = {食|た}べ{物|もの}:Essen; {動物|どうぶつ}:Tier; {荷物|にもつ}:Gepäck
紙 = Papier = シ = かみ = Aus Fäden (糸) wird Papier geschöpft. = {紙|かみ}:Papier; {手紙|てがみ}:Brief; {折|お}り{紙|がみ}:Origami
牛 = Rind = ギュウ = うし = Eine Kuh von vorne, ein Horn ist abgebrochen. = {牛|うし}:Kuh; {牛肉|ぎゅうにく}:Rindfleisch; {牛乳|ぎゅうにゅう}:Milch
肉 = Fleisch = ニク = — = Ein Stück Fleisch mit Rippen. = {肉|にく}:Fleisch; {牛肉|ぎゅうにく}:Rindfleisch; {焼|や}き{肉|にく}:Grillfleisch
空 = Himmel, leer = クウ = そら,あ(く) = Ein Loch (穴) über der Arbeit (工): Da ist nur Himmel. = {空|そら}:Himmel; {空港|くうこう}:Flughafen; {空気|くうき}:Luft
音 = Klang = オン = おと = Etwas steht (立) auf der Sonne (日) und singt den Morgen herbei. = {音|おと}:Geräusch; {音楽|おんがく}:Musik; {発音|はつおん}:Aussprache
若 = jung = ジャク = わか(い) = Mit der rechten (右) Hand pflückt man junge Kräuter (艹). = {若|わか}い:jung; {若者|わかもの}:junge Leute; {若葉|わかば}:junge Blätter
者 = Person = シャ = もの = Ein alter Mensch (耂) in der Sonne (日). = {若者|わかもの}:junge Leute; {医者|いしゃ}:Arzt; {学者|がくしゃ}:Gelehrte:r
旅 = Reise = リョ = たび = Eine Gruppe zieht hinter einer Fahne her. = {旅行|りょこう}:Reise; {旅館|りょかん}:Gasthaus; {旅人|たびびと}:Reisende:r
計 = messen, planen = ケイ = はか(る) = Worte (言) und zehn (十): laut bis zehn zählen. = {計画|けいかく}:Plan; {時計|とけい}:Uhr; {合計|ごうけい}:Summe
森 = Wald = シン = もり = Drei Bäume: ein tiefer Wald. = {森|もり}:Wald; {青森|あおもり}:Aomori; {森林|しんりん}:Wälder
林 = Hain = リン = はやし = Zwei Bäume: ein kleiner Wald. = {林|はやし}:Hain; {森林|しんりん}:Wälder; {小林|こばやし}:Kobayashi (Name)
石 = Stein = セキ = いし = Unter der Klippe liegt ein Brocken (口). = {石|いし}:Stein; {宝石|ほうせき}:Edelstein; {石油|せきゆ}:Erdöl
東 = Osten = トウ = ひがし = Die Sonne (日) geht hinter dem Baum (木) auf. = {東|ひがし}:Osten; {東京|とうきょう}:Tokio; {東口|ひがしぐち}:Ostausgang
西 = Westen = セイ,サイ = にし = Ein Vogel sitzt abends im Nest: Im Westen geht die Sonne unter. = {西|にし}:Westen; {関西|かんさい}:Kansai; {西口|にしぐち}:Westausgang
南 = Süden = ナン = みなみ = Unter dem Gewächshaus sprießt es: Im Süden ist es warm. = {南|みなみ}:Süden; {南口|みなみぐち}:Südausgang; {東南|とうなん}アジア:Südostasien
北 = Norden = ホク = きた = Zwei Menschen sitzen Rücken an Rücken, um sich zu wärmen. = {北|きた}:Norden; {北海道|ほっかいどう}:Hokkaido; {北口|きたぐち}:Nordausgang
客 = Gast = キャク = — = Jeder (各) ist unter diesem Dach (宀) willkommen. = お{客様|きゃくさま}:Kunde, Gast; {観光客|かんこうきゃく}:Tourist:in; {乗客|じょうきゃく}:Fahrgast
様 = Herr, Frau (höflich) = ヨウ = さま = Baum, Schaf und Wasser: ein vornehmer Garten. = お{客様|きゃくさま}:Kunde; {田中様|たなかさま}:Herr oder Frau Tanaka; {様子|ようす}:Zustand
部 = Teil, Abteilung = ブ = — = Rechts ein Hügel mit Dorf (阝): ein Teil des Landes. = {部長|ぶちょう}:Abteilungsleiter:in; {全部|ぜんぶ}:alles; {部屋|へや}:Zimmer
屋 = Laden, Dach = オク = や = Unter dem Dach (尸) kommt man an (至): im Laden. = {本屋|ほんや}:Buchhandlung; {部屋|へや}:Zimmer; {屋台|やたい}:Imbissstand
洗 = waschen = セン = あら(う) = Links Wasser (氵), rechts „vorher“ (先): Erst waschen, dann essen. = {洗|あら}う:waschen; {洗濯|せんたく}:Wäsche; お{手洗|てあら}い:Toilette
重 = schwer = ジュウ,チョウ = おも(い) = Hoch aufgetürmte Last mit Rädern unten: schwer. = {重|おも}い:schwer; {重要|じゅうよう}:wichtig; {体重|たいじゅう}:Körpergewicht
軽 = leicht = ケイ = かる(い) = Links ein Wagen (車), der wenig geladen hat. = {軽|かる}い:leicht; {軽食|けいしょく}:Imbiss; {手軽|てがる}:unkompliziert
漢 = China, Han = カン = — = Wasser (氵) links: Der Han-Fluss gab der Dynastie den Namen. = {漢字|かんじ}:Kanji; {漢方薬|かんぽうやく}:chinesische Medizin; {漢和辞典|かんわじてん}:Kanji-Lexikon
字 = Schriftzeichen = ジ = — = Ein Kind (子) unter dem Dach lernt schreiben. = {漢字|かんじ}:Kanji; {文字|もじ}:Buchstabe; {数字|すうじ}:Ziffer
病 = krank = ビョウ = やまい = Das Krankenbett (疒) umrahmt den Patienten. = {病気|びょうき}:Krankheit; {病院|びょういん}:Krankenhaus; {病人|びょうにん}:Kranke:r
院 = Einrichtung = イン = — = Links der Hügel (阝), rechts ein vollständiges (完) Haus: eine Anstalt. = {病院|びょういん}:Krankenhaus; {大学院|だいがくいん}:Graduiertenschule; {入院|にゅういん}する:ins Krankenhaus kommen
医 = Medizin = イ = — = Ein Pfeil (矢) in einem Kasten: Der Arzt zieht ihn heraus. = {医者|いしゃ}:Arzt, Ärztin; {医学|いがく}:Medizin (Fach); {歯医者|はいしゃ}:Zahnarztpraxis
走 = rennen = ソウ = はし(る) = Oben Erde (土), unten ein Fuß im weiten Schritt. = {走|はし}る:rennen; {走者|そうしゃ}:Läufer:in; {脱走|だっそう}:Flucht
終 = enden = シュウ = お(わる) = Faden (糸) und Winter (冬): Das Jahr läuft aus. = {終|お}わる:enden; {終電|しゅうでん}:letzter Zug; {最終|さいしゅう}:letzte:r
始 = anfangen = シ = はじ(める) = Links eine Frau (女), rechts eine Stütze (台): So fängt jedes Leben an. = {始|はじ}める:anfangen; {開始|かいし}:Beginn; {始発|しはつ}:erster Zug
乗 = einsteigen = ジョウ = の(る) = Jemand steht oben auf einem Baum (木) wie auf einem Wagen. = {乗|の}る:einsteigen; {乗客|じょうきゃく}:Fahrgast; {乗車券|じょうしゃけん}:Fahrschein
風 = Wind = フウ = かぜ = Ein Insekt (虫) im Luftzug eines Segels. = {風|かぜ}:Wind; {台風|たいふう}:Taifun; {和風|わふう}:japanischer Stil
声 = Stimme = セイ = こえ = Oben ein Gelehrter (士), der laut vorträgt. = {声|こえ}:Stimme; {音声|おんせい}:Ton; {大声|おおごえ}:laute Stimme
地 = Erde, Boden = チ,ジ = — = Links Erde (土): alles, worauf wir stehen. = {地図|ちず}:Landkarte; {地下鉄|ちかてつ}:U-Bahn; {地震|じしん}:Erdbeben
図 = Zeichnung, Plan = ズ,ト = — = Ein Rahmen mit Strichen und Punkten: ein Lageplan. = {地図|ちず}:Landkarte; {図書館|としょかん}:Bibliothek; {図|ず}:Abbildung
起 = aufstehen = キ = お(きる),お(こす) = Rennen (走) neben sich selbst (己): Raus aus den Federn! = {起|お}きる:aufstehen; {起|お}こす:wecken; {起立|きりつ}:Aufstehen!
寝 = schlafen = シン = ね(る) = Unter dem Dach (宀) steht links ein Bett. = {寝|ね}る:schlafen; {寝室|しんしつ}:Schlafzimmer; {昼寝|ひるね}:Mittagsschlaf
宿 = Unterkunft = シュク = やど = Unter einem Dach (宀) ist Platz für hundert (百) Menschen (亻). = {宿|やど}:Unterkunft; {宿題|しゅくだい}:Hausaufgabe; {下宿|げしゅく}:Zimmer zur Untermiete
親 = Eltern, vertraut = シン = おや,した(しい) = Auf einem Baum stehen (立, 木) und Ausschau halten (見): So warten Eltern. = {親|おや}:Eltern, Elternteil; {両親|りょうしん}:beide Eltern; {親切|しんせつ}:hilfsbereit
習 = lernen, üben = シュウ = なら(う) = Flügel (羽) über Weiß (白): Ein Küken übt das Fliegen. = {習|なら}う:lernen (bei jemandem); {練習|れんしゅう}:Übung; {習慣|しゅうかん}:Gewohnheit
教 = lehren = キョウ = おし(える) = Links ein Kind (子) unter dem Alten (耂), rechts eine Hand mit Zeigestock. = {教|おし}える:lehren; {教室|きょうしつ}:Klassenzimmer; {教会|きょうかい}:Kirche
室 = Raum = シツ = — = Unter dem Dach (宀) angekommen (至): im Zimmer. = {教室|きょうしつ}:Klassenzimmer; {寝室|しんしつ}:Schlafzimmer; {室内|しつない}:im Raum
写 = abbilden = シャ = うつ(す) = Unter einer Haube wird etwas Zug um Zug kopiert. = {写真|しゃしん}:Foto; {写|うつ}す:abschreiben; {描写|びょうしゃ}:Beschreibung
真 = wahr = シン = ま = Zehn (十) Augen (目) auf einem Tisch: So viele Zeugen irren nicht. = {写真|しゃしん}:Foto; {真|ま}ん{中|なか}:genau die Mitte; {真実|しんじつ}:Wahrheit
問 = fragen = モン = と(う) = Ein Mund (口) im Tor (門): Wer ist da? = {問題|もんだい}:Aufgabe, Problem; {質問|しつもん}:Frage; {問|と}う:fragen
題 = Thema = ダイ = — = Rechts eine Stirn (頁): Das Thema steht ganz oben. = {問題|もんだい}:Aufgabe, Problem; {宿題|しゅくだい}:Hausaufgabe; {話題|わだい}:Gesprächsthema
`;
