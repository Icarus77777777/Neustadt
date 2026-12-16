# Abnahme der spielbaren Fassung

## Browser

Chromium 156.0.8078.79 und Firefox 153.0 auf Debian 13, Playwright 1.62.1. Lokaler Pfad `/Neustadt/release/`. Firefox lief mit virtuellem X-Bildschirm und Software-Rendering. Ohne verfügbaren WebGL-2-Kontext erschien in Firefox die deutsche Fehlermeldung. Die Browserläufe waren automatisiert. Es fand kein vollständiger menschlicher Durchlauf statt.

Das Tourenskript sendet Tastatur- und Mausereignisse an die Seite, liest den gespeicherten Stand zur Orientierung und taktet requestAnimationFrame kontrolliert. Es versetzt weder Figur noch Wagen per Spielstandsänderung. Firefox zeichnete in der langen Abnahme jeden angeforderten Frame. Chromium übersprang im langen Test die meisten WebGL-Zeichenbefehle zwischen den Aufnahmen. Das Foto und die Kontrollbilder wurden gerendert. Die kurze Karriere lief auch in Chromium mit Bildausgabe. Konsolenprüfung beim Start ergab in Chromium Hinweise auf GPU-Wartezeiten beim Auslesen von Pixeln. Keine unbehandelten Skriptfehler in den bestandenen Touren.

| Prüfung | Beobachtung |
|---|---|
| Karriere | Stechuhr, Ausgabe, Paket, Beladung, Cockpit, Abfahrt, Zustellung, Rückwärtsfahrt und Ausstempeln. 91 € nach dem Laden an Tag 2. |
| Neustadt 01 | Beide Browser meldeten PASS. Am Depot zweimal die Reihenfolge gewechselt und damit wiederhergestellt, absichtlich falsch geladen, über Tablet und Heck umgeräumt. Neuladen mit Handpaket. |
| Lindenweg | 12a bei 12 abgewiesen. Zwei einzelne Scans und Unterschriften einschließlich Express. Zusätzlicher Klick während der Signatur. Bei 12a im Carport abgelegt, Foto gespeichert und Nachweis geprüft. |
| Marktstraße | Frau Roth unterschreibt. F am Nachbarhaus schließt die Kartenaufgabe nicht ab. Anschließend Karte am Ziel eingeworfen. |
| Parkring und Hafenweg | Karre aufgenommen, über Treppenbereich zugestellt. Ausweis abgelehnt. Paket für gesichertes Fach eingeladen. |
| Gartenstraße und Bergweg | Zahlung von 42 € bestätigt, Unterschrift, frankierte Retoure, Beleg und Einladen. Abwesenheitskarte und erneutes Einladen für die Station. |
| Station | Fächer 01 und 02 als belegt markiert. Getrennte Scans, Fach 03 und 04 jeweils geschlossen. |
| Depot | Retoure und Einnahmen abgegeben. Fünf Unterschriften, sieben erfolgreiche Sendungen, 80 € Grundlohn, 21 € Zustellbonus und 8 € Expressbonus. Kein Bonus für abgelehnte 18+-Sendung. Gesamt 109 € nach Neuladen und Start von Tag 2. |
| Pause und Archiv | Firefox mit normaler Browserzeit. Pointer Lock aktiv, Fokusverlust simuliert, Tasteneingabe gelöscht, Tablet, Escape, Export und erneuter Import eines frühen Karrierestands. |
| Sichtprüfung | Cockpit, Laderaum, Scanner, Fehlscan und Signatur. Regen und Nacht mit separatem Cockpit-Teststand. Siehe tests/bilder. |

Die Logs der langen Durchläufe stehen in tests/Firefox.log und tests/Chromium.log. Die Testskripte zur Bildkontrolle bei Wetter und zur Fahrtmessung starten aus dem gespeicherten Teststand tests/driver.json.

## Leistung

Zwei virtuelle CPU-Kerne, AMD EPYC 9V74, 8 GiB Arbeitsspeicher, Firefox meldete „llvmpipe, or similar“. Reduziertes Profil bei 960 × 600 Fenstergröße und 576 × 360 WebGL-Pixeln. Je zwei Messungen von rund fünf Sekunden mit normalem requestAnimationFrame. Am Depot 55,1 und 57,2 FPS. Bei gerader Beschleunigung mit aktiver Rückansicht 42,5 und 43,7 FPS. Die Mittelwerte belegen keine dauerhafte Mindestbildrate. 60 FPS sind nicht nachgewiesen.

## Logiktests

Im Projektordner `node tests/logic.mjs` mit Node 24.22.3 oder vergleichbarer moderner Version ausführen. Express 11:59 und 12:00 pünktlich, 12:01 verspätet. 18. Geburtstag heute beziehungsweise morgen, Scanvergleich, belegte Hand, doppelte Buchung, fehlende Nachweise, ungültige Paket-IDs, 35 synthetische Tagesabschlüsse, Bremsen vor Rückwärtsgang, Ecken, Haltepunkte, Ausweisablehnung ohne Zustellbonus, Baustellengrenzen und Zwischenziele, defektes JSON, Backup und simulierter Speichermangel bestanden. Die 35 Abrechnungen sind keine gefahrenen Schichten.

## Wiederholung und manueller Testplan

Für die Browserprüfungen im Elternordner von Neustadt ein Verzeichnis work anlegen. Den Elternordner mit `python3 -m http.server 8123 --bind 127.0.0.1` bereitstellen. Testabhängigkeiten sind separat Playwright 1.62.1, Chromium unter /usr/bin/chromium und für Firefox der passende Playwright-Browser sowie ein X-Bildschirm.

```sh
node Neustadt/tests/browser.cjs
node Neustadt/tests/browser.cjs "Neustadt 01"
FF=1 DRAW=1 node Neustadt/tests/browser.cjs "Neustadt 01"
node Neustadt/tests/check.cjs
node Neustadt/tests/perf.cjs
node Neustadt/tests/weather.cjs
```

1. Frisches Profil öffnen, Eingabebelegung ändern, Pointer Lock ablehnen und eine kurze Schicht mit Ziehen spielen. Bei aktivem Gas die Anwendung wechseln. Nach Rückkehr dürfen keine Tasten hängen.
2. Prüftour gemäß README fahren. Bei offener Fachtür und nach dem Foto neu laden. Foto im Tablet ansehen. Archiv mit Foto exportieren und in einem anderen Profil prüfen.
3. Am Depot Umleitung aktivieren. Vor Marktstraße seitlich an der Sperre vorbeifahren. In beiden Richtungen und nach verpasstem Halt neu anfahren. Wagen nahe an Gebäuden parken, Türen und Bergung prüfen.
4. Eine komplette weitere Schicht mit Regen und eine Nachtschicht spielen. Lesbarkeit aller Klingelschilder, Kartons und Nachweise prüfen. Mehrere Tage in Folge fahren.

Diese zusätzlichen manuellen Schritte, freie Wendemanöver, Langzeitverhalten und die gesamte Kombination aller Modi sind noch offen.
