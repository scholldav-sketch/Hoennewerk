// Fachinhalte der Schicht, Zielgruppe: 1. Ausbildungsjahr.
export const VERSION = '4.5.0';
// Hier lassen sich Texte, Werte und Tipps ohne 3D-Kenntnisse ändern.
// Sechs Aufträge. n = Schenkellänge, tol = erlaubte Abweichung, b = Teilebreite, s = Steg, t = Blechdicke, r = Innenradius, band = Bandbreite (alles in mm)
// st = Werkstoff, tau = Scherfestigkeit in N/mm², sl = Schnittlinie in mm, gew = Werkzeuggewicht in kg, zuviel = so viel ist das Erststück nach dem Rüsten zu lang
// luft = Druck zu Beginn in bar, platz = Reihenfolge der drei Coils im Lager (falsche Dicke, richtig, falscher Werkstoff)
export const WERKE = [
  { nr: 1184, n: 40, tol: .3, b: 30, s: 4, t: 2, r: 2, band: 85, st: 'DC01', tau: 290, sl: 240, gew: 620, zuviel: .5, luft: 4.1, platz: [0, 1, 2] },
  { nr: 1132, n: 32, tol: .3, b: 25, s: 3, t: 1.5, r: 2, band: 70, st: 'DC01', tau: 290, sl: 200, gew: 480, zuviel: .4, luft: 7.6, platz: [1, 2, 0] },
  { nr: 1145, n: 45, tol: .3, b: 35, s: 5, t: 2, r: 3, band: 95, st: 'DC04', tau: 270, sl: 280, gew: 710, zuviel: .6, luft: 4.6, platz: [2, 0, 1] },
  { nr: 1136, n: 36, tol: .3, b: 28, s: 4, t: 1.5, r: 1.5, band: 78, st: 'DC04', tau: 270, sl: 220, gew: 540, zuviel: .5, luft: 3.8, platz: [1, 0, 2] },
  { nr: 1150, n: 50, tol: .4, b: 40, s: 5, t: 2.5, r: 3, band: 105, st: 'DC01', tau: 290, sl: 310, gew: 780, zuviel: .6, luft: 7.9, platz: [0, 2, 1] },
  { nr: 1138, n: 38, tol: .4, b: 32, s: 4, t: 2, r: 2.5, band: 82, st: 'DC03', tau: 280, sl: 250, gew: 600, zuviel: .5, luft: 4.3, platz: [2, 1, 0] }];
export const AUFTRAG = { menge: 1200 };

export const STUFEN = [
  ['Informieren', 'Was soll ich tun? Du sammelst alles, was du für den Auftrag wissen musst.'],
  ['Planen', 'Wie gehe ich vor? Du legst Arbeitsschritte, Werte und Prüfmittel fest.'],
  ['Entscheiden', 'Welcher Weg ist der richtige? Du besprichst deinen Plan mit Ayla.'],
  ['Ausführen', 'Du arbeitest nach deinem Plan. Die Halle reagiert auf das, was du tust.'],
  ['Kontrollieren', 'Ist der Auftrag fachgerecht erledigt? Du vergleichst Soll und Ist.'],
  ['Bewerten', 'Was mache ich beim nächsten Mal besser? Du blickst auf deine Arbeit zurück.']
];

export const PSA = [
  { t: 'Sicherheitsschuhe S3', ok: 1 }, { t: 'Gehörschutz', ok: 1 }, { t: 'Schutzbrille', ok: 1 }, { t: 'Schnittschutzhandschuhe', ok: 1 },
  { t: 'Kopfhörer mit Musik', ok: 0, w: 'Nimm die Kopfhörer raus. Damit hörst du keine Warnung.' },
  { t: 'Ring und Armbanduhr', ok: 0, w: 'Leg Ring und Uhr ab. Damit bleibst du an der Anlage hängen.' },
  { t: 'Offene Jacke mit Kordeln', ok: 0, w: 'So nicht: Lose Kordeln ziehen dich in die Rollen.' }];

export const COILS = [{ z: [] }, { z: [], ok: 1 }, { z: [] }];

