# Neustadt 2 · Prüfergebnisse

[Galerie mit 15 neuen Browserbildern](Bilder/index.html) · [Spielanleitung](release/BEDIENUNG.md)

## Spielablauf

- Firefox und Chromium haben die Acht-Paket-Tour Neustadt 01 mit 109 Euro und die Nordtour am Kastanienring bis Tag 2 abgeschlossen. Die Nordtour umfasst Stapeln, Platzwahl, Neuladen, zwei Wohnhäuser mit Aufzug bzw. Treppe, Unterschriften, Rückfahrt, Andocken, Privatfahrt und Wohnung.
- Die langen Prüfungen steuern die Zeit im Browser und lassen im Modus ?quick viele Zwischenbilder aus. Die kurze Karriereschicht lief auch mit laufender Bildausgabe. Die langen Prüfungen eignen sich deshalb zur Kontrolle der Abläufe, für die Grafik dienen eigene Messungen und Bilder.
- Chromium prüfte mit vorbereiteten Spielständen den Lieferanteneingang, Empfang, das Ablehnen eines falschen Abholorts und die richtige Benachrichtigung. Firefox prüfte die Hauptschalter im Cockpit, Navigation, Aussteigen und Wetter. Das ist keine Abnahme jedes möglichen Spielszenarios.
- Der Logiktest umfasst 320 Streckenprüfungen, 66 Tourkonfigurationen mit je 40 Aufträgen, 540 Fahrzeugpositionen am Kreisverkehr, Spielstände und Abrechnung. Eine komplette 40er-Schicht wurde nicht durchgespielt.

## Separate Hecktüren

Chromium öffnete links, lud den Stand neu und prüfte den fortbestehenden Türzustand. Beim Versuch, gleichzeitig die Schiebetür zu öffnen, blieb das Heck unverändert. Anschließend wurden rechts geöffnet und beide Seiten einzeln geschlossen. Der Logiktest prüft fünf Ausgangslagen mit ungesicherter Ladung. Auch nach seitlichem Zugang muss vor dem Einsteigen das Regal gesichert werden.

## Leistung

Softwaregrafik bei 1280 × 720, jeweils rund fünf Sekunden am Hof und auf der Fahrt mit Spiegeln. Firefox erreichte 23,5 und 19,8 Bilder pro Sekunde, mit reduzierter Auflösung 58 und 39,4. Chromium erreichte bei reduzierter Auflösung vor der letzten Sichtweitenänderung nur 16,6 und 6,4. Diese Messungen entstanden während der Entwicklung ohne optionale Echtzeitschatten. Die Bildrate hängt stark von der Grafikbeschleunigung ab.

## Grenzen dieser Ausgabe

Fahrzeuge folgen festen Strecken. Überholen und Stau sind nicht dynamisch simuliert. Fassaden und Innenräume wiederholen sich. Etagen wechseln ohne durchgehende Kabinenfahrt. Die Transporter teilen das Cockpit. Wetter, Gespräche, Privatleben und Karriere sind vereinfacht. Eine Begleitung durch Auszubildende, individuelle Innenräume für alle Gebäude und eine vollständige Fahrwerkssimulation fehlen.

## Prüfungen wiederholen

Im entpackten Ordner mit Node.js den Befehl `node Pruefung/logic.mjs` ausführen. Für Browserläufe zusätzlich Playwright und passende Browser installieren. Das Spiel über HTTP starten und die Startadresse als Umgebungsvariable URL setzen. Für Chromium die ausführbare Datei über CHROMIUM angeben. Für Firefox ist eine grafische Sitzung nötig. Die Skripte nord.cjs und gesamt.cjs prüfen Schichten, stadt.cjs verwendet Chromium für einzelne Situationen. Die Anwendung selbst braucht diese Werkzeuge nicht.

---

## Archiv der früheren Veröffentlichung

# Neustadt · Prüfbericht

Die Grundlage war die bestehende Three.js-Fassung aus Commit `ee11472`. Der spielbare Quellcode liegt direkt neben der Startseite. Die Tests liefen über HTTP in isolierten Browserprofilen mit Playwright und WebGL 2. Die Hauptprüfung nutzte Firefox mit Softwaregrafik auf einem virtuellen Linux-Bildschirm. Eine kurze Karriereschicht lief zusätzlich in Chromium. Sie haben keine bestehenden Nutzerprofile verändert.

[Vergleichsbilder öffnen](Bilder/index.html) · [Bedienung](release/BEDIENUNG.md)

