# Codex-Auftrag · Neustadt überarbeiten

Arbeite direkt im bestehenden Spielprojekt „Paketzusteller Simulator – Neustadt“. Setze die Änderungen jetzt im Quellcode um, starte das Spiel, prüfe die Wirkung im Browser und korrigiere gefundene Fehler. Liefere eine spielbare überarbeitete Fassung. Dieser Auftrag hat für diese Überarbeitung Vorrang vor früheren Ausbauplänen. Die vorhandene Funktionsauswahl bleibt gültig. Verzichte in diesem Durchgang auf neue Spielmodi, Karriereinhalte und weitere Nebensysteme.

**Mein Maßstab für die erste Fahrt**  
Ich stehe auf einem erkennbaren Betriebshof, finde meinen beladenen Transporter, schalte im Fahrersitz per Blick und Klick die Zündung ein, löse die Handbremse und verlasse das Depot. An der ersten Kreuzung habe ich eine echte Routenwahl. Ich erkenne mein Ziel an Straßenname, Hausnummer und Gebäude. Nach der Übergabe kann ich über einen anderen Weg zurückfahren und rückwärts an der richtigen Rampe einparken.

## 1. Erst prüfen, dann gezielt reparieren

- Finde echten Spieleinstieg, Build-Befehl, Stadtgenerator, Adressdaten, Beschriftungen, Depot, Fahrzeugkamera, Eingabe, Navigation und Speicherformat. Falls nur eine Auftragsdatei vorliegt, frage nach dem bestehenden Projekt oder der entpackten Spiel-ZIP. Baue keine Ersatzdemo.
- Starte einen separaten Testspielstand. Sichere Vergleichsansichten aus Spielerhöhe von Wohnstraße, Depot und Fahrersitz sowie eine Kartenübersicht. Prüfe Konsole und Netzwerk. Unterscheide gemeldete Probleme von tatsächlich reproduzierten Ursachen.
- Gemeldet sind „Neubaugebiet“ an jedem Haus, eine einzige lange Straße, ein optisch schwaches Depot, zu wenig Interaktion im Fahrzeuginneren sowie weitere Grafikfehler. Prüfe insbesondere den Generator und wiederverwendete Materialien. Repariere die Ursache auch für neu erzeugte Spieltage.
- Erhalte funktionierende Zustellungen, Scanner, Packstation, Karriere, Tastenbelegung und Speicherstände. Arbeite in kleinen spielbaren Änderungen. Behalte den 3D-Cartoonstil, Three.js, lokale Ressourcen und die statische GitHub-Pages-Ausgabe bei. Kein Frameworkwechsel.

## 2. Die Stadt soll sich wie ein Ort anfühlen

**Beschriftung bereinigen**

- Suche nach „Neubaugebiet“ in Daten, Standardwerten, Canvas-Texturen, Sprites, DOM-Overlays und generierten Fassaden. Trenne Bezirk, Straßenname, Hausnummer, Empfänger und Gebäudenutzung. Ein fehlender Wert darf niemals automatisch den Bezirksnamen auf ein Wohnhaus setzen.
- „Neubaugebiet“ darf als korrekte Kartenangabe oder einmal am Gebietseingang vorkommen. Entferne das Wort von Hausfassaden, schwebenden Namensbannern und wiederholten Schildern. Erhalte den Bezirk.
- Wohnhäuser erhalten kleine, kontrastreiche Hausnummern an Eingang oder Tor. Straßennamen stehen an Kreuzungen. Namen gehören auf Klingeln und Briefkästen. Nutze bei absichtlich fehlender Nummer einen eindeutigen Hinweis im Scanner. Beschrifte Gewerbe passend zu seiner Funktion. Vermeide identische Werbetafeln.
- Entferne doppelte Marker, interne IDs, dauerhaft eingeblendete Steuerungslisten, Platzhalter und redundante Meldungen. Im Normalspiel genügt eine kurze relevante Aktionszeile. Erhalte im Menü die Bedienhilfe und die gewünschten Barrierefreiheitsoptionen.

**Straßennetz umbauen**