// Informationsquellen in der Halle. n = Notiz, die in der Mappe landet.
export const INFOS = {
  auftrag: { t: 'Fertigungsauftrag' }, zeichnung: { t: '', bild: 1 }, werkzeug: { t: '' },
  betrieb: { t: 'Betriebsanweisung Presse', x: '<p><b>Gefahren:</b> Quetschen im Werkzeugraum, absinkender Stößel, scharfe Kanten, Lärm.</p><p><b>Schutz:</b> Sicherheitsschuhe, Gehörschutz, Schutzbrille, Schnittschutzhandschuhe. Kein Schmuck, keine lose Kleidung.</p><p><b>Vor Beginn:</b> Sichtprüfung der ganzen Anlage. Bei Mängeln nicht einschalten, sondern melden.</p><p><b>Vor jedem Werkzeugwechsel:</b></p><ol><li>Antrieb ausschalten und warten, bis das Schwungrad steht.</li><li>Hauptschalter ausschalten, mit eigenem Schloss und Namensschild sichern.</li><li>Druckluft absperren und entlüften.</li><li>Stößel mit dem Sicherungsbolzen verriegeln.</li><li>Am Bedienpult prüfen, dass die Presse nicht anläuft.</li></ol><p><b>Nach dem Einrichten:</b> Not-Halt, Türschalter, Luftdruck (6 bar) und Ölstand prüfen. Eine zweite Person kontrolliert die Einrichtung.</p><p><b>Bei Störungen:</b> Hauptschalter abschließen, Stößel verriegeln, Teile nur mit dem Haken lösen, Vorfall melden.</p>', n: 'Zuerst Sichtprüfung. Dann die Presse sichern: Antrieb aus und Schwungrad abwarten, Hauptschalter abschließen. Druckluft entlüften, Stößel verriegeln, Anlauf testen. Danach Schutzeinrichtungen prüfen und kontrollieren lassen.' },
  schmier: { t: 'Schmierplan', x: '<dl><dt>Stelle</dt><dd>Zentralschmierung</dd><dt>Öl</dt><dd>CGLP 68</dd><dt>Prüfen</dt><dd>vor jeder Schicht</dd><dt>Stand</dt><dd>zwischen Min und Max</dd></dl><p>Nur das angegebene Öl benutzen.</p>', n: 'Zentralschmierung: nur CGLP 68, Stand zwischen Min und Max.' },
  coils: { t: 'Coillager', n: 'Im Lager liegen drei Coils. Werkstoff und Banddicke stehen auf dem Anhänger.' },
  marek: { t: 'Tipp von Marek', n: 'Marek: Last erst anheben, nie über Personen führen. Anschlagmittel vorher ansehen. Stapler nur mit Ausbildung, Auftrag oder unter Aufsicht.' },
  jupp: { t: 'Tipp von Jupp', n: 'Jupp: Nach dem Rüsten ist der Schenkel oft zu lang. Wird die Presse warm, wächst das Maß: in 200 Teilen um etwa 0,05 mm. Zwischen zwei Stichproben sollten es höchstens 0,1 mm sein.' }
};
export const LEITFRAGEN = ['Was soll ich herstellen, wie viel und woraus?', 'Welche Maße sind wichtig und wie genau müssen sie sein?', 'Welche Gefahren gibt es und wie schütze ich mich?', 'Wie sichere ich die Presse, bevor ich hineingreife?', 'Was sagt die Werkzeugkarte über Einbau und Vorschub?', 'Was muss vor dem Start geprüft werden?', 'Worauf achten die erfahrenen Kollegen?'];

