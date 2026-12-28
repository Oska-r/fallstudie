# Memory

Eine Web-Applikation zum Memory-Spielen, erstellt mithilfe von HTML, CSS und JavaScript zur Fallstudie im Kurs Web Engineering.

## Starten

- Online: https://oska-r.github.io/fallstudie/
- Lokal: `index.html` im Browser öffnen

## Spielregeln

- Zu Beginn gibt man seinen Namen ein.
- Pro Runde werden zwei der 16 Karten aufgedeckt.
- Gleiche Karten bleiben offen, ungleiche werden nach 3 Sekunden wieder verdeckt.
- Das Spiel endet, wenn alle 8 Paare gefunden sind.

## Aufbau

Das Projekt ist in `index.html` für die Startseite, die Namenseingabe und das Spielfeld, `style.css` für das Aussehen, `index.js` für die Spiellogik und den Ordner `images/` für die Kartenbilder aufgeteilt.

## Funktionsweise

- Sections: Der `main`-Teil des HTML ist in 3 `section`-Elemente unterteilt, die jeweils für den Beginn, die Namenseingabe
und das Spiel an sich eingeblendet werden, während die anderen mit `hidden` ausgeblendet werden.
- Karten mischen: Sobald ein Name eingegeben wurde und das Spiel beginnt, wird für jedes benötigte
Paar eine Zahl festgelegt (0 bis `number_of_pairs - 1`) und diese Zahl zweimal in das Array `available_cards` gelegt. Danach wird über das gesamte Feld iteriert und für jede Karte
ein `button`-Element erstellt. Dem Feld wird eine zufällige Zahl aus `available_cards` zugewiesen, diese Zahl wird dann aus `available_cards` entfernt.
- Karten vergleichen: Sobald eine Karte angeklickt wird, wird `card_clicked` aufgerufen.
  1. Falls momentan bereits 2 ungleiche Karten angezeigt werden, bricht die Funktion aufgrund von `waiting` sofort ab.
  2. Sonst wird die Variable `clicks` erhöht und das Bild der angeklickten Karte angezeigt.
  3. Wenn `clicks` bei 2 ist, wird überprüft, ob die angeklickte Karte dieselbe Zahl aus `game_field` hat wie die vorherige angeklickte Karte, deren ID immer gespeichert wird.
     - Falls ja, bleiben beide Karten deaktiviert und `solved` wird um 1 erhöht. Ist `solved` so groß wie `number_of_pairs`, ist das Spiel vorbei.
     - Falls nein, wird `waiting` auf `true` gesetzt und die Karten werden mittels `setTimeout` nach 3 Sekunden wieder verdeckt.

## KI-Nutzung

Der Code und die Texte sind alle selbst geschrieben. Am Ende des Projektes habe ich Claude das Projekt reviewen lassen um auf Tippfehler, unschöne Struktur und kleinere inhaltliche Verbesserungen hinzuweisen (das Ergänzen von ? auf umgedrehte Karten, die Nutzung eines Formulars im HTML statt eines normalen Buttons mit `event.preventDefault()` im JavaScript und die Ergänzung eines Titels für die Karten für Screen-reader).

## Bilder

Alle verwendeten Bilder sind nach Angaben von Wikimedia Commons gemeinfrei.
