# Frühschicht in Menden

3D-Lernspiel für Maschinen- und Anlagenführer, erstes Ausbildungsjahr. Läuft im Browser, ohne Anmeldung.

**Version 4.7.0**

## Spielen

https://scholldav-sketch.github.io/Hoennewerk/

Die Adresse funktioniert, sobald GitHub Pages eingeschaltet ist: **Settings > Pages**, Quelle **Deploy from a branch**, Branch `main`, Ordner `/ (root)`, dann **Save**.

Ein Doppelklick auf `index.html` genügt nicht. Das Spiel braucht eine Webadresse.

## Kapitel

- **Lehrwerkstatt**: Lernfeld 1 der Industriemechaniker, Fertigen von Bauelementen mit handgeführten Werkzeugen
- **Bohren**: zwei Durchgangslöcher an der Säulenbohrmaschine, von der Drehzahl bis zum Lochabstand
- **Spritzguss**: Spritzgießmaschine einrichten, Fehler an den ersten Teilen erkennen und beheben
- **Frühschicht im Stanzwerk**: Presse rüsten und eine Serie fertigen, allein oder zu zweit, dazu Arcade
- Geplant: Pneumatik

Jedes Kapitel hat einen eigenen Kreis der vollständigen Handlung und einen eigenen Spielstand.

## Anpassen

- Aufgaben, Tipps, Werte und Notizen: `js/inhalte.js`
- Lehrwerkstatt: Texte und Aufgaben `js/werkinhalt.js`, Ablauf `js/werkstatt.js`, Raum `js/werkraum.js`
- Bohren: Texte `js/bohrinhalt.js`, Ablauf `js/bohren.js`, Maschine `js/bohrmaschine.js`. Gemeinsame Technik neuer Kapitel: `js/kern.js`
- Spritzguss: Texte `js/spritzinhalt.js`, Ablauf `js/spritzguss.js`, Halle 2 `js/spritzhalle.js`, Maschine `js/spritzmaschine.js`
- Fachwörter mit Bild: `js/glossar.js`
- Werkhof und Landschaft: `js/hof.js`, freies Spiel: `js/arcade.js`, Stimmen: `js/stimme.js`, Fahrzeuge: `js/fahrzeuge.js`
- Arcade für den Unterricht ausblenden: `?arcade=0` an die Adresse hängen
- Sechs Aufträge mit eigenen Maßen (`WERKE` in `js/inhalte.js`). Für alle denselben: `?auftrag=1` bis `?auftrag=6` an die Adresse hängen
- Der Knopf „Überspringen“ ist hier ausgeschaltet. Er lässt sich im Spiel unter Einstellungen mit „Testmodus einschalten“ aktivieren.

## Für Lehrkräfte

https://scholldav-sketch.github.io/Hoennewerk/auswertung.html

Lernende geben am Ende einen Ergebnis-Code ohne Namen ab. Die Seite zeigt daraus, bei welchen Themen die Klasse Fehler gemacht hat. Die Codes bleiben im Browser.

## Daten

Der Spielstand bleibt im Browser des jeweiligen Geräts. Im Modus „Zwei Spieler“ werden nur Codes vorgelesen, die Geräte sind nicht verbunden. Der Anbieter der Webadresse verarbeitet beim Aufruf technische Daten wie die IP-Adresse.

## Versionen

Die Nummer steht auf der Startseite, in den Einstellungen und im Lernprotokoll. Sie wird in `js/inhalte.js` (`VERSION`) gepflegt.

