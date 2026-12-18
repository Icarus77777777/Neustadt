# Neustadt · Stand der Überarbeitung

## Version 2 · Nordstadt

Basis ist main bei 22e6451. Der Ordner release entspricht dem Inhalt von gh-pages. Firefox und Chromium haben die Nordtour mit Heimfahrt und die Acht-Paket-Schicht bis Tag 2 abgeschlossen. Die Tests für den Empfang und die Auswahl des Abholorts sind ebenfalls bestanden. Grenzen und Prüfverfahren stehen in PRUEFBERICHT.md.

Nächste Abnahme für eine Fortsetzung ist eine komplette lange Nordtour mit 40 Sendungen, anschließend die Verkehrssimulation. Die Hecktüren sind jetzt einzeln über Taste 2 bedienbar. Das Öffnen beider Türen mit F bleibt beim Laden möglich. Nach der seitlichen Entnahme zeigt die Aktionszeile bei verbleibender Ladung zuerst die Regalsicherung an. Für Änderungen an Innenräumen zuerst Pruefung/stadt.cjs, für die durchgehende Schicht Pruefung/nord.cjs ausführen.

Die Erweiterung baut auf dem veröffentlichten Commit 22e6451 auf. 72 zusätzliche Ziele im Norden, 144 Gebäude, 320 Netzprüfungen, 11 zusätzliche Tagesvarianten, Wohnung und Mehrfamilienhaus sind im Projekt integriert. Für einen direkten Einstieg „Stammbezirk“ auswählen. Die Tasten 1, 2 und 3 öffnen Scanner und Fahrzeugbedienung bzw. stapeln am Förderband. Im Tablet kann mit einem Paket in der Hand der Regalplatz gewählt werden. Chromium hat beim Kastanienring Klingel, Aufzug, Unterschrift und Rückweg sowie die Wohnung bis zum nächsten Tag geprüft. Die 8-Paket-Prüftour blieb bis Tag 2 spielbar. Die zweiteilige Nordtour testet zusätzlich den Weg bei defektem Aufzug.

## Historischer Stand der ersten Veröffentlichung

Die statische Fassung startet im ZIP über `index.html`. Im Entwicklungsprojekt liegt derselbe Spielcode unter `release/`. Start, Steuerung und Fahrzeugwahl stehen in BEDIENUNG.md. Die Übersicht FEATURES.md unterscheidet aktuelle Prüfungen, historische Nachweise und noch offene Wünsche.

Die Überarbeitung setzt auf Commit `ee11472` auf. Die Straße ist jetzt ein Netz mit alternativen Wegen. Der Hallenbetrieb, das Cockpit mit 17 Bedienflächen, drei Fahrzeuge, der Fußwegweiser, der Barcode und die Sicherung alter Spielstände sind integriert. Firefox spielte die vollständige Prüftour bis Tag 2. Die Schichten mit drei Fahrzeugtypen und der zusätzliche Chromium-Lauf der kurzen Tour gelangen. Die Logikprüfung deckt 32 Hin- und Rückwege ab. Die letzten Korrekturen betreffen freie Sicht am Rollcontainer, den Handschuh vor dem Etikett, die Kopfbewegung und das Erkennen fehlerhafter Speicherstände.

Für die Fortsetzung zuerst `node Pruefung/logic.mjs` ausführen und die Browserläufe gemäß PRUEFBERICHT.md wiederholen. Als Nächstes die verbleibenden Fahrmanöver an engen Ecken mit dem Koffertransporter, Langzeitspielstände und die Bildrate auf Hardware-Grafikkarten prüfen. Die Auftragsgrenze für neue Spielmodi, Karriereinhalte und Nebensysteme bleibt bestehen. Der Projektzweig ist `main`. GitHub Pages verwendet die Dateien aus `release/` im Stamm von `gh-pages`.

## Entwicklungsgeschichte

Die folgenden Einträge sind frühere Zwischenstände. Die nächsten Schritte darin beziehen sich auf den jeweiligen Zeitpunkt.

## Projektstand 1

