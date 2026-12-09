# Demokratiebildung in der frühen Kindheit

Digitaler Leitfaden für das Wahlfach »Demokratie, jetzt und in Zukunft: Demokratiebildung in der frühen Kindheit« (Fachschule für Sozialpädagogik, Abschlussklasse, Tablet-Klasse).

**Stand:** Version 5.3 vom 09.12.2026 – Phasen als Band an jedem Auftrag (alle Blätter), in Etappe 1 Fachtext in Stufen, Wörterhilfe und Leseweg; 5.2.1: Quellen im Esstisch-Input am Original geprüft; Version 5.2: Etappe 1 neu gegliedert (Zeichnung zur Szene, Grundbestandteile und Hypothese, Fachtext mit Lesewerkstatt, Demokratie am Esstisch mit Dewey, Urteil); dazu seit 5.1 Lehrkraftansicht mit verschlüsselten Erwartungshorizonten und Erinnerung ans Sichern. Etappe 1 ist in Fassung 5.0 erprobt, die übrigen Blätter sind Entwurf. Was sich geändert hat und warum: [`docs/version-5.3.md`](docs/version-5.3.md), [`docs/version-5.2.md`](docs/version-5.2.md), [`docs/version-5.1.md`](docs/version-5.1.md), [`docs/version-5.0.md`](docs/version-5.0.md) und [`docs/version-4.0.md`](docs/version-4.0.md).

## Was hier liegt

`index.html` ist die ganze Seite in einer Datei. Sie läuft ohne Netz und lädt nichts von fremden Servern.

| Bereich | Adresse | Inhalt |
| --- | --- | --- |
| Jahreskompass | `#start` | Acht Etappen durch das Schuljahr, in der Mitte die Kinderrechte. Darunter: die Arbeitsblätter mit Fortschritt, der rote Faden (ein Satz je Etappe und eine eigene Antwort auf jede Leitfrage), Sichern und Laden als Datei, der Vortrag in drei Teilen. |
| Arbeitsblatt Etappe 1 | `#e1` | »Drei Formen – ein Ganzes«, Doppelstunde, neun Aufträge und Zusammenfassung: Grundbestandteile, Fachtext zu den drei Formen, Legen, Demokratie am Esstisch, sieben Kita-Fälle, eigener Satz, Urteil. |
| Arbeitsblatt Etappe 3 | `#e3` | »Kinder haben Rechte«, Doppelstunde, neun Aufträge, mit der Ausstellung »Kinderrechte im Kita-Alltag«. |
| Arbeitsblatt Etappe 2 | `#e2` | »Warum gerade die Kita?«, Doppelstunde, sieben Aufträge: vier Gründe aus der Forschung, Einwände, Antwort für den Elternabend. |
| Arbeitsblatt Etappe 4 | `#e4` | »Macht und Haltung«, acht Aufträge: das Machtgefälle, einladende und verschließende Sätze, vier Merkmale demokratischer Haltung, Handlungsleitlinie. |
| Arbeitsblatt Etappe 5 | `#e5` | »Kinder beteiligen – aber wie?«, acht Aufträge: Mopslied, Fall Matschhose, Beteiligung oder Schein, Kinderkonferenz · Beschwerdeweg · Kita-Verfassung, Beteiligungsformat mit Ampel. |
| Arbeitsblatt Etappe 6 | `#e6` | »Demokratie im Alltag«, sieben Aufträge: vier Orte im Alltag, Fassade oder Willkür, Beteiligungscheck. |
| Arbeitsblatt Etappe 7 | `#e7` | »Haltung zeigen«, acht Aufträge: die Grenze der Kontroverse, Fakten statt Pauschalurteil (Stand 18.11.2026), fünf Schritte im Gespräch. |
| Arbeitsblatt Etappe 8 | `#e8` | »Ihr Praxisprojekt«, sieben Aufträge: was Kinder in Demokratie können, Projektideen prüfen, der Steckbrief des eigenen Projekts. |
| Ein Auftrag | `#e3/a5` | Jeder Auftrag hat eine eigene Adresse (für QR-Codes und Links in Moodle). |
| Extra | `#e1/aX` … `#e8/aX` | Je eine freiwillige Aufgabe für die Praxisstelle. Zählt nicht zur Zeit und nicht zum Stand. |
| Hinweise für die Lehrkraft | `#e1/lk` … `#e8/lk` | Ablauf mit Zeiten, Lehrfunktion je Auftrag, Freigaben, Plenumsstellen, Kürzungen, Papierfrage, Status der Inhalte. Dort auch: »Alle Aufträge auf diesem Gerät freigeben« für das Smartboard. |

Alte Adressen führen weiter: `#heute` → `#e1`, `#heute-alle` → `#e1` mit allen Freigaben, `#ausstellung` → `#e3/a5`, `#etappe-3` → `#e3`.

## Fassung 5.0: Alle acht Etappen als Arbeitsblatt