export const ABLAUF = ['Coil auswählen und auf die Haspel legen', 'Werkzeug einbauen und spannen', 'Band einfädeln', 'Schutzeinrichtungen prüfen, Einrichtung kontrollieren lassen', 'Erststück fertigen und messen', 'Serie fahren und Stichproben ziehen', 'Ergebnis kontrollieren und Schicht übergeben', 'Sichtprüfung der Anlage', 'Presse stillsetzen, ausschalten, abschließen und Stößel sichern'];
export const MITTEL = ['Hallenkran, Anschlagmittel, Handschuhe', 'Stapler, Werkzeugkarte, Handwerkzeug', 'Haspel, Vorschubgerät, Handschuhe', 'Not-Halt, Schutztür, Checkliste', 'Bedienpult, Messschieber', 'Presse, Messschieber, Regelkarte', 'Prüfprotokoll, Schichtbuch', 'Betriebsanweisung, Checkliste', 'Hauptschalter, Schloss, Sicherungsbolzen'];
export const FOLGE = [7, 0, 8, 1, 2, 3, 4, 5, 6]; // eine von mehreren richtigen Reihenfolgen
// Rückfrage, wenn Schritt a im Plan erst nach Schritt b steht
export const RUECKFRAGEN = [
  [7, 0, 'Du arbeitest an der Anlage, bevor du sie angesehen hast. Was ist, wenn etwas beschädigt ist oder jemand etwas liegen gelassen hat?'], [7, 8, 'Bevor du etwas schaltest, schaust du dir die Anlage an. Woran erkennst du sonst einen Schaden?'],
  [8, 1, 'Du greifst in die Presse, bevor sie gesichert ist. Was passiert mit deiner Hand, wenn der Stößel absinkt oder jemand einschaltet?'],
  [0, 2, 'Du willst das Band einfädeln, bevor das Coil auf der Haspel liegt. Woher kommt dann das Band?'], [1, 2, 'Durch welches Werkzeug willst du das Band führen, wenn noch keins eingebaut ist?'],
  [2, 3, 'Das Band gehört zur Einrichtung. Was soll die zweite Person kontrollieren, wenn es noch fehlt?'], [1, 3, 'Du prüfst die Schutzeinrichtungen und baust danach um. Gilt deine Prüfung dann noch?'], [2, 4, 'Dein Erststück kommt vor dem Einfädeln. Woraus soll die Presse es stanzen?'], [3, 4, 'Du lässt die Presse laufen, bevor Not-Halt und Schutztür geprüft sind. Was kann dabei passieren?'],
  [4, 5, 'Du startest die Serie ohne geprüftes Erststück. Was ist, wenn das Maß nicht stimmt?'], [5, 6, 'Du übergibst, bevor die Serie fertig ist?']];

// Rechenaufgaben mit Tipps, die Schritt für Schritt zur Lösung führen
export const RECHNEN = { hoechst: { t: 'Höchstmaß', e: 'mm', tol: .001, quelle: 'Zeichnung' }, mindest: { t: 'Mindestmaß', e: 'mm', tol: .001, quelle: 'Zeichnung' }, vorschub: { t: 'Vorschub', e: 'mm', tol: .01, bild: 'steg', quelle: 'Werkzeugkarte' }, zuschnitt: { t: 'Zuschnitt (Zusatzaufgabe)', zusatz: 1, e: 'mm', tol: .06, bild: 'winkel', quelle: 'Zeichnung' }, kraft: { t: 'Schneidkraft (Zusatzaufgabe)', zusatz: 1, e: 'kN', tol: .6, quelle: 'Werkzeugkarte' } };

export const ANSCHLAG = [
  { id: 'chaken', t: 'C-Haken', x: 'Tragfähigkeit 1000 kg. Prüfplakette bis 09/2027. Keine Risse, Kanten gepolstert.' },
  { id: 'band', t: 'Hebeband', x: 'Tragfähigkeit 1000 kg. Prüfplakette bis 05/2027. An einer Kante ist das Gewebe eingeschnitten.', w: 'Schau dir die Kante noch mal an. Das Band ist eingeschnitten und kann reißen. Leg es zum Aussortieren hin.' },
  { id: 'kette', t: 'Rundstahlkette', x: 'Tragfähigkeit 2000 kg. Prüfplakette bis 02/2027. Kein Kantenschutz dabei.', w: 'Ohne Kantenschutz liegt die Kette auf der scharfen Bandkante. Das beschädigt Kette und Coil.' }];

