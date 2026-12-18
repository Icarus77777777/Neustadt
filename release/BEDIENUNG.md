# Neustadt · Bedienung

## Neu in Version 2

**Stammbezirk** bietet einen direkten Einstieg in den Norden. Wähle die Plattenbausiedlung und zwei Stopps. Die Tour beginnt am Kastanienring. Wähle vorher ein Speicherprofil. Die Karriere führt ab dem dritten Arbeitstag in den Norden. Für die spätere Tourwahl steigt das Limit bei 120 EP von 25 auf 40 Stopps.

| Taste | Einsatz |
|---|---|
| 1 | Handscanner öffnen. Zum eigentlichen Scan die linke Umschalttaste verwenden. |
| 2 | Im Stand im oder direkt am Transporter die Fahrzeugfunktionen öffnen. Heck links und rechts sind einzeln bedienbar. Für die Ladebrücke beide öffnen. F am Heck öffnet bei der Beladung beide auf einmal. |
| 3 | Am Band mit einem Paket in der Hand ein zweites auflegen oder zurücklegen. Zusammen höchstens 14 kg, mit Handschuhen 22 kg. |
| 4 | Am Spind die Jacke wechseln, am Automaten fünf Minuten Kaffeepause machen oder bei der Schadensannahme Ware aufs Band zurückgeben. |
| 5 | Bei Frost zu Fuß vor der Motorhaube die Scheibe freikratzen. |
| Tab | Tour planen und beim Beladen für das gehaltene Paket einen Regalplatz wählen. |
| X / F | Blick zum Ziel ausrichten und die angezeigte Aktion ausführen. |

Klingele am Ziel. In Mehrfamilienhäusern gehst du zum Aufzug, bei Ausfall rechts zur Treppe. Im Büro führt der Lieferanteneingang zum Empfang. Folge nach der Übergabe dem Hinweis zur Straße. Trage bei Abwesenheit auf der Karte den tatsächlich vereinbarten Abholort ein.

Für die optionale Heimfahrt vor Kastanienring 2 vollständig anhalten und mit **F** aussteigen. In der Wohnung nacheinander umziehen, essen und schlafen. Bei niedriger Bildrate die Auflösung reduzieren und Echtzeitschatten ausschalten.

## Start

Das entpackte Verzeichnis ist die fertige, statische Webanwendung. Die Datei `index.html` muss zusammen mit den JavaScript-Modulen, `style.css` und dem lokalen Three.js im gleichen Ordner bleiben. Ein aktueller Desktopbrowser mit WebGL 2, Tastatur und Maus wird benötigt.