Jede Etappe hat jetzt ein Arbeitsblatt für eine Doppelstunde, gebaut nach demselben Bogen wie Etappe 1 und 3: **erinnern** (drei Abruffragen zur vorigen Etappe) · **die Szene** aus dem Impulsvortrag mit Festlegung · **die eigene Position** auf einer Linie · **erarbeiten** (meist als Gruppenpuzzle) · **üben** · **ein eigenes Produkt** mit Kriterien nach dem Text · **Rückblick** mit Rückkehr zur ersten Position, Lernspur und »Das kann ich« · **Zusammenfassung** auf zwei Seiten · **Extra** für die Praxisstelle.

- Die Szene des früheren Einstiegsblatts ist jetzt Auftrag 2 und behält ihren Speicherschlüssel (`eN.szene`): Wer sich dort schon festgelegt hat, findet die Festlegung wieder. Die Notiz »In Ihrer Kita« aus dem Einstiegsblatt steht auf der Seite des Extras.
- Neue gemeinsame Bausteine in `src/blatt-bausteine.js`: Kartenrunde (links wählen, rechts lesen und festlegen), Legen in Spalten mit Vorschlag, Umformen (erst der eigene Satz, dann der Vorschlag), Ampel mit Wort, Produkt in mehreren Feldern, Zusammenfassung aus Daten.
- **Szenen bleiben oben:** Auf den Szenenseiten liegt der erste Knopf bei 1280 × 720 unter dem ersten Bildschirm. Das ist eine begründete Ausnahme von First-Action (entschieden am 18.11.2026): Die Szene steht vor der Festlegung.
- Etappe 4 und 7 tragen jeweils die erste Stunde ihrer Etappe (Curriculum, Einheit 6 bzw. Einheiten 21 bis 24). Vielfalt und Anti-Bias, Diskriminierungsformen und Desinformation folgen als eigene Stunden.

## Fassung 4.0: Das Blatt auf DIN-A4-Grundlage

Vorbild sind das Psycho-Labor (Einheit Motivation, Fassung 2.1) und seine Weiterführung im GGK-Labor (»Arbeitsblatt Geschichte«, Pilot M22, Stand 18.11.2026). Jedes Blatt sieht am Bildschirm aus und druckt wie ein Arbeitsblatt auf A4.

- **A4 ist die Regel:** höchstens 52,5 rem breit, links der Heftrand mit der Nummer des Auftrags, eckig, mit versetzter Platte in Eisblau statt weichem Schatten. **Breit** werden nur Aufträge, deren Material die Breite braucht: Begriffsnetz und Dreibein (Etappe 1, Auftrag 3 und 4) und die Hinweise für die Lehrkraft (Tabelle).
- **Blattkopf** auf jedem Blatt, auch im Druck: »Wahlfach Demokratiebildung · Leitfaden │ Etappe 3 von 8 · Arbeitsblatt │ Datum«.
- **Titel in einer Zeile:** »Arbeitsauftrag 7« steht klein über dem Titel.
- **Linien zum Schreiben** in jedem Schreibfeld. Beim Drucken wird jedes Feld zu Text auf Linien. Schreibaufträge gibt es zusätzlich als **Schreibblatt** mit leeren Linien für den Stift (Etappe 1, Auftrag 5, und die beiden Extras).
- **Paper-Proof** (gedruckt geprüft): Deckblatt eine Seite, Schreibblatt eine Seite, Zusammenfassung zwei Seiten, Plakat und Lernspur je eine Seite.
- **Register** mit Titel, Minuten und Stand in zwei Zeilen und kurzen Standwörtern (»nach Antwort«, »auf Ansage«; Vorleseprogramme hören den vollen Wortlaut). Darunter eingeklappt **Sichern · Laden · Ansicht:** Stand als Datei sichern und laden (auf jedem Blatt), Eingaben dieses Blatts löschen, Ansicht für den Beamer, Weniger Bewegung. Bei 1180 × 820 passen alle Einträge und die Werkzeuge ohne Scrollen.
- **Ansicht für den Beamer:** Grund und Blatt weiß, Schrift schwarz. Eine dunkle Ansicht gibt es bewusst nicht – das Blatt ist Papier.
- **Extra:** höchstens eine freiwillige Aufgabe je Arbeitsblatt, als letzter Eintrag im Register (eckiges Feld »＋«). Sie hängt an der eigenen Praxisstelle, verlangt eine Fundstelle aus dem Blatt und endet mit einem Satz zum eigenen Urteil; gezeigt wird sie im Gespräch. Keine Namen, keine Fotos von Kindern.
- **Kompass als Hefter:** Im roten Faden steht je Etappe der eigene Satz und »Das kann ich« – die eigene Einschätzung am Ende des Arbeitsblatts. Es erscheint nur, was schon bearbeitet ist.

## Der Blatt-Standard

Übernommen aus dem GGK-Labor (M22, Fassung 4.1) und gilt jetzt für jedes Blatt dieses Repositorys.

