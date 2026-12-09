# Version 5.1 – Etappe 1 nach der ersten Erprobung

**Stand:** 09.12.2026 · Branch `fassung-5-1-etappe-1` (baut auf 5.0 auf).

## Anlass

Rückmeldung der Lehrkraft nach der ersten Stunde mit Arbeitsblatt 1 (09.12.2026):

- Der Einstieg (Deckblatt, Szene) trägt.
- Nicht klar wurde: Was ist Herrschaft? Was ist Demokratie? Was unterscheidet Herrschafts-, Gesellschafts- und Lebensform?
- Das Legen war »so semi«: Die Zuordnung der Begriffe war teils fraglich; die Verbindungen im Netz haben nicht funktioniert.
- Die Fallkarten in Auftrag 4 trugen von der Grundidee her. Sie sollen aber nicht fragen »Welche Form ist das?«, sondern einen Zwischenschritt haben: Welche demokratischen Prinzipien werden beachtet oder verletzt? Erst danach: Welche Form ist für die Kita entscheidend?
- Die Quintessenz der Stunde: Kinderkonferenzen und Kita-Verfassungen gibt es – manchmal sind sie nur ein Deckmantel. Entscheidend ist, was am Essenstisch passiert. Demokratie in der Kita ist vor allem Lebensform.
- Der eigene Satz (Auftrag 5) soll induktiv aus den Fällen entstehen; die Ergebnisse von Auftrag 4 sollen dort wieder sichtbar sein.
- Dazu: eine Lehrkraftansicht mit Passwort, in der alles offen ist und die Erwartungshorizonte stehen – und eine Warnung beim Schließen, den Stand als Datei zu sichern.

## Was sich geändert hat

| Auftrag | vorher (5.0) | jetzt (5.1) |
| --- | --- | --- |
| 2 | Lesen und markieren, danach die drei Formen | erst **Herrschaft** (Definition und Prüffrage »Mittagsruhe«), dann **Demokratie** (Wortherkunft, Antwort auf die Frage nach der Herrschaft), dann Lesen und markieren; danach die drei Formen mit **Ort, Definition, Leitfrage, Merkmalen** und »So unterscheiden Sie die drei« |
| 3 | Begriffsnetz legen und verbinden, 20 Min. | **die drei Definitionen über der Matte**, zwölf Begriffe neu zugeschnitten (je vier mit klarem Schwerpunkt, Merkmale nach Himmelmann 2016), Feldnamen zwischen den Formen ausgeschrieben, **keine Verbindungen**, 15 Min. |
| 4 | ein Kita-Fall je Gruppe, Dreibein: vermuten, prüfen, umbauen | **sieben kurze Fälle** (A–F wie bisher, G »Der Mittagstisch« neu als Gegenbeispiel ohne Konferenz und Verfassung): je Prinzip *beachtet* oder *verletzt*, dann der Vorschlag mit Begründung. Ab fünf Fällen **das Bild aus den Fällen** (Prinzipien × Fälle, getrennt nach Alltag und fester Form) und die Frage **»Welche Form ist für die Kita entscheidend?«** – danach der Kernsatz: Demokratie findet am Esstisch statt. 25 Min. |
| 5 | Ihr Satz | darüber **das Bild aus Auftrag 4** und die eigene Antwort zur Form; neue Kriterien (mindestens drei Prinzipien, jedes Kind, feste Formen richtig eingeordnet) |
| 6 | Praxisstelle mit dem Dreibein | Praxisstelle mit den sechs Prinzipien |

Die sechs Prinzipien folgen den Fragen der Lehrkraft aus der Sicht des Kindes: Kinderrechte (auch das Nein) · Partizipation · Begründung · Beschwerde · Minderheitenschutz · Verantwortung.

**Neu für alle Blätter:**

- **Lehrkraftansicht** auf jeder Hinweisseite (`#eN/lk`): Passwort → alle Aufträge offen, Erwartungshorizont oben an jedem Auftrag (eingeklappt), alle Erwartungshorizonte auf der Hinweisseite. Verschlüsselt eingebettet (`src/lk-kiste.js`), Klartext nur in `privat/`. Bisher mit Inhalt: Etappe 1, darin der Mustersatz der Lehrkraft zu Auftrag 5.
- **Erinnerung ans Sichern:** »Nicht gesichert« im Kopf, Warnbildschirm mit drei Schritten, Nachfrage des Browsers beim Schließen, Erinnerung beim nächsten Öffnen, »Stand als Datei sichern« vor »Fertig?« am Ende jedes Blatts.

## Speicherschlüssel

- Neu: `e1.herrschaft`, `e1.legen` (ersetzt `e1.netz` – andere Karten), `e1.f.A` … `e1.f.G` und `e1.f.runde`, `e1.form`, `e1.praxis` (Prinzipien).
- Weiter genutzt: `e1.vor`, `e1.max`, `e1.lese`, `e1.spur`, `e1.nach`, `e1.selbst`, `e1.stimme`, `e1.extra`, `e1.praxis.schritt`.
- Nicht mehr gezeigt: `e1.netz` (Begriffsnetz mit Verbindungen) und `e1.fall` (Dreibein). Die Daten bleiben auf den Geräten, werden aber nicht mehr angezeigt. Wer Auftrag 3 oder 4 in Fassung 5.0 bearbeitet hat, sieht sie wieder als offen.
- Neu im Stand: `fp`, `gfp`, `aend`, `gesichert` – für die Erinnerung ans Sichern; sie enthalten keine Inhalte.

## Offen

- Wohin sollen die Lernenden die gesicherte Datei legen? Im Moment steht dort »in Ihren Ordner für das Wahlfach« (`sicherOrt` in `src/daten-jahr.js`).
- Das Passwort ist ein einzelnes Wort. Wer den Quelltext hat, kann es mit etwas Aufwand erraten. Für Erwartungshorizonte, die geheim bleiben müssen, ein längeres Passwort setzen (Werkzeug: `tools/lk-werkzeug.html`).
- Am Original zu prüfen: Himmelmann 2016 (Seitenangaben, sinngemäße Wiedergabe »sonst fehlt der Boden«), Weber 1922, Art. 2 UN-KRK im Wortlaut der Fälle B und F, Erbsen-Szene (Doll, Herrmann u. a. 2020, S. 25 f.).
- Erwartungshorizonte für die Etappen 2 bis 8.
