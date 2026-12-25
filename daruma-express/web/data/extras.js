// Stationsstempel (Motiv + Reiseinfo), Sprichwörter, Abzeichen, Kiosk
window.DX = window.DX || {};
DX.stationInfo = `
h1 torii Aioi liegt am Meer in der Präfektur Hyogo und feiert im Mai ein großes Drachenbootrennen.
h2 leaf Rund um Kikukawa wächst grüner Tee, so weit das Auge reicht. Shizuoka ist Japans Teegarten.
h3 train Sasashima ist ein Viertel in Nagoya, gleich neben den Gleisen des Hauptbahnhofs.
h4 plane Tachikawa im Westen von Tokio war früher Flugplatz. Heute ist dort ein riesiger Park.
h5 sun In Nanao auf der Halbinsel Noto ziehen im Mai 12 Meter hohe Festwagen durch die Stadt.
h6 fish Hachinohe ist ein Fischereihafen. Der Sonntagsmarkt beginnt vor Sonnenaufgang.
h7 castle Matsuyama hat eine Burg auf dem Hügel und mit Dogo eines der ältesten Bäder Japans.
h8 leaf Warabi ist die flächenmäßig kleinste Stadt Japans, nur rund 5 Quadratkilometer groß.
h9 wave In der Präfektur Chiba liegen der Flughafen Narita und viele Surfstrände.
h10 bridge Kyobashi heißt „Brücke in die Hauptstadt“. Hier begann der Weg von Edo nach Kyoto.
k1 tower Die Station Telecom Center liegt auf der künstlichen Insel Odaiba in der Bucht von Tokio.
k2 snow Niseko ist weltberühmt für seinen leichten Pulverschnee.
k3 snow In Tomamu wird im Winter ein ganzes Dorf aus Eis gebaut.
k4 leaf Yukarigaoka hat eine kleine Ringbahn mit Koala-Motiven, denn ユーカリ heißt Eukalyptus.
k5 windmill Huis Ten Bosch ist ein Freizeitpark in Nagasaki, der eine niederländische Stadt nachbaut.
t1 tower Durch den Bahnhof Shinjuku gehen täglich Millionen Menschen, mehr als durch jeden anderen der Welt.
t2 dog Vor dem Bahnhof Shibuya erinnert eine Statue an Hachiko, den Hund, der jahrelang auf sein Herrchen wartete.
t3 panda Im Zoo von Ueno waren die Großen Pandas über Jahrzehnte die Stars.
t4 game Akihabara begann als Markt für Radioteile. Heute gibt es hier Elektronik, Anime und Spielhallen.
t5 lantern Am Kaminarimon in Asakusa hängt eine fast vier Meter hohe rote Laterne.
t6 owl Ikebukuro hat Eulen als Maskottchen, denn „fukuro“ klingt wie das Wort für Eule.
t7 leaf Am Inokashira-Park in Kichijoji kann man Schwanenboote mieten.
t8 ship Yokohama öffnete 1859 seinen Hafen. Hier liegt Japans größtes Chinatown.
d1 buddha Der Große Buddha von Kamakura sitzt seit über 500 Jahren im Freien. Seine Halle spülte eine Flutwelle fort.
d2 castle Odawara ist berühmt für seine Burg und für Kamaboko, gedämpfte Fischpaste.
d3 fuji Von Hakone aus sieht man bei klarem Wetter den Fuji, davor ein rotes Tor im See.
d4 onsen Atami heißt „heißes Meer“. Die Quellen hier sind stark salzhaltig.
d5 fuji Shizuoka teilt sich mit Yamanashi den Berg Fuji.
d6 fish Hamamatsu ist die Stadt der Aale und der Klaviere: Yamaha wurde hier gegründet.
d7 castle Auf der Burg von Nagoya glänzen zwei goldene Fabelfische, die Shachihoko.
d8 pagoda Kyoto war über tausend Jahre lang Hauptstadt und hat rund 1.600 buddhistische Tempel.
s1 bowl Osakas Motto ist „kuidaore“: Iss, bis du umfällst.
s2 deer Die Hirsche von Nara gelten als Boten der Götter. Manche verbeugen sich für einen Keks.
s3 ship In Kobe wohnt man zwischen Hafen und Bergen. Das Rindfleisch ist weltberühmt.
s4 castle Die Burg Himeji heißt wegen ihrer weißen Mauern auch „Burg des weißen Reihers“.
s5 peach Aus Okayama kommt der Legende nach Momotaro, der Junge aus dem Pfirsich.
s6 crane Tausende gefaltete Kraniche erinnern in Hiroshima an den Wunsch nach Frieden.
s7 torii Das große Tor von Miyajima scheint bei Flut auf dem Wasser zu schwimmen.
s8 bowl In Fukuoka isst man Tonkotsu-Ramen an Straßenständen, den Yatai.
n1 lantern Zum Sternenfest Tanabata hängen in Sendai im August riesige bunte Papierschlangen.
n2 wave Matsushima mit seinen rund 260 Kieferninseln zählt zu den drei schönsten Landschaften Japans.
n3 bowl In Morioka gibt es Wanko-Soba: Die Schale wird nachgefüllt, bis du den Deckel daraufsetzt.
n4 apple Mehr als die Hälfte aller japanischen Äpfel kommt aus Aomori.
n5 star Die Festung Goryokaku in Hakodate hat die Form eines fünfzackigen Sterns.
n6 snow Zum Schneefest in Sapporo bauen Teams haushohe Skulpturen aus Schnee.
n7 lantern Am Kanal von Otaru leuchten abends die Gaslaternen.
n8 penguin Im Zoo von Asahikawa gehen die Pinguine im Winter spazieren, mitten durch die Besucher.
m1 ship Während der Abschließung Japans war Nagasaki über 200 Jahre das Fenster nach Europa.
m2 bear Kumamon, der schwarze Bär mit den roten Backen, ist Japans bekanntestes Stadtmaskottchen.
m3 onsen In Beppu steigt aus über 2.000 Quellen Dampf auf, mehr als irgendwo sonst in Japan.
m4 palm Miyazaki war in den 1960er-Jahren das beliebteste Ziel für Hochzeitsreisen.
m5 volcano Vor Kagoshima raucht der Vulkan Sakurajima fast täglich. Asche gehört hier zum Wetterbericht.
m6 tree Auf Yakushima wachsen Zedern, die mehrere tausend Jahre alt sind.
m7 palm Auf Amami lebt ein schwarzes Kaninchen, das es sonst fast nirgends gibt.
m8 lion In Naha bewachen Shisa die Dächer: Löwenhunde, einer mit offenem, einer mit geschlossenem Maul.
y1 bowl Takamatsu ist die Hauptstadt der Udon-Nudeln. Viele Lokale öffnen schon zum Frühstück.
y2 torii Zum Schrein Konpira-san in Kotohira führen 785 Stufen, bis ganz oben sind es 1.368.
y3 lantern Zum Awa Odori im August tanzt ganz Tokushima vier Tage lang durch die Straßen.
y4 wave Unter der Brücke von Naruto drehen sich Meeresstrudel, die bis zu 20 Meter breit werden.
y5 fish In Kochi brät man Bonito über Strohfeuer: außen geröstet, innen fast roh.
y6 bridge Durch Nakamura fließt der Shimanto. Seine Brücken ohne Geländer liegen bei Hochwasser unter Wasser.
y7 castle Uwajima ist bekannt für seine Burg, für Perlen und für Stierkämpfe, bei denen Bulle gegen Bulle antritt.
y8 onsen Das Badehaus von Dogo Onsen wurde 1894 gebaut. Die Quelle selbst ist schon in uralten Schriften erwähnt.
`.trim().split('\n').reduce((o, l) => { const [, id, m, t] = l.match(/^(\S+) (\S+) (.+)$/); o[id] = {m, t}; return o; }, {});
DX.proverbs = [
['{七転|ななころ}び{八起|やお}き','Siebenmal hinfallen, achtmal aufstehen.','Das Motto des Daruma. Aufgeben gilt nicht.'],
['{継続|けいぞく}は{力|ちから}なり','Dranbleiben ist Stärke.','Ein kleiner Schritt jeden Tag schlägt den großen Sprung.'],
['{千里|せんり}の{道|みち}も{一歩|いっぽ}から','Auch ein Weg von tausend Meilen beginnt mit einem Schritt.','Der erste Schritt ist der wichtigste.'],
['{猿|さる}も{木|き}から{落|お}ちる','Auch Affen fallen vom Baum.','Selbst Profis machen Fehler.'],
['{石|いし}の{上|うえ}にも{三年|さんねん}','Drei Jahre auf einem Stein, und er wird warm.','Geduld zahlt sich aus.'],
['{花|はな}より{団子|だんご}','Lieber Klöße als Blüten.','Das Praktische geht vor.'],
['{塵|ちり}も{積|つ}もれば{山|やま}となる','Auch Staub wird zum Berg, wenn er sich häuft.','Kleinvieh macht auch Mist.'],
['{失敗|しっぱい}は{成功|せいこう}のもと','Misserfolg ist der Ursprung des Erfolgs.','Jeder Fehler bringt dich weiter.'],
['{急|いそ}がば{回|まわ}れ','Wer es eilig hat, soll einen Umweg machen.','Der sichere Weg ist oft der schnellere.'],
['{笑|わら}う{門|かど}には{福|ふく}{来|き}たる','Wo gelacht wird, kehrt das Glück ein.','Gute Laune zieht Gutes an.'],
['{井|い}の{中|なか}の{蛙|かわず}{大海|たいかい}を{知|し}らず','Der Frosch im Brunnen kennt das Meer nicht.','Schau über den Rand, lern eine Sprache.'],
['{十人十色|じゅうにんといろ}','Zehn Menschen, zehn Farben.','Jeder hat seinen eigenen Geschmack.'],
['{習|なら}うより{慣|な}れよ','Gewöhne dich daran, statt es nur zu lernen.','Übung macht den Meister.'],
['{雨|あめ}{降|ふ}って{地|じ}{固|かた}まる','Nach dem Regen wird der Boden fest.','Schwierigkeiten machen stärker.'],
['{一石二鳥|いっせきにちょう}','Ein Stein, zwei Vögel.','Zwei Fliegen mit einer Klappe.'],
['{案|あん}ずるより{産|う}むが{易|やす}し','Es zu tun ist leichter, als sich davor zu sorgen.','Fang einfach an.'],
['{良薬|りょうやく}は{口|くち}に{苦|にが}し','Gute Medizin schmeckt bitter.','Ehrlicher Rat tut manchmal weh.'],
['{三日坊主|みっかぼうず}','Ein Mönch für drei Tage.','So nennt man jemanden, der schnell aufgibt. Du nicht!'],
['{思|おも}い{立|た}ったが{吉日|きちじつ}','Der Tag, an dem du dich entschließt, ist der Glückstag.','Heute ist der beste Tag dafür.'],
['{残|のこ}り{物|もの}には{福|ふく}がある','In den Resten steckt das Glück.','Wer zuletzt kommt, hat oft Glück.'],
];
DX.fortunes = [['大吉','だいきち','Großes Glück',100],['中吉','ちゅうきち','Mittleres Glück',60],['小吉','しょうきち','Kleines Glück',40],['吉','きち','Glück',30],['末吉','すえきち','Späteres Glück',20]];
DX.achDefs = [
['first','Erste Fahrt','Schließe deinen ersten Abschnitt ab', s => s.stat.lessons, 1],
['st3','Drei Tage','Lerne 3 Tage in Folge', s => s.best, 3],
['st7','Eine Woche','Lerne 7 Tage in Folge', s => s.best, 7],
['st30','Ein Monat','Lerne 30 Tage in Folge', s => s.best, 30],
['st100','Hundert Tage','Lerne 100 Tage in Folge', s => s.best, 100],
['st365','Ein ganzes Jahr','Lerne 365 Tage in Folge', s => s.best, 365],
['hira','Hiragana-Meister:in','Hol alle Stempel der Hiragana-Linie', s => DX.stampCount('hi'), 10],
['kata','Katakana-Meister:in','Hol alle Stempel der Katakana-Linie', s => DX.stampCount('ka'), 5],
['tokyo','Ringlinie komplett','Hol alle Stempel der Tokio-Ringlinie', s => DX.stampCount('ya'), 8],
['shiko','Feinschliff','Hol alle Stempel der Shikoku-Linie', s => DX.stampCount('sh'), 8],
['all','Ganz Japan','Hol alle 63 Stempel', s => DX.stampCount(), 63],
['perf1','Makellos','Schaffe einen Abschnitt ohne Fehler', s => s.stat.perfect, 1],
['perf25','Perfektionist:in','Schaffe 25 Abschnitte ohne Fehler', s => s.stat.perfect, 25],
['combo20','Im Fluss','20 richtige Antworten am Stück', s => s.stat.maxCombo, 20],
['draw50','Pinselanfänger:in','Schreibe 50 Zeichen von Hand', s => s.stat.draw, 50],
['draw500','Kalligraf:in','Schreibe 500 Zeichen von Hand', s => s.stat.draw, 500],
['speak25','Lockere Zunge','Sprich 25 Sätze nach', s => s.stat.speak, 25],
['speak250','Plaudertasche','Sprich 250 Sätze nach', s => s.stat.speak, 250],
['listen100','Feines Ohr','Löse 100 Höraufgaben', s => s.stat.listen, 100],
['rev200','Gedächtniskunst','Wiederhole 200 Karten', s => s.stat.review, 200],
['kanji50','Fünfzig Kanji','Lerne 50 Kanji', s => DX.learned('k:'), 50],
['kanji150','Hundertfünfzig Kanji','Lerne 150 Kanji', s => DX.learned('k:'), 150],
['words100','Wortschatz 100','Lerne 100 Wörter', s => DX.learned('v:'), 100],
['words500','Wortschatz 500','Lerne 500 Wörter', s => DX.learned('v:'), 500],
['story5','Leseratte','Lies 5 Geschichten', s => Object.keys(s.stories).length, 5],
['story14','Bücherwurm','Lies 14 Geschichten', s => Object.keys(s.stories).length, 14],
['story20','Bibliothekar:in','Lies alle 20 Geschichten', s => Object.keys(s.stories).length, 20],
['mock5','Prüfungsreif N5','Erreiche 80 Punkte in der Probeprüfung N5', s => s.hi.n5 >= 80 ? 1 : 0, 1],
['mock4','Prüfungsreif N4','Erreiche 90 Punkte in der Probeprüfung N4', s => s.hi.n4 >= 90 ? 1 : 0, 1],
['phrase30','Reisefertig','Beantworte 30 Fragen im Sprachführer', s => s.stat.phrase || 0, 30],
['game1','Spielkind','Erreiche 300 Punkte im Kana-Regen', s => s.hi.rain || 0, 300],
['come','Achtmal aufgestanden','Rette eine Serie mit der Aufholjagd', s => s.stat.comeback, 1],
['owl','Nachteule','Lerne nach 23 Uhr', s => s.stat.night, 1],
['bird','Frühaufsteher:in','Lerne vor 7 Uhr', s => s.stat.early, 1],
];
DX.shop = [
{id:'freeze',t:'Omamori',d:'Ein Schutzamulett. Verpasst du einen Tag, bleibt deine Serie erhalten. Du kannst drei tragen.',p:150,stack:3},
{id:'double',t:'Expresszuschlag',d:'15 Minuten lang doppelte Punkte.',p:80},
{id:'c:red',t:'Roter Daruma',d:'Die klassische Farbe: Glück und Durchhalten.',p:0,color:1},
{id:'c:gold',t:'Goldener Daruma',d:'Steht für Wohlstand.',p:300,color:1},
{id:'c:white',t:'Weißer Daruma',d:'Steht für Balance und gute Vorsätze.',p:200,color:1},
{id:'c:green',t:'Grüner Daruma',d:'Steht für Gesundheit.',p:200,color:1},
{id:'c:blue',t:'Blauer Daruma',d:'Steht für Erfolg in Schule und Beruf.',p:200,color:1},
{id:'c:black',t:'Schwarzer Daruma',d:'Wehrt Unglück ab.',p:250,color:1},
{id:'h:band',t:'Hachimaki',d:'Das Stirnband für alle, die es ernst meinen.',p:120,hat:1},
{id:'h:straw',t:'Strohhut',d:'Für die Wanderung auf dem Tokaido.',p:180,hat:1},
{id:'h:cap',t:'Schaffnermütze',d:'Alles einsteigen, bitte!',p:240,hat:1},
{id:'h:cat',t:'Katzenohren',d:'Nyan.',p:300,hat:1},
{id:'h:crown',t:'Festkrone',d:'Für besondere Tage.',p:600,hat:1},
];
DX.scenes = [
['restaurant','Im Restaurant','Du bist Kellnerin in einem kleinen Restaurant in Osaka. Der Gast bestellt.','いらっしゃいませ！{何名様|なんめいさま}ですか。'],
['station','Am Bahnhof','Du arbeitest am Schalter im Bahnhof Tokio. Der Fahrgast sucht seinen Zug.','いらっしゃいませ。どちらまで{行|い}きますか。'],
['friend','Neue Bekanntschaft','Du bist Ken, Mitte zwanzig, aus Tokio. Du triffst die Person zum ersten Mal in einem Sprachcafé.','はじめまして！ケンです。お{名前|なまえ}は{何|なん}ですか。'],
['shop','Beim Einkaufen','Du bist Verkäufer in einem Bekleidungsgeschäft in Harajuku.','いらっしゃいませ。{何|なに}をお{探|さが}しですか。'],
['doctor','Beim Arzt','Du bist Ärztin in einer kleinen Praxis. Der Patient beschreibt seine Beschwerden.','こんにちは。どうしましたか。'],
['free','Einfach plaudern','Du bist Haru, eine freundliche Studentin. Ihr redet über Hobbys, Essen und Reisen.','こんにちは！{今日|きょう}は{何|なに}をしましたか。'],
];
