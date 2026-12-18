# Persönliche Auswahl

## Ergänzungen der Version 2

| Bereich | Umfang | Nachweis oder Grenze |
|---|---|---|
| Stadt | 144 zusätzliche Häuser, 72 Ziele, Kreisverkehr, Markt, Straßen und Ampeln | Routen und Kreisverkehr rechnerisch geprüft, Stadtbilder in Bilder |
| Depot | Stapeln, Platzwahl, Spind, Kaffeepause und Schadensannahme | Stapel und Regalwahl in der durchgehenden Nordtour |
| Fahrzeug | Einzelne Hecktüren, Seitenzugang, Sitz, Handschuhfach, Licht, Scheibenwischer, Parklinien | Chromium prüfte die Hecktüren inklusive Neuladen. Der Cockpittest prüft die Hauptschalter, weitere Funktionen nur teilweise abgenommen |
| Zustellung | Handscanner, Nachweise, manuelle Eingabe, Zweitversuch, Benachrichtigung, Empfang und Wohnhaus | Stichproben mit vorbereiteten Ständen und zwei durchgehenden Hauszustellungen |
| Schichten | 11 Varianten, Jahreszeiten, neun Ränge und neun Ausrüstungsoptionen | Auftragsgenerierung und Abrechnung geprüft, keine vollständige Langzeitkarriere |
| Feierabend | Privatfahrt, Umziehen, Essen, Schlafen | Bis Tag 2 in beiden Browsern |
| Verkehr und Wetter | 14 Fahrzeuge, 16 Fußgänger, Ampelverstöße, Schnee, Gewitter, Frost | Feste Fahrwege und vereinfachte Wettereffekte |

## Historische Einzelbewertung vor Version 2

Die Tabelle dokumentiert den vorigen Abnahmestand. Der neue Arbeitsstand ergänzt 72 Adressen, begehbare Innenräume, Verkehr, zusätzliche Schichtvarianten, Handscanner-Funktionen und den optionalen Feierabend. Neue Tests in Pruefung/stadt.cjs und Pruefung/nord.cjs.

150 getestet · 71 teilweise · 20 umgesetzt · 125 offen · 70 ausgeschlossen

Die Nachweise in TESTPROTOKOLL-ALT.md stammen aus der Vorgängerversion. PRUEFBERICHT.md beschreibt die aktuelle Stadt. Die Nummer folgt der Reihenfolge im Anhang. „Getestet“ bezeichnet den angegebenen Teil der Abnahme. „Umgesetzt“ beruht auf einer Codeprüfung. „Teilweise“ lässt Teile der Vorgabe offen. Die letzte Spalte nennt eine Prüfung oder grenzt den aktuellen Stand ein.