- **Register links** auf Papier: alle Aufträge mit Nummer, Sozialform, Minuten und Stand – *Sie sind hier · fertig · offen · öffnet auf Ansage · öffnet nach Ihrer Antwort*. Darüber der Fortschritt (»3 von 9 Aufträgen fertig«). Bei breiten Aufträgen (Begriffsnetz) schrumpft das Register auf die Nummern; unter 900 Pixel Breite wird es eine Leiste oben.
- **Rechts genau ein Auftrag** als Seite zum Scrollen, unten »‹ zurück« und »weiter ›«.
- **Deckblatt** je Blatt: Titel und Leitfrage, »Wo wir stehen« (Vortrag und die acht Etappen), Darum geht es, Am Ende können Sie, So läuft dieses Blatt.
- **Freigaben:** *offen* · *auf Ansage* (die Lernenden bestätigen »Unsere Lehrkraft hat freigegeben«) · *nach der eigenen Antwort*. Das ist eine Bremse gegen Vorblättern, kein Schutz.
- **Zusammenfassung** am Ende: »Das müssen Sie wissen« und »Das müssen Sie können«, genau zwei Seiten A4 zum Abheften (gedruckt geprüft), mit den eigenen Antworten.
- **Kästen** an jeder Aufgabe, sichtbar getrennt: Arbeitsauftrag · Das steckt dahinter · Das halten wir fest · Zurück in den Raum · Das brauchen Sie.

## Arbeitsblatt Etappe 3: Kinder haben Rechte

Leitfrage: *Geben wir Kindern Rechte – oder haben sie welche?* Der Tiefgang kommt aus dem Impulsvortrag, Teil II, Kapitel 4 (Korczak) und 5 (der gesetzliche Auftrag).

| Nr. | Auftrag | Min. | Freigabe | Was das Gerät tut (Kidu) |
| --- | --- | --- | --- | --- |
| 1 | Erst erinnern: drei Fragen zu Etappe 1 | 4 | offen | Verdecken |
| 2 | Ihre Position: »Wer Kinder liebt, braucht keine Kinderrechte.« | 5 | offen | Verdecken – die Festlegung bleibt stehen |
| 3 | Korczak zeigt sich selbst an; Republik der Kinder, Kernsatz des Vortrags | 10 | nach Auftrag 2 | Verdecken · Rückmelden |
| 4 | Was das Gesetz verlangt: Fall vermuten (mit Sicherheit), Kette Art. 12 → § 8 → § 45, Zeitleiste, Artikel 12 übersetzen, Sprachprobe »Recht oder Erlaubnis?« | 12 | auf Ansage | Verdecken · Stufen (zwei Lesestufen) |
| 5 | Rundgang durch die Ausstellung: sechs Plakate, je Szene ein Prüfstein mit Begründung; Alltagskarten für Schnelle | 25 | auf Ansage | Rückmelden – je Prüfstein mit Begründung |
| 6 | Ihr Plakat für die Kita, Vorschau beim Schreiben, Kriterien danach, Druck auf eine Seite A4 | 12 | nach drei Plakaten | Papierfrage: geht auch auf Papier |
| 7 | Worüber dürfen Kinder bei Ihnen bestimmen? Acht Karten in vier Spalten legen, Bild ab sechs Karten, eigener Schritt | 8 | offen | Ihr Bild auf einen Blick |
| 8 | Rückblick: zurück zur Position, Satz für die Lernspur, Selbsteinschätzung, Stimmkarte | 6 | nach dem Plakat | Verdecken – Rückkehr zur ersten Festlegung |
| Z | Zusammenfassung zum Abheften | 3 | nach Auftrag 8 | – |

## Arbeitsblatt Etappe 1: Drei Formen – ein Ganzes

Leitfrage: *Was ist Demokratie – und wo beginnt sie?* Fassung 5.2 (09.12.2026). Kernbotschaft aus dem Impulsvortrag: **Demokratie als Lebensform ist der zentrale Bestandteil der Demokratiebildung in der Kita.** Kinder lernen nicht das föderale System oder wie Gesetze entstehen – sie erleben Demokratie am Esstisch, beim Wickeln, im Streit (Dewey). Feste Formen helfen; ohne gelebten Alltag werden sie zum Deckmantel.