## 1 · Beschriftungen und Wohnhäuser

**Bestanden.** In der alten Version erzeugte der Häusergenerator je Lieferadresse ein Schild aus der Gebietsspalte. Beide Adressen am Lindenweg trugen deshalb dasselbe Gebietsschild. Es war keine versehentlich überschriebene Textur aller Häuser. Die neue Fassung verwendet getrennte Hausnummern, Klingelschilder und Beschriftungen an Kreuzungen. Der Bezirksname bleibt auf der Karte erhalten.

Der Browser hat 160 beschriftete Objekte der geladenen Szene durchlaufen. Kein Schild enthielt „Neubaugebiet“. Die sieben Liefergebäude hatten sieben getrennte Nummernmaterialien mit 12, 12a, 7, 18, 3, 14 und 9. Die Geometrie ist für alle Spieltage dieselbe. Aus Spielerhöhe wurden Lindenweg, Marktstraße, Parkring, Hafenweg und Bergweg kontrolliert. Am Parkring verdeckte ein Fensterbrett einen Teil der Nummer. Die Fensterachsen sind korrigiert, der Aufzugshinweis sitzt über dem Eingang. Das Zielzeichen verdeckt die Stechuhr nicht mehr.

## 2 · Straßennetz

**Bestanden.** Die Netzprüfung verfolgte 32 Wege über gerichtete Verbindungen. Geprüft wurden alle sieben Hausstopps und die Packstation hin und zurück, jeweils mit freiem und mit gesperrtem Direktweg. Der Test kontrolliert zusätzlich die Fahrzeugfläche in Meterabständen auf den geraden Abschnitten. Alle acht Fußwege vom geparkten Fahrzeug zum Zugang wurden im Browser mit der Kollisionsprüfung abgetastet.

Die Standardfahrt ging direkt von der Ausfahrt zum Lindenweg 12. Bei eingeschalteter Baustelle führte eine zweite Fahrt über Werftallee, Hafenweg und Rathausufer von Norden an dieselbe Adresse. Die Rückfahrt der normalen Schicht führte über die westliche Schleife zur Einfahrt. Der Packstationsfall nutzte den Nordwall. Die Karte ist in `Bilder/neuKarte.jpg` zu sehen. Nicht jede mögliche Kurvenkombination wurde abgefahren.

## 3 · Betriebshof

**Bestanden.** Vom Start am Mitarbeiterweg über Stechuhr, Scanner, Schlüssel und Tourübernahme zum Taster an Tor 02. Der Rollcontainer ließ sich verschieben. Danach wurde der störende Griff tiefer gesetzt und die bessere Sicht im Browser geprüft. Anschließend Paket am Band geholt, Heck geöffnet, eingeladen, Regal gesichert, Türen geschlossen und über die Fahrertür eingestiegen. In der langen Tour wurde auch der Mittelgang des beladenen Wagens zu Fuß betreten und wieder verlassen. Nach Rückkehr über die Einfahrt wurde im Stand der Rückwärtsgang gewählt und mit aktiver Rückfahrkamera an Tor 02 rangiert. Die Teststeuerung nutzte Positionsdaten und Tasteneingaben. Eine rein visuelle Einparkprüfung eines Menschen ist damit nicht abgedeckt.

## 4 · Fahrersitz

**Bestanden für Eingaben und Zustandswechsel.** Im echten Firefox-Fenster wurden alle 17 Bedienflächen mit gefangener Maus und anschließend mit freiem Zeiger anvisiert und angeklickt. Der Test verglich den tatsächlich getroffenen Schalter mit dem Ziel, prüfte die Änderungen am Fahrzeug und schaltete die belegten Funktionen per Taste zurück. Geprüft wurden Zündung, Gurt, Hebel, Hupe beim Halten und Loslassen, beide Blinker, Warnblinker, Licht, Innenlicht, Wischer, Blende, Gang, beide Spiegelseiten samt Winkel und Navi. Die Stoppliste, Auswahl, Neuberechnung, Zoom, Wiederaufnahme und F zum Aussteigen wurden bedient. Während der Fahrt wurden Motorabschaltung und Gangwechsel abgewiesen. Die vier äußeren Warnleuchten wechselten synchron.