Start im Projekt mit `python3 -m http.server 8000`, dann http://localhost:8000/release/.

Chromium hat die kurze Karriere samt Handpaket beim Neuladen, Fahrt, Unterschrift, Rückfahrt, Abrechnung und Tag 2 durchlaufen. Die lange Tour ist in Prüfung. Beim Zahlungseingang bleibt der Scanner aktiv. Der automatische Test muss den angezeigten Klick direkt ausführen.

Als Nächstes folgen die vollständige Prüftour und Speicherschutz. Offene Systeme stehen in FEATURES.md.

## Projektstand 2

Prüftour im Chromium-Eingabetest mit beschleunigter Bildausgabe bis zum Folgetag. Fächer 03 und 04, Nachnahme 42 €, Beleg und Rückgabe bestätigt. Korrektur des Bonus für abgelehnte 18+-Pakete. Firefox mit virtuellem Bildschirm erreicht das Tablet. Nächste Prüfung umfasst die geänderte Abrechnung und die Darstellung am Fahrzeug.

## Frühere statische Fassung

Im entpackten Ordner Neustadt mit `python3 -m http.server 8000 --bind 127.0.0.1` starten. Adresse http://127.0.0.1:8000/release/.

Letzte Abnahme erfolgreich in Firefox und Chromium. Prüftour einschließlich Umräumen, Beleg, 42 € Nachnahme, zwei Ausweichfächern und 109 € Kontostand an Tag 2. Logiktests einschließlich Speicherausfall bestanden. Kein bekannter Blocker auf dieser Standardstrecke.

Offen bleiben insbesondere das Straßennetz mit Verkehr, zwei weitere Dienstfahrzeuge, umfangreiche Innenräume, freie Zustellalternativen, weitere Bewohner, Karriereausbau, Ausrüstung und Privatleben. Der Wegweiser weist direkt zum Ziel und kann durch den Wagen zeigen. Die Rückansicht ersetzt die verstellbaren Spiegel. Der Scanner prüft die Paket-ID im Kontext. Weitere Grenzen stehen in FEATURES.md und TESTPROTOKOLL-ALT.md.

Als Nächstes weitere Tagesfolgen und schwierige Parkpositionen manuell absichern. Anschließend freie Empfänger- und Nachweisauswahl samt Fehlversuchen und zusätzliche Straßenverbindungen ausbauen.

## Überarbeitung · Stadt, Depot und Cockpit

Der aktuelle Quellstand liegt im Projekt unter `release/`, im ZIP unmittelbar neben `index.html`. Mit `python3 -m http.server 8080` aus diesem Ordner starten. Die älteren Abschnitte oben beziehen sich auf die lineare Karte.

Bestandsprüfung nach der Unterbrechung bestanden. Alle Module sind syntaktisch vollständig. 32 Netzprüfungen, Spielstandmigration und Beschriftungstest bestanden. Die neue Stadt verwendet gerichtete Straßen, drei Tore, ein klickbares Cockpit und zwei Verkehrsfahrzeuge. Statische Geometrie wird jetzt räumlich gruppiert, unsichtbare Spiegel werden übersprungen. Nächster Schritt ist der durchgehende Lauf der langen Prüftour einschließlich Umräumen und Ausweichfächern.

## Durchgehende Prüftour und Fuhrpark

Firefox hat „Neustadt 01“ in der neuen Stadt mit absichtlicher Fehlbeladung, falschem Scan, zwei Einzelübergaben, Foto, Nachbarin, Sackkarre, Ausweisablehnung, Nachnahme, Retoure, Fach 03 und 04 und Rückwärtsfahrt abgeschlossen. Kontostand an Tag 2 war 109 €. Die erste Karriereschicht lief auch mit beiden zusätzlichen Fahrzeugen samt Versorgung an Tor 02. Beim ersten Anfahren mit den neuen Varianten fehlte ein Zustandsbezug im Fahrhinweis. Der Fehler ist korrigiert und die Wiederholungen bestanden. Nächste Prüfung umfasst die mobilen Rollcontainer, Bildvergleich, Abschlussmessung und Archivtest.