| Nr. | Auftrag | Min. | Freigabe |
| --- | --- | --- | --- |
| 1 | Drei Kinder am Fenster – mit Zeichnung: Position 0–10, dann Deutung der Szene | 7 | offen |
| 2 | Was gehört alles zur Demokratie? Kurz erinnert (Herrschaft, Demokratie), Lesetext markieren (»mehr als der Wille der Mehrheit«), Grundbestandteile auswählen; Überleitung: Wie sollen Kinder Demokratie lernen? – eigene Hypothese A · B · C, ohne Rückmeldung | 9 | nach Auftrag 1 |
| 3 | Fachtext »Drei Formen der Demokratie« nach dem Vortrag, wie in der Lesewerkstatt: Leseziel und Leseweg in vier Schritten, Stifte H · G · L · ?, Grundtext mit Wörterhilfe (erst vermuten, dann Erklärung), Vertiefung freiwillig, Text zuklappen, Vergleichstabelle aus dem Kopf, Sicherheit einschätzen, dann der Vorschlag | 18 | auf Ansage |
| 4 | Zwölf Begriffe legen (Festigung), die drei Definitionen über der Matte | 8 | nach Auftrag 3 |
| 5 | Welche Demokratie sollen Kinder lernen? Eigene Hypothese sichtbar, selbst festlegen, dann Input »Demokratie lernen Kinder am Esstisch« (Dewey, Erbsen-Szene, Wickeln, Kinderkonferenz als Deckmantel, § 45) und Abgleich; erst danach die Rückmeldung | 12 | auf Ansage |
| 6 | Was zählt in der Kita? Brücke von den Grundbestandteilen zu sechs Prinzipien, sieben Fälle beachtet · verletzt, Bild aus den Fällen – ohne Formfrage | 15 | nach Auftrag 5 |
| 7 | Ihr Satz: »Demokratie beginnt in der Kita, wenn …« – das Bild aus Auftrag 6 darüber | 6 | auf Ansage |
| 8 | Ihr Urteil (Schlussplädoyer): Um welche Form geht es? Mit zwei Beispielen, Abgrenzung und Dewey; Vertiefung freiwillig: die Kontroverse Erfahrung oder Unterricht (Beutel 2025) | 9 | nach Auftrag 7 |
| 9 | Rückblick, Selbsteinschätzung, freiwillig: die eigene Praxisstelle mit den sechs Prinzipien | 5 | nach Auftrag 8 |
| Z | Zusammenfassung zum Abheften | 3 | nach Auftrag 9 |

Die sechs Prinzipien aus der Sicht des Kindes: **Kinderrechte** (Werden meine Rechte geachtet – auch mein Nein?) · **Partizipation** (Darf ich mitentscheiden?) · **Begründung** (Werden Regeln und Verbote begründet?) · **Beschwerde** (Darf ich mich beschweren – und passiert dann etwas?) · **Minderheitenschutz** (Wird auf die Wenigen geachtet?) · **Verantwortung** (Traut man mir etwas zu?).

## Die acht Etappen

Der Vortrag ist das Kerncurriculum. Die Etappen 1 bis 6 und 8 folgen seinen Kapiteln; Etappe 7 nimmt das erste Kapitel (»Was steht auf dem Spiel?«) wieder auf.

| Nr. | Etappe | Szene | Im Vortrag | Blatt |
| --- | --- | --- | --- | --- |
| 1 | Demokratie verstehen | Drei Kinder am Fenster | Teil I | Arbeitsblatt |
| 2 | Warum gerade die Kita? | »Wir brauchen einen Chef« | Teil II, Kapitel 3 | Arbeitsblatt |
| 3 | Kinder haben Rechte | Korczak zeigt sich selbst an | Teil II, Kapitel 4–5 | Arbeitsblatt |
| 4 | Macht und Haltung | »Wollt ihr heute rausgehen?« | Teil III, Kapitel 13 | Arbeitsblatt |
| 5 | Strukturen, die verlässlich sind | Das Mopslied | Teil II, Kapitel 6 · Teil III, Kapitel 10 | Arbeitsblatt (aus DS 4) |
| 6 | Demokratie im Alltag | »Erbsen esse ich nicht!« | Teil III, Kapitel 11–12 | Arbeitsblatt |
| 7 | Haltung zeigen | Beim Abholen | Teil I, Kapitel 1 – weitergedacht | Arbeitsblatt |
| 8 | Ihr Praxisprojekt | Der Mülleimer | Teil III, Kapitel 14–15 | Arbeitsblatt |

Wo die Klasse gerade steht, legt `hier` in `src/daten-jahr.js` fest (0 = Etappe 1). Nur dort umstellen.

## Entscheidungen

