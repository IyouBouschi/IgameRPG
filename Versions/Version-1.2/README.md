# IgameRPG – Version 1.2

Eigenständige Überarbeitung der Startseite auf Grundlage der bereitgestellten Designvorlage `WebSiteDesign/Website_Design.jpg`.

## Ziel der Überarbeitung

Die Seitenkomposition wurde in Version 1.2b weiter an die Vorlage angenähert:
- kompakte, gerahmte Kopfzeile mit Markenemblem, horizontaler Navigation und Hinweis auf die Anope-Registrierung;
- großflächiger Hero-Bereich mit Werwolf-Emblem links, kleiner Laterne daneben sowie mechanischer Uhr- und Kerzenständer-Dekoration rechts;
- drei Spielkarten direkt in die Hero-Komposition integriert, mit vorhandenen Rahmen- und Emblemgrafiken;
- drei kompakte Informationsfelder;
- schmaler Community-Streifen und mehrspaltiger Footer.

## Vorhandene Repository-Assets

Die Version bindet vorhandene Dateien direkt aus dem Repository ein. Es werden keine neuen Bilder erzeugt oder bestehende Assets dupliziert.

- `../../images/hero.jpg`
- `../../images/werwolf.png` und `../../images/latern.png` – transparente Hero-Embleme
- `../../images/embleme/emblen1.png` bis `emblen4.png`
- `../../images/ornaments/ornaments.png`
- `../../images/rahmen/rahmen1.png` und `rahmen2.png`
- `../../images/rpg-rahmen/rpg-rahmen1.png`

## Dateien

- `index.html` – Seitenstruktur und Inhalte
- `styles.css` – Gestaltung und responsive Layouts
- `app.js` – mobiles Menü und Spielwelt-Auswahl

## Test

Den Ordner `Version-1.2` zusammen mit dem bestehenden Repository-Ordner `images` auf dem Webserver bereitstellen. Die relative Asset-Verknüpfung setzt voraus, dass `Versions/Version-1.2/` und `images/` in der bestehenden Repository-Struktur liegen.

Es ist kein Build-Schritt erforderlich.

## Abgrenzung

Die Links zu Chat, Forum, Infoportalen, rechtlichen Seiten und Anope IRC Services sind gestalterische Anker bzw. vorbereitete Navigationspunkte. Es werden keine nicht vorhandenen Backend-Dienste oder Registrierungsendpunkte erfunden.