| Nr. | Abschnitt | Kategorie | Vorgabe | Status | Nachweis oder Grenze |
|---:|---|---|---|---|---|
| 1 | Behalten | Steuerung & Körper | Ego-Perspektive | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 2 | Behalten | Steuerung & Körper | Laufen mit WASD | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 3 | Behalten | Steuerung & Körper | Maussteuerung mit Pointer Lock | Getestet | Firefox, Fokusverlust, Escape und Archiv |
| 4 | Behalten | Steuerung & Körper | Kollisionen an Wänden, Treppen und Gefällen | Teilweise | Hausgrenzen und Treppenhöhe, keine allgemeinen Gefälle |
| 5 | Behalten | Steuerung & Körper | Kontextaktionen mit F und Reichweitenprüfung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 6 | Behalten | Steuerung & Körper | Scanner mit linker Umschalttaste | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 7 | Behalten | Steuerung & Körper | Scannen und Unterschrift mit Linksklick | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 8 | Behalten | Steuerung & Körper | Sprinten | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 9 | Behalten | Steuerung & Körper | Ducken im Laderaum | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 10 | Behalten | Steuerung & Körper | Pakete ablegen | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 11 | Behalten | Steuerung & Körper | Sichtbare Arme, Beine und Schuhe | Offen | Keine Abnahme |
| 12 | Behalten | Depot & Beladung | DHL-Depot | Teilweise | Depot Nord mit Halle, Spinden und Zuweisung. Kein Kleidungswechsel. |
| 13 | Behalten | Depot & Beladung | Mitarbeiterparkplatz | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 14 | Behalten | Depot & Beladung | Umkleide und Arbeitskleidung | Teilweise | Depot Nord mit Halle, Spinden und Zuweisung. Kein Kleidungswechsel. |
| 15 | Behalten | Depot & Beladung | Stechuhr | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 16 | Behalten | Depot & Beladung | Schlüssel- und Scannerausgabe | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 17 | Behalten | Depot & Beladung | Morgenbesprechung | Offen | Keine Abnahme |
| 18 | Behalten | Depot & Beladung | Tour- und Fahrzeugzuweisung | Teilweise | Depot Nord mit Halle, Spinden und Zuweisung. Kein Kleidungswechsel. |
| 19 | Behalten | Depot & Beladung | Laufendes Förderband | Getestet | Die aktuelle Sendung rückt am laufenden Band vor. Sichtkontrolle und Beladung im Browser. |
| 20 | Behalten | Depot & Beladung | Sortierung nach Bezirk | Getestet | Im Tablet nach Bezirk sortiert, per Alt + ↑ verschoben und mit der Maus zurückgezogen. |
| 21 | Behalten | Depot & Beladung | Schiebbare Rollcontainer | Getestet | Firefox hat den mittleren Wagen durch Gehen verschoben und seine gespeicherte Position geprüft. |
| 22 | Behalten | Depot & Beladung | Tourenplanung am Tablet | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 23 | Behalten | Depot & Beladung | Stopps per Drag-and-drop oder Tastatur sortieren | Getestet | Im Tablet nach Bezirk sortiert, per Alt + ↑ verschoben und mit der Maus zurückgezogen. |
| 24 | Behalten | Depot & Beladung | Automatischer Routenvorschlag | Getestet | Gerichtete Netzlängen, Express-Vorrang, Ankunftsschätzung und Packstationsweg. |
| 25 | Behalten | Depot & Beladung | Zeitfenster, Fahrzeiten und Expressrisiken | Teilweise | Ankunft nach Strecke und mittlerer Bedienzeit, Warnung für Express. Keine Kühlfrist. |
| 26 | Behalten | Depot & Beladung | Gewichts- und Kapazitätsprüfung | Teilweise | 12 Regalplätze und Gewichtslimit. Kein übergroßer Auftrag getestet |
| 27 | Behalten | Depot & Beladung | Begehbarer Laderaum | Getestet | Mit geöffneter Hecktür bei voller Beladung in den Mittelgang und wieder hinausgegangen. |
| 28 | Behalten | Depot & Beladung | Physische Paketregale | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 29 | Behalten | Depot & Beladung | Lesbare Adressen und eindeutige Barcodes | Getestet | Code 39 auf 3D-Etikett, Strahltest und Decodierung der sichtbaren Striche. Gedrehte Rückseite und Fremdpaket geprüft. |
| 30 | Behalten | Depot & Beladung | Pakete greifen, drehen und platzieren | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 31 | Behalten | Depot & Beladung | LIFO-Beladung mit Suchzeit | Teilweise | Regal mit Mittelgang und Labels. F greift kontextabhängig, Korrekturtest bestanden |
| 32 | Behalten | Depot & Beladung | Sichtbehinderung durch große Kartons | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 33 | Behalten | Depot & Beladung | Mehrere Pakete stapeln und fallen lassen | Offen | Keine Abnahme |
| 34 | Behalten | Depot & Beladung | Automatische Depotschranke | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 35 | Behalten | Depot & Beladung | Rückgabe von Retouren, Bargeld und Behältern | Teilweise | Depotaktion für Retoure und Einnahmen, kein Behälterumlauf |
| 36 | Behalten | Depot & Beladung | Fahrzeug leeren und abstellen | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 37 | Behalten | Depot & Beladung | Schlüssel und Scanner zurückgeben | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 38 | Behalten | Fahrzeuge & Physik | Standardtransporter | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 39 | Behalten | Fahrzeuge & Physik | Elektrotransporter | Getestet | Variante im Tablet gewählt. Schicht einschließlich Rückfahrt, Energiepunkt und Folgetag im Browser. |
| 40 | Behalten | Fahrzeuge & Physik | Begehbarer Koffertransporter | Getestet | Variante im Tablet gewählt. Schicht einschließlich Rückfahrt, Energiepunkt und Folgetag im Browser. |
| 41 | Behalten | Fahrzeuge & Physik | Unterschiedliche Abmessungen und Nutzlasten | Getestet | Variante im Tablet gewählt. Schicht einschließlich Rückfahrt, Energiepunkt und Folgetag im Browser. |
| 42 | Behalten | Fahrzeuge & Physik | Ein- und Aussteigen mit F | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 43 | Behalten | Fahrzeuge & Physik | Motor beim Aussteigen abschalten | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 44 | Behalten | Fahrzeuge & Physik | Hecktüren mit Animation | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 45 | Behalten | Fahrzeuge & Physik | Seitliche Schiebetür | Offen | Keine Abnahme |
| 46 | Behalten | Fahrzeuge & Physik | Gas und Bremse mit W/S | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 47 | Behalten | Fahrzeuge & Physik | Lenken mit A/D | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 48 | Behalten | Fahrzeuge & Physik | Rückwärtsgang nach Stillstand | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 49 | Behalten | Fahrzeuge & Physik | Kraftstoff und Tanken | Getestet | Variante im Tablet gewählt. Schicht einschließlich Rückfahrt, Energiepunkt und Folgetag im Browser. |
| 50 | Behalten | Fahrzeuge & Physik | Akkustand und Laden | Getestet | Variante im Tablet gewählt. Schicht einschließlich Rückfahrt, Energiepunkt und Folgetag im Browser. |
| 51 | Behalten | Cockpit & Navi | Interaktives 3D-Cockpit | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 52 | Behalten | Cockpit & Navi | Zündung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 53 | Behalten | Cockpit & Navi | Sicherheitsgurt | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 54 | Behalten | Cockpit & Navi | Animiertes Lenkrad | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 55 | Behalten | Cockpit & Navi | Verstellbare Echtzeitspiegel | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 56 | Behalten | Cockpit & Navi | Analoger Tacho | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 57 | Behalten | Cockpit & Navi | Digitaler Tacho | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 58 | Behalten | Cockpit & Navi | Handbremse | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 59 | Behalten | Cockpit & Navi | Warnblinker | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 60 | Behalten | Cockpit & Navi | Blinker mit Q/E | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 61 | Behalten | Cockpit & Navi | Hupe | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 62 | Behalten | Cockpit & Navi | Rückfahrkamera mit Abstandslinien | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 63 | Behalten | Cockpit & Navi | Akustische Parksensoren | Umgesetzt | Abstandsabhängige Impulse beim Rückwärtsfahren, Hörprüfung offen |
| 64 | Behalten | Cockpit & Navi | Innenbeleuchtung | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 65 | Behalten | Cockpit & Navi | Sonnenblende | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 66 | Behalten | Cockpit & Navi | Regentropfen auf der Windschutzscheibe | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 67 | Behalten | Cockpit & Navi | Scheibenwischer mit V und Wischfeld | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 68 | Behalten | Cockpit & Navi | Scheinwerfer mit L und Lichtkegeln | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 69 | Behalten | Cockpit & Navi | Bewegliche Kaffeetasse | Offen | Keine Abnahme |
| 70 | Behalten | Cockpit & Navi | Beleuchtetes 3D-Navi im Armaturenbrett | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 71 | Behalten | Cockpit & Navi | Live-Karte mit Position und Fahrtrichtung | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 72 | Behalten | Cockpit & Navi | Baustellenmarkierungen | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 73 | Behalten | Cockpit & Navi | Routenlinie und Abbiegehinweise | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 74 | Behalten | Cockpit & Navi | Reststrecke und Ankunftszeit | Getestet | Gerichtete Netzlängen, Express-Vorrang, Ankunftsschätzung und Packstationsweg. |
| 75 | Behalten | Cockpit & Navi | Wegberechnung auf dem Straßennetz | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 76 | Behalten | Cockpit & Navi | Neuberechnung bei Sperrungen und Umwegen | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 77 | Behalten | Cockpit & Navi | Haltepunkte und Fußweg zum Eingang | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 78 | Behalten | Stadt & Bezirke | Dauerhafter Stammbezirk | Teilweise | Kompakte Straßenzüge mit unterschiedlichen Fassaden, kein vollständiger Bezirk |
| 79 | Behalten | Stadt & Bezirke | Altstadt mit Kopfsteinpflaster | Getestet | Marktstraße aus Spielerhöhe kontrolliert, siehe Bilder/TestGasse.jpg. |
| 80 | Behalten | Stadt & Bezirke | Innenstadt mit Busspuren | Teilweise | Busspur und Haltestelle, automatisches Zugangstor bei der Villa. Kein öffentlicher Linienbetrieb oder eigenes Zufahrtsnetz. |
| 81 | Behalten | Stadt & Bezirke | Neubaugebiet | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 82 | Behalten | Stadt & Bezirke | Plattenbausiedlung | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 83 | Behalten | Stadt & Bezirke | Villenviertel | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 84 | Behalten | Stadt & Bezirke | Industriegebiet | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 85 | Behalten | Stadt & Bezirke | Dorf | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 86 | Behalten | Stadt & Bezirke | Einfamilienhäuser und Vorgärten | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 87 | Behalten | Stadt & Bezirke | Zäune und Gartentore | Getestet | Zaun und automatisch öffnendes Gartentor am Zugang der Villa. Übergabe an der Gartenstraße im Langtest. |
| 88 | Behalten | Stadt & Bezirke | Elektrische Einfahrten | Teilweise | Busspur und Haltestelle, automatisches Zugangstor bei der Villa. Kein öffentlicher Linienbetrieb oder eigenes Zufahrtsnetz. |
| 89 | Behalten | Stadt & Bezirke | Carports und Terrassen | Teilweise | Kompakte Straßenzüge mit unterschiedlichen Fassaden, kein vollständiger Bezirk |
| 90 | Behalten | Stadt & Bezirke | Mehrfamilienhäuser | Teilweise | Kompakte Straßenzüge mit unterschiedlichen Fassaden, kein vollständiger Bezirk |
| 91 | Behalten | Stadt & Bezirke | Hinterhöfe und verwinkelte Zugänge | Offen | Keine Abnahme |
| 92 | Behalten | Stadt & Bezirke | Hausnummern mit Zusätzen wie 12a | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 93 | Behalten | Stadt & Bezirke | Fehlende Hausnummern | Teilweise | Scanner-Ersatzhinweis programmiert. Alle aktuellen Häuser haben Nummern. |
| 94 | Behalten | Stadt & Bezirke | Einzelbriefkästen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 95 | Behalten | Stadt & Bezirke | Tankstelle und Ladesäulen | Teilweise | Kombinierte Tank- und Ladestelle an Tor 02. Keine weitere öffentliche Station. |
| 96 | Behalten | Gebäude & Innenräume | Begehbare Treppenhäuser | Teilweise | Parkring mit Außentreppe und erforderlicher Karre, keine Kabine |
| 97 | Behalten | Gebäude & Innenräume | Einzelne beschriftete Klingeln | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 98 | Behalten | Gebäude & Innenräume | Handgeschriebene und fehlende Namensschilder | Offen | Keine Abnahme |
| 99 | Behalten | Gebäude & Innenräume | Gegensprechanlage | Offen | Keine Abnahme |
| 100 | Behalten | Gebäude & Innenräume | Briefkastenanlagen | Offen | Keine Abnahme |
| 101 | Behalten | Gebäude & Innenräume | Licht mit Bewegungsmeldern | Offen | Keine Abnahme |
| 102 | Behalten | Gebäude & Innenräume | Brandschutztüren | Offen | Keine Abnahme |
| 103 | Behalten | Gebäude & Innenräume | Aufzüge mit Kabine, Tasten und Etagen | Offen | Keine Abnahme |
| 104 | Behalten | Gebäude & Innenräume | Defekte Aufzüge mit Treppenweg | Teilweise | Parkring mit Außentreppe und erforderlicher Karre, keine Kabine |
| 105 | Behalten | Gebäude & Innenräume | Büros mit Empfang | Offen | Keine Abnahme |
| 106 | Behalten | Gebäude & Innenräume | Separate Lieferanteneingänge | Offen | Keine Abnahme |
| 107 | Behalten | Verkehr & Regeln | KI-Autos und Lieferwagen | Teilweise | Zwei Pkw auf Rundkursen, einfache Abstandsregel |
| 108 | Behalten | Verkehr & Regeln | Lkw-Verkehr | Offen | Keine Abnahme |
| 109 | Behalten | Verkehr & Regeln | Wegfindung und Ausweichverhalten | Teilweise | Zwei Pkw auf Rundkursen, einfache Abstandsregel |
| 110 | Behalten | Verkehr & Regeln | Parkende Autos | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 111 | Behalten | Verkehr & Regeln | Zugeparkte Einfahrten | Offen | Keine Abnahme |
| 112 | Behalten | Verkehr & Regeln | Halten in zweiter Reihe | Offen | Keine Abnahme |
| 113 | Behalten | Verkehr & Regeln | Blinkpflicht beim Abbiegen | Offen | Keine Abnahme |
| 114 | Behalten | Verkehr & Regeln | Tempolimits | Offen | Keine Abnahme |
| 115 | Behalten | Verkehr & Regeln | Ampeln und Vorfahrt | Offen | Keine Abnahme |
| 116 | Behalten | Verkehr & Regeln | Einbahnstraßen | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 117 | Behalten | Verkehr & Regeln | Fußgängerzonen | Offen | Keine Abnahme |
| 118 | Behalten | Verkehr & Regeln | Staus | Offen | Keine Abnahme |
| 119 | Behalten | Verkehr & Regeln | Müllabfuhr | Offen | Keine Abnahme |
| 120 | Behalten | Verkehr & Regeln | Wochenmarkt | Offen | Keine Abnahme |
| 121 | Behalten | Verkehr & Regeln | Fortschreitende Baustellen | Teilweise | Gerade Strecke mit optionaler Baustelle und Zwischenzielen im Logiktest |
| 122 | Behalten | Verkehr & Regeln | Bahnübergänge | Offen | Keine Abnahme |
| 123 | Behalten | Handscanner | Bedienbares 3D-Gerät | Teilweise | Scanner als Anzeige, Laser am tatsächlichen Etikett. Zielhilfe zu Fuß, kein frei drehbares Gerät. |
| 124 | Behalten | Handscanner | Vergrößerbarer Touchscreen | Teilweise | Große Scanneranzeige über Optionen. Kein eigenständiger Touchscreen. |
| 125 | Behalten | Handscanner | Tourenübersicht | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 126 | Behalten | Handscanner | Paketliste | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 127 | Behalten | Handscanner | Scanner-Navigation | Teilweise | Scanner als Anzeige, Laser am tatsächlichen Etikett. Zielhilfe zu Fuß, kein frei drehbares Gerät. |
| 128 | Behalten | Handscanner | Kundeninformationen | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 129 | Behalten | Handscanner | Barcode-Erkennung | Getestet | Code 39 auf 3D-Etikett, Strahltest und Decodierung der sichtbaren Striche. Gedrehte Rückseite und Fremdpaket geprüft. |
| 130 | Behalten | Handscanner | Roter Laser mit Trefferprüfung | Getestet | Code 39 auf 3D-Etikett, Strahltest und Decodierung der sichtbaren Striche. Gedrehte Rückseite und Fremdpaket geprüft. |
| 131 | Behalten | Handscanner | Erfolgs- und Fehlerton | Umgesetzt | Unterschiedliche Signale für Fehler und erfolgreichen Scan. |
| 132 | Behalten | Handscanner | Zustellnachweise | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 133 | Behalten | Handscanner | Unterschriftenfeld | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 134 | Behalten | Handscanner | Kamera mit echter Spielansicht | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 135 | Behalten | Handscanner | Retourenverwaltung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 136 | Behalten | Handscanner | Depotnachrichten | Offen | Keine Abnahme |
| 137 | Behalten | Handscanner | Schadensmeldung | Offen | Keine Abnahme |
| 138 | Behalten | Handscanner | Pausenverwaltung | Offen | Keine Abnahme |
| 139 | Behalten | Handscanner | Tagesstatistik | Teilweise | Tourfortschritt und Abrechnung. Keine gesonderte Statistikseite. |
| 140 | Behalten | Handscanner | Wettervorhersage | Offen | Keine Abnahme |
| 141 | Behalten | Handscanner | Uhranzeige | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 142 | Behalten | Handscanner | Offline-Modus und Synchronisierung | Teilweise | Lokale Markierung und Synchronisierung nach zehn Spielminuten |
| 143 | Behalten | Bewohner & Dialoge | Namen, Berufe und Tagespläne | Teilweise | Feste Namen und Varianten, keine unabhängigen Berufe und Tagespläne. |
| 144 | Behalten | Bewohner & Dialoge | Freundliche ältere Menschen | Offen | Keine Abnahme |
| 145 | Behalten | Bewohner & Dialoge | Homeoffice | Offen | Keine Abnahme |
| 146 | Behalten | Bewohner & Dialoge | Eilige Kunden | Offen | Keine Abnahme |
| 147 | Behalten | Bewohner & Dialoge | Misstrauische Kunden | Offen | Keine Abnahme |
| 148 | Behalten | Bewohner & Dialoge | Stammkunden | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 149 | Behalten | Bewohner & Dialoge | Hilfsbereite Nachbarn | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 150 | Behalten | Bewohner & Dialoge | Genervte Nachbarn | Offen | Keine Abnahme |
| 151 | Behalten | Bewohner & Dialoge | Kunden im Garten | Offen | Keine Abnahme |
| 152 | Behalten | Bewohner & Dialoge | Bellende Hunde und Hundebesitzer | Offen | Keine Abnahme |
| 153 | Behalten | Bewohner & Dialoge | Reaktion auf mehrfaches Klingeln | Offen | Keine Abnahme |
| 154 | Behalten | Bewohner & Dialoge | Wasser und Weihnachtsgeschenke | Offen | Keine Abnahme |
| 155 | Behalten | Bewohner & Dialoge | Kurzfristige Genehmigungen | Offen | Keine Abnahme |
| 156 | Behalten | Bewohner & Dialoge | Expresswarnungen | Offen | Keine Abnahme |
| 157 | Behalten | Bewohner & Dialoge | Zweite Zustellversuche | Offen | Keine Abnahme |
| 158 | Behalten | Zustellung & Sonderfälle | Normale Paketzustellung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 159 | Behalten | Zustellung & Sonderfälle | Mehrfachzustellung mit Einzelabgleich | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 160 | Behalten | Zustellung & Sonderfälle | Persönliche Übergabe | Teilweise | Fehlscan und Ablehnung geprüft, Altersgrenze im Logiktest. Kein freier Ausweisdialog |
| 161 | Behalten | Zustellung & Sonderfälle | Express bis 12 Uhr | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 162 | Behalten | Zustellung & Sonderfälle | Kühlpakete mit Zeitfenster | Offen | Keine Abnahme |
| 163 | Behalten | Zustellung & Sonderfälle | Beschädigte, nasse oder offene Pakete | Offen | Keine Abnahme |
| 164 | Behalten | Zustellung & Sonderfälle | Schäden fotografieren und protokollieren | Offen | Keine Abnahme |
| 165 | Behalten | Zustellung & Sonderfälle | Manuelle Eingabe unleserlicher Barcodes | Offen | Keine Abnahme |
| 166 | Behalten | Zustellung & Sonderfälle | Fehlsortierungen ans Depot zurückgeben | Offen | Keine Abnahme |
| 167 | Behalten | Zustellung & Sonderfälle | Falsche Adresse oder Person erkennen | Teilweise | Fehlscan und Ablehnung geprüft, Altersgrenze im Logiktest. Kein freier Ausweisdialog |
| 168 | Behalten | Zustellung & Sonderfälle | 18+ mit Ausweis und Geburtsdatum | Teilweise | Fehlscan und Ablehnung geprüft, Altersgrenze im Logiktest. Kein freier Ausweisdialog |
| 169 | Behalten | Zustellung & Sonderfälle | Nachnahme | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 170 | Behalten | Zustellung & Sonderfälle | Abstellgenehmigung prüfen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 171 | Behalten | Zustellung & Sonderfälle | Physische Ablage am erlaubten Ort | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 172 | Behalten | Zustellung & Sonderfälle | Zustellfoto | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 173 | Behalten | Zustellung & Sonderfälle | Regress bei falscher Ablage | Offen | Keine Abnahme |
| 174 | Behalten | Zustellung & Sonderfälle | Abwesenheit des Kunden | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 175 | Behalten | Zustellung & Sonderfälle | Nachbarn fragen und Ersatzempfang erfassen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 176 | Behalten | Zustellung & Sonderfälle | Orange Benachrichtigungskarte ausfüllen | Teilweise | Automatisch beschriftete Karte |
| 177 | Behalten | Zustellung & Sonderfälle | Karte in den richtigen Briefkasten werfen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 178 | Behalten | Zustellung & Sonderfälle | Wiedervorlage und Nachweis aktualisieren | Offen | Keine Abnahme |
| 179 | Behalten | Zustellung & Sonderfälle | Frankierte Retouren scannen und mitnehmen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 180 | Behalten | Zustellung & Sonderfälle | Retourenbeleg | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 181 | Behalten | Zustellung & Sonderfälle | 30-kg-Sperrgut | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 182 | Behalten | Zustellung & Sonderfälle | Sackkarre | Teilweise | Parkring mit Außentreppe und erforderlicher Karre, keine Kabine |
| 183 | Behalten | Zustellung & Sonderfälle | 3D-Packstation | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 184 | Behalten | Zustellung & Sonderfälle | Animierte Fächer mit Scan und Bestätigung | Teilweise | Animierte Fächer, Belegungsalternative 03/04 geprüft. Einheitliche Fachgröße |
| 185 | Behalten | Zustellung & Sonderfälle | Fachgröße und Reservierung | Teilweise | Animierte Fächer, Belegungsalternative 03/04 geprüft. Einheitliche Fachgröße |
| 186 | Behalten | Zustellung & Sonderfälle | Gesichertes Rückgabefach | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 187 | Behalten | Zustellung & Sonderfälle | Pflichtabgabe unzustellbarer Sendungen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 188 | Behalten | Zustellung & Sonderfälle | Schichtabschluss auf offene Aufgaben prüfen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 189 | Behalten | Wetter & Zeit | Schichtbeginn um 08 Uhr | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 190 | Behalten | Wetter & Zeit | Beschleunigte Spielzeit | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 191 | Behalten | Wetter & Zeit | Sonne und Tageslicht | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 192 | Behalten | Wetter & Zeit | Dämmerung und Nacht | Teilweise | Nachtschicht ohne Dämmerungsübergang |
| 193 | Behalten | Wetter & Zeit | Regen und Starkregen | Teilweise | Regentag und Wischmaske, kein Starkregen |
| 194 | Behalten | Wetter & Zeit | Jahreszeiten | Offen | Keine Abnahme |
| 195 | Behalten | Wetter & Zeit | Frühlingsblüten | Offen | Keine Abnahme |
| 196 | Behalten | Wetter & Zeit | Herbstlaub | Offen | Keine Abnahme |
| 197 | Behalten | Wetter & Zeit | Schneehaufen | Offen | Keine Abnahme |
| 198 | Behalten | Wetter & Zeit | Weihnachtsbeleuchtung | Offen | Keine Abnahme |
| 199 | Behalten | Karriere & Geld | Wiederholbare Arbeitstage | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 200 | Behalten | Karriere & Geld | Tagesabrechnung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 201 | Behalten | Karriere & Geld | Grundlohn | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 202 | Behalten | Karriere & Geld | Boni und Zustellquote | Teilweise | Bonus, Abzüge und EP, keine vollständigen Karrierestufen |
| 203 | Behalten | Karriere & Geld | Expressfristen auswerten | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 204 | Behalten | Karriere & Geld | Arbeitszeit und Überstundenabzüge | Teilweise | Bonus, Abzüge und EP, keine vollständigen Karrierestufen |
| 205 | Behalten | Karriere & Geld | Beschwerden und Abzüge | Offen | Keine Abnahme |
| 206 | Behalten | Karriere & Geld | Einzelbuchungen mit Grund und Betrag | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 207 | Behalten | Karriere & Geld | Erholung nach schlechten Tagen | Offen | Keine Abnahme |
| 208 | Behalten | Karriere & Geld | Erfahrung und Freischaltungen | Teilweise | Bonus, Abzüge und EP, keine vollständigen Karrierestufen |
| 209 | Behalten | Karriere & Geld | Praktikant mit Begleitung | Offen | Keine Abnahme |
| 210 | Behalten | Karriere & Geld | Aushilfe mit 15–25 Stopps | Offen | Keine Abnahme |
| 211 | Behalten | Karriere & Geld | Regulärer Zusteller | Offen | Keine Abnahme |
| 212 | Behalten | Karriere & Geld | Stammzusteller | Offen | Keine Abnahme |
| 213 | Behalten | Karriere & Geld | Erfahrener Zusteller | Offen | Keine Abnahme |
| 214 | Behalten | Karriere & Geld | Expresszusteller | Offen | Keine Abnahme |
| 215 | Behalten | Karriere & Geld | Senior-Zusteller | Offen | Keine Abnahme |
| 216 | Behalten | Karriere & Geld | Ausbilder mit Neuling | Offen | Keine Abnahme |
| 217 | Behalten | Karriere & Geld | Zustellprofi mit Tourenwahl | Offen | Keine Abnahme |
| 218 | Behalten | Karriere & Geld | Freischaltbare Dienstfahrzeuge | Offen | Keine Abnahme |
| 219 | Behalten | Karriere & Geld | Gespeicherte Hinweise zur Ortskenntnis | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 220 | Behalten | Ausrüstung & Privatleben | Schnellscanner | Offen | Keine Abnahme |
| 221 | Behalten | Ausrüstung & Privatleben | Verbesserte Navigation | Offen | Keine Abnahme |
| 222 | Behalten | Ausrüstung & Privatleben | Größere Tragfähigkeit | Offen | Keine Abnahme |
| 223 | Behalten | Ausrüstung & Privatleben | Elektrische Treppensackkarre | Offen | Keine Abnahme |
| 224 | Behalten | Ausrüstung & Privatleben | Sicherheitsschuhe | Offen | Keine Abnahme |
| 225 | Behalten | Ausrüstung & Privatleben | Regenjacke | Offen | Keine Abnahme |
| 226 | Behalten | Ausrüstung & Privatleben | Handschuhe | Offen | Keine Abnahme |
| 227 | Behalten | Ausrüstung & Privatleben | Stärkere Taschenlampe | Offen | Keine Abnahme |
| 228 | Behalten | Ausrüstung & Privatleben | Bessere Laderaumbeleuchtung | Offen | Keine Abnahme |
| 229 | Behalten | Ausrüstung & Privatleben | Pakettragetasche | Offen | Keine Abnahme |
| 230 | Behalten | Ausrüstung & Privatleben | Kühlbox | Offen | Keine Abnahme |
| 231 | Behalten | Ausrüstung & Privatleben | Handyhalterung | Offen | Keine Abnahme |
| 232 | Behalten | Ausrüstung & Privatleben | Pausen und Erholung | Offen | Keine Abnahme |
| 233 | Behalten | Ausrüstung & Privatleben | Bäckerei und Imbiss | Offen | Keine Abnahme |
| 234 | Behalten | Ausrüstung & Privatleben | Kaffeeautomat | Offen | Keine Abnahme |
| 235 | Behalten | Ausrüstung & Privatleben | Öffentliche Toiletten | Offen | Keine Abnahme |
| 236 | Behalten | Ausrüstung & Privatleben | Frühstück im Transporter | Offen | Keine Abnahme |
| 237 | Behalten | Ausrüstung & Privatleben | Pause mit Kollegen | Offen | Keine Abnahme |
| 238 | Behalten | Ausrüstung & Privatleben | Privatauto und Heimfahrt | Offen | Keine Abnahme |
| 239 | Behalten | Ausrüstung & Privatleben | Begehbare Wohnung | Offen | Keine Abnahme |
| 240 | Behalten | Ausrüstung & Privatleben | Umziehen und Essen zu Hause | Offen | Keine Abnahme |
| 241 | Behalten | Ausrüstung & Privatleben | Wetterbericht für morgen | Offen | Keine Abnahme |
| 242 | Behalten | Ausrüstung & Privatleben | Schlafen bis zum Folgetag | Offen | Keine Abnahme |
| 243 | Behalten | Modi & Sondertage | Karrieremodus | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 244 | Behalten | Modi & Sondertage | Freies Spiel | Offen | Keine Abnahme |
| 245 | Behalten | Modi & Sondertage | Hardcore ohne Hilfsmarkierungen | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 246 | Behalten | Modi & Sondertage | Entspannter Modus | Offen | Keine Abnahme |
| 247 | Behalten | Modi & Sondertage | Express-Challenge | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 248 | Behalten | Modi & Sondertage | Nachtschicht | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 249 | Behalten | Modi & Sondertage | Zufallstour | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 250 | Behalten | Modi & Sondertage | Endlosmodus | Offen | Keine Abnahme |
| 251 | Behalten | Modi & Sondertage | Echtzeitmodus 1:1 | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 252 | Behalten | Modi & Sondertage | Black Friday mit doppelter Menge | Offen | Keine Abnahme |
| 253 | Behalten | Modi & Sondertage | Weihnachtsgeschäft | Offen | Keine Abnahme |
| 254 | Behalten | Modi & Sondertage | Heiligabend | Offen | Keine Abnahme |
| 255 | Behalten | Modi & Sondertage | Montag mit Restposten | Offen | Keine Abnahme |
| 256 | Behalten | Modi & Sondertage | Samstag mit Einkaufsverkehr | Offen | Keine Abnahme |
| 257 | Behalten | Modi & Sondertage | Krankheitsvertretung | Offen | Keine Abnahme |
| 258 | Behalten | Modi & Sondertage | Erster Schneetag | Teilweise | Verlängerter Bremsweg, keine Schneedecke |
| 259 | Behalten | Modi & Sondertage | Hitzewelle | Offen | Keine Abnahme |
| 260 | Behalten | Modi & Sondertage | Neuer unbekannter Bezirk | Offen | Keine Abnahme |
| 261 | Behalten | Modi & Sondertage | Technikausfall | Teilweise | Lokale Markierung und Synchronisierung nach zehn Spielminuten |
| 262 | Behalten | Modi & Sondertage | Retourenwoche | Offen | Keine Abnahme |
| 263 | Behalten | Menüs & Speicher | Deutsche Menüs | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 264 | Behalten | Menüs & Speicher | Dezentes HUD | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 265 | Behalten | Menüs & Speicher | Interaktives Tutorial | Teilweise | Kontexthilfe und abschaltbare Marker |
| 266 | Behalten | Menüs & Speicher | Tastenbelegung ändern | Getestet | Im Optionsmenü geändert und nach Neuladen geprüft. Bei Lautstärke und Empfindlichkeit wurde der gespeicherte Wert geprüft. |
| 267 | Behalten | Menüs & Speicher | Pause mit Escape und bei Fokusverlust | Getestet | Firefox, Fokusverlust, Escape und Archiv |
| 268 | Behalten | Menüs & Speicher | Sichtfeld und Mausempfindlichkeit | Getestet | Im Optionsmenü geändert und nach Neuladen geprüft. Bei Lautstärke und Empfindlichkeit wurde der gespeicherte Wert geprüft. |
| 269 | Behalten | Menüs & Speicher | Kopfbewegung einstellen | Getestet | Kopfbewegung beim Gehen eingestellt. Höhenänderung der Kamera im Browser gemessen. |
| 270 | Behalten | Menüs & Speicher | Lautstärkeregler | Getestet | Im Optionsmenü geändert und nach Neuladen geprüft. Bei Lautstärke und Empfindlichkeit wurde der gespeicherte Wert geprüft. |
| 271 | Behalten | Menüs & Speicher | Untertitel | Offen | Keine Abnahme |
| 272 | Behalten | Menüs & Speicher | Kontrast und Hilfsmarkierungen | Getestet | Im Optionsmenü geändert und nach Neuladen geprüft. Bei Lautstärke und Empfindlichkeit wurde der gespeicherte Wert geprüft. |
| 273 | Behalten | Menüs & Speicher | Lokale Speicherung mit localStorage | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 274 | Behalten | Menüs & Speicher | Mehrere Profile | Teilweise | Ein Stand mit Backup je Modus, Migration der alten Karte. Keine freie Profilverwaltung. |
| 275 | Behalten | Menüs & Speicher | Automatische Sicherung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 276 | Behalten | Menüs & Speicher | Schicht mit Ladung und Position fortsetzen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 277 | Behalten | Menüs & Speicher | Getrennte Test- und Karrierestände | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 278 | Behalten | Menüs & Speicher | Backup und Versionsmigration | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 279 | Behalten | Menüs & Speicher | Import und Export von Spielständen | Getestet | Firefox, Fokusverlust, Escape und Archiv |
| 280 | Behalten | Menüs & Speicher | Bildnachweise in IndexedDB | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 281 | Behalten | Menüs & Speicher | Warnung bei Speicherfehlern | Getestet | Warnhinweis bei beschädigtem Stand und abgelehntem Speichern im Logiktest. |
| 282 | Behalten | Grafik & Technik | HTML5, CSS und JavaScript-Module | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 283 | Behalten | Grafik & Technik | Three.js und WebGL | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 284 | Behalten | Grafik & Technik | Lokale Bibliotheken ohne externe Abrufe | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 285 | Behalten | Grafik & Technik | GitHub Pages mit relativen Pfaden | Getestet | Statischer HTTP-Unterpfad, kein erneutes Live-Deployment |
| 286 | Behalten | Grafik & Technik | Prozedurale 3D-Modelle | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 287 | Behalten | Grafik & Technik | Canvas-Texturen | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 288 | Behalten | Grafik & Technik | PBR-Materialien | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 289 | Behalten | Grafik & Technik | Echtzeitschatten | Offen | Keine Abnahme |
| 290 | Behalten | Grafik & Technik | Umgebungslicht und Farbräume | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 291 | Behalten | Grafik & Technik | Reflexionen | Teilweise | Reale Spiegelkameras und Sichtfeldprüfung, keine allgemeinen Spiegelungen |
| 292 | Behalten | Grafik & Technik | Maßstäbliche Geometrie | Teilweise | Vereinfachte Maße, feste Prüftour, ID- und Buchungstests. Kein vollständiger Beweis aller Zustände |
| 293 | Behalten | Grafik & Technik | Feste Physikschritte | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 294 | Behalten | Grafik & Technik | Reproduzierbare Zufallswelt | Teilweise | Vereinfachte Maße, feste Prüftour, ID- und Buchungstests. Kein vollständiger Beweis aller Zustände |
| 295 | Behalten | Grafik & Technik | Eindeutige Paketorte und Schutz vor Doppelbuchungen | Teilweise | Vereinfachte Maße, feste Prüftour, ID- und Buchungstests. Kein vollständiger Beweis aller Zustände |
| 296 | Behalten | Grafik & Technik | Nachladen von Stadtzellen | Offen | Keine Abnahme |
| 297 | Behalten | Grafik & Technik | Instancing | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 298 | Behalten | Grafik & Technik | Detailstufen nach Entfernung | Offen | Keine Abnahme |
| 299 | Behalten | Grafik & Technik | Sichtbarkeitsprüfung | Teilweise | Reale Spiegelkameras und Sichtfeldprüfung, keine allgemeinen Spiegelungen |
| 300 | Behalten | Grafik & Technik | Objektpools und Materialwiederverwendung | Teilweise | Three.js-Frustumprüfung, geteilte Materialien und Geometrien |
| 301 | Behalten | Grafik & Technik | Innenräume bei Bedarf laden | Offen | Keine Abnahme |
| 302 | Behalten | Grafik & Technik | Entfernte Akteure vereinfacht simulieren | Offen | Keine Abnahme |
| 303 | Behalten | Grafik & Technik | Adaptive Auflösung für Spiegel und Kamera | Teilweise | Auflösungen nach Grafikprofil, Aktualisierung sichtbarer Spiegel, keine automatische FPS-Regelung. |
| 304 | Behalten | Grafik & Technik | Grafikprofile | Getestet | Firefox, Messung im reduzierten Profil |
| 305 | Behalten | Grafik & Technik | Leistungsmessung und FPS-Ziele | Teilweise | Gemessene Werte je Grafikprofil im Prüfbericht |
| 306 | Behalten | Grafik & Technik | WebGL-Fehlermeldung | Getestet | Firefox headless ohne WebGL 2 |
| 307 | Behalten | Tests & Auslieferung | Prüftour Neustadt 01 | Getestet | Firefox bis Tag 2 einschließlich langer Prüftour. Kurze Karriereschicht zusätzlich in Chromium. |
| 308 | Behalten | Tests & Auslieferung | Automatisierte Logiktests | Getestet | Pruefung/logic.mjs |
| 309 | Behalten | Tests & Auslieferung | Manueller Spieltestplan | Umgesetzt | Manuelle Prüfschritte im Testprotokoll |
| 310 | Behalten | Tests & Auslieferung | Entwicklermodus mit Testfällen | Teilweise | Optionen für Fachbelegung und Baustelle im Tablet |
| 311 | Behalten | Tests & Auslieferung | Erreichbarkeit aller Ziele prüfen | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 312 | Behalten | Tests & Auslieferung | Touren auf Machbarkeit prüfen | Teilweise | Eingabetest mit festen Haltepunkten. Keine vollständige Prüfung aller Variationen |
| 313 | Behalten | Tests & Auslieferung | Bergung bei blockierten Objekten | Teilweise | Bergung zentriert den Wagen. Keine allgemeine Objektwiederherstellung |
| 314 | Behalten | Tests & Auslieferung | Tests für Speichern und Laden | Teilweise | Eingabetest mit festen Haltepunkten. Keine vollständige Prüfung aller Variationen |
| 315 | Behalten | Tests & Auslieferung | Grenzfälle bei Zeit und Alter | Getestet | Pruefung/logic.mjs |
| 316 | Behalten | Tests & Auslieferung | Langzeittest über mehrere Tage | Teilweise | 35 synthetische Abrechnungen, Browser bis Tag 2 |
| 317 | Behalten | Tests & Auslieferung | Browserprüfung in Chromium und Firefox | Getestet | Firefox bis Tag 2 einschließlich langer Prüftour. Kurze Karriereschicht zusätzlich in Chromium. |
| 318 | Behalten | Tests & Auslieferung | Prüfung unter Repository-Unterpfad | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 319 | Behalten | Tests & Auslieferung | Screenshot-Kontrolle | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 320 | Behalten | Tests & Auslieferung | Funktionsliste und Fortschrittsprotokoll | Getestet | Dateien und Archiv geprüft |
| 321 | Behalten | Tests & Auslieferung | Deutsche README und Lizenzen | Getestet | Dateien und Archiv geprüft |
| 322 | Behalten | Tests & Auslieferung | Statische Release-Fassung | Getestet | Dateien und Archiv geprüft |
| 323 | Behalten | Tests & Auslieferung | ZIP-Archiv | Getestet | Dateien und Archiv geprüft |
| 324 | Vereinfachen | Steuerung & Körper | Ausdauer und Erschöpfung | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 325 | Vereinfachen | Depot & Beladung | Ladungssicherung | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 326 | Vereinfachen | Fahrzeuge & Physik | Beladungsabhängige Beschleunigung | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 327 | Vereinfachen | Fahrzeuge & Physik | Realistische Bremswege | Teilweise | Lastfaktor und Fahrzeuggrenzen im Straßennetz. Kein vollständiges Fahrwerks- oder Höhenmodell. |
| 328 | Vereinfachen | Fahrzeuge & Physik | Federung und Bordsteine | Offen | Keine Abnahme |
| 329 | Vereinfachen | Fahrzeuge & Physik | Ausschwenken und Höhenbegrenzungen | Teilweise | Lastfaktor und Fahrzeuggrenzen im Straßennetz. Kein vollständiges Fahrwerks- oder Höhenmodell. |
| 330 | Vereinfachen | Fahrzeuge & Physik | Verschmutzung | Offen | Keine Abnahme |
| 331 | Vereinfachen | Stadt & Bezirke | Zusammenhängende Open World | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 332 | Vereinfachen | Stadt & Bezirke | Straßenmarkierungen und Gehwege | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 333 | Vereinfachen | Stadt & Bezirke | Bäume und Straßenlaternen | Getestet | Neue Karte · Browserlauf, Bildvergleich oder Netztest in PRUEFBERICHT.md |
| 334 | Vereinfachen | Verkehr & Regeln | Fußgänger mit Tagesabläufen | Offen | Keine Abnahme |
| 335 | Vereinfachen | Handscanner | Akkustand und Dockingstation | Teilweise | Akku mit Laden per P am Fahrerhaus |
| 336 | Vereinfachen | Bewohner & Dialoge | 3D-Bewohner | Teilweise | Unterschiedliche Kleidung und Haare, einfache Armbewegung, gezeichnete Unterschrift. |
| 337 | Vereinfachen | Bewohner & Dialoge | Klingeln und Wartezeit | Teilweise | Bewohner, Kurztext, Tür, Arm und Signaturlinie. Vereinfachte Reaktion |
| 338 | Vereinfachen | Bewohner & Dialoge | Animierte Haustüren | Getestet | Browserlauf Neustadt 01, siehe TESTPROTOKOLL-ALT.md |
| 339 | Vereinfachen | Bewohner & Dialoge | Kundendialoge | Teilweise | Bewohner, Kurztext, Tür, Arm und Signaturlinie. Vereinfachte Reaktion |
| 340 | Vereinfachen | Bewohner & Dialoge | Blickkontakt und Paketübergabe | Teilweise | Bewohner, Kurztext, Tür, Arm und Signaturlinie. Vereinfachte Reaktion |
| 341 | Vereinfachen | Bewohner & Dialoge | Sichtbar unterschreibender Bewohner mit Handanimation | Teilweise | Unterschiedliche Kleidung und Haare, einfache Armbewegung, gezeichnete Unterschrift. |
| 342 | Vereinfachen | Wetter & Zeit | Fließende Wetterwechsel | Teilweise | Regentag und Wischmaske, kein Starkregen |
| 343 | Vereinfachen | Wetter & Zeit | Schnee und Glätte | Teilweise | Verlängerter Bremsweg, keine Schneedecke |
| 344 | Vereinfachen | Wetter & Zeit | Verdeckte Hausnummern | Offen | Keine Abnahme |
| 345 | Vereinfachen | Wetter & Zeit | Frost und Scheiben freikratzen | Offen | Keine Abnahme |
| 346 | Vereinfachen | Wetter & Zeit | Gewitter und Blitze | Offen | Keine Abnahme |
| 347 | Vereinfachen | Sounddesign | Web Audio API | Umgesetzt | Im Quellcode, kein eigener Abnahmetest |
| 348 | Vereinfachen | Sounddesign | Räumliche Geräusche und Entfernung | Offen | Keine Abnahme |
| 349 | Vereinfachen | Sounddesign | Abschirmung und Innenraumfilter | Offen | Keine Abnahme |
| 350 | Vereinfachen | Sounddesign | Hall in Treppenhäusern und Tiefgaragen | Offen | Keine Abnahme |
| 351 | Vereinfachen | Sounddesign | Schritte je nach Untergrund | Teilweise | Einfache Web-Audio-Töne, kein vollständiges Klangmodell |
| 352 | Vereinfachen | Sounddesign | Türen und Gartentore | Offen | Keine Abnahme |
| 353 | Vereinfachen | Sounddesign | Unterschiedliche Klingeln | Teilweise | Einfache Web-Audio-Töne, kein vollständiges Klangmodell |
| 354 | Vereinfachen | Sounddesign | Fernseher und Musik aus Wohnungen | Offen | Keine Abnahme |
| 355 | Vereinfachen | Sounddesign | Vogelgesang | Offen | Keine Abnahme |
| 356 | Vereinfachen | Sounddesign | Kirchenglocken zur vollen Stunde | Offen | Keine Abnahme |
| 357 | Vereinfachen | Sounddesign | Regen auf dem Fahrzeugdach | Teilweise | Einfache Web-Audio-Töne, kein vollständiges Klangmodell |
| 358 | Vereinfachen | Sounddesign | Donner | Offen | Keine Abnahme |
| 359 | Vereinfachen | Sounddesign | Hundegebell | Offen | Keine Abnahme |
| 360 | Vereinfachen | Sounddesign | Straßenverkehr | Offen | Keine Abnahme |
| 361 | Vereinfachen | Sounddesign | Elektromotor | Teilweise | Geschwindigkeitsabhängiger Ton bei Fahrt, im Stand leise. Keine akustische Abnahme. |
| 362 | Vereinfachen | Sounddesign | Verbrennungsmotor | Teilweise | Einfache Web-Audio-Töne, kein vollständiges Klangmodell |
| 363 | Vereinfachen | Sounddesign | Wischergeräusche | Teilweise | Einfache Web-Audio-Töne, kein vollständiges Klangmodell |
| 364 | Vereinfachen | Sounddesign | Klappernde Sackkarre | Offen | Keine Abnahme |
| 365 | Vereinfachen | Sounddesign | Karton und Klebeband | Offen | Keine Abnahme |
| 366 | Vereinfachen | Sounddesign | Briefkastendeckel | Offen | Keine Abnahme |
| 367 | Streichen | Steuerung & Körper | Taschenlampe | Ausgeschlossen | Laut Auswahl |
| 368 | Streichen | Steuerung & Körper | Animierte Hände und Finger | Ausgeschlossen | Laut Auswahl |
| 369 | Streichen | Steuerung & Körper | Kopfbewegung beim Gehen | Ausgeschlossen | Laut Auswahl |
| 370 | Streichen | Steuerung & Körper | Atmung und Schnaufen | Ausgeschlossen | Laut Auswahl |
| 371 | Streichen | Steuerung & Körper | Sichtbarer Atem bei Kälte | Ausgeschlossen | Laut Auswahl |
| 372 | Streichen | Steuerung & Körper | Muskelbelastung und Tragtempo | Ausgeschlossen | Laut Auswahl |
| 373 | Streichen | Steuerung & Körper | Hunger | Ausgeschlossen | Laut Auswahl |
| 374 | Streichen | Steuerung & Körper | Durst | Ausgeschlossen | Laut Auswahl |
| 375 | Streichen | Steuerung & Körper | Toilettenbedarf | Ausgeschlossen | Laut Auswahl |
| 376 | Streichen | Steuerung & Körper | Nasse Kleidung und Kälte | Ausgeschlossen | Laut Auswahl |
| 377 | Streichen | Steuerung & Körper | Einzeln abschaltbare Bedürfnisse | Ausgeschlossen | Laut Auswahl |
| 378 | Streichen | Depot & Beladung | Verrutschende Ladung | Ausgeschlossen | Laut Auswahl |
| 379 | Streichen | Depot & Beladung | Reifen kontrollieren | Ausgeschlossen | Laut Auswahl |
| 380 | Streichen | Depot & Beladung | Lichter prüfen | Ausgeschlossen | Laut Auswahl |
| 381 | Streichen | Depot & Beladung | Mängel melden | Ausgeschlossen | Laut Auswahl |
| 382 | Streichen | Fahrzeuge & Physik | Kleiner Lieferwagen | Ausgeschlossen | Laut Auswahl |
| 383 | Streichen | Fahrzeuge & Physik | Hochdachtransporter | Ausgeschlossen | Laut Auswahl |
| 384 | Streichen | Fahrzeuge & Physik | Elektro-Lastenrad | Ausgeschlossen | Laut Auswahl |
| 385 | Streichen | Fahrzeuge & Physik | Bodenhaftung und Steigungen | Ausgeschlossen | Laut Auswahl |
| 386 | Streichen | Fahrzeuge & Physik | Aquaplaning | Ausgeschlossen | Laut Auswahl |
| 387 | Streichen | Fahrzeuge & Physik | Reifenspuren in Schnee und Schlamm | Ausgeschlossen | Laut Auswahl |
| 388 | Streichen | Fahrzeuge & Physik | Sichtbare Kratzer und Dellen | Ausgeschlossen | Laut Auswahl |
| 389 | Streichen | Fahrzeuge & Physik | Unfallschäden und Reparaturkosten | Ausgeschlossen | Laut Auswahl |
| 390 | Streichen | Fahrzeuge & Physik | Pannendienst und Bergung | Ausgeschlossen | Laut Auswahl |
| 391 | Streichen | Cockpit & Navi | Klimaanlage und Heizung | Ausgeschlossen | Laut Auswahl |
| 392 | Streichen | Cockpit & Navi | Beschlagene Scheiben und Lüftung | Ausgeschlossen | Laut Auswahl |
| 393 | Streichen | Cockpit & Navi | Radio mit Verkehrsmeldungen | Ausgeschlossen | Laut Auswahl |
| 394 | Streichen | Cockpit & Navi | Prozedurale Radiomusik | Ausgeschlossen | Laut Auswahl |
| 395 | Streichen | Stadt & Bezirke | Waldgebiet mit Funklöchern | Ausgeschlossen | Laut Auswahl |
| 396 | Streichen | Stadt & Bezirke | Hafen mit Schranken | Ausgeschlossen | Laut Auswahl |
| 397 | Streichen | Stadt & Bezirke | Universitätsviertel | Ausgeschlossen | Laut Auswahl |
| 398 | Streichen | Stadt & Bezirke | Wohnsiedlung mit Spielstraßen | Ausgeschlossen | Laut Auswahl |
| 399 | Streichen | Stadt & Bezirke | Bergviertel mit Serpentinen | Ausgeschlossen | Laut Auswahl |
| 400 | Streichen | Gebäude & Innenräume | Summender Türöffner | Ausgeschlossen | Laut Auswahl |
| 401 | Streichen | Gebäude & Innenräume | Studentenwohnheime | Ausgeschlossen | Laut Auswahl |
| 402 | Streichen | Gebäude & Innenräume | Lagerhallen mit Warenannahme | Ausgeschlossen | Laut Auswahl |
| 403 | Streichen | Gebäude & Innenräume | Krankenhäuser | Ausgeschlossen | Laut Auswahl |
| 404 | Streichen | Gebäude & Innenräume | Hotels | Ausgeschlossen | Laut Auswahl |
| 405 | Streichen | Gebäude & Innenräume | Einkaufszentren | Ausgeschlossen | Laut Auswahl |
| 406 | Streichen | Verkehr & Regeln | Radfahrer | Ausgeschlossen | Laut Auswahl |
| 407 | Streichen | Verkehr & Regeln | Ordnungsamt und Strafzettel | Ausgeschlossen | Laut Auswahl |
| 408 | Streichen | Verkehr & Regeln | Umzugswagen | Ausgeschlossen | Laut Auswahl |
| 409 | Streichen | Verkehr & Regeln | Schulschluss | Ausgeschlossen | Laut Auswahl |
| 410 | Streichen | Verkehr & Regeln | Einsatzfahrzeuge | Ausgeschlossen | Laut Auswahl |
| 411 | Streichen | Verkehr & Regeln | Traktoren | Ausgeschlossen | Laut Auswahl |
| 412 | Streichen | Verkehr & Regeln | Fußballspiele | Ausgeschlossen | Laut Auswahl |
| 413 | Streichen | Verkehr & Regeln | Straßenfeste | Ausgeschlossen | Laut Auswahl |
| 414 | Streichen | Verkehr & Regeln | Konkurrierende Lieferdienste | Ausgeschlossen | Laut Auswahl |
| 415 | Streichen | Handscanner | Ersatzakku | Ausgeschlossen | Laut Auswahl |
| 416 | Streichen | Handscanner | Regentropfen auf dem Display | Ausgeschlossen | Laut Auswahl |
| 417 | Streichen | Handscanner | Sonnenblendung | Ausgeschlossen | Laut Auswahl |
| 418 | Streichen | Handscanner | Verschmutzte Linse | Ausgeschlossen | Laut Auswahl |
| 419 | Streichen | Handscanner | Softwareabsturz und Neustart | Ausgeschlossen | Laut Auswahl |
| 420 | Streichen | Handscanner | Papierliste bei Ausfall | Ausgeschlossen | Laut Auswahl |
| 421 | Streichen | Bewohner & Dialoge | Nachtschicht | Ausgeschlossen | Laut Auswahl |
| 422 | Streichen | Bewohner & Dialoge | Dauerhaftes Gedächtnis und Vertrauen | Ausgeschlossen | Laut Auswahl |
| 423 | Streichen | Bewohner & Dialoge | Hinweise auf Anwesenheitszeiten | Ausgeschlossen | Laut Auswahl |
| 424 | Streichen | Bewohner & Dialoge | Trinkgeld | Ausgeschlossen | Laut Auswahl |
| 425 | Streichen | Bewohner & Dialoge | Live-Tracking und Kunden am Transporter | Ausgeschlossen | Laut Auswahl |
| 426 | Streichen | Bewohner & Dialoge | Identitätsabgleich am Fahrzeug | Ausgeschlossen | Laut Auswahl |
| 427 | Streichen | Bewohner & Dialoge | Zusatzaufträge der Disposition | Ausgeschlossen | Laut Auswahl |
| 428 | Streichen | Zustellung & Sonderfälle | Zollgebühren | Ausgeschlossen | Laut Auswahl |
| 429 | Streichen | Zustellung & Sonderfälle | Bargeld und Wechselgeld | Ausgeschlossen | Laut Auswahl |
| 430 | Streichen | Zustellung & Sonderfälle | Quittung und separate Kassenabrechnung | Ausgeschlossen | Laut Auswahl |
| 431 | Streichen | Wetter & Zeit | Nebel | Ausgeschlossen | Laut Auswahl |
| 432 | Streichen | Wetter & Zeit | Sturm und verwehte Karten | Ausgeschlossen | Laut Auswahl |
| 433 | Streichen | Wetter & Zeit | Hitze | Ausgeschlossen | Laut Auswahl |
| 434 | Streichen | Wetter & Zeit | Stromausfälle | Ausgeschlossen | Laut Auswahl |
| 435 | Streichen | Wetter & Zeit | Pakete vor Nässe schützen | Ausgeschlossen | Laut Auswahl |
| 436 | Streichen | Sounddesign | Gespräche hinter Türen | Ausgeschlossen | Laut Auswahl |