- **Phasen als Band** (09.12.2026, Fassung 5.3, wie im GGK-Labor): Einstieg · Erarbeitung · Konsolidierung · Transfer – als Farbband an jeder Registerzeile, als Wort über jedem Auftrag und als Zwischenzeile im Ablauf des Deckblatts. Die Zusammenfassung ist der Abschluss ohne Band. Zuordnung in Etappe 1 von der Lehrkraft: 1 Einstieg · 2–3 Erarbeitung · 4–7 Konsolidierung · 8–9 Transfer. Die übrigen Blätter behalten ihre Zuordnung aus 5.0, nur umbenannt (»Sichern und üben« → Konsolidierung, »Übertragen und Ausblick« → Transfer) – beim nächsten Einsatz je Blatt prüfen. Kompetenz-Ziele je Auftrag sind bewusst noch nicht dabei: Dafür fehlt ein Kompetenzmodell.
- **Blatt-Standard für alle Blätter** (17.11.2026). Die Etappenfenster von Version 2.1 sind in Deckblatt und Register aufgegangen; »Ihr Weg durch diese Etappe« steht jetzt im Kompass und auf dem Deckblatt.
- **Umfang:** Die Arbeitsblätter tragen eine ganze Doppelstunde, gemeinsam geführt am Smartboard. Positionslinie, Rundgang im Plenum und Stimmkarten bleiben im Raum; jeder Auftrag nennt in »Zurück in den Raum«, wann das Gerät beiseitegelegt wird.
- **Anrede:** »Sie« (erwachsene Lernende).
- **Interaktionsmuster:** Etappe 3 hat drei Muster der Stunde – Einfachwahl mit Erklärung je Option und eigener Begründung · Satzanfang mit Kriterienvergleich (Übersetzung, Plakat) · Zuordnen in Spalten. Dazu kommen die Rituale, die jedes Blatt gleich hat: Erst erinnern, Position am Anfang und Rückkehr am Ende, Selbsteinschätzung, Stimmkarte. Etappe 1 (Fassung 5.2) hat drei Muster: Festlegen vor der Rückmeldung (Szene, Hypothese, Form – die Hypothese bekommt ihre Rückmeldung erst in Auftrag 5) · Markieren im Text (Lesetext, Fachtext mit Stiften) · Zuordnen mit Begründung (Grundbestandteile, Matte, Prinzipien je Fall); das Bild aus den Fällen bündelt nur, was schon festgelegt ist. Satz und Urteil sind Produkte mit Kriterien nach dem eigenen Text. Die Verbindungen im Begriffsnetz und das Dreibein sind nach der Erprobung gestrichen.
- **Interaktionsmuster der Fassung 5.0** (je Blatt höchstens drei, dazu die Rituale Abruf, Positionslinie, Lernspur, Stimmkarte): Etappe 2 – Einfachwahl mit Erklärung je Option (Szene, vier Gründe, Einwände) · Satzanfang mit Kriterienvergleich (Antwort für den Elternabend). Etappe 4 – Einfachwahl · eigener Satz, dann Vorschlag (Umformen) · Zuordnen in Spalten (vier Merkmale). Etappe 5 – Einfachwahl (Ecken, drei Verfahren) · Zuordnen in Spalten (Stufen) · Selbsteinschätzung mit Wort (Ampel). Etappe 6 – Einfachwahl (vier Orte) · Zuordnen in Spalten (Fassade oder Willkür) · Ampel mit Wort und Satzanfang mit Kriterien. Etappe 7 – Zuordnen in Spalten (die Grenze) · Einfachwahl (Fakten) · eigener Satz, dann Vorschlag (fünf Schritte). Etappe 8 – Einfachwahl (Fähigkeiten, Projektideen) · Produkt in Feldern mit Kriterien (Steckbrief). Jedes Muster verlangt eine Festlegung vor der Rückmeldung.
- **Rückmeldung erst nach der Festlegung:** Die Rückmeldetexte kommen erst nach »Festlegen« ins Dokument, auch nicht vorher für Vorleseprogramme (geprüft). Bei Deutungsfragen gestuft: zentral · auch begründbar · passt kaum.
- **Fortschritt** zählt erledigte Aufträge, keine Klicks. Etappe 3, Auftrag 5 ist fertig mit drei Plakaten; Etappe 1: Auftrag 2 mit Lesetext, Grundbestandteilen und Hypothese; Auftrag 3 mit dem Vergleich; Auftrag 4 mit allen zwölf Karten; Auftrag 5 mit Wahl und Abgleich; Auftrag 6 mit fünf verglichenen Fällen.
- **Bewegung:** nur nach einer Handlung – Rückmeldung und Karten blenden in 180 bis 240 ms ein, der Stempel »festgelegt« in 320 ms, die Nadel des Kompasses dreht in 800 ms. »Weniger Bewegung« im System oder per Schalter (im Register und auf der Startseite) hält alles an; der Schalter bleibt gespeichert.
- **Speichern:** alles im `localStorage` unter `wpb-demokratie-leitfaden:v4` – Auswahlen, Legebilder und jetzt auch die Texte, damit die Lernspur hält. Ein Stand aus Version 2 (`…:v3`) wird beim ersten Öffnen übernommen (nur Auswahlen; Texte lagen damals nur in der Sitzung), bearbeitete Aufträge sind danach freigegeben. **Sichern und Laden als Datei** auf der Startseite, damit nichts verloren geht, wenn Gerät oder Browser wechseln. »Eingaben dieses Blatts löschen« im Register, »Alle Eingaben löschen« auf der Startseite, beide mit Rückfrage auf der Seite. **Erinnerung ans Sichern (seit 5.1):** Kam seit dem letzten »Stand als Datei sichern« etwas dazu, steht oben »Nicht gesichert« (antippen öffnet den Warnbildschirm mit drei Schritten). Beim Schließen fragt der Browser nach – Safari auf dem iPad kennt diese Nachfrage nicht; darum erscheint der Warnbildschirm auch beim nächsten Öffnen (wenn die letzte Arbeit älter als 20 Minuten und ungesichert ist) und am Ende jedes Blatts (»Stand als Datei sichern« vor »Fertig?«). Wohin die Datei soll, steht in `sicherOrt` in `src/daten-jahr.js`.
- **Lehrkraftansicht mit Passwort (seit 5.1):** Die Hinweise für die Lehrkraft (`#e1/lk` …) bleiben offen. Mit dem Passwort öffnet sich die Lehrkraftansicht: alle Aufträge frei, an jedem Auftrag oben eingeklappt der Erwartungshorizont, auf der Hinweisseite alle Erwartungshorizonte des Blatts. Sie gilt für den Tab und endet mit »Lehrkraft ✕« oben oder beim Schließen. Die Erwartungshorizonte stehen nur verschlüsselt in der Seite (`src/lk-kiste.js`, AES-GCM 256, PBKDF2-SHA-256 mit 600 000 Runden, eingebettet, nicht nachgeladen); das Passwort steht nirgends im Quelltext, Groß- und Kleinschreibung zählen nicht. Ein einzelnes Wort lässt sich erraten – das ist eine Bremse gegen Vorblättern, kein Tresor. Klartext nur in `privat/` (in `.gitignore`) und bei der Lehrkraft. Neu verschlüsseln: `LK_PASSWORT='…' node tools/lk-verschluesseln.js privat/erwartungshorizonte.json`, dann `python3 build.py` – oder ohne Kommandozeile mit `tools/lk-werkzeug.html`. Bisher gibt es Erwartungshorizonte für Etappe 1.
- **Datenschutz:** keine Namen, keine Antworten der Klasse im Repository. Aufträge mit Praxisbezug sind freiwillig und lassen eine ausgedachte Kita zu; bewertet wird nur das eigene Handeln.