**Sichtkontrolle bestanden.** Das frühere Armaturenbrett zeigte Streifen durch überlagerte Flächen. Nach dem Umbau wurde das Lenkrad abgesenkt, damit Instrumente lesbar bleiben. Die Kontrollbilder zeigen Geschwindigkeit, Energiereserve, Warnpfeile, Licht, gewischte Scheibe und die tatsächliche Heckansicht mit Hilfslinien. Ungeprüft bleiben die akustische Qualität und die genaue Frequenz des Abstandstons. Den Standard-, Elektro- und Koffertransporter verbindet eine gemeinsame, skalierte Kabine. Alle drei beendeten die erste Schicht. Die beiden zusätzlichen Fahrzeuge wurden an Tor 02 geladen bzw. betankt. Die vollständige Schalterserie wurde im Standardmodell durchgeführt. Die Auswahl der Route, Ziehen von Zeilen, Umsortieren per Tastatur, Zuweisung einer neuen Taste und die Anzeigeoptionen wurden ebenfalls geprüft. Der Verkehr besteht aus zwei einfachen Fahrzeugen auf festen Rundkursen mit Abstandsprüfung. Eine Unfallsimulation ist nicht enthalten.

## 5 · Zustellung und Speicherung

**Bestanden.** Eine zusammenhängende Karriereschicht mit geladenem Paket, Speichern und Neuladen im Fahrerhaus, Fahrt, Scan, Klingeln, Unterschrift bei Sommer, Rückfahrt, Abgabe, Abrechnung mit 91 € und Start an Tag 2 wurde über die Spielsteuerung durchgeführt. Ein zusätzlicher durchgehender Firefox-Lauf der Tour „Neustadt 01“ umfasste acht Pakete, absichtliche Fehlbeladung und Korrektur, Neuladen, falsches Paket, zwei Übergaben am Lindenweg 12, Carport mit Foto, Nachbarin mit Karte, Sackkarre, abgelehnte Altersprüfung, 42 € Nachnahme, Retoure und den erfolglosen Versuch am Bergweg. Nach Benachrichtigung wurden die Sendungen in Fach 03 und 04 der Packstation gesichert. Nach Rückwärtsfahrt, Rückgabe und Ausstempeln standen an Tag 2 genau 109 € auf dem Konto. Bei einem separaten Scannertest scheiterte das abgewandte Etikett und der sichtbare Barcode wurde erkannt.

Die Tourenskripte erzeugen Maus- und Tastaturereignisse und lesen Positionen zum Lenken. Sie kontrollieren den Zeitschritt und ersetzen für die Tour die Mausbindung. Die kurze Tour wurde mit vollständiger Bildausgabe gespielt. Bei langen Durchläufen und einigen Wiederholungen wurden Zwischenbilder ausgelassen. Einzelne Grafikvergleiche und der gesperrte Alternativweg verwenden vorbereitete Ausgangslagen. Die Schaltertests nutzen die normale Browserzeit einschließlich echter Mausbindung.

Die Kopie eines älteren Teststands wurde geladen. Sicherung vor der Migration, Position am neuen Zugang, Ladung, IDs, Geld, Erfahrung, Nachweise, Tag und Auftragsphase wurden verglichen. Die Logikprüfung deckt zusätzlich 35 Tagesabrechnungen, Altersgrenzen, ungültige Speicherstände und Speichermangel ab. Ungeprüft ist ein ununterbrochener Durchlauf aller mehrteiligen Spielmodi.

## 6 · Browser, Darstellung und Leistung

**Bestanden für Start und Darstellung.** Die Anwendung verwendet relative Pfade und lokale Ressourcen. Bei den abschließenden Prüfungen der Schalter, der Migration und des Wetters wurden keine Seitenfehler, Konsolenfehler oder HTTP-Fehler gemeldet. Eine frühere Firefox-Meldung beim Seitenwechsel wurde durch das Beenden des Audiokontexts beim Verlassen behoben. Die Anwendung wurde über einen HTTP-Unterpfad wie bei einer GitHub-Projektseite gestartet. Ein Live-Deployment auf GitHub Pages wurde auftragsgemäß ausgelassen.

Geprüft wurden Stehen, Gehen und Fahren bei Tag, Nacht und Regen. Cockpit, Navi, Rückfahrkamera, Nacht und Regen wurden bei 1280 × 720 und 1920 × 1080 aufgenommen. Während der Fahrt zeigen die Bilder 16–17 km/h. Die Scheibenwischer entfernen Tropfen im Schwenkbereich. Die Bilder im Ordner `Bilder` sind Browseraufnahmen. Für Ansichten mit gleicher Perspektive wurden gespeicherte Kamerapositionen verwendet.