export const ENTDECKEN = {
  kvp: { t: 'Tafel für Verbesserungen', x: 'Hier hängen Vorschläge aus dem Team. Ein Beispiel: „Haken direkt an der Presse aufhängen, spart Wege.“ Was würdest du vorschlagen? Merk es dir für die Auswertung.' },
  hilfe: { t: 'Erste Hilfe und Feuerlöscher', x: 'Verbandkasten und Feuerlöscher müssen immer frei zugänglich sein. Auch kleine Schnitte trägst du in den Meldeblock (Verbandbuch) ein. Jeder Eintrag ist vertraulich. Der Betrieb hebt ihn fünf Jahre auf.' },
  schrott: { t: 'Schrottcontainer', x: 'Hier hinein kommt nur Stahl, zum Beispiel das Stanzgitter. Sauber getrennter Schrott wird eingeschmolzen und neu verwendet.' },
  region: { t: 'Blech und Draht aus dem Sauerland', x: 'Rund um Menden, Hemer, Iserlohn und Altena gibt es viele Metallbetriebe. Sie stanzen, biegen oder ziehen Draht. In Altena steht das Deutsche Drahtmuseum.' },
  halle2: { t: 'Halle 2: Kunststoff', x: 'Hier stehen die Spritzgießmaschinen. Du kommst in der Kapitelauswahl mit „Spritzguss“ in diese Halle.' }
};

export const WISSEN = [
  ['Vollständige Handlung', 'Informieren, planen, entscheiden, ausführen, kontrollieren, bewerten. In diesen sechs Schritten bearbeitest du jeden Auftrag.'],
  ['Presse sichern', 'Eine ausgeschaltete Presse ist noch nicht sicher. Das Schwungrad läuft nach. In den Leitungen steht noch Druck. Der Stößel kann durch sein Gewicht absinken. Deshalb: abschalten, abschließen, Restenergie beseitigen, Stößel verriegeln, prüfen.'],
  ['Vier-Augen-Prinzip', 'Wer eine Presse einrichtet, lässt die Einrichtung von einer zweiten, beauftragten Person kontrollieren.'],
  ['Folgeverbundwerkzeug', 'Mehrere Arbeitsgänge liegen in einem Werkzeug hintereinander. Bei jedem Hub rückt das Band eine Station weiter.'],
  ['Scherschneiden', 'Der Stempel staucht den Werkstoff, schert ihn an und trennt ihn durch einen Bruch. Es entsteht kein Span.'],
  ['Höchstmaß und Mindestmaß', 'Zwischen diesen beiden Grenzen ist ein Teil in Ordnung. Der Abstand zwischen ihnen heißt Toleranz.'],
  ['Nonius ablesen', 'Die ganzen Millimeter stehen links vom Nullstrich des Nonius. Der Noniusstrich, der genau auf einen Strich darüber trifft, zeigt die Zehntel.'],
  ['Mittelwert', 'Alle Messwerte addieren und durch die Anzahl der Werte teilen.'],
  ['Regelkarte', 'Hier trägst du Mittelwerte ein. Über der Warngrenze beobachtest du genauer. Ab der Eingriffsgrenze musst du nachstellen.'],
  ['Stichprobe', 'Du prüfst nicht jedes Teil, sondern in festen Abständen einige. So erkennst du früh, wenn sich etwas verändert.']];

// Begründungen zur Auswahl: [Antwort, richtig?, Rückmeldung]. Bei Hubzahl und Stichprobe hängt der richtige Grund von der Wahl ab.
const HUB_X = [['Je schneller die Presse läuft, desto genauer werden die Teile.', 0, 'Mehr Tempo macht die Teile nicht genauer. Bei zu vielen Hüben klemmen eher Teile.'], ['Die Hubzahl ist egal, die Presse stellt sich von selbst passend ein.', 0, 'Die Hubzahl stellst du am Bedienpult ein. Die Grenze steht auf der Werkzeugkarte.']];
const PROBE_X = [['Wenn das Erststück stimmt, bleiben auch alle weiteren Teile gleich.', 0, 'Das Maß wächst, wenn die Presse warm wird. Das hat dir Jupp erzählt.'], ['Durch jede Stichprobe werden die nächsten Teile von selbst genauer.', 0, 'Messen allein ändert nichts. Du erkennst nur, ob du nachstellen musst.']];
export const GRUND = {
  folge: { 0: [['Erst prüfe und sichere ich die Anlage. Danach baue ich um und fertige.', 1, 'Sicherheit kommt vor dem Umbau, und jeder Schritt braucht den davor.'], ['Die Reihenfolge ist egal, solange am Ende alle Schritte erledigt sind.', 0, 'Manche Schritte brauchen einen anderen vorher. Ohne Sichern kann dich der Stößel verletzen.'], ['Ich beginne mit den schnellen Schritten, dann bin ich früher fertig.', 0, 'Nicht die Zeit entscheidet, sondern was vorher sicher und fertig sein muss.']] },
  hub: { 40: [['Ich bleibe unter der Grenze der Werkzeugkarte und schone das Werkzeug.', 1, 'Die Serie dauert so 30 Minuten statt 20, läuft aber ruhig.'], ...HUB_X], 60: [['Das ist die höchste empfohlene Hubzahl. So bin ich schnell und sicher.', 1, 'Die Serie dauert so 20 Minuten.'], ...HUB_X] },
  probe: { 100: [['Das Maß wächst dazwischen nur um 0,025 mm. Fehler sehe ich sehr früh.', 1, 'Dafür misst du oft.'], ...PROBE_X], 200: [['Das Maß wächst dazwischen um 0,05 mm. Das liegt unter 0,1 mm.', 1, 'So bemerkst du Änderungen rechtzeitig.'], ...PROBE_X] } };