## Status der Inhalte

- **Vorschlag, noch nicht geprüft:** Zuschnitt und Reihenfolge der acht Etappen, alle Rückmeldetexte und Einstufungen, die Zuordnung der Plakate zu den Prüfsteinen, die Anstöße zu den acht Karten in Etappe 3, Auftrag 7 (angelehnt an den Vortrag), die Vorschläge zu den Prinzipien je Fall in Etappe 1. Merkmale der drei Formen nach Himmelmann (2016), mit dem Text abgeglichen am 09.12.2026; Herrschaft sinngemäß nach Max Weber (1922).
- **Ausgedacht und so gekennzeichnet:** die Kita-Fälle A–G in Etappe 1 (G neu, angelehnt an die Erbsen-Szene), der Fall in Etappe 3, Auftrag 4, die sechs Szenen und sechs Alltagskarten der Ausstellung, die Szenen der Etappen 2, 4 und 7.
- **Aus dem Vortrag übernommen, am Original noch zu prüfen:** Bürgermeister-Szene, Korczak-Zitat (Korczak 1999, S. 273), Fröbel-Leitbild, Mopslied (nach Sturzenhecker; Quelle: Sturzenhecker 2019, Soziale Passagen 11, S. 139–154 – Nacherzählung noch abzugleichen), Mülleimer-Szene (Film 2008), Himmelmann 2004, Hansen/Knauer 2015; Lesetext der ersten Stunde (Schmidt 2010, Schultze 2015).
- **Am Original geprüft (09.12.2026, PDFs aus dem Materialordner):** BilDe-Befund »… noch kein Garant für Beteiligungserfahrungen …« bei Birnbacher, Durand, Költsch, Mielke, Spielhaus und Stadler (2023): Bildung und Demokratie. Empirische Perspektiven auf Kita und Schule. Beltz Juventa, S. 272 – im Vortrag als »Nentwig-Gesemann u. a. 2024, S. 134« und mit anderem Wortlaut angegeben. Erbsen-Szene bei Doll, Herrmann u. a. (2020, nifbe), S. 24 f. – Annas Alter und die drei Reaktionen sind im Vortrag ergänzt. Dewey deutsch (2000, S. 121) im zweiten Teil, abgeglichen am Zitat bei Birnbacher u. a. (2023, S. 11).
- **Herkunft offen:** Kinderzitat »In unserer Kita darf man alles sagen. Auch Nein.« (Etappen 1 und 3) – im Vortrag dem BilDe-Projekt zugeschrieben, in Buch (2023) und Studienreport (2025) nicht gefunden. Es bleibt auf Entscheidung der Lehrkraft (09.12.2026) mit dieser Kennzeichnung.
- **Am Original geprüft (09.12.2026), neu in 5.3:** Vertiefung in Etappe 1, Auftrag 3, nach Beutel (2023): Demokratie und Schule. In: Bokelmann (Hrsg.): Demokratiepädagogik, Springer VS, S. 42 f.; Kontroverse in Auftrag 8 nach Beutel (2025), DDS 117 (1+2), S. 95 f. Himmelmanns Studienbuch (2001) und Massing (2002) sind nicht selbst gelesen. Die Erklärungen der Wörterhilfe sind für dieses Wahlfach geschrieben (Vorschlag).
- **Am Wortlaut der amtlichen deutschen Übersetzung abgeglichen (17.11.2026):** UN-Kinderrechtskonvention, Präambel und Artikel 2, 12, 19, 31.
- **Am Gesetzestext geprüft:** § 45 Abs. 2 Satz 2 Nr. 4 SGB VIII und § 8 Abs. 1 SGB VIII (01.11.2026), § 1631 Abs. 2 BGB (11.11.2026), Art. 1 Abs. 1, Art. 3 Abs. 3 und Art. 79 Abs. 3 GG (18.11.2026).
- **Aktuelle Daten mit Stand (Etappe 7, Auftrag 5):** Landtagswahlen Baden-Württemberg (8.3.2026) und Sachsen-Anhalt (6.9.2026), Einstufung der AfD und Beschluss des VG Köln vom 26.02.2026 – Stand 18.11.2026, je mit Quelle; vor jeder Stunde neu prüfen. Daten zu Korczak: socialnet-Lexikon und Jüdische Allgemeine (01.08.2022), abgeglichen 17.11.2026.
- **Nicht übernommen:** § 22a Abs. 1 SGB VIII in der Form des Vortrags – der Absatz regelt die Qualitätssicherung; die Bedürfnisse des einzelnen Kindes stehen in § 22 Abs. 3 SGB VIII. Zahlen aus der BilDe-Studie stehen nicht auf der Seite, solange sie nicht am Original geprüft sind.