- **4.7.0** (29.12.2026): Schnittbild beim Spritzen: Weg des Kunststoffs vom Trichter bis ins Werkzeug, im Takt der Maschine. Messaufgaben verraten die Lösung nicht mehr (Ablesewerte dichter beieinander, zweite Frage ohne Messwert)
- **4.6.4** (29.12.2026): Jupp im Blaumann, ohne Werkzeuggürtel und Visier; Spielerinnen ohne Sprechfunkgerät; Kühlschläuche am Spritzgießwerkzeug angeschlossen; Werkzeugstahl überarbeitet
- **4.6.3** (29.12.2026): Auswahlfragen beim Spritzguss und Bohren verraten die Lösung nicht mehr vorab
- **4.6.2** (29.12.2026): Zeichnung der Abdeckkappe berichtigt (Anguss, Teile je Schuss, Umriss im Schnitt), Zeichnung und Tabellenbuch bei allen Rechenaufgaben erreichbar
- **4.6.1** (29.12.2026): Impressum mit Hinweis auf die Erstellung mit KI
- **4.6.0** (29.12.2026): Bohren mit Sichtprüfung der Bohrmaschine: neuer Schritt im Arbeitsplan, vier Prüfstellen mit wechselndem Mangel, Kabel mit Steckdose und Riemenkasten mit Keilriemen an der Maschine
- **4.5.0** (29.12.2026): Spritzguss beginnt mit der Sichtprüfung der Anlage: neuer erster Schritt im Arbeitsplan, vier Prüfstellen an der Maschine mit wechselndem Mangel, Funktionsprüfung am Not-Halt
- **4.4.0** (29.12.2026): Spritzguss spielt jetzt in Halle 2, einer eigenen Industriehalle mit drei Maschinen, Silos, Materiallager und Werkzeugregal. Gehörschutz gehört dort zur Schutzausrüstung
- **4.3.0** (28.12.2026): Neues Kapitel „Spritzguss“ mit eigenem Raum, Spritzgießmaschine, Fehlerkatalog und eigenem Kreis der vollständigen Handlung, Auswertung für alle vier Kapitel, neue Fachwörter mit Bild
- **4.2.0** (28.12.2026): Neues Kapitel „Bohren“ an der Säulenbohrmaschine mit eigenem Kreis der vollständigen Handlung, neue Bohrmaschine, Auswertung für alle drei Kapitel, Schutzbrille und Gehörschutz für alle in der Halle, realistischere Hupen
- **4.1.1** (28.12.2026): Jupps Schutzbrille mit Scheibe, Rahmen und Bügeln
- **4.1.0** (28.12.2026): Arbeitsplan als Liste mit drei Spalten in Halle und Lehrwerkstatt, Werkzeugkunde als Informationsquelle, Anleitung mit Skizze und Legende beim Anreißen, klares Ziel beim Feilen, Höchstmaß und Mindestmaß getrennt, Jupp in der Lehrwerkstatt ohne Helm
- **4.0.0** (28.12.2026): Kapitelauswahl nach der Figur, neues Kapitel „Lehrwerkstatt“ (Winkel von Hand anreißen, sägen, feilen, entgraten, biegen, prüfen), Auswertung für beide Kapitel
- **3.3.0** (27.12.2026): Verwaltungsgebäude mit eingerichteten Räumen hinter durchsichtigen Fenstern und Türen, Toiletten weiter rechts
- **3.2.0** (27.12.2026): Pausenecke mit Snack- und Getränkeautomat, begehbare Toiletten, neue Fenster und Eingang am Verwaltungsgebäude, neuer Hydrant, Magnetwand mit Arbeitsplan, Meldeblock (Verbandbuch)
- **3.1.0** (27.12.2026): Feuerlöscher, Verbandkasten und Verbandbuch, neue Ölstation mit Behältern für Lappen, Kranhaken hängt bereit, Schilder mit Pfosten
- **3.0.1** (27.12.2026): Schwebende Gegenstände in Halle und Hof haben jetzt Ständer, Halter oder Bodenkontakt, neuer Hubwagen
- **3.0.0** (27.12.2026): Sechs wechselnde Aufträge, Vorlesen von Aufgaben, Tipps und Rückmeldungen, kürzere Sätze, Ergebnis-Code und Auswertung für Lehrkräfte
- **2.3.0** (27.12.2026): Stapler, Hubwagen, Bulli, Autos und Lkw neu modelliert, Räder drehen und lenken
- **2.2.0** (27.12.2026): Vier Spielfiguren zur Auswahl (Lena, Mia, Ben, Deniz), sie sitzen beim Fahren selbst auf dem Stapler
- **2.1.1** (27.12.2026): Jupp klingt natürlicher, ohne Toneffekt
- **2.1.0** (27.12.2026): Neue, fest eingebaute Stimmen für Ayla, Marek und Jupp (`assets/ton`, mit KI erzeugt)
- **2.0.0** (27.12.2026): Neuer Werkhof mit Landschaft, Arcade-Modus, Stimmen für Ayla, Marek und Jupp, genormte Sicherheitszeichen (ISO 7010)
- **1.8.2** (27.12.2026): Marek sitzt selbst auf dem Stapler, der Azubi trägt einen blauen Helm
- **1.8.1** (26.12.2026): Teile liegen auf dem Band, Warnaufsteller richtig herum, Erststück in der Box sichtbar
- **1.8.0** (26.12.2026): Der Azubi fährt den Stapler selbst, unter Aufsicht
- **1.7.1** (26.12.2026): Werkzeugeinbau mit Schrittliste, Jupp und Bedienpult nennen den nächsten Schritt
- **1.7.0** (26.12.2026): Suchspiel an der Haspel, Werkzeugeinbau mit dem Stapler und Einweisen
- **1.6.0** (26.12.2026): Begründungen und Rückblick zum Auswählen statt Schreiben, Nachfragen von Ayla mit Rückmeldung
- **1.5.2** (26.12.2026): Die Planungstafel zeigt, was am Arbeitsplan noch fehlt
- **1.5.1** (26.12.2026): Angaben, Tipps und Taschenrechner bei Hubzahl und Stichprobe
- **1.5.0** (26.12.2026): Das Spiel lädt neue Versionen selbst (`version.json`)
- **1.4.0** (26.12.2026): Zahlen werden mit „Prüfen“ kontrolliert, Rückmeldung zu jeder Aufgabe
- **1.3.0** (26.12.2026): Sichtprüfung und Sichern der Presse vor dem Werkzeugeinbau, Kontrolle durch eine zweite Person, Logo, Versionsnummer

Lizenzen: `lizenzen.txt`. Das Spiel ersetzt keine Unterweisung im Betrieb.