- Ersetze die lineare Anordnung durch ein kompaktes Netz mit einem inneren Ring, mindestens zwei Querverbindungen, echten T- und Vierwegekreuzungen sowie kurzen Wohnstraßen. Baue mindestens drei unabhängig befahrbare Schleifen. Ein Abzweig muss tatsächlich befahrbar sein. Vermeide ein bloßes Verlängern der Hauptstraße.
- Lege das Depot am Rand des Industriegebiets mit Anschluss an zwei Fahrtrichtungen an. Verbinde die Innenstadt mit der engen Altstadt, einer Plattenbausiedlung mit Innenhof, einem Neubaugebiet mit gemischten Bauzuständen, einem grünen Villenviertel und einem Dorf an der Ausfallstraße. Halte die Wege kurz. Gestalte jeden Bezirk mit eigener Straßenform und mindestens einem wiedererkennbaren Orientierungspunkt.
- Variiere Baukörper, Dachformen, Fensterachsen, Einfahrten, Vorgärten und Abstand zum Gehweg. Richte Eingänge zur erschlossenen Seite aus. Lass bei Eckhäusern die Adresse zum tatsächlichen Eingang passen. Platziere Bäume, Laternen, Autos und Zäune außerhalb von Wegen, Rampen und Türschwenkbereichen.
- Erzeuge Fahrbahnen, Kreuzungsflächen, Bordsteine, Markierungen, Kollisionen, KI-Fahrspuren und Navi aus denselben Straßen- und Zugangsdaten. Unterbrich Gehwegkanten an Einfahrten. Verbinde Kreuzungen auch logisch im Graphen. Prüfe Einbahnrichtungen, Fahrzeugbreite und Wendekreis des größten Transporters.
- Jeder Stopp braucht eine erreichbare Haltestelle und einen begehbaren Weg bis zur Klingel. Berechne die Route bei Abweichung oder Sperrung neu. Für eine Beispieladresse müssen zwei verschiedene legale Wege vom Depot existieren. Sperre im Test einen Abschnitt der Hauptroute und fahre die Alternative tatsächlich ab.
- Behalte bestehende Adress- und Paket-IDs stabil. Ordne beim Laden alter Spielstände ungültige Koordinaten dem passenden neuen Zugang oder sicheren Stellplatz zu. Erhalte dabei Ladung, Fortschritt, Geld und offene Lieferungen. Lege vor der Migration eine Sicherung an.

## 3. Depot als nutzbaren Betriebshof gestalten

Baue eine zusammenhängende Halle mit klarer Silhouette, Sockel, Metallpaneelen, Dachkante, Oberlichtern, Vordach, tragenden Stützen und einem gut platzierten Depot-Schriftzug. Nutze warmes Gelb mit roten Akzenten, hellen Wänden und dunklen Torrahmen. Für die Orientierung sollen Form und Farbe ausreichen.

- **Draußen** liegen getrennte Ein- und Ausfahrt, Schranke, Mitarbeiterparkplätze, markierte Fahrgasse, ein sicherer Fußweg und mindestens drei nummerierte Ladetore. Ein Tor eignet sich zum aktiven Verladen. Lege Rangierfläche, Poller, Schutzbügel und Rampen so an, dass der größte Transporter rückwärts heranfahren und die Hecktüren öffnen kann.
- **Drinnen** führt der Laufweg von Umkleide und Stechuhr über die Ausgabe von Schlüssel und Scanner zur Sortierung. Das Förderband führt zu Rollcontainern und zur Verladezone. Richte einen separaten Rückgabebereich für Retouren ein. Nutze Deckenleuchten, Bodenlinien und wenige Schilder an echten Entscheidungspunkten.
- **Im Betrieb** stimmen Torhöhe, Bodenhöhe, Paketablage und Fahrzeugposition zusammen. Der Spieler gelangt ohne Sprung oder Teleport vom Hallenboden in den Laderaum. Markiere das eigene Tor dezent durch eine Leuchte. Öffnungen haben passende Kollisionsflächen. Halte den ersten Weg zur Abfahrt kurz. Vordergrundobjekte dürfen die Stechuhr oder den Scanner nicht verdecken.

## 4. Cockpit direkt aus dem Fahrersitz bedienen