## Zeitdiagnose

Gemessen am vollen Stand (alle Festlegungen getroffen), 150 Wörter pro Minute für langsame Lesende; geschlossene Aufklapper zählen nicht mit.

| Blatt | geplant | Wörter | Lesezeit | engste Stellen |
| --- | --- | --- | --- | --- |
| Etappe 3 | 82 Min. + 3 Zusammenfassung | 3.316 (mit drei Plakaten) | etwa 22 Min. | Auftrag 4 (533 Wörter, 12 Min.) und Rundgang (664 Wörter mit einem Plakat, 934 mit drei; 25 Min. mit Plenum) – Kürzungen K1 bis K3 in den Hinweisen |
| Etappe 1 (5.3) | 89 Min. + 3 Zusammenfassung | 5.900 (alle sieben Fälle mit Vorschlag; Vertiefungen eingeklappt, Erklärungen der Wörterhilfe zu) | etwa 39 Min. | sehr dicht: Fälle (1.813 Wörter, 12 Min. Lesezeit in 15 Min.), Fachtext (854) und Input (716) – Kürzungen K1 bis K3 oder auf zwei Doppelstunden verteilen (Aufträge 1–4, dann 5–9) |
| Etappe 2 | 70 Min. + 3 | 2.416 | etwa 16 Min. | Gruppenpuzzle (671 Wörter mit allen vier Karten, 22 Min.) |
| Etappe 4 | 76 Min. + 3 | 2.858 | etwa 19 Min. | Sätze (545 Wörter mit allen neun) und vier Merkmale (564 mit Vorschlag) |
| Etappe 5 | 78 Min. + 3 | 3.038 | etwa 20 Min. | Drei Verfahren (638 Wörter mit allen drei Karten, 20 Min.) |
| Etappe 6 | 74 Min. + 3 | 2.466 | etwa 16 Min. | Vier Orte (645 Wörter, 22 Min.) und Fassade oder Willkür (446) |
| Etappe 7 | 76 Min. + 3 | 2.841 | etwa 19 Min. | Die Grenze (469 Wörter) und fünf Schritte (420 mit allen Karten) |
| Etappe 8 | 74 Min. + 3 | 2.245 | etwa 15 Min. | Steckbrief (28 Min. Schreiben und Beratung) |

Gemessen am 18.11.2026 (Fassungen 4.0 und 5.0) am vollen Stand, bei Kartenrunden mit allen Karten, ohne die Hinweise für die Lehrkraft und ohne das Extra (außerhalb der Stunde). Die neuen Blätter planen 73 bis 81 Minuten; der Rest der Doppelstunde bleibt für Wechsel und Plenum. Kürzungen K1 bis K3 stehen in den Hinweisen jedes Blatts.

Schätzung, nicht erprobt. Nach der ersten Stunde mit der Beobachtung vergleichen.

## Bauen

```
python3 build.py
```

