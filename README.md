# Neustadt · Paketzusteller-Simulator

## Erste Schicht

1. ZIP entpacken und im Ordner **Neustadt** ein Terminal öffnen.
2. Mit Python 3 den lokalen Server starten.

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

   Unter Windows funktioniert mit installiertem Python auch `py -m http.server 8000 --bind 127.0.0.1`.

3. [Spiel im Browser öffnen](http://127.0.0.1:8000/release/). WebGL 2, Maus und Tastatur werden benötigt. Direktes Öffnen der HTML-Datei kann ES-Module blockieren.
4. **Karriere → Neue Schicht** wählen. An der Stechuhr mit F einstempeln, dann einzeln Scanner, Schlüssel und Tour übernehmen. Die erste Schicht hat eine Expresslieferung. Die längere Abnahme startet über **Neustadt 01** mit einem eigenen Speicherplatz.
5. X richtet den Blick zum Ziel aus. Selbst mit WASD gehen, um den Transporter herumlaufen und bei sichtbarer Tasteneinblendung handeln. Am Band einen Karton nehmen, hinter dem Wagen die Türen öffnen, einladen, sichern und schließen. An der linken Vordertür einsteigen.
6. I für Zündung, U für Gurt und B für Handbremse. Für den ersten Stopp nur rund 24 Meter geradeaus fahren. Kurz Gas geben, früh mit S bremsen, bei weniger als sechs Metern Abstand zum Ziel anhalten. B und F zum Parken und Aussteigen.
7. Am Heck öffnen, entriegeln, Paket greifen. Linke Umschalttaste schaltet den Scanner ein und aus. Bei eingeblendetem „Klick“ mit links bestätigen. Am Haus bei Bedarf X drücken. Klingeln, Scanner hinhalten, Unterschrift abwarten.
8. Am Wagen die Türen schließen, wieder einsteigen und starten. Das Depot liegt hinter dem Fahrzeug. Im Stand S drücken und halten, um rückwärts zu fahren. W bremst beim Rückwärtsfahren. Mit B sichern. Zur Stechuhr gehen, Ausrüstung abgeben, ausstempeln. **Nächster Arbeitstag** übernimmt Geld, EP und Notizen.

## Bedienung

| Eingabe | Funktion |
|---|---|
| WASD, Maus | Gehen und schauen. Ohne Mausfang rechte Maustaste ziehen oder Pfeiltasten nutzen. |
| X, Leertaste, C | Zum Ziel schauen, sprinten, ducken |
| F, G, R | Aktion, ablegen, Karton um 90 Grad drehen |
| Linke Umschalttaste, Linksklick, P | Scanner umschalten, bestätigen, am Fahrerhaus laden |
| O | Bei offenem, entriegeltem Heck einen anderen verfügbaren Karton zum Fehlscan nehmen. Mit G am Heck zurücklegen. |
| Tab | Tablet öffnen oder schließen. Im Notizfeld über „Zurück“ schließen. |
| I, U, B | Zündung, Gurt, Handbremse |
| W/S, A/D | Gas/Bremse, Lenkung. Nach dem Bremsen S loslassen und im Stand erneut drücken. |
| Q/E, L, V, H, M | Blinker, Licht, Wischer, Hupe, Rückansicht vergrößern |
| F oder T | Im Stand aussteigen. T erlaubt an der Fahrertür auch einen zusätzlichen Einstieg bei gesichertem Fahrzeug. |
| Esc | Pause mit Optionen, Export, Bergung und Hauptmenü |

Bei versperrtem Weg das Hindernis umgehen. Die Markierung zeigt das Ziel direkt an. Zum Schließen der Türen aus dem Laderaum treten. Bei ungünstigem Parkplatz das Fahrzeug über **Pause → Bergung** auf die Fahrbahn zurücksetzen. Der Auftrag bleibt erhalten. Bei leerem Tank gibt es dabei eine kleine Energiereserve.

## Prüftour und weitere Tage

- Im Depot nach der Tourübernahme mit Tab planen. Pfeilschaltflächen ziehen eine Sendung nach oben. „Wählen“ legt die nächste Entnahme fest. Von unten nach oben laden. Bei falscher Folge am Heck umräumen und die betroffenen Kartons erneut einladen.
- Im Tablet der Prüftour können zwei Fächer belegt und vor Abfahrt eine Baustelle aktiviert werden. In der Standardprüfung ist die Strecke frei. Für die Baustelle frühzeitig seitlich ausweichen.
- Lindenweg 12 benötigt zwei getrennte Übergaben. Bei 12a im Carport ablegen, zurücktreten und mit X auf den Karton schauen. Das Foto kommt aus dem WebGL-Bild. Nachweise stehen im Tablet.
- Bei Marktstraße 7 anschließend zur Nachbarin an Nummer 9 gehen. Die Karte gehört zurück an Nummer 7. Am Parkring zuerst die Karre neben der Treppe holen. Hafenweg 3 erfordert die Ablehnung und gesicherte Rückgabe.
- An der Gartenstraße Zahlung bestätigen, erneut klicken, Retoure scannen und am Heck einladen. Am Bergweg die Karte einwerfen. An der Station für jede Sendung einzeln zum Wagen zurückkehren. Fach am Gerät per Scan befüllen und mit F schließen. Die Retoure geht ans Depot.
- Karriere bekommt an Tag 2 drei Stopps und wächst bis sieben. Modi verwenden eigene Stände. Bei Technikausfall werden Nachweise bis 08:10 lokal vorgemerkt. Der erste Schneetag verlängert den Bremsweg. Die Express-Challenge beginnt um 11:42 Uhr. Der Hardcore-Modus verbirgt Zielmarkierungen.

## Speicher und Dateien

Gleichen Browser, Rechner, Hostnamen und Port beibehalten. localhost und 127.0.0.1 sind verschiedene Speicherorte. Der aktuelle Stand und sein Vorgänger liegen lokal in localStorage, JPEG-Fotos in IndexedDB. Vor dem Löschen von Browserdaten den Stand über die Pause exportieren. Nur eigene JSON-Sicherungen laden. Bei einer Warnung vor dem Schließen prüfen, ob der Export gelingt.

**release/** enthält die direkt lesbaren Quellmodule und alle Laufzeitdateien. Es gibt keinen Build-Schritt. Für statisches Hosting den Ordner vollständig kopieren. Keine externen Laufzeitabrufe. **tests/** enthält separate Prüfskripte. **SPIELAUFTRAG.md** enthält den ursprünglichen Auftrag. **FEATURES.md**, **STATUS.md** und **TESTPROTOKOLL.md** dokumentieren Stand und Grenzen.

Three.js 0.170.0 stammt aus dem npm-Paket three. Die Datei build/three.module.min.js liegt unverändert als release/three.js vor. Die MIT-Lizenz steht in release/THREE-LICENSE.txt. Modelle, Texturen und Klänge entstehen im Spiel. Markenbezeichnungen dienen der Darstellung des Spiels. Es besteht keine Verbindung zum genannten Zustellunternehmen.