Für GitHub Pages den gesamten Inhalt des ZIP in das gewünschte Veröffentlichungsverzeichnis übernehmen. Es ist kein Build nötig. Bei einem Projekt-Unterpfad wie `/Neustadt/` wird die Startseite direkt dort geladen. Ein Doppelklick auf eine Datei kann wegen der ES-Module scheitern. Ein HTTP-Test ist im entpackten Ordner mit `python3 -m http.server 8080` und `http://localhost:8080/` möglich. [Neustadt 2 online spielen](https://icarus77777777.github.io/Neustadt/).

## Erste Schicht

1. **Karriere → Neue Schicht** startet die kurze Tour zum Lindenweg. Den ausgeschilderten Personaleingang am Zebrastreifen nehmen. Mit **X** zum aktuellen Ziel schauen. An der Stechuhr mit **F** einstempeln. Am Tresen Scanner und Schlüssel nehmen und die Tour übernehmen.
2. An der Innenseite von Tor **02** den grünen Taster bedienen. Zum Ende des Förderbands gehen. Bei mehreren Sendungen die letzte zuerst nehmen. Am Heck die Türen öffnen und die Sendung einräumen. Bei geöffnetem und ungesichertem Heck kann man über die Ladebrücke in den Wagen gehen. Zum Sichern und Schließen hinter den Wagen treten.
3. Links am Wagen zur Fahrertür gehen und einsteigen. Auf **START** schauen und klicken. Für **Gurt** und **(P)** nach rechts unten zwischen die Sitze blicken. Gurt anlegen, Bremse lösen, mit **X** wieder vorausschauen. Der Hinweis unten nennt die jeweils mögliche Aktion.
4. Über die Ausfahrt zur Werftallee fahren. Geradeaus liegt der Lindenweg. Das erste Ziel ist die **12** bei **M. Sommer**. Zur Umfahrung rechts in die Werftallee, links in den Hafenweg, links ins Rathausufer und links zurück in den Lindenweg fahren. Im Modus **Neustadt 01** lässt sich während der Ladephase im Tablet „Umleitung einrichten“ wählen.
5. An der Adresse nahe am Zielpunkt anhalten, die Handbremse anziehen und aussteigen. Am Heck aufschließen, Paket holen, Scanner öffnen und Etikett anklicken. Zum Klingelschild gehen und die Übergabe abschließen. Beim Bergweg 9 nach der Benachrichtigung das Paket wieder einladen, sichern und zur Packstation am Postplatz bringen.
6. Über **Einfahrt** zum Depot zurückkehren, im Hof vor Tor 02 querstellen und mit der Fahrzeugfront zur Ausfahrt ausrichten. Im Stand den Rückwärtsgang einlegen. Mit **S** langsam mittig zwischen die Linien setzen. Beim Wechsel zum Hinweis „Handbremse anziehen“ anhalten. Falls nötig Retouren und Nachnahme am roten Tresen abgeben. Scanner und Schlüssel zurückgeben und ausstempeln. „Nächster Arbeitstag“ setzt die Karriere fort.

## Maus und Tasten

Die Standardbelegung kann unter **Steuerung & Optionen** geändert werden. Dort stehen Sichtfeld, Empfindlichkeit, Lautstärke, Kopfbewegung beim Gehen, hoher Kontrast, große Scanneranzeige, Zielmarkierungen, freier Zeiger, Auflösung und FPS-Anzeige zur Verfügung.

Bei gefangener Maus zielt die Bildschirmmitte. Bei freiem Zeiger mit der rechten Maustaste ziehen und direkt auf den Schalter klicken. Der gelbe Rahmen und die Aktionszeile zeigen das gewählte Element. Der Blick nach unten ist für mehrere Schalter nötig.

| Eingabe | Funktion |
| --- | --- |
| W A S D | Gehen oder fahren und lenken |
| Maus oder Pfeiltasten | Blick bewegen |
| X | Zu Fuß zum Ziel schauen, im Fahrzeug nach vorn |
| F | Angezeigte Aktion, im Stand Motor abstellen und aussteigen |
| T | Fahrertür, am Fahrzeug ein- oder aussteigen |
| Leertaste / C | Sprinten / ducken |
| Umschalt links / Linksklick | Scanner öffnen / scannen, fotografieren oder Unterschrift einholen |
| R / G | Karton drehen / ablegen oder falsches Paket zurücklegen |
| O / P | Falsches Paket als Prüffall greifen / Scanner am Fahrerhaus laden |
| Z | An der gelben Energiesäule neben Tor 02 tanken oder laden, wenn der Wagen steht und der Motor aus ist |
| Tab | Tablet mit Tour, Reihenfolge, Notizen und Nachweisen |
| Esc | Pause, Fortsetzen, Optionen, Bergung und Sicherungsexport |
| I / U / B | Zündung, Gurt und Handbremse |
| Q / E / J | Links, rechts und Warnblinker |
| H halten | Hupen, alternativ die Lenkradnabe gedrückt halten |
| L / K / V | Abblendlicht, Innenlicht und Scheibenwischer |
| Y | Sonnenblende oben am Fenster |
| R / M | Im Stand Fahrtrichtung wechseln / Kamera zur Kontrolle einblenden |
| S / W | Bremsen, bei erneutem Drücken im Stand zurücksetzen / vorwärts und Navi |
| N oder Klick auf das Navi | Im Stand Karte, Stoppliste, Route und Zoom |

An der Fahrertür mit **L** oder **R** auf dem Spiegelbedienfeld die Seite wählen, dann mit **−** und **+** den Winkel ändern. Diese vier Flächen werden per Maus bedient. Der Zoom im Kartenmenü verändert die Ansicht auf dem Armaturenbrett. Ein Stopp in der Liste markiert den Ort. Die Zustellfolge wird während der Ladephase im Tablet geändert. Die Energiereserve steht neben dem Gang als Prozentwert.

## Beladen und unterwegs sein

- Öffne nach der Tourübernahme mit **Tab** die Planung. Bei geschlossenen Hecktüren, freier Hand und leerem Regal kannst du den Standardtransporter (850 kg), den Elektrotransporter (740 kg) oder den Koffertransporter (1.150 kg) wählen. Den Tank- oder Akkustand siehst du im Fahrerdisplay.
- Sortiere nach Bezirk oder lass dir eine Route vorschlagen. Ziehe eine Zeile auf die gewünschte Position oder fokussiere sie und drücke **Alt + ↑/↓**. Die Zeitangaben berücksichtigen die Weglänge und eine geschätzte Bearbeitungszeit. Express hat beim Vorschlag Vorrang. Geladen wird in umgekehrter Reihenfolge.
- Schiebe die Rollcontainer, indem du mit freien Händen mittig gegen die kurze Seite läufst. Die Bodenlinien markieren die Fahrspur. Für die eigene Tour nimmst du die Pakete am Band.
- Halte das Etikett zur Kamera. Bei einem abgewandten Barcode mit **R** weiterdrehen. Erst die lesbare Seite lässt sich scannen. Für Foto oder Unterschrift die Aktionszeile beachten.
- Mit aktiven Zielmarkierungen zeigt **X** auf kurzen Fußwegen auch Zwischenziele um Hindernisse. An der Gartenstraße öffnet sich das Tor beim Näherkommen. Bei längeren Entfernungen hilft die Karte im Fahrzeug.
- Auf schwächeren Geräten unter **Steuerung & Optionen** die reduzierte Auflösung ausprobieren. Die Kopfbewegung steht anfangs auf null und lässt sich stufenweise einschalten.

## Spielstände

Der Browser speichert pro Modus und Webadresse. Vor der Übernahme eines Spielstands aus der früheren Stadt wird eine Kopie unter `NS1:<Modus>.vorStadt` gespeichert. Der Wagen kommt auf einen gültigen Stellplatz, die laufende Aufgabe und die Ladung bleiben erhalten. Bei einem Wechsel zu einer anderen Webadresse vorher im Pausenmenü „Stand exportieren“ wählen und danach im Hauptmenü „Sicherung laden“. Die ZIP enthält keine persönlichen Spielstände.

Der lesbare Quellcode ist die Spielversion. `game.js` startet das Spiel, `streets.js` enthält das Netz, `town.js`, `depot.js` und `world.js` bauen die Spielwelt auf. `navigation.js`, `traffic.js`, `cockpit.js` und `vehicle.js` steuern die Fahrt. Die Lizenz der mitgelieferten Three.js-Version liegt in `THREE-LICENSE.txt`.