Modelliere ein räumliches Armaturenbrett mit Lenksäule, Lenkrad, Instrumentenhaube, Lenkstockhebeln, Mittelkonsole, Navi, Lüftungsschlitzen, Türverkleidung, Gurtschloss, Sonnenblende und Spiegeln. Halte die Straße aus normaler Sitzhöhe gut sichtbar. Nichts darf im Sichtfeld schweben oder beim Lenken durch die Kamera ragen.

**Bedienprinzip**  
Ich schaue mit der Maus auf einen Schalter. Ein kleiner Fokusrahmen und ein kurzer Text wie „Handbremse lösen“ erscheinen. Ein Linksklick betätigt genau das anvisierte Element. Bei aktivem Pointer Lock nutze einen Strahl aus der Bildschirmmitte, bei freiem Zeiger dessen echte Position. Bestehende Tastenkürzel bleiben erhalten. Biete eine belegbare Taste zum schnellen Blick nach vorn an.

Verwende großzügige, getrennte Trefferflächen an den tatsächlichen 3D-Objekten. Prüfe Sichtbarkeit und verdeckte Elemente. Ein Klick darf weder durch das Armaturenbrett gehen noch gleichzeitig den Scanner bedienen. Im Fahrmodus hat F im Stand weiterhin die Funktion „Motor aus und aussteigen“. Unterdrücke Eingaben beim Schließen eines Menüs bis zum Loslassen. Alle Bedienwege lesen und ändern denselben Fahrzeugzustand.

| Bedienelement | Erwartete sichtbare und spielerische Wirkung |
| --- | --- |
| Zündschlüssel oder Startknopf | Motor oder E-Antrieb wird betriebsbereit. Instrumente, Kontrollleuchten und Ton reagieren. Abschalten nur im Stand. |
| Gurtschloss | Gurt anlegen oder lösen. Gurtanzeige aktualisiert sich. |
| Handbremse | Hebel bewegt sich und hält das Fahrzeug. Bei Gas erscheint ein eindeutiger Hinweis. |
| Lenkrad, Hupe und Tacho | Lenkrad folgt der Lenkung. Die Nabe hupt nur während des Drückens. Nadel und Digitalwert zeigen dieselbe Geschwindigkeit. |
| Blinkerhebel und Warnblinker | Linke und rechte Betätigung, Q/E und Warnblinkschalter steuern dieselben Außenleuchten, Pfeile und Tickgeräusche. |
| Lichtschalter und Innenlicht | Abblendlicht mit echten Lichtkegeln sowie separat schaltbare Kabinenbeleuchtung. |
| Wischerhebel | V und Klick bewegen die Wischer. Auf der Scheibe verschwindet Regen im tatsächlich überstrichenen Bereich. |
| Sonnenblende | Klappt sichtbar hoch und herunter. |
| Spiegelverstellung | Linken oder rechten Spiegel wählen und Blickwinkel ändern. Spiegel zeigen den echten Verkehr hinter dem Wagen. |
| Rückwärtsgang | Nach Stillstand aktivieren. Kamera mit Abstandslinien und näherungsabhängigem Piepen. Vorwärtsfahrt stellt die Navigation wieder her. |
| Navi | Auf dem 3D-Display Karte vergrößern, nächsten Stopp anzeigen und Route neu berechnen. Im Stand die Stoppliste bedienen. Schließen stellt die Fahrtsteuerung wieder her. |
| Energieanzeige | Kraftstoff oder Akkustand entsprechend dem Fahrzeug. Keine falschen Verbrenneranzeigen im Elektrofahrzeug. |

Nutze dieselbe Bedienlogik für die vorhandenen Fahrzeugtypen. Passe Positionen an die jeweilige Kabine an. Tasten und Klicks dürfen nie auseinanderlaufen. Für jeden benutzbaren Schalter gibt es eine sichtbare Zustandsänderung. Dekorative Elemente erhalten keinen Interaktionshinweis. Halte aufwendige Einstellungen im Stand zugänglich.

## 5. Grafikfehler systematisch beseitigen

Prüfe tagsüber, nachts sowie bei Regen im Gehen, im Stand und während der Fahrt. Behebe tatsächlich auftretende Probleme. Achte besonders auf folgende Fehlerquellen.