// Nachfragen von Ayla im Fachgespräch
export const FRAGEN = {
  folge: ['Was ist, wenn ein Kollege die Presse einschalten will, während du das Werkzeug einbaust?', [['Das geht nicht. Mein eigenes Schloss hängt am Hauptschalter.', 1, 'Deshalb hat jeder sein eigenes Schloss, und nur du nimmst es wieder ab.'], ['Dann rufe ich laut, damit er es merkt und wieder ausschaltet.', 0, 'Dann ist es zu spät. Das Einschalten muss vorher unmöglich sein.'], ['Das ist nicht schlimm, denn der Not-Halt ist ja gedrückt.', 0, 'Not-Halt reicht nicht. Den kann jeder entriegeln.']]],
  hub: ['Der Kunde drängelt. Kannst du die Presse auf 80 Hübe stellen?', [['Nein. Die Werkzeugkarte empfiehlt höchstens 60 Hübe pro Minute.', 1, 'Zu viele Hübe führen eher zu Teilestau. Dann verlierst du mehr Zeit, als du sparst.'], ['Ja. Wenn der Kunde drängelt, geht das Tempo immer vor.', 0, 'Termindruck ändert die Grenze des Werkzeugs nicht.'], ['Ja, aber nur, solange noch keine Störung gemeldet wird.', 0, 'Dann reagierst du erst, wenn etwas passiert ist. Halte dich an die Werkzeugkarte.']]],
  probe: ['Drei Stichproben steigen nacheinander an, liegen aber noch in den Warngrenzen. Was machst du?', [['Ich beobachte weiter und stelle nach, wenn die Warngrenze erreicht ist.', 1, 'Du achtest auf die Richtung der Punkte, nicht nur auf den letzten Wert.'], ['Ich messe nicht mehr, denn alle Teile sind bisher in Ordnung.', 0, 'Die Punkte wandern nach oben. Gerade dann musst du weiter messen.'], ['Ich halte sofort an und werfe alle bisherigen Teile weg.', 0, 'Die Teile liegen in der Toleranz. Wegwerfen wäre unnötiger Ausschuss.']]] };
// Rückblick am Ende: kein Richtig oder Falsch
export const RUECKBLICK = [
  ['Was ist mir gut gelungen?', ['Ich habe die Presse sicher umgerüstet.', 'Ich habe genau gemessen und gerechnet.', 'Ich habe Störungen ruhig gelöst.']],
  ['Was mache ich beim nächsten Mal anders?', ['Ich lese die Unterlagen vorher genauer.', 'Ich achte mehr auf jeden Sicherungsschritt.', 'Ich messe früher und stelle rechtzeitig nach.']],
  ['Wie lief die Zusammenarbeit?', ['Wir haben uns gut abgesprochen.', 'Ich habe viel von meinem Partner gelernt.', 'Wir sollten uns genauer absprechen.']]];

// Rückmeldung zu den Entscheidungen an der Planungstafel: [passt?, Erklärung]
export const FERTIGUNG = {
  hub: { 40: [1, 'Die Presse bleibt unter der Grenze von 60 Hüben. Die Serie dauert dafür 30 Minuten.'], 60: [1, 'Das ist die höchste Hubzahl, die die Werkzeugkarte empfiehlt. Die Serie dauert 20 Minuten.'], 80: [0, 'Die Werkzeugkarte empfiehlt höchstens 60 Hübe pro Minute.'] },
  probe: { 100: [1, 'In 100 Teilen ändert sich das Maß nur um etwa 0,025 mm. Du prüfst sehr genau, bist aber oft unterwegs.'], 200: [1, 'In 200 Teilen ändert sich das Maß um etwa 0,05 mm. Das bemerkst du rechtzeitig.'], 600: [0, 'In 600 Teilen ändert sich das Maß um etwa 0,15 mm. Erlaubt sind höchstens 0,1 mm zwischen zwei Stichproben.'] } };