setzt `src/seite.html`, `src/seite.css`, `src/daten-jahr.js` (Etappen), `src/kern.js` (Stand, Blatt-Rahmen, Bausteine), `src/lk-kiste.js` (Erwartungshorizonte, verschlüsselt), `src/lk-schloss.js` (Lehrkraftansicht, Erinnerung ans Sichern), `src/blatt-e1.js`, `src/blatt-e3.js`, `src/blatt-bausteine.js` (gemeinsame Bausteine der Fassung 5.0), `src/blatt-e2.js`, `src/blatt-e4.js` bis `src/blatt-e8.js`, `src/hub.js` (Kompass, Lernspur, Sichern), `src/start.js` und die Schriften aus `fonts/` zu `index.html` zusammen.

## Geprüft und nicht geprüft

- **Gelaufen (automatisch, Chromium, 18.11.2026):** alle acht Arbeitsblätter vollständig wie eine Lernende durchgearbeitet – mit Freigabe auf Ansage, Rückmeldung erst nach dem Festlegen, Register und Fortschritt (Etappe 5 zusätzlich bei 390 × 844, Etappe 7 bei 820 × 1180); ein Stand aus Fassung 4.0 mit Einstiegsblatt wird richtig übernommen; Stand nach Neuladen, Sichern und Laden als Datei, falsche Datei, »Eingaben dieses Blatts löschen«, »Alle Eingaben löschen«, Ansicht für den Beamer und »Weniger Bewegung« nach Neuladen, alte Adressen. Breiten 390, 820, 1024, 1180, 1280 × 720 und 1440 ohne waagrechten Überlauf; keine Schrift unter 16 Pixel und keine Zielfläche unter 44 Pixel in allen Blättern und auf der Startseite; Schrift in allen Grafiken wirksam mindestens 16 Pixel; keine doppelten IDs, alle Felder beschriftet; keine Abrufe von fremden Servern, keine Fehler in der Konsole. Druck: alle acht Deckblätter je eine Seite, alle Schreibblätter je eine Seite, alle acht Zusammenfassungen je zwei Seiten, Plakat eine Seite, Lernspur mit acht Etappen zwei Seiten (mit sehr langen Sätzen drei). Erster Knopf bei 1280 × 720 gemessen (Ausnahme: Szenenseiten). Bildschirmfotos angesehen.
- **Gelaufen für Fassung 5.2 (automatisch, Chromium, 09.12.2026):** Etappe 1 vollständig durchgespielt (31 Prüfungen) – Zeichnung, »Wille der Mehrheit«, Grundbestandteile mit Rückmeldung, Hypothese ohne Rückmeldung, Fachtext mit Stiften, Zuklappen und Tabelle aus dem Kopf, Vorschlag erst nach dem Vergleich, Legen erst danach, Wahl vor dem Input, Rückmeldung erst nach dem Abgleich, Fälle ohne Formfrage, Bild über dem Satz, Urteil mit Rückblick auf Hypothese, Wahl und Satz; alle zehn Aufträge fertig. Lehrkraftansicht mit zehn Erwartungshorizonten; Zusammenfassung zwei Seiten, Schreibblätter Auftrag 7 und 8 je eine Seite; 820 × 1180 und 390 × 844 ohne waagrechten Überlauf; keine Fehler, keine fremden Server.
- **Gelaufen für Fassung 5.1 (automatisch, Chromium, 09.12.2026):** Etappe 1 vollständig durchgearbeitet – Herrschafts-Frage vor dem Lesetext, drei Definitionen über der Matte, keine Verbindungen, Vorschlag je Fall erst nach der Festlegung, Bild ab fünf Fällen, Kernsatz erst nach der Frage zur Form, Bild über dem eigenen Satz. »Nicht gesichert« erscheint nach einer Eingabe und verschwindet nach dem Sichern; Warnbildschirm, Datei aus dem Dialog, Erinnerung beim nächsten Öffnen, Nachfrage beim Schließen (Chromium). Lehrkraftansicht: ohne Passwort kein Erwartungshorizont im Dokument, falsches Passwort abgewiesen, Kleinschreibung geht, alle Aufträge offen, Erwartungshorizont am Auftrag und auf der Hinweisseite, bleibt nach Neuladen im Tab, »beenden« schließt sie. Zusammenfassung zwei Seiten, Schreibblatt Auftrag 5 eine Seite; 820 × 1180 und 390 × 844 ohne waagrechten Überlauf der Seite; Etappen 2 bis 8 öffnen ohne Fehler; keine fremden Server.
- **Nicht gelaufen:** Safari auf einem echten iPad (hoch und quer) – dort besonders: Nachfrage beim Schließen (gibt es in Safari nicht) und Entschlüsseln; VoiceOver, Zoom 200 %, echter Beamer, echter Drucker und GoodNotes, Moodle, axe, Impeccable und Taste Skill.
- **Bekannt:** Ohne JavaScript bleiben Kompass und Blätter leer. Auf dem Telefon (390 Pixel) scrollt das Bild aus den Fällen in sich waagrecht. Auf den Szenenseiten liegt der erste Knopf bei 1280 × 720 unter dem ersten Bildschirm (begründete Ausnahme).

## Schriften

Lora und Inter, SIL Open Font License 1.1 – siehe `fonts/LIZENZ.md`.
