// Sprachführer: Situation, dann Zeilen „Japanisch = Deutsch = Hinweis“
window.DX = window.DX || {};
DX.phrasesRaw = [
['basis','Das Wichtigste','要',`
すみません = Entschuldigung = Passt immer: um Hilfe bitten, jemanden rufen, sich bedanken.
ありがとう ございます = Vielen Dank
お{願|ねが}いします = Bitte (wenn du etwas möchtest) = Zeig darauf und sag es dazu.
はい 、 {大丈夫|だいじょうぶ} です = Ja, alles in Ordnung
いいえ 、 {結構|けっこう} です = Nein, danke
{英語|えいご} が できます か = Sprechen Sie Englisch?
{日本語|にほんご} は {少|すこ}し だけ わかります = Ich verstehe nur ein wenig Japanisch
もう{一度|いちど} お{願|ねが}いします = Noch einmal, bitte
ゆっくり {話|はな}して ください = Sprechen Sie bitte langsam
ここ に {書|か}いて ください = Schreiben Sie es bitte hier auf
わかりません = Ich verstehe nicht
これ は {日本語|にほんご} で {何|なん} と {言|い}います か = Wie heißt das auf Japanisch?`],
['essen','Essen und trinken','食',`
{二人|ふたり} です = Wir sind zu zweit = Allein: {一人|ひとり}です. Zu dritt: {三人|さんにん}です.
メニュー を お{願|ねが}いします = Die Karte, bitte
おすすめ は {何|なん} です か = Was empfehlen Sie?
これ を ください = Das hier, bitte
{水|みず} を ください = Wasser, bitte = Kostet in Japan nichts.
{肉|にく} が {入|はい}って います か = Ist da Fleisch drin?
{肉|にく} と {魚|さかな} は {食|た}べません = Ich esse kein Fleisch und keinen Fisch
{卵|たまご} アレルギー が あります = Ich habe eine Allergie gegen Eier = Erdnüsse: ピーナッツ. Weizen: {小麦|こむぎ}. Milch: {乳製品|にゅうせいひん}.
{辛|から}くしないで ください = Bitte nicht scharf
いただきます = Guten Appetit = Sagt man vor dem Essen für sich selbst.
ごちそうさま でした = Danke für das Essen = Beim Gehen zum Personal.
お{会計|かいけい} を お{願|ねが}いします = Die Rechnung, bitte = Trinkgeld gibt man in Japan nicht.`],
['bahn','Bahn und Wege','駅',`
{駅|えき} は どこ です か = Wo ist der Bahnhof?
トイレ は どこ です か = Wo ist die Toilette?
この {電車|でんしゃ} は {京都|きょうと} に {行|い}きます か = Fährt dieser Zug nach Kyoto?
{京都|きょうと} まで {二枚|にまい} ください = Zwei Fahrkarten nach Kyoto, bitte
{何番線|なんばんせん} です か = Welches Gleis ist es?
どこ で {乗|の}り{換|か}えます か = Wo muss ich umsteigen?
{次|つぎ} の {電車|でんしゃ} は {何時|なんじ} です か = Wann fährt der nächste Zug?
この {席|せき} は {空|あ}いて います か = Ist dieser Platz frei?
{道|みち} に {迷|まよ}いました = Ich habe mich verlaufen
この {住所|じゅうしょ} まで お{願|ねが}いします = Zu dieser Adresse, bitte = Im Taxi. Die Tür geht von allein auf.
ここ で {止|と}めて ください = Halten Sie bitte hier
{歩|ある}いて {行|い}けます か = Kann man zu Fuß hingehen?`],
['hotel','Hotel und Ryokan','宿',`
{予約|よやく}した {者|もの} です = Ich habe reserviert
チェックイン を お{願|ねが}いします = Ich möchte einchecken
{朝|あさ}ご{飯|はん} は {何時|なんじ} から です か = Ab wann gibt es Frühstück?
Wi-Fi の パスワード は {何|なん} です か = Wie lautet das WLAN-Passwort?
{荷物|にもつ} を {預|あず}かって もらえます か = Könnten Sie mein Gepäck aufbewahren?
{部屋|へや} の {鍵|かぎ} を なくしました = Ich habe den Zimmerschlüssel verloren
エアコン が {動|うご}きません = Die Klimaanlage geht nicht
お{湯|ゆ} が {出|で}ません = Es kommt kein warmes Wasser
タオル を もう {一枚|いちまい} ください = Noch ein Handtuch, bitte
{温泉|おんせん} は {何時|なんじ} まで です か = Bis wann ist das Bad offen?
タクシー を {呼|よ}んで いただけます か = Könnten Sie mir ein Taxi rufen?
チェックアウト は {何時|なんじ} です か = Wann muss ich auschecken?`],
['laden','Einkaufen','買',`
いくら です か = Wie viel kostet das?
{見|み}て いる だけ です = Ich schaue nur
{試着|しちゃく}して も いい です か = Darf ich das anprobieren?
もっと {大|おお}きい サイズ は あります か = Gibt es das eine Nummer größer? = Kleiner: {小|ちい}さい.
{他|ほか} の {色|いろ} は あります か = Gibt es andere Farben?
カード で {払|はら}えます か = Kann ich mit Karte zahlen?
{現金|げんきん} だけ です か = Nur Bargeld?
{袋|ふくろ} を ください = Eine Tüte, bitte
{袋|ふくろ} は いりません = Ich brauche keine Tüte = Die häufigste Frage an jeder Kasse.
{免税|めんぜい} できます か = Geht das steuerfrei? = Dafür brauchst du deinen Reisepass.
プレゼント {用|よう} に {包|つつ}んで ください = Packen Sie es bitte als Geschenk ein
{温|あたた}めて ください = Bitte aufwärmen = Im Konbini, für Bento und Onigiri.`],
['hilfe','Notfall und Arzt','助',`
{助|たす}けて ください = Helfen Sie mir bitte! = Notruf: Polizei 110, Feuerwehr und Rettung 119.
{救急車|きゅうきゅうしゃ} を {呼|よ}んで ください = Rufen Sie bitte einen Krankenwagen
{警察|けいさつ} を {呼|よ}んで ください = Rufen Sie bitte die Polizei
{病院|びょういん} に {行|い}きたい です = Ich möchte ins Krankenhaus
{薬局|やっきょく} は どこ です か = Wo ist eine Apotheke?
ここ が {痛|いた}い です = Hier tut es weh = Zeig dabei auf die Stelle.
{頭|あたま} が {痛|いた}い です = Ich habe Kopfschmerzen = Bauch: お{腹|なか}. Zahn: {歯|は}. Hals: {喉|のど}.
{熱|ねつ} が あります = Ich habe Fieber
{気分|きぶん} が {悪|わる}い です = Mir ist schlecht
{財布|さいふ} を なくしました = Ich habe meinen Geldbeutel verloren
パスポート を {盗|ぬす}まれました = Mein Pass wurde gestohlen
{逃|に}げて ください = Laufen Sie weg! = Hörst du bei Erdbeben- und Tsunamiwarnungen. Dann sofort in die Höhe.`],
['leute','Leute kennenlernen','友',`
はじめまして = Freut mich
お{名前|なまえ} は {何|なん} です か = Wie heißen Sie?
{私|わたし} は {旅行|りょこう} で {来|き}ました = Ich bin auf Reisen hier
ドイツ から {来|き}ました = Ich komme aus Deutschland = Österreich: オーストリア. Schweiz: スイス.
{日本 |にほん} は {初|はじ}めて です = Ich bin zum ersten Mal in Japan
{写真|しゃしん} を {撮|と}って も いい です か = Darf ich ein Foto machen?
{写真|しゃしん} を {撮|と}って いただけません か = Könnten Sie ein Foto von mir machen?
{一緒|いっしょ} に {飲|の}みません か = Wollen wir etwas trinken gehen?
LINE を {交換|こうかん}しません か = Tauschen wir LINE-Kontakte? = LINE ist der Messenger in Japan.
{乾杯|かんぱい} = Prost!
{楽|たの}しかった です = Es war schön
また {会|あ}いましょう = Sehen wir uns wieder!`],
];