// Angaben und Tipps, mit denen sich beide Entscheidungen herleiten lassen
export const ENTSCHEID = {
  hub: { t: 'Wie schnell soll die Presse laufen?', quelle: 'Werkzeugkarte', info: 'werkzeug', n: 'Auftrag: 1200 Teile, ein Teil pro Hub. Die Werkzeugkarte empfiehlt höchstens 60 Hübe pro Minute.', tipps: ['Vergleiche jede Hubzahl mit der Empfehlung auf der Werkzeugkarte. Welche liegt darüber?', 'Laufzeit = Stückzahl : Hübe pro Minute. Wie lange dauert die Serie bei 40, bei 60 und bei 80 Hüben?', 'Eine kurze Laufzeit nützt nichts, wenn Teile klemmen. Zwei der drei Hubzahlen passen, du musst deine Wahl nur begründen.'] },
  probe: { t: 'Wie oft ziehst du eine Stichprobe?', quelle: 'Jupp', info: 'jupp', n: 'Wird die Presse warm, wächst das Maß: in 200 Teilen um etwa 0,05 mm. Zwischen zwei Stichproben sollten es höchstens 0,1 mm sein.', tipps: ['Rechne für jeden Abstand aus, um wie viel das Maß bis zur nächsten Stichprobe wächst.', '200 Teile: 0,05 mm. 600 Teile sind dreimal so viele. Um wie viel wächst das Maß dann?', 'Vergleiche dein Ergebnis mit 0,1 mm. Zwei der drei Abstände passen, du musst deine Wahl nur begründen.'] } };

// Sichtprüfung der Anlage: Stelle, Befund. mangel = etwas, das auffallen soll
export const SICHT = {
  haspel: { t: 'Haspel', x: '' },
  vorschub: { t: 'Richtmaschine und Vorschub', x: 'Der Schutzzaun ist geschlossen und verschraubt. Auf den Rollen liegen keine Fremdteile.' },
  leitung: { t: 'Schläuche und Leitungen', x: 'Die Schläuche sind nicht geknickt oder porös. Du hörst kein Zischen.' },
  presse: { t: 'Presse und Werkzeugraum', mangel: 1, x: 'Rahmen und Schrauben sehen gut aus. Aber hinter der Schutztür liegt ein Schraubenschlüssel auf dem Pressentisch.' } };

// Suchspiel an der Haspel: Stelle -> [Ort, Befund in Ordnung, Mangel]. Drei zufällige Stellen haben einen Mangel.
export const HASPEL = {
  schraube: ['Lager', 'Die Schrauben am Lager sind vollständig.', 'Am Lager fehlt eine Schraube.'],
  riss: ['Spannsegment', 'Das Spannsegment ist glatt und ohne Risse.', 'Das Spannsegment hat einen Riss.'],
  rest: ['Unterseite des Dorns', 'Am Dorn klemmt nichts.', 'Am Dorn klemmt ein scharfkantiger Bandrest.'],
  schlauch: ['Hydraulikschlauch', 'Der Schlauch ist trocken und nicht geknickt.', 'Der Hydraulikschlauch ist undicht. Öl tropft heraus.'],
  haube: ['Abdeckung', 'Die Abdeckung ist geschlossen und verschraubt.', 'Die Abdeckung steht offen. Dahinter liegen Kabel frei.'] };