- Flimmernde Straßen, Markierungen und Schilder durch doppelte Flächen oder zu große Tiefenbereiche der Kamera.
- Lücken an Kreuzungen, schwebende Häuser, versunkene Räder, Stufen ohne Kollision und unsichtbare Hindernisse.
- Spiegelverkehrte, matschige oder abgeschnittene Texte. Prüfe bei wiederverwendeten Materialien, ob eine gemeinsame Textur alle Hausnummern überschreibt.
- Falsche Schatten, grelle Nachtbeleuchtung, Regen im Innenraum, verschwindende Wände und Objekte beim Wechsel der Detailstufe.
- Kamera im Lenkrad, sichtbare Fahrzeugteile vor den Augen, verdeckte Anzeigen und flackernde Spiegel. Verhindere rekursive Spiegelbilder. Begrenze die Auflösung und Aktualisierung der Nebenansichten, bevor du die Lesbarkeit reduzierst.
- Überlappende Anzeigen bei 1280 × 720 und 1920 × 1080. Prüfe insbesondere die Sicht auf Kreuzungen, das Navi und die Interaktionszeile.

Behalte einen einheitlichen, farbigen Low-Poly-Stil mit gut lesbaren Formen, einfachen Materialien und ruhiger Beleuchtung. Investiere zuerst in Stadtaufbau, Bedienbarkeit und Fehlerkorrektur. Dekoration folgt erst nach einer funktionierenden Fahrt.

## 6. Abnahme und Übergabe

Führe die Tests nach Möglichkeit selbst im echten Browser durch. Dokumentiere für jeden Punkt bestanden, fehlgeschlagen oder ungeprüft.

1. Vergleiche dieselbe Wohnstraße vor und nach der Änderung. Prüfe alle generierten Wohnfassaden automatisiert auf falsche Bezirksbeschriftungen. Kontrolliere zusätzlich verschiedene Eingänge aus Spielerhöhe.
2. Zeige eine Übersicht des Straßennetzes. Prüfe alle Lieferziele auf Erreichbarkeit vom Depot und zurück. Fahre zwei verschiedene Wege zum selben Kunden, darunter die Umleitung.
3. Gehe vom Mitarbeiterparkplatz zur Ausgabe, belade das Fahrzeug, öffne das Tor und fahre hinaus. Kehre zurück und rangiere mit der Rückfahrkamera an die Rampe.
4. Bediene jedes Element der Cockpittabelle per Maus. Schalte danach per Tastenkürzel zurück, soweit vorhanden. Prüfe Animation, Instrumente, Außenwirkung und genau eine Zustandsänderung pro Aktion.
5. Spiele mindestens eine normale Übergabe und eine erfolglose Zustellung mit Benachrichtigung und Packstation. Speichere mit Paket im Fahrzeug, lade neu, schließe die Schicht ab und starte den nächsten Tag. Teste eine Kopie eines älteren Spielstands, falls verfügbar.
6. Prüfe Browserkonsole, fehlende Dateien und Start unter einem GitHub-Pages-Unterpfad. Vergleiche die Leistung am Depot und beim Fahren mit aktiven Spiegeln. Erfinde keine Messwerte.
7. Lege echte Vorher-Nachher-Bilder für Straße, Depot und Cockpit sowie eine aktuelle Kartenansicht und eine Aufnahme der Rückfahrkamera bei. Falls kein Browser mit 3D-Ausgabe verfügbar ist, nenne die fehlende Sichtprüfung offen und liefere reproduzierbare Prüfschritte.

Liefere den geänderten Quellcode, eine aktualisierte Bedienübersicht und die getestete statische Spielversion als Neustadt-Update.zip. Prüfe das Archiv durch Entpacken in ein leeres Verzeichnis und einen lokalen Start über HTTP. Die index.html liegt im Archivstamm. Schließe Bibliotheken, Lizenzen und benötigte Ressourcen ein. Lass Entwicklungsabhängigkeiten, Git-Daten und private Spielstände draußen. Stelle zusätzlich den Pfad zum entpackten Release bereit. Veröffentliche nichts ohne gesonderten Auftrag.

**Beginne jetzt mit der vorhandenen Version.** Behebe zuerst die falschen Hausbeschriftungen und die lineare Karte. Teste danach Depot, Cockpit und eine vollständige Tour im Zusammenspiel. Bei einer Unterbrechung dokumentiere den letzten spielbaren Stand und den nächsten konkreten Schritt.