**Leistung eingeschränkt.** Ein gleich großer Firefox-Bildausschnitt von 1280 × 720 wurde mit zwei Profilen geprüft. Die Werte stammen aus kurzen Einzelmessungen.

| Profil | Hof zu Fuß | Fahrt mit aktiven Spiegeln |
| --- | --- | --- |
| Voll, 1280 × 720 | 104 Bilder in 5,018 s · 20,7 FPS | 91 Bilder in 5,012 s · 18,2 FPS |
| Reduziert, 768 × 432 intern | 289 Bilder in 5,015 s · 57,6 FPS | 169 Bilder in 5,034 s · 33,6 FPS |

Die Messung verwendet normale Browser-Frames ohne Zeitsprung. Die Bildrate auf dem Software-Renderer ist niedrig. Die Spiegel werden abwechselnd aktualisiert, die Rückfahrkamera nur bei Bedarf. Bei schwacher Grafik hilft „Reduzierte Auflösung“. Die Werte sind keine Vorhersage für Hardwarebeschleunigung.

## 7 · Lieferumfang und Wiederholung

**Bildnachweise vorhanden.** `alt` bezeichnet den Ausgangsstand, `neu` die überarbeiteten Ansichten und `gross` Full HD. Die Bilder mit `Test` im Namen zeigen die letzten Detailprüfungen. Ältere Vergleichsfotos zeigen einzelne Zwischenstände der Überarbeitung. Die frühere Übersicht war auf die kleine Karte im Fahrerbild beschränkt. `Fahrt` und `Weg` zeigen die Bewegungsprüfungen. Die Anwendung benötigt zur Laufzeit keine Entwicklungswerkzeuge.

**Offene Punkte.** Keine durchgehende manuelle Prüfung aller Karrieretage, Eingabekombinationen und schwierigen Rangierpositionen. Die Fahrzeuge verwenden das gleiche Kabinenmodell mit geänderter Größe und Ausstattung. Der Verkehr bleibt auf zwei Rundkurse begrenzt. Die lokale Fußwegführung arbeitet bis 36 m, danach zeigt sie die Zielrichtung. Der umfangreichere persönliche Wunschkatalog ist in FEATURES.md dokumentiert. Die Überarbeitung ergänzt keine neuen Modi, Karrierepfade oder unabhängigen Nebensysteme.

Die optionalen Tests in `Pruefung` setzen für die Logik Node.js 24 und für den Browser zusätzlich Playwright mit Firefox, WebGL 2 und einen Bildschirm voraus. Den HTTP-Server gemäß Bedienung starten und im entpackten Hauptordner ausführen.

- `node Pruefung/logic.mjs` prüft Netz und Spiellogik.
- `node Pruefung/run.cjs` spielt die erste Schicht mit reproduzierbaren Zeitschritten. Für die gesperrte Strecke das Argument `drive`, für den Bergweg `pack` und für die übrigen Einzelstopps die Nummern `2` bis `6` verwenden. Bei den beschleunigten Einzeltests während der Entwicklung wurden Zwischenbilder ausgelassen. Die vollständige Schicht wurde auch mit vollständiger Bildausgabe gespielt.
- `node Pruefung/schalter.cjs` prüft die Mausklicks und die Tastatur mit normaler Browserzeit.
- `node Pruefung/wetter.cjs` prüft Bewegung und Außenblinker und erzeugt sechs Aufnahmen im Arbeitsverzeichnis. Eine andere Startadresse kann über die Umgebungsvariable `URL` angegeben werden.
- `node Pruefung/gesamt.cjs` fährt die lange Schicht mit allen acht Sendungen bis Tag 2. In einem leistungsschwachen Testsystem reduziert `URL=http://127.0.0.1:8080/?quick` die Zahl der Zwischenbilder ausschließlich im Tourentest.
- `node Pruefung/leistung.cjs` prüft Fassaden, Zugänge und Migration mit einem erzeugten Beispielstand und misst die Bildrate. Mit der Umgebungsvariable `LOW=1` wird die Auflösung reduziert.
- `node Pruefung/detail.cjs` kontrolliert Scanner, Sortierung, Optionen und Rollcontainer und schreibt die Detailbilder. Für die Schicht mit einem anderen Wagen vor dem Start von `run.cjs` die Umgebungsvariable `KIND` auf `electric` oder `cargo` setzen.

Die Spielskripte laden ausschließlich lokale Dateien. Die optionalen Browserprüfungen benötigen separat installiertes Playwright und dessen Firefox. Die Testdateien werden beim normalen Spielen nicht geladen.