export const MANGEL = ['Du hast alle Mängel gefunden. Was machst du jetzt?', [['Haspel nicht benutzen, Mängel sofort melden und beheben lassen.', 1, 'Mit Mängeln darf die Haspel kein Coil tragen. Reparieren darf nur, wer dafür ausgebildet ist.'], ['Öl und Bandreste selbst entfernen und dann gleich anfangen.', 0, 'Damit ist die Ursache nicht behoben. Und beim Greifen kannst du dich schneiden.'], ['Erst den Auftrag fertig machen, danach die Mängel melden.', 0, 'Ein Coil wiegt mehrere hundert Kilogramm. Hält die Haspel nicht, wird es lebensgefährlich.']]];
export const EINSETZEN = ['', [['Mit dem Stapler auf die Konsolen, und Marek beaufsichtigt mich.', 1, 'Der Stapler hebt hoch genug. In der Ausbildung fährst du nur unter Aufsicht.'], ['Jupp und ich heben es zu zweit vom Wagen auf den Pressentisch.', 0, 'So ein Gewicht kann niemand heben. Dabei quetschst du dir Hände und Füße.'], ['Ich hole den Handhubwagen und fahre es damit an die Presse.', 0, 'Ein Handhubwagen hebt nur etwa 20 cm. Bis zum Pressentisch reicht das nicht.']]];

