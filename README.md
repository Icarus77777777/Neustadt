# Neustadt · Paketzusteller-Simulator

## Version 2 · Nordstadt

Wähle **Stammbezirk → Neue Schicht → Plattenbausiedlung → 2 Stopps** für eine kurze Tour durch die neue Stadt. Belade den Transporter an Tor 02. An diesen beiden Häusern lernst du Aufzug und Treppe kennen. Nach dem Ausstempeln kannst du selbst nach Hause fahren. Diese Ausgabe ist für GitHub Pages vorbereitet. 

[Neustadt 2 auf GitHub Pages spielen](https://icarus77777777.github.io/Neustadt/)

[Spiel als ZIP herunterladen](https://github.com/Icarus77777777/Neustadt/archive/refs/heads/gh-pages.zip) · [Vollständiges Projekt herunterladen](https://github.com/Icarus77777777/Neustadt/archive/refs/heads/main.zip)

Öffne im Projektordner `release` ein Terminal und starte für einen Test mit Python 3 den Server.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Öffne [Neustadt im Browser](http://127.0.0.1:8080/). Wähle **Karriere → Neue Schicht**. Mit **WASD** gehst du zur Stechuhr, **X** richtet den Blick aus und **F** führt die angezeigte Aktion aus. Nach Ausgabe und Tourübernahme wählst du mit **Tab** den Wagen und belädst ihn an Tor 02. Im Cockpit klickst du auf Start, Gurt und Handbremse. Die Tastenkürzel dafür sind **I**, **U** und **B**.

Die ausführliche [Bedienung](release/BEDIENUNG.md) erklärt die erste Fahrt, das Scannen und die Rückkehr. Wähle **Neustadt 01** für die lange Tour mit acht Paketen. Falls die Anzeige stockt, wähle unter **Steuerung & Optionen** die reduzierte Auflösung.

## Projekt

Die statische Ausgabe mit relativ verlinkten ES-Modulen ist der vollständige Spielquellcode. Sie benötigt WebGL 2, Maus und Tastatur. Auf GitHub Pages gehört `index.html` mit allen Modulen ins Veröffentlichungsverzeichnis. Ein Build ist nicht erforderlich. Three.js und seine [Lizenz](release/THREE-LICENSE.txt) sind enthalten. Browser speichern nach Webadresse getrennt. Exportiere den Stand vor einem Wechsel im Pausenmenü.

- [Prüfbericht](PRUEFBERICHT.md) und [Bildvergleich](Bilder/index.html)
- [Entwicklungsstand](STATUS.md) und [persönliche Funktionsliste](FEATURES.md)
- [Ursprünglicher Auftrag](SPIELAUFTRAG.md) und [Überarbeitung](Neustadt-Codex-Ueberarbeitung.md)
- Das alte Testprotokoll dokumentiert die Vorgängerversion. Die aktuellen Tests im Ordner `Pruefung` sind freiwillig und brauchen separate Entwicklungswerkzeuge.

## Prüftour und weitere Tage

- Im Depot nach der Tourübernahme mit Tab planen. Pfeilschaltflächen ziehen eine Sendung nach oben. „Wählen“ legt die nächste Entnahme fest. Von unten nach oben laden. Bei falscher Folge am Heck umräumen und die betroffenen Kartons erneut einladen.
- Im Tablet der Prüftour können zwei Fächer belegt und vor Abfahrt eine Baustelle aktiviert werden. In der Standardprüfung ist die Strecke frei. Für die Baustelle an der Werftallee über den Hafenweg ausweichen.
- Lindenweg 12 benötigt zwei getrennte Übergaben. Bei 12a im Carport ablegen, zurücktreten und mit X auf den Karton schauen. Das Foto kommt aus dem WebGL-Bild. Nachweise stehen im Tablet.
- Bei Marktstraße 7 anschließend zur Nachbarin an Nummer 9 gehen. Die Karte gehört zurück an Nummer 7. Am Parkring zuerst die Karre neben der Treppe holen. Hafenweg 3 erfordert die Ablehnung und gesicherte Rückgabe.
- An der Gartenstraße Zahlung bestätigen, erneut klicken, Retoure scannen und am Heck einladen. Am Bergweg die Karte einwerfen. An der Station für jede Sendung einzeln zum Wagen zurückkehren. Fach am Gerät per Scan befüllen und mit F schließen. Die Retoure geht ans Depot.
- Die Karriere startet an Tag 2 mit drei Stopps und erreicht ab Tag 3 die neuen Bezirke. Modi verwenden eigene Stände. Bei Technikausfall werden Nachweise bis 08:10 lokal vorgemerkt. Der erste Schneetag verlängert den Bremsweg. Die Express-Challenge beginnt um 11:42 Uhr. Der Hardcore-Modus verbirgt Zielmarkierungen.

## Speicher und Dateien

Gleichen Browser, Rechner, Hostnamen und Port beibehalten. localhost und 127.0.0.1 sind verschiedene Speicherorte. Der aktuelle Stand und sein Vorgänger liegen lokal in localStorage, JPEG-Fotos in IndexedDB. Vor dem Löschen von Browserdaten den Stand über die Pause exportieren. Nur eigene JSON-Sicherungen laden. Bei einer Warnung vor dem Schließen prüfen, ob der Export gelingt.

**release/** enthält die direkt lesbaren Quellmodule und alle Laufzeitdateien. Es gibt keinen Build-Schritt. Für statisches Hosting den Ordner vollständig kopieren. Keine externen Laufzeitabrufe. **tests/** enthält die historischen Läufe und den aktualisierten Logiktest. Für den neuen Browserlauf den Server aus `release/` starten und die Prüfskripte aus `Pruefung/` im Projektordner ausführen. **SPIELAUFTRAG.md** enthält den ursprünglichen Auftrag. **FEATURES.md**, **STATUS.md** und **PRUEFBERICHT.md** dokumentieren Stand und Grenzen.

Three.js 0.170.0 stammt aus dem npm-Paket three. Die Datei build/three.module.min.js liegt unverändert als release/three.js vor. Die MIT-Lizenz steht in release/THREE-LICENSE.txt. Modelle, Texturen und Klänge entstehen im Spiel. Markenbezeichnungen dienen der Darstellung des Spiels. Es besteht keine Verbindung zum genannten Zustellunternehmen.