// Setzt alle Zahlen für einen der Aufträge ein. Aufruf vor jeder Schicht.
export function setzeAuftrag(i) { const w = WERKE[i] || WERKE[0], f = (x, k) => (k == null ? String(+x.toFixed(3)) : x.toFixed(k)).replace('.', ','), A = AUFTRAG, V = 'FV-' + w.nr, H = 'HW-' + w.n;
  Object.assign(A, { i, nr: 'FA 26-' + w.nr, teil: 'Haltewinkel ' + H, kurz: H, wkz: V, gew: w.gew, werkstoff: w.st, dicke: f(w.t, 1), band: `${f(w.t, 1)} × ${w.band} mm`, nenn: w.n, tol: w.tol, breite: w.b, t: w.t, ug: +(w.n - w.tol).toFixed(2), og: +(w.n + w.tol).toFixed(2), ein: w.tol < .35 ? .2 : .27, warn: w.tol < .35 ? .13 : .17, vor: w.b + w.s, zuviel: w.zuviel, luft: w.luft, platz: w.platz });
  const kg = Math.round(5.87 * w.band), duenn = w.t - .5; A.coilKg = kg; COILS[0].z = [w.st, `${f(duenn, 1)} × ${w.band} mm`, `${Math.round(kg * duenn / w.t)} kg`, 'Charge 773' + w.n]; COILS[1].z = [w.st, A.band, kg + ' kg', 'Charge 774' + w.n]; COILS[2].z = ['S355MC', A.band, kg + ' kg', 'Charge 769' + w.n];
  const I = INFOS; Object.assign(I.auftrag, { x: `<dl><dt>Auftrag</dt><dd>${A.nr}</dd><dt>Teil</dt><dd>${A.teil}</dd><dt>Menge</dt><dd>1200 Stück</dd><dt>Werkstoff</dt><dd>${w.st} (Kaltband)</dd><dt>Band</dt><dd>${A.band}</dd><dt>Werkzeug</dt><dd>${V}</dd><dt>Linie</dt><dd>3</dd></dl>`, n: `${A.nr}: 1200 ${A.teil} aus ${w.st}, Band ${A.band}, Werkzeug ${V}, Linie 3.` });
  Object.assign(I.zeichnung, { t: 'Zeichnung ' + H, x: `<p>Beide Schenkel sind außen ${w.n} ± ${f(w.tol)} mm lang. Das Teil ist ${w.b} mm breit. Das Blech ist ${f(w.t)} mm dick. Der Biegeradius innen ist ${f(w.r)} mm.</p>`, n: `Schenkel ${w.n} ± ${f(w.tol)} mm, Breite ${w.b} mm, Blech ${f(w.t)} mm, Innenradius ${f(w.r)} mm.` });
  Object.assign(I.werkzeug, { t: 'Werkzeugkarte ' + V, x: `<p>Das Folgeverbundwerkzeug hat vier Stationen: lochen, freischneiden, biegen, abtrennen. Bei jedem Hub rückt das Band ein Teil weiter.</p><dl><dt>Teilebreite</dt><dd>${w.b} mm</dd><dt>Steg zwischen zwei Teilen</dt><dd>${w.s} mm</dd><dt>Schnittlinie gesamt</dt><dd>${w.sl} mm</dd><dt>Hubzahl</dt><dd>höchstens 60 pro Minute empfohlen</dd><dt>Gewicht</dt><dd>${w.gew} kg, nur mit Stapler oder Kran bewegen</dd></dl><p>Vor dem Einbau: Tisch von Spänen befreien. Nach dem Einsetzen: mit dem Drehmomentschlüssel spannen.</p>`, n: `Werkzeug ${V}: Teilebreite ${w.b} mm, Steg ${w.s} mm, Schnittlinie ${w.sl} mm. Höchstens 60 Hübe pro Minute. Gewicht ${w.gew} kg. Tisch vorher abfegen, dann einsetzen und spannen.` });
  const R = RECHNEN, g = w.n - w.t - w.r, rm = w.r + w.t / 2, bo = Math.PI / 2 * rm, kn = w.sl * w.t * w.tau / 1000; Object.assign(R.hoechst, { l: A.og, f: 'Wie lang darf ein Schenkel höchstens sein?', tipps: ['Suche in der Zeichnung das Maß für den Schenkel. Was steht hinter dem ±-Zeichen?', `Die erste Zahl ist das Nennmaß: ${w.n} mm. Die Zahl hinter ± ist die erlaubte Abweichung: ${f(w.tol)} mm.`, 'Höchstmaß = Nennmaß + erlaubte Abweichung.', `Rechne ${w.n} mm + ${f(w.tol)} mm.`] });
  Object.assign(R.mindest, { l: A.ug, f: 'Wie lang muss ein Schenkel mindestens sein?', tipps: ['Du brauchst dieselben zwei Zahlen wie beim Höchstmaß.', 'Mindestmaß = Nennmaß − erlaubte Abweichung.', `Rechne ${w.n} mm − ${f(w.tol)} mm.`] });
  Object.assign(R.vorschub, { l: A.vor, f: 'Wie weit muss das Band bei jedem Hub weiterrücken?', tipps: ['Stell dir das Band vor: ein Teil, ein schmaler Steg, das nächste Teil. Wie weit ist es vom Anfang des einen Teils bis zum Anfang des nächsten?', 'Du brauchst zwei Angaben aus der Werkzeugkarte: Teilebreite und Steg.', 'Vorschub = Teilebreite + Steg.', `Rechne ${w.b} mm + ${w.s} mm.`] });
  Object.assign(R.zuschnitt, { l: Math.round((2 * g + bo) * 10) / 10, f: `Die Presse stanzt ein flaches Stück Blech aus. Dann biegt sie es zum Winkel. Wie lang ist das flache Stück? Runde auf eine Nachkommastelle. Prüfe danach: Passt es quer auf das ${w.band} mm breite Band?`, tipps: ['Zerlege den Winkel in drei Stücke: gerades Stück, Bogen, gerades Stück.', `Ein Schenkel ist außen ${w.n} mm lang. Zieh die Blechdicke und den Innenradius ab: ${w.n} − ${f(w.t)} − ${f(w.r)} = ${f(g)} mm. So lang ist ein gerades Stück.`, `In der Mitte des Blechs hat der Bogen den Radius ${f(rm)} mm. Der Bogen ist ein Viertelkreis: Länge = 2 · π · ${f(rm)} mm : 4.`, `Der Bogen ist rund ${f(bo, 1)} mm lang.`, `Addiere die drei Stücke: ${f(g)} mm + ${f(bo, 1)} mm + ${f(g)} mm.`] });
  Object.assign(R.kraft, { l: Math.round(kn), f: `Welche Kraft braucht das Werkzeug zum Schneiden? Die Scherfestigkeit von ${w.st} beträgt hier ${w.tau} N/mm². Antworte in kN und runde auf ganze Zahlen.`, tipps: ['Eine lange Schnittlinie, ein dickes Blech und ein fester Werkstoff brauchen viel Kraft.', 'Schneidkraft = Schnittlinie · Blechdicke · Scherfestigkeit.', `Rechne ${w.sl} mm · ${f(w.t)} mm · ${w.tau} N/mm². Das Ergebnis hat die Einheit N.`, '1000 N sind 1 kN. Teile dein Ergebnis durch 1000.'] });
  EINSETZEN[0] = `Das Werkzeug wiegt ${w.gew} kg. Der Pressentisch ist etwa einen Meter hoch. Wie kommt es dorthin?`; return A; }
setzeAuftrag(0);
