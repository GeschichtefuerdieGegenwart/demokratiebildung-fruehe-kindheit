/* ===== Etappe 1 · Arbeitsblatt »Drei Formen – ein Ganzes« (Doppelstunde, 90 Minuten) – Fassung 5.2 =====
   Umbau am 09.12.2026 nach der Durchsicht durch die Lehrkraft:
   Szene mit Zeichnung · kurze Wiederholung »Was gehört alles zur Demokratie?« mit Grundbestandteilen und Hypothese
   »Wie sollen Kinder Demokratie lernen?« · Fachtext zu den drei Formen, erarbeitet wie in der Lesewerkstatt
   (Stifte H · G · L · ?, Text zuklappen, Vergleichstabelle aus dem Kopf) · Legen zur Festigung · zurück zur Frage:
   Welche Form soll die Kita anfassen? – erst selbst, dann Input »Demokratie am Esstisch« mit Dewey und Abgleich ·
   Fälle A–G mit den Prinzipien (ohne Formfrage) · eigener Satz · Urteil (Schlussplädoyer) · Rückblick.
   Kernbotschaft: Demokratie als Lebensform ist der zentrale Bestandteil der Demokratiebildung in der Kita.
   Quellen: Arbeitsblätter DS 1, Impulsvortrag (Fachtag 29.04.2026). Zitate nach dem Vortrag, am Original zu prüfen.
   Status: Rückmeldungen und Vorschläge der Lehrkraft; die Kita-Fälle A–G und die Zeichnung sind ausgedacht. */
D.e1 = {
  these: "»Demokratie beginnt nicht im Bundestag. Sie beginnt in der Kita.«",
  lesetext: [
    [["l1", "Demokratie ist mehr als das Kreuz auf dem Wahlzettel."], ["l2", "Und auch mehr als der Wille der Mehrheit."], ["l3", "Demokratie beruht auf der Vorstellung der Menschenwürde: Jeder Mensch hat unveräußerliche Rechte."]],
    [["l4", "Meist ist mit Demokratie eine Herrschaftsform gemeint, die auf Volkssouveränität und politischer Gleichheit gründet."], ["l5", "Volkssouveränität heißt: Die Herrschaft geht vom Volk aus, sie wird durch das Volk oder gewählte Vertreterinnen und Vertreter ausgeübt und zu seinem Nutzen eingesetzt."], ["l6", "Grundrechte und Rechtsstaat schützen den Einzelnen vor staatlicher Willkür."], ["l7", "Politische Gleichheit heißt: Alle Bürgerinnen und Bürger haben die gleichen Wahl- und Beteiligungsrechte – unabhängig von Geschlecht, Herkunft oder Konfession."]]
  ],
  leseLk: ["l2", "l3", "l6"],
  leseRueck: "Die Lehrkraft schlägt drei Stellen vor (gelb, mit Unterstrich): Satz 2 sagt es direkt. Satz 3 nennt den Grund – Rechte, die jedem Menschen zustehen. Satz 6 nennt das Mittel – Grundrechte und Rechtsstaat schützen auch den, der überstimmt wurde. Andere Stellen können ebenfalls passen, wenn Ihre Begründung trägt.",
  /* Grundbestandteile: ja = gehört dazu (mit Fundstelle im Lesetext) · nein = gehört nicht dazu */
  bestandteile: [
    { id: "g1", name: "Menschenwürde – jeder Mensch hat unveräußerliche Rechte", ja: true, warum: "Satz 3: Darauf beruht Demokratie." },
    { id: "g6", name: "ein Volk mit gemeinsamer Herkunft", ja: false, warum: "Satz 7 sagt das Gegenteil: gleiche Rechte – unabhängig von Herkunft. Demokratie meint die Bürgerinnen und Bürger mit gleichen Rechten, nicht eine Abstammung." },
    { id: "g2", name: "Volkssouveränität – die Herrschaft geht vom Volk aus", ja: true, warum: "Satz 4 und 5: vom Volk, durch das Volk, zu seinem Nutzen." },
    { id: "g3", name: "politische Gleichheit – gleiche Wahl- und Beteiligungsrechte", ja: true, warum: "Satz 4 und 7." },
    { id: "g7", name: "eine starke Führung, die schnell und allein entscheidet", ja: false, warum: "Demokratie begrenzt Macht. Satz 6: Grundrechte und Rechtsstaat schützen vor Willkür – auch vor einer starken Führung." },
    { id: "g4", name: "Grundrechte und Rechtsstaat – Schutz vor Willkür", ja: true, warum: "Satz 6." },
    { id: "g5", name: "Mehrheit entscheidet – und schützt die Minderheit", ja: true, warum: "Satz 2 und 6: mehr als der Wille der Mehrheit; auch wer überstimmt wurde, behält seine Rechte." }
  ],
  hypo: {
    frage: "Na ja – aber wie sollen Kinder Demokratie lernen?",
    optionen: [
      "A · Sie sollen früh erfahren, wie Demokratie funktioniert: wie der Bundestag gewählt wird und wer regiert.",
      "B · Sie sollen Demokratie im Alltag erleben: mitreden, Nein sagen, Streit fair lösen, mitentscheiden.",
      "C · Damit fangen wir besser erst in der Schule an – für Demokratie sind Kita-Kinder noch zu jung."]
  },
  formen: { h: "Herrschaftsform", g: "Gesellschaftsform", l: "Lebensform" },
  /* Legen (Auftrag 4): je Begriff der Schwerpunkt (kern) und Formen, zu denen er begründet auch passt (auch) */
  begriffe: [
    { id: "n1", name: "Gewaltenteilung", kern: "h", auch: "", grund: "Macht wird auf Parlament, Regierung und Gerichte verteilt, damit sie sich gegenseitig kontrollieren." },
    { id: "n2", name: "freie und gleiche Wahlen", kern: "h", auch: "", grund: "Mit Wahlen vergibt das Volk Macht auf Zeit – und kann sie wieder entziehen." },
    { id: "n3", name: "Rechtsstaat", kern: "h", auch: "", grund: "Auch wer regiert, ist an Gesetze gebunden. Gerichte können das prüfen – so wird Macht begrenzt." },
    { id: "n4", name: "Mehrheitsprinzip und Minderheitenschutz", kern: "h", auch: "l", grund: "Die Mehrheit entscheidet – aber nicht über die Grundrechte der Minderheit. Das ist eine Regel für die Macht. Im Alltag zeigt es sich, wenn auf die Wenigen Rücksicht genommen wird." },
    { id: "n5", name: "Vielfalt der Lebensweisen (Pluralismus)", kern: "g", auch: "l", grund: "Verschiedene Gruppen, Familienformen, Religionen und Meinungen haben nebeneinander Platz. Im Alltag zeigt sich, ob diese Vielfalt anerkannt wird." },
    { id: "n6", name: "freie Medien und Öffentlichkeit", kern: "g", auch: "h", grund: "Medien schaffen eine Öffentlichkeit, in der sich alle informieren und streiten können. Zugleich kontrollieren sie die Mächtigen." },
    { id: "n7", name: "Vereine, Verbände, Gewerkschaften", kern: "g", auch: "h", grund: "Menschen schließen sich zusammen und vertreten gemeinsam ihre Interessen. Sie wirken auch auf politische Entscheidungen ein." },
    { id: "n8", name: "Bürgerinitiativen und Ehrenamt", kern: "g", auch: "l", grund: "Menschen engagieren sich öffentlich für eine Sache – das trägt die Gesellschaft. Oft beginnt es damit, dass jemand im Alltag Verantwortung übernimmt." },
    { id: "n9", name: "einander zuhören", kern: "l", auch: "", grund: "Das geschieht von Mensch zu Mensch, im Alltag." },
    { id: "n10", name: "Kompromisse aushandeln", kern: "l", auch: "g", grund: "So gehen Menschen im Alltag mit Streit um. Auch Gruppen und Verbände handeln Kompromisse aus." },
    { id: "n11", name: "andere Meinungen aushalten (Toleranz)", kern: "l", auch: "g", grund: "Eine Haltung im Umgang miteinander. Sie trägt auch das Zusammenleben verschiedener Gruppen." },
    { id: "n12", name: "Diskriminierung widersprechen", kern: "l", auch: "g", grund: "Wer widerspricht, handelt im Alltag – im Gespräch, auf dem Spielplatz, im Team. Das schützt auch das Zusammenleben der Gruppen." }
  ],
  /* Je Form: Ort · Definition · Leitfrage · Merkmale (Stichworte nach Himmelmann) · Brücke zur Kita */
  formDef: [
    { f: "h", name: "Herrschaftsform", ort: "im Staat und seinen Einrichtungen",
      def: "Demokratie als Herrschaftsform regelt, wie Macht vergeben, kontrolliert und begrenzt wird.",
      frage: "Wer entscheidet – und wer begrenzt die Macht?",
      merkmale: "Verfassung, Wahlen, Parlament, Gewaltenteilung, Rechtsstaat, Grund- und Menschenrechte, Mehrheitsprinzip <b>und</b> Minderheitenschutz.",
      kita: "Eine Kita ist kein Staat. Im Kleinen begegnet Kindern diese Ebene, wenn in der Kinderkonferenz abgestimmt wird, ein Gruppenrat tagt oder es einen festen Weg für Beschwerden gibt." },
    { f: "g", name: "Gesellschaftsform", ort: "zwischen den Gruppen einer Gesellschaft",
      def: "Demokratie als Gesellschaftsform heißt: Verschiedene Gruppen leben frei und friedlich nebeneinander, bringen ihre Interessen ein und tragen Streit fair aus.",
      frage: "Haben alle Gruppen Platz – und eine Stimme?",
      merkmale: "Vielfalt der Lebensweisen (Pluralismus), freie Medien und Öffentlichkeit, Vereine und Verbände, Engagement, friedlicher Streit zwischen Gruppen.",
      kita: "In der Kita begegnen sich verschiedene Familienformen, Sprachen, Religionen und Fähigkeiten. Erleben Kinder das als normal? Kommen alle vor – in Büchern, Liedern, Festen?" },
    { f: "l", name: "Lebensform", ort: "im Alltag, von Mensch zu Mensch",
      def: "Demokratie als Lebensform zeigt sich darin, wie Menschen im Alltag miteinander umgehen: ob sie einander achten, zuhören und beteiligen.",
      frage: "Wie gehen wir hier und jetzt miteinander um?",
      merkmale: "Zuhören, Würde achten, Toleranz, Fairness, Kompromisse aushandeln, Solidarität, Ungerechtigkeit widersprechen.",
      kita: "Wird mir zugehört? Darf ich Nein sagen? Wird meine Beschwerde ernst genommen? Kinder erleben das beim Essen, beim Wickeln, im Morgenkreis, im Streit." }
  ],
  /* Fachtext (Auftrag 3): fünf Abschnitte, je ein Bildschirm, Überschrift als Frage. vor = Stift der Lehrkraft (h · g · l · leer) */
  fachtext: [
    { id: "A", frage: "Warum reicht der Staat als Antwort nicht?", saetze: [
      ["a1", "Wer an Demokratie denkt, denkt meist an Wahlen, an den Bundestag und an Gesetze.", ""],
      ["a2", "Das ist richtig – aber es ist nur ein Teil.", ""],
      ["a3", "Der Politikdidaktiker Gerhard Himmelmann unterscheidet drei Ebenen, auf denen Demokratie gelebt wird: als Herrschaftsform, als Gesellschaftsform und als Lebensform.", ""],
      ["a4", "Der Sozialphilosoph Oskar Negt bringt auf den Punkt, warum diese Unterscheidung wichtig ist: »Eine demokratisch verfasste Gesellschaft ist die einzige Gesellschaftsordnung, die gelernt werden muss, alle anderen Gesellschaftsordnungen bekommt man so.«", ""],
      ["a5", "Demokratie fällt also nicht vom Himmel. Die Frage ist, wo und wie man sie lernt.", ""]] },
    { id: "B", frage: "Was regelt Demokratie als Herrschaftsform?", saetze: [
      ["b1", "Als Herrschaftsform ist Demokratie die politische Ordnung eines Staates.", "h"],
      ["b2", "Sie regelt, wie Macht vergeben, kontrolliert und begrenzt wird: durch eine Verfassung, freie und gleiche Wahlen, ein Parlament und die Teilung der Gewalten in Gesetzgebung, Regierung und Gerichte.", "h"],
      ["b3", "Grundrechte und Rechtsstaat schützen jeden Einzelnen vor staatlicher Willkür.", "h"],
      ["b4", "Die Mehrheit entscheidet – aber sie darf nicht alles: Die Menschenwürde und die Grundsätze der Demokratie kann im Grundgesetz keine Mehrheit abschaffen (Art. 79 Abs. 3 GG).", "h"],
      ["b5", "In der Kita begegnet Kindern diese Ebene im Kleinen, etwa wenn in einer Kinderkonferenz abgestimmt wird oder ein Gruppenrat tagt.", "h"]] },
    { id: "C", frage: "Was meint Demokratie als Gesellschaftsform?", saetze: [
      ["c1", "Als Gesellschaftsform richtet Demokratie den Blick auf das Zusammenleben vieler verschiedener Gruppen.", "g"],
      ["c2", "In einer demokratischen Gesellschaft gibt es nicht die eine richtige Lebensweise, sondern viele: Meinungen, Religionen, Familienformen und Interessen haben nebeneinander Platz.", "g"],
      ["c3", "Menschen schließen sich in Vereinen, Verbänden und Initiativen zusammen, freie Medien schaffen eine Öffentlichkeit, und Konflikte zwischen Gruppen werden friedlich ausgetragen.", "g"],
      ["c4", "Fachleute nennen dieses gleichberechtigte Nebeneinander Pluralismus.", "g"],
      ["c5", "In der Kita erleben Kinder diese Ebene, wenn Vielfalt normal ist – wenn verschiedene Familien, Sprachen, Religionen und Fähigkeiten selbstverständlich vorkommen.", "g"]] },
    { id: "D", frage: "Was meint Demokratie als Lebensform?", saetze: [
      ["d1", "Als Lebensform zeigt sich Demokratie im Alltag – dort, wo Menschen sich direkt begegnen.", "l"],
      ["d2", "Hier geht es nicht um Gesetze oder Gremien, sondern darum, wie wir miteinander umgehen: ob wir einander zuhören, die Würde des anderen achten, fair streiten und Kompromisse aushandeln.", "l"],
      ["d3", "Richter und Kolleginnen beschreiben Demokratie als eine »im Alltag verwurzelte, von Anerkennung, Kompromissbereitschaft und Toleranz getragene Lebensform«.", "l"],
      ["d4", "Eine solche Lebensform muss von Kindesbeinen an erfahren und praktiziert werden.", "l"],
      ["d5", "In der Kita geschieht das in jeder Essenssituation, in jedem Morgenkreis und in jedem Konflikt auf dem Außengelände.", "l"]] },
    { id: "E", frage: "Wie hängen die drei Ebenen zusammen?", saetze: [
      ["e1", "Die drei Formen sind keine getrennten Arten von Demokratie, sondern drei Ebenen derselben Demokratie.", ""],
      ["e2", "Demokratische Einrichtungen brauchen eine demokratische Gesellschaft, die sie trägt.", ""],
      ["e3", "Eine demokratische Gesellschaft braucht Menschen, die Verschiedenheit anerkennen.", ""],
      ["e4", "Und demokratische Erfahrungen im Alltag brauchen verlässliche Rechte und Strukturen, damit sie nicht von der Laune Einzelner abhängen.", ""],
      ["e5", "Wer Demokratie verstehen will, muss deshalb alle drei Ebenen im Blick haben.", ""]] }
  ],
  fachtextQuelle: "Fachtext für dieses Wahlfach, nach dem Impulsvortrag (Fachtag 29.04.2026), Teil I. Gerhard Himmelmann (2004; 2016); Negt (2010, S. 27); Richter u. a. (2016, S. 111); Hansen und Knauer (2015) – Zitate nach dem Vortrag, am Original noch zu prüfen. Art. 79 Abs. 3 GG am Gesetzestext geprüft (18.11.2026).",
  /* Fassung 5.3: Wörterhilfe – erst vermuten, dann die Erklärung (Muster aus dem GGK-Labor, M22/M23, 07.12.2026).
     [Satz, Wort genau wie im Satz, Erklärung im Satzzusammenhang]. Erklärungen für dieses Wahlfach geschrieben (Vorschlag). */
  woerter: [
    ["a3", "Politikdidaktiker", "Jemand, der erforscht, wie man Politik lernt und lehrt."],
    ["a4", "Sozialphilosoph", "Jemand, der darüber nachdenkt, wie Menschen zusammenleben – und wie eine Gesellschaft gerecht sein kann."],
    ["a4", "verfasste", "»Demokratisch verfasst« heißt: Die Grundordnung, die Verfassung, ist demokratisch."],
    ["b2", "Gewalten", "»Gewalt« heißt hier nicht Schlagen, sondern Staatsmacht. Sie ist auf drei Stellen verteilt, die sich gegenseitig kontrollieren."],
    ["b3", "Rechtsstaat", "Ein Staat, in dem auch Regierung und Behörden an Gesetze gebunden sind – und in dem man sich vor Gericht gegen sie wehren kann."],
    ["b3", "Willkür", "Entscheiden nach Laune, ohne Regel und ohne Begründung."],
    ["b4", "Art. 79 Abs. 3 GG", "Ein Absatz im Grundgesetz. Er verbietet, die Menschenwürde und die Grundsätze von Demokratie und Rechtsstaat abzuschaffen – auch mit großer Mehrheit. Man nennt ihn auch Ewigkeitsklausel."],
    ["c3", "Initiativen", "Gruppen, die sich für ein bestimmtes Anliegen zusammentun – zum Beispiel eine Elterninitiative."],
    ["c3", "Öffentlichkeit", "Der Raum, in dem alle mitbekommen und mitreden können, was in der Gesellschaft geschieht – etwa über Zeitungen, Radio und Internet."],
    ["c4", "Pluralismus", "Das gleichberechtigte Nebeneinander verschiedener Gruppen, Meinungen und Lebensweisen."],
    ["d3", "Kompromissbereitschaft", "Die Bereitschaft, nachzugeben und sich in der Mitte zu treffen, wenn nicht alle dasselbe wollen."],
    ["d3", "Toleranz", "Andere Meinungen und Lebensweisen gelten lassen, auch wenn man sie selbst nicht teilt."],
    ["e2", "Einrichtungen", "Hier: feste Formen wie Parlament und Gerichte – in der Kita zum Beispiel die Kinderkonferenz."]
  ],
  /* Fassung 5.3: Fachtext in Stufen – Grundtext für alle, Vertiefung freiwillig (Muster aus dem GGK-Labor, 07.12.2026). */
  vertiefung: {
    titel: "Woher kommt die Unterscheidung?",
    absaetze: [
      "Gerhard Himmelmann hat die drei Formen 2001 in einem Studienbuch beschrieben. Er wollte damit eine politische Bildung verändern, die sich vor allem mit dem Staat und seinen Einrichtungen beschäftigte. Sie sei zu »etatistisch« geworden – von französisch <i>état</i>, Staat. Wie Bürgerinnen und Bürger sich heute selbst organisieren und beteiligen, komme darin kaum vor.",
      "Wolfgang Beutel fasst Himmelmanns drei Formen so zusammen: Als <b>Herrschaftsform</b> geht es um Macht und Kontrolle, um Menschenrechte, Rechtssicherheit, staatliche Entscheidungsverfahren und Beteiligung. Als <b>Gesellschaftsform</b> geht es darum, wie Menschen sich in Gruppen, Vereinen und anderen Zusammenschlüssen organisieren, um ihre Interessen geltend zu machen. Als <b>Lebensform</b> geht es um die persönlichen, sozialen und moralischen Voraussetzungen dafür: eine Haltung, die Vielfalt und Konflikte aushält, Streit ohne Gewalt aushandelt und Verantwortung übernimmt."
    ],
    quelle: "Beutel, Wolfgang (2023): Demokratie und Schule. In: Bokelmann, Oliver (Hrsg.): Demokratiepädagogik. Theorie und Praxis der Demokratiebildung in Jugendhilfe und Schule. Wiesbaden: Springer VS, S. 42 f. – am Original geprüft (09.12.2026). Himmelmanns Studienbuch selbst ist hier nicht gelesen."
  },
  /* Auftrag 8: Kontroverse als freiwillige Vertiefung (Beutelsbacher Konsens: Kontroverses kontrovers). */
  kontroverse: {
    titel: "Kontrovers: Erfahrung oder Unterricht?",
    absaetze: [
      "Seit fast drei Jahrzehnten wird Demokratiepädagogik diskutiert, entwickelt und erprobt. Wolfgang Beutel beschreibt zwei Antworten auf die Frage, warum sie bisher nicht den erhofften Erfolg hatte.",
      "<b>Die erste Antwort:</b> Sie wurde zu wenig unterstützt. Lernen durch Erfahrung – Mitbestimmung, Selbstwirksamkeit, Engagement – hätte mehr Raum gebraucht.",
      "<b>Die zweite Antwort:</b> Die Demokratiepädagogik konnte ihre Ansprüche nicht einlösen – und kann es vielleicht gar nicht. Nötig sei guter Fachunterricht, der Politik sozialwissenschaftlich fundiert erklärt. Beutel nennt das das »ewige fachdidaktische Argument« und verweist auf Peter Massing (2002).",
      "<b>Beutels eigene Antwort:</b> »Keine der beiden Folgerungen ist richtig!« Beide enthalten Ansatzpunkte, um Demokratie besser zu lernen. Beutel schreibt über die Schule. Was davon für die Kita gilt, entscheiden Sie in Ihrem Urteil."
    ],
    auftrag: "Wenn Sie mögen: Nehmen Sie eine der beiden Antworten als Einwand in Ihr Plädoyer auf und antworten Sie darauf.",
    quelle: "Beutel, Wolfgang (2025): Demokratiepädagogik und Demokratiebildung: Option oder Hoffnung? In: DDS – Die Deutsche Schule 117 (1+2), S. 94–102, hier S. 95 f. (CC BY-NC-ND 4.0) – am Original geprüft (09.12.2026). Massing (2002) nach Beutel."
  },
  stifte: [["h", "H", "Herrschaftsform"], ["g", "G", "Gesellschaftsform"], ["l", "L", "Lebensform"], ["u", "?", "unklar"]],
  tabZeilen: [["frage", "Worum geht es? (Leitfrage)"], ["merkmale", "Woran erkennt man sie?"], ["kita", "Ein Beispiel aus der Kita"]],
  /* Auftrag 5: Welche Form soll die Kita vor allem anfassen? */
  form1: {
    frage: "Welche Form sollte die Kita vor allem anfassen?",
    optionen: [
      ["Vor allem die Herrschaftsform: Kinder sollen früh Abstimmungen, Gremien und Regeln für alle kennenlernen.", "begruendbar", "Feste Formen wie Kinderkonferenz und Beschwerdeverfahren schützen Kinder vor den Launen Einzelner; Verfahren der Beteiligung und Beschwerde gehören sogar zur Betriebserlaubnis (§ 45 SGB VIII). Aber Dewey sagt: Demokratie ist mehr als eine Regierungsform. Eine Konferenz, in der Kinder nichts entscheiden, ist ein Deckmantel."],
      ["Vor allem die Lebensform: Kinder sollen jeden Tag erleben, dass ihre Stimme zählt – beim Essen, Wickeln und Streiten.", "zentral", "Das ist Deweys Gedanke: Demokratie ist vor allem eine Form des Zusammenlebens – und sie wird durch Teilnahme gelernt, nicht durch Belehrung. In der Kita heißt das: am Esstisch, am Wickeltisch, im Streit. Feste Formen helfen, wenn sie gelebt werden."],
      ["Vor allem die Gesellschaftsform: Kinder sollen erleben, dass verschiedene Familien, Sprachen und Religionen dazugehören.", "begruendbar", "Vielfalt als Normalität ist ein wichtiges Ziel. Ob sie anerkannt wird, zeigt sich aber im täglichen Umgang miteinander – beim Familienbaum, beim Auslachen, beim Essen. Damit landen Sie wieder bei der Lebensform."]]
  },
  /* Sechs Prinzipien aus der Sicht des Kindes (nach den Leitfragen der Lehrkraft, 09.12.2026) – mit Herkunft aus den Grundbestandteilen */
  prinzipien: [
    { id: "p1", name: "Kinderrechte", frage: "Werden meine Rechte geachtet – auch mein Nein?", von: "Menschenwürde, Grundrechte" },
    { id: "p2", name: "Partizipation", frage: "Darf ich mitentscheiden, wenn es mich betrifft?", von: "Volkssouveränität, Beteiligungsrechte" },
    { id: "p3", name: "Begründung", frage: "Werden Regeln und Verbote begründet?", von: "Rechtsstaat – Schutz vor Willkür" },
    { id: "p4", name: "Beschwerde", frage: "Darf ich mich beschweren – und passiert dann etwas?", von: "Rechtsstaat – Kontrolle der Macht" },
    { id: "p5", name: "Minderheitenschutz", frage: "Wird auf die geachtet, die wenige oder anders sind?", von: "Mehrheit und Minderheitenschutz, politische Gleichheit" },
    { id: "p6", name: "Verantwortung", frage: "Traut man mir zu, Verantwortung zu übernehmen?", von: "Lebensform – mitverantworten" }
  ],
  /* Fälle: art »struktur« = eine feste Form (Gremium, Teambeschluss) ist im Spiel · »alltag« = Alltagssituation.
     vor: Vorschlag je Prinzip – "v" verletzt · "b" beachtet – mit Begründung. */
  faelle: [
    { id: "A", titel: "Die neue Regel", ort: "Teamregel", art: "struktur",
      text: "In der Kita wird entschieden, dass Kinder den Bauraum am Nachmittag nicht mehr nutzen dürfen. Die Regel haben die pädagogischen Fachkräfte beschlossen. Eine Begründung erhalten die Kinder nicht.",
      vor: { p3: ["v", "Die Kinder erfahren nicht, warum der Bauraum zu ist. Eine Regel ohne Grund erleben sie als Willkür."], p2: ["v", "Die Kinder, die dort spielen, wurden weder gefragt noch angehört."] },
      merke: "Erwachsene dürfen Regeln setzen. Demokratisch wird es, wenn sie die Kinder vorher anhören und die Regel begründen." },
    { id: "B", titel: "Der Familienbaum", ort: "Gruppenprojekt", art: "alltag",
      text: "Für ein Gruppenprojekt sollen alle Kinder »Mama und Papa« in einen Familienbaum malen. Ein Kind sagt: »Ich habe aber zwei Mamas.« Ein anderes Kind ruft: »Das ist keine richtige Familie!«",
      vor: { p5: ["v", "Die Aufgabe kennt nur eine Familienform. Das Kind mit zwei Mamas kommt darin nicht vor – und wird dann abgewertet."], p1: ["v", "Kein Kind darf wegen seiner Familie benachteiligt werden (Art. 2 UN-Kinderrechtskonvention)."] },
      merke: "Minderheitenschutz beginnt bei den Materialien: Wer in der Aufgabe nicht vorkommt, ist schon ausgeschlossen." },
    { id: "C", titel: "Das Nein beim Wickeln", ort: "Wickeltisch", art: "alltag",
      text: "Ein Kind sagt beim Wickeln deutlich »Nein« und dreht sich weg. Die Fachkraft antwortet: »Stell dich nicht so an, das muss jetzt sein.«",
      vor: { p1: ["v", "Das Kind bestimmt über seinen Körper mit. Sein Nein wird übergangen und abgewertet: »Stell dich nicht so an.«"], p3: ["v", "»Das muss jetzt sein« ist keine Erklärung. Wenn Wickeln nötig ist, lässt sich sagen, warum – und das Kind kann wählen, wann oder von wem."] },
      merke: "Die Verantwortung für die Gesundheit bleibt bei der Fachkraft. Wie sie damit umgeht, entscheidet, ob das Kind lernt: Mein Nein zählt." },
    { id: "D", titel: "Die Kinderkonferenz", ort: "Kinderkonferenz", art: "struktur",
      text: "Die Kinder dürfen in einer Kinderkonferenz über das Thema des Sommerfestes abstimmen. Anschließend entscheidet das Team ohne weitere Erklärung über ein anderes Thema.",
      vor: { p2: ["v", "Die Kinder stimmen ab, aber ihre Stimme ändert nichts. Das ist Scheinbeteiligung."], p3: ["v", "Das Team entscheidet anders – und erklärt nicht, warum."] },
      merke: "Die Kinderkonferenz gibt es – und trotzdem erleben die Kinder hier keine Demokratie. Eine feste Form ohne gelebte Haltung wird zum Deckmantel." },
    { id: "E", titel: "Die Beschwerde", ort: "Gespräch", art: "alltag",
      text: "Ein Kind erzählt, dass es von anderen Kindern wiederholt wegen seiner Sprache ausgelacht wird. Die Fachkraft sagt: »Versuch einfach, das nicht so ernst zu nehmen.«",
      vor: { p4: ["v", "Das Kind beschwert sich, und die Beschwerde bleibt folgenlos. Es lernt: Sich beschweren bringt nichts."], p5: ["v", "Das Kind wird wegen seiner Sprache ausgegrenzt. Wer zu einer kleinen Gruppe gehört, braucht Schutz – Neutralität lässt es allein."] },
      merke: "Jede Beschwerde braucht eine Antwort. Wer Ausgrenzung überhört, schützt die Lauten, nicht das Kind." },
    { id: "F", titel: "Der Elternbeirat", ort: "Elternbeirat", art: "struktur",
      text: "Der Elternbeirat fordert, dass in der Einrichtung nur noch Deutsch gesprochen wird. Mehrsprachige Aushänge sollen entfernt werden, weil sie angeblich »die Integration verhindern«.",
      vor: { p5: ["v", "Eine Mehrheit will die Sprachen einer Minderheit aus der Kita verbannen. Demokratie ist mehr als der Wille der Mehrheit."], p1: ["v", "Die Familiensprache gehört zum Kind. Kein Kind darf wegen seiner Herkunft benachteiligt werden (Art. 2 UN-Kinderrechtskonvention)."], p2: ["b", "Dass Eltern sich im Beirat einbringen, ist selbst Beteiligung. Die Grenze liegt dort, wo sie die Rechte anderer beschneiden wollen."] },
      merke: "Ein Gremium darf fordern – aber nicht über die Rechte einer Minderheit abstimmen. Hier braucht es eine klare Position der Einrichtung." },
    { id: "G", titel: "Der Mittagstisch", ort: "Mittagstisch", art: "alltag", quelle: "Angelehnt an die Szene »Erbsen esse ich nicht!« im Impulsvortrag (nach Doll, Herrmann u. a. 2020, S. 25 f.) – Fundstelle noch zu prüfen.",
      text: "Diese Kita hat keine Kinderkonferenz und keine Kita-Verfassung. Beim Mittagessen schöpfen sich die Kinder selbst. Ein Mädchen sagt: »Erbsen will ich nicht.« Die Fachkraft: »In Ordnung. Magst du einen Löffel probieren – oder heute nicht?« Ein Kind fragt, warum es den Nachtisch erst nach dem Essen gibt. Die Fachkraft erklärt es. Als Saft umkippt, holt ein Kind selbst den Lappen. Das jüngste Kind spricht noch wenig Deutsch und zeigt auf die Schüssel. Die anderen warten, bis es sich genommen hat.",
      vor: { p1: ["b", "Das Nein zu den Erbsen gilt – Probieren ist ein Angebot, kein Zwang."], p2: ["b", "Die Kinder entscheiden selbst, was und wie viel auf ihren Teller kommt."], p3: ["b", "Die Regel zum Nachtisch wird erklärt, als ein Kind fragt."], p5: ["b", "Das jüngste Kind bekommt Zeit und wird nicht übergangen."], p6: ["b", "Die Kinder schöpfen selbst und wischen selbst auf – man traut ihnen etwas zu."] },
      merke: "Keine Konferenz, keine Verfassung – und trotzdem erleben die Kinder hier jeden Tag Demokratie. Sie findet am Esstisch statt." }
  ],
  faelleZiel: 5,
  dewey: {
    en: "»A democracy is more than a form of government; it is primarily a mode of associated living, of conjoint communicated experience.«",
    de: "Demokratie ist mehr als eine Regierungsform; sie ist vor allem eine Form des Zusammenlebens, der gemeinsamen und miteinander geteilten Erfahrung.",
    quelle: "John Dewey: Democracy and Education (1916), Kapitel 7. Deutsch: der zweite Teil im Wortlaut der deutschen Ausgabe (Dewey 2000, S. 121, zitiert nach Birnbacher u. a. 2023, S. 11), der erste Teil sinngemäß."
  }
};

blatt({
  id: "e1", etappe: 1, art: "doppelstunde", dauer: 90, titel: "Drei Formen – ein Ganzes",
  frage: "Was ist Demokratie – und wo beginnt sie?",
  karte: "Neun Aufträge · 90 Minuten · Grundbestandteile, Fachtext zu den drei Formen, Legen, Demokratie am Esstisch, sieben Kita-Fälle · am Ende Ihr Satz und Ihr Urteil.",
  darum: "Drei Kinder schauen von einer Windmühle auf ihren Ort – und erklären sich das Rathaus mit dem Kinderparlament ihrer Kita. Der Vortrag, dem dieses Wahlfach folgt, zieht daraus einen Satz: Demokratie beginnt in der Kita. Heute wiederholen Sie, was alles zur Demokratie gehört, und erarbeiten aus einem Fachtext die drei Formen der Demokratie. Dann fragen Sie: Welche Demokratie sollen Kinder in der Kita lernen? Sieben Fälle aus Kitas helfen bei der Antwort.",
  ziele: ["die Grundbestandteile der Demokratie nennen und am Text belegen,", "die drei Formen der Demokratie unterscheiden – Herrschaftsform, Gesellschaftsform, Lebensform,", "in Kita-Situationen erkennen, welche demokratischen Prinzipien beachtet oder verletzt werden,", "begründet urteilen, warum Demokratiebildung in der Kita vor allem Lebensform ist."],
  hinweis: "Der Lesetext in Auftrag 2 und der Fachtext in Auftrag 3 liegen auch auf Papier bereit. Der Blick in die eigene Praxisstelle am Ende ist freiwillig und bleibt auf Ihrem Gerät – ohne Namen.",
  spur: "e1.spur", spurAnfang: "Demokratie beginnt in der Kita, wenn …",
  kann: ["Ich kann die Grundbestandteile der Demokratie nennen.", "Ich kann die drei Formen der Demokratie unterscheiden.", "Ich kann in einer Kita-Situation erkennen, welche demokratischen Prinzipien beachtet oder verletzt werden.", "Ich kann begründen, warum Demokratie in der Kita vor allem Lebensform ist."],
  papier: "Digital ist der Kern dort, wo das Gerät verdeckt, aufdeckt und erklärt: die Szene vor der Festlegung, die Stifte im Fachtext mit dem Vergleich danach, die Matte mit Rückmeldung, die Fälle mit dem Vorschlag und das Bild aus den Fällen. Lesetext und Fachtext liegen auch auf Papier; Satz und Urteil schreiben die Lernenden auch von Hand (Schreibblatt).",
  lk: [
    ["Vor der Stunde", ["Lesetext und Fachtext als Kopie bereitlegen.", "Am Gerät vorne mit dem Passwort die Lehrkraftansicht öffnen: Alle Aufträge sind dann offen, und an jedem Auftrag steht oben eingeklappt der Erwartungshorizont."]],
    ["Erst den Weg zeigen, dann arbeiten", ["Zu Beginn das Deckblatt am Beamer zeigen: »So läuft dieses Blatt« – vier Phasen, je ein Satz. Erst dann gehen die Geräte auf.", "Auftrag 3 gemeinsam führen: den Leseweg vorne einmal zeigen – Stift wählen, einen Satz markieren, ein Wort der Wörterhilfe antippen und erst vermuten. Dann lesen alle allein. »Zuklappen« und »Vergleichen« kündigen Sie an; der Leseweg oben zeigt jeder Person, bei welchem Schritt sie ist.", "Die Vertiefungen in Auftrag 3 (Herkunft der Unterscheidung) und Auftrag 8 (Kontroverse) sind freiwillig – für Schnelle und für alle, die mehr wissen wollen. Sie zählen nicht zur Zeit."]],
    ["Plenumsstellen", ["Nach Auftrag 1: Positionslinie 0–10, zwei bis drei Begründungen.", "Ende Auftrag 2: Handzeichen zur Hypothese (A · B · C) – das Klassenbild an die Tafel; es bleibt bis Auftrag 9 stehen.", "Auftrag 3: Den ersten Abschnitt des Fachtexts am Beamer vormachen – laut denkend mit den Stiften. Nach dem Vergleich die drei Leitfragen an die Tafel.", "Nach Auftrag 4: Bei welcher Karte waren Sie sich uneinig?", "Auftrag 5: nach dem Abgleich zwei Stimmen – wer hat seine Hypothese geändert, und warum?", "Auftrag 6: das Bild aus den Fällen am Smartboard.", "Auftrag 7 und 8: zwei Sätze, zwei Plädoyers vorlesen; danach den Vorschlag der Lehrkraft zeigen (Erwartungshorizont).", "Auftrag 9: Positionslinie noch einmal; Stimmkarte zählen."]],
    ["Wenn die Zeit knapp wird", ["Das Blatt ist dicht. Entscheidung vom 09.12.2026: Es bleibt ein Blatt; was in 90 Minuten nicht fertig wird, läuft in der nächsten Stunde weiter. Ein guter Schnitt liegt nach Auftrag 4.", "K1 · Auftrag 6: Paare teilen die Fälle – A bis D und D bis G; Fall D und G sollten alle haben. Fertig ist Auftrag 6 ab fünf verglichenen Fällen (– 6 Min.).", "K2 · Auftrag 4 ohne Zwischenstand: alle zwölf Karten legen, dann einmal vergleichen (– 3 Min.).", "K3 · Auftrag 8 als Hausaufgabe mit dem Schreibblatt (– 9 Min.)."]],
    ["Status der Inhalte", ["Bürgermeister-Szene: nach dem Impulsvortrag, Fundstelle noch zu prüfen. Die Zeichnung ist ausgedacht.", "Lesetext aus dem Arbeitsblatt der ersten Stunde; die Angaben dort (Schmidt 2010, Schultze 2015) sind noch am Original zu prüfen.", "Fachtext: für das Wahlfach geschrieben, nach dem Impulsvortrag, Teil I. Zitate (Negt 2010, Richter u. a. 2016) und Hansen/Knauer (2015) nach dem Vortrag, am Original zu prüfen. Merkmale der Formen nach Himmelmann (2016), abgeglichen am 09.12.2026.", "Input »Demokratie am Esstisch«: nach dem Impulsvortrag, Kapitel 2, 3, 11 und 12. Dewey (1916, Kap. 7) im englischen Wortlaut; deutsch im zweiten Teil nach der deutschen Ausgabe (2000, S. 121), abgeglichen am Zitat bei Birnbacher u. a. (2023, S. 11). Am Original geprüft (09.12.2026): Erbsen-Szene (Doll, Herrmann u. a. 2020, S. 24 f.) und BilDe-Befund (Birnbacher u. a. 2023, S. 272; im Vortrag als »Nentwig-Gesemann u. a. 2024« angegeben). Die Zuspitzung zu Selk und Jörke (2012) stammt aus dem Vortrag. Kinderzitat: Herkunft offen.", "Fälle A–F aus den Arbeitsblättern der ersten Stunde, Fall G ausgedacht. Vorschläge zu den Prinzipien und alle Rückmeldungen: Vorschlag der Lehrkraft.", "§ 45 SGB VIII wie in Etappe 3 am Gesetzestext geprüft (01.11.2026); Art. 79 Abs. 3 GG geprüft (18.11.2026); Art. 2 UN-KRK im Wortlaut der amtlichen Übersetzung abgeglichen (17.11.2026).", "Vertiefung in Auftrag 3: nach Beutel (2023, S. 42 f.), am Original geprüft (09.12.2026); Himmelmanns Studienbuch (2001) selbst nicht gelesen. Kontroverse in Auftrag 8: nach Beutel (2025, S. 95 f.), am Original geprüft; Massing (2002) nach Beutel.", "Wörterhilfe in Auftrag 3: Erklärungen für dieses Wahlfach geschrieben (Vorschlag). Phasen: Zuordnung der Lehrkraft (09.12.2026)."]]
  ],
  auftraege: [
    { id: "a1", nr: "1", kurz: "Die Szene", phase: "Einstieg", name: "Drei Kinder am Fenster", form: "allein, dann Linie im Raum", min: 7, frei: "offen", prinzip: "Verdecken – erst festlegen, dann deuten", raum: "Positionslinie 0–10",
      fertig: function () { return !!(S.w["e1.vor"] && S.w["e1.vor"].fest && S.w["e1.max"] && S.w["e1.max"].fest); },
      seite: function (box) {
        var e = D.etappen[0];
        box.appendChild(szeneBild());
        box.appendChild(h("div", { class: "falltext" }, etikett(e.szene.status), e.szene.text.map(function (t) { return p(t, "falltext__text"); })));
        box.appendChild(p("Max erklärt das Rathaus mit dem, was er aus seiner Kita kennt. Der Vortrag, dem dieses Wahlfach folgt, zieht daraus einen Satz. Stimmt er?", "lauf"));
        box.appendChild(kasten("auftrag", null, p("Legen Sie sich fest, bevor wir darüber sprechen: Wie sehr stimmen Sie zu? Begründen Sie in einem Satz.")));
        var danach = h("div", { class: "fluss" });
        skala(box, "e1.vor", { satz: D.e1.these, danach: function () {
          setTimeout(function () { if (!danach.firstChild) maxWahl(danach); }, 0);
          return kasten("raum", null, p("Stellen Sie sich auf die Linie im Raum von 0 bis 10. Am Ende der Stunde kommen Sie auf diesen Satz zurück."));
        } });
        box.appendChild(danach);
        function maxWahl(ziel) {
          ziel.appendChild(h("h2", { class: "abschnitt", text: "Und was zeigt die Szene?" }));
          wahl(ziel, "e1.max", { frage: e.wahl.frage, optionen: e.wahl.optionen });
        }
      } },

    { id: "a2", nr: "2", kurz: "Bestandteile", phase: "Erarbeitung", name: "Was gehört alles zur Demokratie?", form: "allein · Text auch auf Papier", min: 9, frei: "antwort", nach: "a1", fehlt: "Legen Sie sich zuerst in Auftrag 1 fest.", prinzip: "Rückmelden – erst markieren, dann der Vergleich", raum: "Handzeichen zur Hypothese",
      fertig: function () { return !!(S.w["e1.lese"] && S.w["e1.lese"].zu && S.w["e1.bestand"] && S.w["e1.bestand"].fest && S.w["e1.hypo"] && S.w["e1.hypo"].fest); },
      seite: bestandteileSeite },

    { id: "a3", nr: "3", kurz: "Fachtext", breit: true, phase: "Erarbeitung", name: "Drei Formen der Demokratie – ein Fachtext", form: "allein · Text auch auf Papier", min: 18, frei: "ansage", gleich: "Sie lesen einen Fachtext und erarbeiten daraus die drei Formen der Demokratie.", prinzip: "Verdecken · Rückmelden – erst aus dem Kopf, dann der Vergleich", raum: "Erster Abschnitt am Beamer vorgemacht",
      fertig: function () { return !!(S.w["e1.ft"] && S.w["e1.ft"].vgl); },
      seite: fachtextSeite },

    { id: "a4", nr: "4", kurz: "Legen", phase: "Konsolidierung", name: "Zwölf Begriffe legen", form: "zu zweit an einem Gerät", min: 8, frei: "antwort", nach: "a3", fehlt: "Das Legen öffnet sich, wenn Sie den Fachtext verglichen haben (Auftrag 3).", breit: true, prinzip: "Rückmelden – Zwischenstand ab fünf Karten", raum: "Bei welcher Karte waren Sie sich uneinig?",
      fertig: function () { var w = S.w["e1.legen"]; return !!(w && w.geprueft && Object.keys(w.lage || {}).length >= D.e1.begriffe.length); },
      seite: legenSeite },

    { id: "a5", nr: "5", kurz: "Am Esstisch", phase: "Konsolidierung", name: "Welche Demokratie sollen Kinder lernen?", form: "allein, dann Plenum", min: 12, frei: "ansage", gleich: "Sie kommen auf Ihre Hypothese zurück: Welche Form soll die Kita anfassen? Danach ein Input mit John Dewey.", prinzip: "Verdecken – erst festlegen, dann der Input, dann der Abgleich", raum: "Wer hat seine Hypothese geändert?",
      fertig: function () { return !!(S.w["e1.form1"] && S.w["e1.form1"].fest && S.w["e1.abgleich"] && S.w["e1.abgleich"].zu); },
      seite: esstischSeite },

    { id: "a6", nr: "6", kurz: "Kita-Fälle", breit: true, phase: "Konsolidierung", name: "Was zählt in der Kita?", form: "zu zweit · sieben kurze Fälle", min: 15, frei: "antwort", nach: "a5", fehlt: "Die Fälle öffnen sich nach dem Abgleich in Auftrag 5.", prinzip: "Bündeln – aus sieben Fällen ein Bild", raum: "Das Bild aus den Fällen am Smartboard",
      fertig: function () { return faelleVerglichen() >= D.e1.faelleZiel; },
      seite: faelleSeite },

    { id: "a7", nr: "7", kurz: "Ihr Satz", schreib: true, phase: "Konsolidierung", name: "Demokratie beginnt in der Kita, wenn …", form: "allein, dann Plenum", min: 6, frei: "ansage", gleich: "Sie schreiben Ihren eigenen Satz: Demokratie beginnt in der Kita, wenn …", prinzip: "keines der sechs – Kriterien erst nach dem eigenen Text", raum: "Zwei oder drei Sätze vorlesen",
      fertig: function () { return !!(S.w["e1.spur"] && S.w["e1.spur"].zu); },
      seite: function (box) {
        box.appendChild(h("h2", { class: "abschnitt", text: "Was Ihre Fälle gezeigt haben" }));
        bildAusFaellen(box, { klein: true });
        box.appendChild(kasten("auftrag", null, p("Was muss zusammenkommen, damit Demokratie in der Kita beginnt? Schreiben Sie Ihren eigenen Satz – so, dass er für <b>jedes Kind</b> stimmt. Nehmen Sie die Prinzipien aus Ihren Fällen auf. Ihr Satz geht in Ihre Lernspur.")));
        produkt(box, "e1.spur", { label: "Demokratie beginnt in der Kita, wenn …", platz: "Demokratie beginnt in der Kita, wenn Kinder erleben, dass … Feste Formen wie … helfen dabei, aber …", min: 20, rows: 5,
          kriterien: [["Grundlegend", "Der Satz nennt mindestens drei Prinzipien, die Kinder im Kita-Alltag wirklich erleben können."], ["Sicher", "Der Satz meint jedes Kind – auch die Wenigen, die Leisen und die Jüngsten."], ["Souverän", "Der Satz ordnet feste Formen wie die Kinderkonferenz ein: als Hilfe, nicht als Ersatz für den Alltag."]],
          danach: function () { return [p("Überarbeiten Sie Ihren Satz, wenn etwas fehlt. Er erscheint im Kompass unter »Ihr roter Faden durch das Jahr«."), kasten("raum", null, p("Zwei oder drei Sätze werden im Plenum vorgelesen. Danach zeigt Ihre Lehrkraft einen Vorschlag."))]; } });
      } },

    { id: "a8", nr: "8", kurz: "Ihr Urteil", schreib: true, phase: "Transfer", name: "Um welche Form geht es?", form: "allein, dann Plenum", min: 9, frei: "antwort", nach: "a7", fehlt: "Ihr Urteil öffnet sich, wenn Sie Ihren Satz verglichen haben (Auftrag 7).", prinzip: "keines der sechs – Kriterien erst nach dem eigenen Text", raum: "Zwei Plädoyers vorlesen",
      fertig: function () { return !!(S.w["e1.urteil"] && S.w["e1.urteil"].zu); },
      seite: urteilSeite },

    { id: "a9", nr: "9", kurz: "Rückblick", phase: "Transfer", name: "Rückblick", form: "allein, dann Linie im Raum", min: 5, frei: "antwort", nach: "a8", fehlt: "Der Rückblick öffnet sich nach Ihrem Urteil (Auftrag 8).", prinzip: "Verdecken – Rückkehr zur ersten Festlegung", raum: "Positionslinie; Stimmkarte zählen",
      fertig: function () { return !!(S.w["e1.nach"] && S.w["e1.nach"].fest); },
      seite: function (box) {
        box.appendChild(kasten("auftrag", null, p("Zurück zum Satz vom Anfang. Wo stehen Sie jetzt – und warum?")));
        skala(box, "e1.nach", { satz: D.e1.these, ref: "e1.vor", wertWort: "Ihre Wahl jetzt", warumLabel: "Was denken Sie jetzt – und warum?", platz: "Meine Position hat sich (nicht) verändert, weil …", danach: function (w) { return kasten("raum", null, p(esc(vergleichSatz(S.w["e1.vor"], w)))); } });
        box.appendChild(h("h2", { class: "abschnitt", text: "Was können Sie jetzt?" }));
        selbst(box, "e1.selbst", BLAETTER.e1.kann);
        box.appendChild(h("details", { class: "mehr praxis" }, h("summary", {}, h("b", { text: "Freiwillig:" }), "Und in Ihrer Praxisstelle?"),
          p("Denken Sie an eine Situation aus dieser Woche – ohne Namen. Welche der sechs Prinzipien wurden beachtet, welche verletzt? Alles bleibt auf Ihrem Gerät.", "lauf"),
          (function () { var b = h("div"); prinzipMarken(b, W("e1.praxis", { m: {} })); return b; })(),
          feld("e1.praxis.schritt", { label: "Ein kleiner Schritt, den ich nächste Woche ausprobiere:", platz: "Ich könnte …", rows: 2 }),
          kasten("hinweis", "Praxisauftrag bis zur nächsten Stunde", p("Beobachten Sie eine Mahlzeit in Ihrer Praxisstelle und notieren Sie ohne Namen: Wer hat entschieden? Wurde ein Nein gehört? Wurde eine Regel begründet?"))));
        box.appendChild(h("h2", { class: "abschnitt", text: "Ihre Rückmeldung zum Blatt" }));
        stimmkarte(box, "e1.stimme", { frage: "Wie hat Ihnen dieses Arbeitsblatt beim Lernen geholfen?", optionen: [["A", "sehr"], ["B", "teils"], ["C", "kaum"]], unter: "Halten Sie Ihre Karte hoch, wenn Ihre Lehrkraft fragt. Ihre Wahl bleibt auf diesem Gerät." });
        box.appendChild(feld("e1.rueck", { label: "Was hat beim Fachtext, beim Legen und bei den Fällen geholfen – was war zu viel? (freiwillig)", platz: "Geholfen hat … Zu viel war …", rows: 2 }));
        ende(box);
      } },

    { id: "aZ", nr: "Z", kurz: "Zusammenfassung", phase: "Abschluss", name: "Zusammenfassung zum Abheften", kopf: "Zusammenfassung", form: "zum Abheften", min: 3, frei: "antwort", nach: "a9", fehlt: "Die Zusammenfassung öffnet sich nach Ihrem Rückblick (Auftrag 9).", prinzip: "–", raum: "–",
      fertig: function () { return !!BS("e1").durch.aZ || !!(S.w["e1.zf"] && S.w["e1.zf"].gesehen); },
      seite: function (box) { W("e1.zf").gesehen = true; speichereBald(); zfE1(box); frisch(); } },
    { id: "aX", nr: "＋", kurz: "Extra", name: "Nachgefragt in Ihrer Praxisstelle", form: "freiwillig · in Ihrer Praxisstelle", min: 0, frei: "offen", zusatz: true, schreib: true, phase: "Transfer", prinzip: "–", raum: "im Gespräch zeigen",
      seite: function (box) { extraSeite(box, "e1.extra", {
        auftrag: "Freiwillig – nur wenn Sie möchten. Fragen Sie in Ihrer Praxisstelle eine Fachkraft: »Wo erleben Kinder bei uns, dass sie mitbestimmen?« Notieren Sie die Antwort in Stichworten – ohne Namen von Kindern, Eltern oder Kolleginnen und Kollegen.",
        felder: [["antwort", "Die Antwort in Stichworten", "Bei uns …"], ["form", "Ist das eher eine feste Form (Kinderkonferenz, Verfassung) oder Alltag? Welche Prinzipien aus Auftrag 6 zeigen sich darin?", "Eher …, weil … (Prinzipien: …)"], ["urteil", "Ein Satz: Hält Ihr Urteil aus Auftrag 8 dieser Antwort stand?", "Mein Urteil hält (nicht), weil …"]],
        schluss: "Bringen Sie Ihre Notizen ins Gespräch mit. Das Extra zählt nicht zur Zeit und nicht zum Stand des Blatts." }); } }
  ]
});

/* ---------- Auftrag 1: Zeichnung zur Szene (ausgedacht, kein Foto) ---------- */
function szeneBild() {
  var s = sv("svg", { viewBox: "0 0 640 380", role: "img", "aria-label": "Zeichnung: Drei Kinder stehen, von hinten gesehen, am runden Fenster einer alten Windmühle. Draußen liegt ein kleiner Ort mit Dächern und Bäumen. Ein Kind zeigt auf das Rathaus mit Uhrturm und Fahne." });
  function e(tag, a) { var x = sv(tag, a); s.appendChild(x); return x; }
  var defs = sv("defs", {}); s.appendChild(defs);
  var clip = sv("clipPath", { id: "szene-fenster" }); defs.appendChild(clip);
  clip.appendChild(sv("path", { d: "M130 318 V150 A190 190 0 0 1 510 150 V318 Z" }));
  e("rect", { x: 0, y: 0, width: 640, height: 380, fill: "#E2D5BE" });
  for (var i = 0; i < 8; i++) e("line", { x1: 0, y1: 40 + i * 46, x2: 640, y2: 40 + i * 46, stroke: "#D3C3A7", "stroke-width": 3 });
  var g = sv("g", { "clip-path": "url(#szene-fenster)" }); s.appendChild(g);
  function a(tag, at) { var x = sv(tag, at); g.appendChild(x); return x; }
  a("rect", { x: 120, y: 0, width: 400, height: 330, fill: "#C8DBDC" });
  a("circle", { cx: 455, cy: 92, r: 22, fill: "#F3E7C4" });
  a("path", { d: "M120 205 Q210 160 300 196 T520 188 V330 H120 Z", fill: "#9DBDBE" });
  a("path", { d: "M120 236 Q240 214 330 232 T520 226 V330 H120 Z", fill: "#7FA69A" });
  [[150, 258, 34], [196, 250, 30], [258, 262, 34], [470, 256, 32], [505, 246, 26]].forEach(function (b) { a("circle", { cx: b[0], cy: b[1], r: b[2], fill: "#4E7F6E" }); });
  /* Häuser */
  [[160, 262, 46, 34, "#E9DFC9", "#B5472F"], [218, 270, 40, 30, "#F5F2EA", "#8A5A0B"], [282, 266, 44, 34, "#E9DFC9", "#B5472F"], [450, 268, 42, 32, "#F5F2EA", "#8A5A0B"]].forEach(function (b) {
    a("rect", { x: b[0], y: b[1], width: b[2], height: b[3], fill: b[4] });
    a("path", { d: "M" + (b[0] - 5) + " " + b[1] + " L" + (b[0] + b[2] / 2) + " " + (b[1] - 22) + " L" + (b[0] + b[2] + 5) + " " + b[1] + " Z", fill: b[5] });
    a("rect", { x: b[0] + b[2] / 2 - 6, y: b[1] + 12, width: 12, height: 12, fill: "#1B3A3F", opacity: .55 });
  });
  /* Rathaus mit Uhrturm und Fahne */
  a("rect", { x: 352, y: 224, width: 86, height: 76, fill: "#F5F2EA" });
  a("path", { d: "M346 224 L395 196 L444 224 Z", fill: "#1F6F74" });
  a("rect", { x: 383, y: 150, width: 24, height: 56, fill: "#F5F2EA" });
  a("path", { d: "M379 150 L395 124 L411 150 Z", fill: "#1F6F74" });
  a("circle", { cx: 395, cy: 170, r: 8, fill: "#fff", stroke: "#1B3A3F", "stroke-width": 2 });
  a("line", { x1: 395, y1: 170, x2: 395, y2: 165, stroke: "#1B3A3F", "stroke-width": 2 });
  a("line", { x1: 395, y1: 124, x2: 395, y2: 100, stroke: "#1B3A3F", "stroke-width": 2 });
  a("path", { d: "M395 100 H414 L409 106 L414 112 H395 Z", fill: "#B5472F" });
  [362, 380, 398, 416].forEach(function (x) { a("rect", { x: x, y: 240, width: 12, height: 16, fill: "#1B3A3F", opacity: .55 }); });
  a("rect", { x: 386, y: 272, width: 18, height: 28, fill: "#1B3A3F", opacity: .7 });
  /* Fensterrahmen und Sprossen */
  e("path", { d: "M130 318 V150 A190 190 0 0 1 510 150 V318", fill: "none", stroke: "#6B4E2E", "stroke-width": 16, "stroke-linejoin": "round" });
  e("line", { x1: 320, y1: -40, x2: 320, y2: 318, stroke: "#6B4E2E", "stroke-width": 9, "clip-path": "url(#szene-fenster)" });
  e("line", { x1: 130, y1: 190, x2: 510, y2: 190, stroke: "#6B4E2E", "stroke-width": 9 });
  e("rect", { x: 104, y: 312, width: 432, height: 22, rx: 4, fill: "#8A6A44" });
  /* drei Kinder von hinten */
  function kind(x, haar, pulli, form) {
    e("path", { d: "M" + (x - 52) + " 380 Q" + (x - 52) + " 322 " + x + " 318 Q" + (x + 52) + " 322 " + (x + 52) + " 380 Z", fill: pulli });
    e("rect", { x: x - 11, y: 294, width: 22, height: 26, fill: "#E8BE98" });
    e("circle", { cx: x, cy: 278, r: 31, fill: haar });
    if (form === "zoepfe") { e("path", { d: "M" + (x - 30) + " 286 q-10 22 2 40", stroke: haar, "stroke-width": 11, fill: "none", "stroke-linecap": "round" }); e("path", { d: "M" + (x + 30) + " 286 q10 22 -2 40", stroke: haar, "stroke-width": 11, fill: "none", "stroke-linecap": "round" }); }
    if (form === "locken") [[-24, -14], [0, -30], [24, -14], [-28, 8], [28, 8]].forEach(function (o) { e("circle", { cx: x + o[0], cy: 278 + o[1], r: 12, fill: haar }); });
    if (form === "kurz") e("path", { d: "M" + (x - 24) + " 262 q24 -18 48 0", stroke: "#3B2A1C", "stroke-width": 4, fill: "none", opacity: .35 });
  }
  kind(236, "#3B2A1C", "#1F6F74", "kurz");
  kind(330, "#B9814A", "#B5472F", "zoepfe");
  kind(430, "#2A1E16", "#D99A2B", "locken");
  /* Arm des ersten Kindes zeigt auf das Rathaus */
  e("path", { d: "M264 334 Q266 284 292 244", stroke: "#1F6F74", "stroke-width": 20, fill: "none", "stroke-linecap": "round" });
  e("circle", { cx: 295, cy: 239, r: 10, fill: "#E8BE98" });
  e("line", { x1: 301, y1: 236, x2: 318, y2: 230, stroke: "#E8BE98", "stroke-width": 6, "stroke-linecap": "round" });
  return h("figure", { class: "szene-bild" }, s, h("figcaption", { class: "meta", text: "Zeichnung zur Szene – ausgedacht." }));
}

/* ---------- Festlegen ohne Rückmeldung (Hypothese): die Rückmeldung kommt später ---------- */
function hypothese(box, key, c) {
  var w = W(key), name = "h-" + key.replace(/\./g, "-");
  var opts = h("div", { class: "wahl__opt" });
  c.optionen.forEach(function (o, i) {
    var txtO = Array.isArray(o) ? o[0] : o;
    var inp = h("input", { type: "radio", name: name, value: i, checked: w.i === i || null, disabled: w.fest || null });
    inp.addEventListener("change", function () { if (w.fest) return; w.i = i; speichereBald(); pruefe(); });
    opts.appendChild(h("label", { class: "option" }, inp, h("span", { text: txtO })));
  });
  box.appendChild(h("fieldset", { class: "wahl" }, h("legend", { text: c.frage }), opts));
  var warum = feld(key + ".warum", { label: c.warumLabel || "Ein Satz, warum:", platz: c.platz || "Ich denke das, weil …", rows: 2, bei: pruefe, nurLesen: w.fest });
  box.appendChild(warum);
  var kn = knopf(c.knopf || "Festlegen", { art: "primaer", aus: true, klick: function () { w.fest = true; speichere(); zeige(true); } });
  var hin = h("span", { class: "meta hinweis-zeile", text: c.hinweis || "Ihre Festlegung bleibt stehen. Sie prüfen sie später." });
  var reihe = h("div", { class: "reihe" }, kn, hin); box.appendChild(reihe);
  var nach = h("div", { class: "fluss", "aria-live": "polite" }); box.appendChild(nach);
  function pruefe() { kn.disabled = !(typeof w.i === "number" && txt(key + ".warum").trim().length >= 12); }
  function zeige(neu) {
    kn.hidden = true; hin.textContent = c.hinweis || "Ihre Festlegung bleibt stehen. Sie prüfen sie später."; reihe.insertBefore(stempel(neu), hin);
    $$("input", opts).forEach(function (x) { x.disabled = true; }); $("textarea", warum).readOnly = true;
    nach.textContent = ""; if (c.danach) haenge(nach, c.danach(neu));
    if (neu) einblenden(nach, 220);
    frisch();
  }
  pruefe(); if (w.fest) zeige(false);
}
function eigeneWahl(key, optionen) { var w = S.w[key]; if (!w || !w.fest || typeof w.i !== "number") return ""; var o = optionen[w.i]; return Array.isArray(o) ? o[0] : o; }

/* ---------- Auftrag 2: Was gehört alles zur Demokratie? Lesen, Grundbestandteile, Hypothese ---------- */
function bestandteileSeite(box) {
  box.appendChild(kasten("wissen", "Zur Erinnerung", p("<b>Herrschaft</b> heißt: Einige entscheiden verbindlich für andere – und die anderen halten sich daran. Das gibt es im Staat, im Betrieb, in der Familie und in der Kita."), p("<b>Demokratie</b> (griechisch <i>dēmos</i> = Volk, <i>kratein</i> = herrschen) ist eine Antwort auf die Frage nach der Herrschaft: Die Macht geht von allen aus, ist begrenzt und an Rechte gebunden."), p("Herrschaft sinngemäß nach Max Weber (1922).", "quelle")));
  lesenTeil(box, function (ziel, neu) {
    ziel.appendChild(h("h2", { class: "abschnitt", text: "Die Grundbestandteile" }));
    bestandteileWahl(ziel);
  });
}
function bestandteileWahl(box) {
  var w = W("e1.bestand", { sel: [] }); w.sel = w.sel || [];
  box.appendChild(kasten("auftrag", null, p("Was gehört zu den Grundbestandteilen der Demokratie? Tippen Sie alle an, die Sie im Text belegen können. Zwei gehören nicht dazu.")));
  var liste = h("div", { class: "bestand", role: "group", "aria-label": "Grundbestandteile auswählen" });
  var knoepfe = {};
  D.e1.bestandteile.forEach(function (b) {
    knoepfe[b.id] = knopf(b.name, { art: "chip", gedrueckt: String(w.sel.indexOf(b.id) >= 0), klick: function () {
      if (w.fest) return; var i = w.sel.indexOf(b.id); if (i >= 0) w.sel.splice(i, 1); else w.sel.push(b.id);
      knoepfe[b.id].setAttribute("aria-pressed", String(i < 0)); speichereBald(); pruefe(); } });
    if (w.fest) knoepfe[b.id].disabled = true;
    liste.appendChild(knoepfe[b.id]);
  });
  box.appendChild(liste);
  var kn = knopf("Festlegen und vergleichen", { art: "primaer", aus: true, klick: function () { w.fest = true; speichere(); zeige(true); } });
  var reihe = h("div", { class: "reihe" }, kn, h("span", { class: "meta hinweis-zeile", text: "Erst dann sehen Sie den Vorschlag." }));
  box.appendChild(reihe);
  var rueck = h("div", { class: "fluss", "aria-live": "polite" }); box.appendChild(rueck);
  var weiter = h("div", { class: "fluss" }); box.appendChild(weiter);
  function pruefe() { kn.disabled = w.sel.length < 3; }
  function zeige(neu) {
    kn.hidden = true; $(".hinweis-zeile", reihe).remove(); reihe.appendChild(stempel(neu));
    D.e1.bestandteile.forEach(function (b) { knoepfe[b.id].disabled = true; });
    var richtig = D.e1.bestandteile.filter(function (b) { return (w.sel.indexOf(b.id) >= 0) === b.ja; }).length;
    rueck.textContent = "";
    rueck.appendChild(p(richtig + " von " + D.e1.bestandteile.length + " Entscheidungen wie im Vorschlag.", "meta"));
    rueck.appendChild(h("ul", { class: "rm-liste" }, D.e1.bestandteile.map(function (b) {
      var gewaehlt = w.sel.indexOf(b.id) >= 0;
      var u = b.ja ? (gewaehlt ? "zentral" : "begruendbar") : (gewaehlt ? "kaum" : "zentral");
      var kopf = b.name + (b.ja ? (gewaehlt ? "" : " – fehlt bei Ihnen") : (gewaehlt ? " – gehört nicht dazu" : " – richtig weggelassen"));
      return h("li", {}, rm(u, b.warum, kopf));
    })));
    rueck.appendChild(kasten("sicherung", null, p("Demokratie beruht auf Menschenwürde, Volkssouveränität und politischer Gleichheit, auf Grundrechten und Rechtsstaat – und auf Mehrheit, die die Minderheit schützt.")));
    if (neu) einblenden(rueck, 220);
    hypoTeil();
    frisch();
  }
  function hypoTeil() {
    if (weiter.firstChild) return;
    weiter.appendChild(h("h2", { class: "abschnitt", text: "Und die Kinder?" }));
    weiter.appendChild(p("Wenn das Demokratie ist – wie sollen Kinder sie lernen? Sollen sie wissen, wie der Bundestag gewählt wird und wer Bundeskanzlerin oder Bundeskanzler ist? Oder sieht Demokratiebildung in der frühen Kindheit anders aus?", "lauf"));
    weiter.appendChild(kasten("auftrag", null, p("Stellen Sie eine Hypothese auf: Wählen Sie A, B oder C und begründen Sie in einem Satz. Eine Rückmeldung gibt es jetzt noch nicht – Sie prüfen Ihre Hypothese in Auftrag 5 und 8.")));
    hypothese(weiter, "e1.hypo", { frage: D.e1.hypo.frage, optionen: D.e1.hypo.optionen, warumLabel: "Meine Hypothese in einem Satz:", platz: "Demokratiebildung in der Kita sollte …, weil …",
      danach: function () { return kasten("raum", null, p("Handzeichen: Wer hat A gewählt, wer B, wer C? Ihre Lehrkraft hält das Klassenbild an der Tafel fest.")); } });
  }
  pruefe(); if (w.fest) zeige(false);
}

/* ---------- Auftrag 3: Fachtext – Lesewerkstatt: Leseziel · Stifte · zuklappen · aus dem Kopf · vergleichen ---------- */
/* Fassung 5.3: Wörter im Satz markieren (nicht antippbar – der Satz ist der Knopf zum Markieren) */
function satzTeile(s) {
  var teile = [s[1]];
  D.e1.woerter.filter(function (x) { return x[0] === s[0]; }).forEach(function (x) {
    var neu = [];
    teile.forEach(function (t) {
      var i = typeof t === "string" ? t.indexOf(x[1]) : -1;
      if (i < 0) { neu.push(t); return; }
      neu.push(t.slice(0, i), h("span", { class: "wort-mark", "data-wort": x[1], text: x[1] }), t.slice(i + x[1].length));
    });
    teile = neu;
  });
  return teile;
}
/* Wörterhilfe unter jedem Abschnitt: erst die Frage »Was könnte … hier bedeuten?«, dann die Erklärung */
function woerterHilfe(a, ab) {
  var ids = a.saetze.map(function (s) { return s[0]; });
  var ws = D.e1.woerter.filter(function (x) { return ids.indexOf(x[0]) >= 0; });
  if (!ws.length) return null;
  var feld = h("div", { class: "wh__feld", "aria-live": "polite" });
  var leiste = h("div", { class: "wh", role: "group", "aria-label": "Wörterhilfe zu Abschnitt " + a.id }, h("span", { class: "wh__titel", text: "Wörterhilfe:" }));
  ws.forEach(function (x) {
    var kn = h("button", { type: "button", class: "wh__knopf", "aria-expanded": "false", text: x[1] });
    kn.addEventListener("click", function () {
      var war = kn.getAttribute("aria-expanded") === "true";
      $$(".wh__knopf", leiste).forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      $$(".wort-mark", ab).forEach(function (m) { m.classList.remove("ist-aktiv"); });
      feld.textContent = "";
      if (war) return;
      kn.setAttribute("aria-expanded", "true");
      $$(".wort-mark", ab).forEach(function (m) { if (m.getAttribute("data-wort") === x[1]) m.classList.add("ist-aktiv"); });
      var erkl = h("p", { class: "wh__erkl", hidden: true, text: x[2] });
      var zeig = knopf("Erklärung zeigen", { art: "klein", klick: function () { erkl.hidden = false; zeig.remove(); erkl.setAttribute("tabindex", "-1"); erkl.focus(); } });
      feld.appendChild(h("div", { class: "wh__karte" }, p("Was könnte <b>»" + esc(x[1]) + "«</b> hier bedeuten? Lesen Sie den Satz noch einmal und überlegen Sie kurz.", "wh__frage"), zeig, erkl));
    });
    leiste.appendChild(kn);
  });
  return h("div", { class: "wh-rahmen" }, leiste, feld);
}
/* Vertiefung · freiwillig: eingeklappt, zählt nicht zur Zeit */
function vertiefungKasten(v) {
  return h("details", { class: "mehr vertiefung" }, h("summary", {}, h("span", { class: "vertiefung__marke", text: "Vertiefung · freiwillig" }), " " + v.titel),
    h("div", { class: "vertiefung__in" }, v.absaetze.map(function (x) { return p(x); }), v.auftrag ? p(v.auftrag, "vertiefung__auftrag") : null, p(v.quelle, "quelle")));
}

function fachtextSeite(box) {
  var w = W("e1.ft", { m: {} }); w.m = w.m || {};
  var stift = w.stift || "h";
  box.appendChild(kasten("auftrag", "Leseziel", p("Sie lesen, um die drei Formen der Demokratie zu unterscheiden. Am Ende füllen Sie eine Vergleichstabelle – <b>aus dem Kopf</b>, bei zugeklapptem Text."),
    p("<b>Ihr Leseweg in vier Schritten.</b> Ihre Lehrkraft zeigt ihn zuerst einmal vorne – dann gehen Sie ihn allein. Der Weg zeigt immer, bei welchem Schritt Sie sind."),
    h("ol", { class: "leseschritte leseweg" }, ["<b>Lesen und markieren:</b> Wählen Sie einen Stift und tippen Sie auf die Sätze, die zu einer Form gehören. Unklares bekommt das Fragezeichen. Sätze, die zu keiner Form passen, lassen Sie frei.", "<b>Zuklappen:</b> Wenn Sie durch sind, klappen Sie den Text zu.", "<b>Aus dem Kopf:</b> Notieren Sie in der Tabelle Stichwörter und schätzen Sie ein, wie sicher Sie sind.", "<b>Vergleichen:</b> Erst dann sehen Sie den Vorschlag."].map(function (t) { return h("li", { html: t }); }))));
  var bereich = h("div", { class: "fluss" }); box.appendChild(bereich);
  var tabelle = h("div", { class: "fluss" }); box.appendChild(tabelle);
  var vergleich = h("div", { class: "fluss", "aria-live": "polite" }); box.appendChild(vergleich);
  var saetze = {};
  D.e1.fachtext.forEach(function (a) { a.saetze.forEach(function (s) { saetze[s[0]] = s; }); });
  function stiftLeiste() {
    var leiste = h("div", { class: "stifte", role: "group", "aria-label": "Stift wählen" }, h("span", { class: "stifte__wort", text: "Stift:" }));
    D.e1.stifte.forEach(function (st) {
      leiste.appendChild(h("button", { type: "button", class: "stift stift--" + st[0], "aria-pressed": String(stift === st[0]), "aria-label": "Stift " + st[2], on: { click: function () { stift = st[0]; w.stift = st[0]; speichereBald(); $$(".stift", leiste).forEach(function (b) { b.setAttribute("aria-pressed", String(b.classList.contains("stift--" + stift))); }); } } }, h("b", { text: st[1] }), h("span", { text: st[2] })));
    });
    return leiste;
  }
  function textBauen(mitVorschlag) {
    var t = h("div", { class: "ft" });
    D.e1.fachtext.forEach(function (a) {
      var ab = h("section", { class: "ft__abschnitt" }, h("h3", { class: "ft__frage" }, h("span", { class: "ft__buchstabe", text: a.id }), document.createTextNode(a.frage)));
      var pp = h("p", { class: "lesetext ft__text" });
      a.saetze.forEach(function (s) {
        var sp = h("span", { class: "satz", role: mitVorschlag ? null : "button", tabindex: mitVorschlag ? null : "0", "data-id": s[0], "data-stift": w.m[s[0]] || null }, satzTeile(s));
        if (!mitVorschlag) {
          var tipp = function () { if (w.m[s[0]] === stift) delete w.m[s[0]]; else w.m[s[0]] = stift; if (w.m[s[0]]) sp.setAttribute("data-stift", w.m[s[0]]); else sp.removeAttribute("data-stift"); sp.setAttribute("aria-label", s[1] + (w.m[s[0]] ? " – markiert: " + stiftName(w.m[s[0]]) : "")); speichereBald(); stand(); };
          sp.addEventListener("click", tipp);
          sp.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); tipp(); } });
        } else if (s[2] || w.m[s[0]]) {
          var vor = s[2] ? stiftName(s[2]).charAt(0) : "–", eig = w.m[s[0]] ? (w.m[s[0]] === "u" ? "?" : stiftName(w.m[s[0]]).charAt(0)) : "–";
          sp.setAttribute("data-vor", vor === eig ? "✓ " + vor : "Vorschlag: " + vor);
          if (vor === eig) sp.setAttribute("data-gleich", "");
        }
        pp.appendChild(sp); pp.appendChild(document.createTextNode(" "));
      });
      ab.appendChild(pp); var wh = woerterHilfe(a, ab); if (wh) ab.appendChild(wh); t.appendChild(ab);
    });
    return t;
  }
  function stiftName(k) { return { h: "Herrschaftsform", g: "Gesellschaftsform", l: "Lebensform", u: "unklar" }[k] || ""; }
  var zahl, zuKn;
  function stand() { var n = Object.keys(w.m).length; if (zahl) zahl.textContent = n + (n === 1 ? " Satz" : " Sätze") + " markiert" + (n < 6 ? " – ab 6 können Sie zuklappen." : "."); if (zuKn) zuKn.disabled = n < 6; }
  function weg(n) { $$(".leseweg li", box).forEach(function (li, i) { li.className = i < n ? "ist-fertig" : (i === n ? "ist-hier" : ""); if (i === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current"); }); }
  function lesen() {
    weg(0);
    bereich.textContent = "";
    var leiste = stiftLeiste();
    bereich.appendChild(h("div", { class: "stifte-rahmen" }, leiste));
    bereich.appendChild(p("<b>Grundtext</b> – er reicht für die Tabelle und für alle weiteren Aufträge. Die Vertiefung unter dem Text ist freiwillig. Farbig unterstrichene Wörter erklärt die Wörterhilfe unter jedem Abschnitt.", "stufe"));
    bereich.appendChild(textBauen(false));
    bereich.appendChild(p(D.e1.fachtextQuelle, "quelle"));
    bereich.appendChild(vertiefungKasten(D.e1.vertiefung));
    bereich.appendChild(h("dl", { class: "woerter nur-papier" }, D.e1.woerter.map(function (x) { return h("div", {}, h("dt", { text: x[1] }), h("dd", { text: x[2] })); })));
    zahl = h("span", { class: "meta", "aria-live": "polite" });
    zuKn = knopf("Text zuklappen und aus dem Kopf notieren", { art: "primaer", aus: true, klick: function () { w.zu = true; speichere(); zuklappen(true); } });
    bereich.appendChild(h("div", { class: "reihe" }, zuKn, zahl));
    stand();
  }
  function zuklappen(neu) {
    weg(2);
    bereich.textContent = "";
    bereich.appendChild(kasten("hinweis", null, p("Der Text ist zugeklappt. Er öffnet sich wieder, wenn Sie verglichen haben – so merken Sie, was Sie wirklich verstanden haben.")));
    tabelle.textContent = "";
    tabelle.appendChild(h("h2", { class: "abschnitt", text: "Ihre Vergleichstabelle – aus dem Kopf" }));
    var tab = h("table", { class: "vtab" }, h("caption", { class: "sr", text: "Vergleichstabelle der drei Formen" }),
      h("thead", {}, h("tr", {}, h("td"), D.e1.formDef.map(function (f) { return h("th", { scope: "col", class: "vtab__kopf vtab__kopf--" + f.f, text: f.name }); }))),
      h("tbody", {}, D.e1.tabZeilen.map(function (z) {
        return h("tr", {}, h("th", { scope: "row", text: z[1] }), D.e1.formDef.map(function (f) {
          var key = "e1.tab." + f.f + "." + z[0], id = "f-" + key.replace(/\./g, "-");
          var ta = h("textarea", { id: id, rows: 3, "data-t": key, "aria-label": f.name + ": " + z[1], placeholder: "Stichwörter", readonly: w.vgl || null });
          ta.value = txt(key);
          ta.addEventListener("input", function () { setTxt(key, ta.value); pruefe(); });
          return h("td", { "data-form": f.name }, ta);
        }));
      })));
    tabelle.appendChild(h("div", { class: "tabelle-rahmen" }, tab));
    var sw = W("e1.ft.sicher", {});
    var sich = h("div", { class: "sicher", role: "group", "aria-label": "Wie sicher sind Sie?" }, h("span", { class: "sicher__frage", text: "Wie sicher sind Sie?" }));
    ["sicher", "eher sicher", "unsicher"].forEach(function (s, j) {
      sich.appendChild(knopf(s, { art: "klein", gedrueckt: String(sw.s === j), klick: function () { if (w.vgl) return; sw.s = j; speichereBald(); $$("button", sich).forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === j)); }); pruefe(); } }));
    });
    tabelle.appendChild(sich);
    var vgKn = knopf("Mit dem Vorschlag vergleichen", { art: "primaer", aus: true, klick: function () { w.vgl = true; speichere(); vergleichen(true); } });
    var hin = h("span", { class: "meta" });
    tabelle.appendChild(h("div", { class: "reihe" }, vgKn, hin));
    function pruefe() {
      var n = 0; D.e1.formDef.forEach(function (f) { D.e1.tabZeilen.forEach(function (z) { if (txt("e1.tab." + f.f + "." + z[0]).trim().length >= 3) n++; }); });
      vgKn.disabled = n < 5 || typeof sw.s !== "number";
      hin.textContent = w.vgl ? "" : (n < 5 ? "Füllen Sie mindestens fünf Felder – bisher " + n + "." : (typeof sw.s !== "number" ? "Schätzen Sie noch ein, wie sicher Sie sind." : "Jetzt können Sie vergleichen."));
      if (w.vgl) vgKn.hidden = true;
    }
    pruefe();
    if (neu) { einblenden(tabelle, 220); var t0 = $("textarea", tabelle); if (t0) t0.focus({ preventScroll: true }); }
    frisch();
  }
  function vergleichen(neu) {
    weg(4);
    $$("textarea", tabelle).forEach(function (t) { t.readOnly = true; });
    vergleich.textContent = "";
    vergleich.appendChild(h("h2", { class: "abschnitt", text: "Der Vorschlag" }));
    vergleich.appendChild(formenKarten(false));
    vergleich.appendChild(kasten("erklaerung", "So unterscheiden Sie die drei", liste([
      "Geht es um <b>Macht und Regeln, die für alle gelten</b> – wer entscheidet, wer kontrolliert? → <b>Herrschaftsform</b>",
      "Geht es darum, <b>wie Gruppen nebeneinander leben</b> – ob alle vorkommen und sich einbringen können? → <b>Gesellschaftsform</b>",
      "Geht es darum, <b>wie Menschen sich im direkten Kontakt behandeln</b> – hier und jetzt? → <b>Lebensform</b>"]),
      p("Es sind keine drei Arten von Demokratie, sondern drei Ebenen derselben Demokratie.")));
    var gleich = 0, gesamt = 0;
    Object.keys(saetze).forEach(function (id) { var s = saetze[id]; if (s[2]) { gesamt++; if (w.m[id] === s[2]) gleich++; } });
    vergleich.appendChild(h("h3", { class: "abschnitt-klein", text: "Ihre Markierungen und der Vorschlag" }));
    vergleich.appendChild(p(gleich + " von " + gesamt + " Sätzen, die der Vorschlag einer Form zuordnet, haben Sie genauso markiert. Abschnitt A und E verbinden die Formen – dort markiert der Vorschlag keinen Satz.", "meta"));
    vergleich.appendChild(textBauen(true));
    vergleich.appendChild(kasten("raum", null, p("Die drei Leitfragen kommen an die Tafel. Welche Form war für Sie am schwersten zu fassen – und warum?")));
    bereich.textContent = "";
    if (neu) einblenden(vergleich, 240);
    frisch();
  }
  if (w.vgl) { zuklappen(false); vergleichen(false); }
  else if (w.zu) zuklappen(false);
  else lesen();
}

/* ---------- Auftrag 5: Welche Demokratie sollen Kinder lernen? Festlegen – Input am Esstisch – Abgleich mit Dewey ---------- */
function esstischSeite(box) {
  var hyp = eigeneWahl("e1.hypo", D.e1.hypo.optionen);
  box.appendChild(kasten("hinweis", "Ihre Hypothese aus Auftrag 2", hyp ? p(esc(hyp)) : p("Noch keine Hypothese – oder auf einem anderen Gerät festgelegt. Sie können trotzdem weiterarbeiten."), txt("e1.hypo.warum") ? p("<i>" + esc(txt("e1.hypo.warum")) + "</i>") : null));
  box.appendChild(kasten("auftrag", null, p("Sie kennen jetzt die drei Formen. Legen Sie sich fest, bevor Sie weiterlesen: Welche Form sollte die Kita vor allem anfassen? Beziehen Sie Ihre Hypothese mit ein.")));
  var input = h("div", { class: "fluss" });
  hypothese(box, "e1.form1", { frage: D.e1.form1.frage, optionen: D.e1.form1.optionen, warumLabel: "Ein Satz, warum – und passt das zu Ihrer Hypothese?", platz: "Ich wähle das, weil … Meine Hypothese …", hinweis: "Danach folgt ein Input – mit dem gleichen Sie ab.",
    danach: function (neu) { setTimeout(function () { if (!input.firstChild) inputBauen(neu); }, 0); return null; } });
  box.appendChild(input);
  function inputBauen(neu) {
    input.appendChild(h("h2", { class: "abschnitt", text: "Demokratie lernen Kinder am Esstisch" }));
    var art = h("article", { class: "input-text" });
    haenge(art, [
      p("Kinder lernen in der Kita nicht, wie der Bundestag gewählt wird, wie viele Stimmen ein Mandat braucht oder wie ein Gesetz entsteht. Sie lernen Demokratie dort, wo sie leben: beim Frühstück, im Morgenkreis, beim Anziehen, im Sandkasten. Der amerikanische Philosoph und Pädagoge John Dewey hat diesen Gedanken vor über hundert Jahren formuliert:"),
      h("blockquote", { class: "zitat" }, p(D.e1.dewey.en, "zitat__en"), p(D.e1.dewey.de), p(D.e1.dewey.quelle, "quelle")),
      p("Demokratie wird nach Dewey nicht durch Belehrung, sondern durch Teilnahme gelernt. Der Vortrag spitzt es zu: Kinder lernen Demokratie nur, wenn sie Demokratie selbst leben."),
      h("h3", { class: "abschnitt-klein", text: "»Erbsen esse ich nicht!«" }),
      p("Anna, vier Jahre alt, sieht auf ihren Teller und ruft: »Erbsen esse ich nicht!« Drei Fachkräfte, drei Reaktionen. Die erste überhört es: »Iss erstmal, probieren musst du alles.« – Anna lernt: Meine Stimme zählt nicht. Die zweite bestimmt: »Du isst, was auf den Tisch kommt. Basta.« – Anna lernt: Widerspruch ist Aufmüpfigkeit. Die dritte fragt nach: »Oh, du magst keine Erbsen? Magst du sie gar nicht oder heute nicht?« – Anna lernt: Ich werde ernst genommen. Dasselbe Kind, derselbe Tisch – drei verschiedene Erfahrungen mit Demokratie. Das ist keine Methodenfrage, sondern eine Haltungsfrage."),
      p("Ausgangsszene nach Doll, Herrmann u. a. (2020): Demokratiebildung und Partizipation in der Kita. Osnabrück: nifbe, S. 24 f. – am Original geprüft. Annas Alter und die drei Reaktionen sind im Impulsvortrag ergänzt; bei Doll u. a. heißt es nur: »Wird der Einwurf aufgenommen oder abgewiegelt […]?«", "quelle"),
      h("h3", { class: "abschnitt-klein", text: "»Wer wickelt mich?«" }),
      p("In manchen Krippen dürfen Kinder entscheiden, wer sie wickelt. Das klingt klein. Für ein zweijähriges Kind ist es eine grundlegende Erfahrung: Ich bestimme über meinen eigenen Körper mit. Und wenn es »Nein« sagt, wird das Nein gehört – auch wenn die Windel am Ende gewechselt werden muss."),
      h("h3", { class: "abschnitt-klein", text: "Und die Kinderkonferenz?" }),
      p("Feste Formen wie Kinderkonferenz, Kita-Verfassung und Beschwerdeverfahren sind wichtig: Sie schützen Kinder vor den Launen einzelner Erwachsener. Verfahren der Beteiligung und der Beschwerde gehören sogar zur Betriebserlaubnis jeder Kita (§ 45 SGB VIII). Aber eine große Kinderkonferenz, in der Kinder nichts wirklich entscheiden dürfen, ist ein Deckmantel. Der Vortrag fasst es so: Formelle Beteiligung ohne Alltagshaltung wird zur Fassade – Alltag ohne verlässliche Regeln wird zur Willkür. Die BilDe-Studie zeigt, »dass die Installation allein von Mitbestimmungsgremien noch kein Garant für Beteiligungserfahrungen von Kindern ist, sondern diese über die Ausgestaltung der alltäglichen Interaktion verwirklicht wird«."),
      p("BilDe-Studie: Birnbacher, Durand, Költsch, Mielke, Spielhaus und Stadler (2023): Bildung und Demokratie. Empirische Perspektiven auf Kita und Schule. Weinheim: Beltz Juventa, S. 272 – am Original geprüft.", "quelle"),
      h("p", { class: "kernsatz", text: "»In unserer Kita darf man alles sagen. Auch Nein.«" }),
      p("Im Impulsvortrag als Kinderzitat aus dem BilDe-Projekt angeführt. In den beiden BilDe-Veröffentlichungen (Buch 2023, Studienreport 2025) nicht gefunden – Herkunft offen.", "quelle")]);
    input.appendChild(art);
    abgleich(input, neu);
    if (neu) einblenden(input, 240);
    frisch();
  }
  function abgleich(ziel, neu) {
    var w = W("e1.abgleich");
    ziel.appendChild(kasten("auftrag", "Abgleich", p("Vergleichen Sie Ihre Hypothese und Ihre Wahl eben mit Dewey und dem Input: Was bestätigt sich? Was korrigieren Sie?")));
    var hin = h("span", { class: "meta" });
    var kn = knopf("Mit dem Vorschlag vergleichen", { art: "primaer", aus: true, klick: function () { w.zu = true; speichere(); zeige(true); } });
    ziel.appendChild(feld("e1.abgleich", { label: "Mein Abgleich:", platz: "Meine Hypothese bestätigt sich / ändert sich, weil Dewey … Am Esstisch heißt das …", rows: 3, zaehl: true, bei: pruefe, nurLesen: w.zu }));
    ziel.appendChild(h("div", { class: "reihe" }, kn, hin));
    var rueck = h("div", { class: "fluss", "aria-live": "polite" }); ziel.appendChild(rueck);
    function pruefe() { var n = woerter(txt("e1.abgleich")); kn.disabled = n < 12; hin.textContent = w.zu ? "" : (n < 12 ? "Schreiben Sie mindestens 12 Wörter – bisher " + n + "." : "Jetzt können Sie vergleichen."); }
    function zeige(neu2) {
      kn.hidden = true; hin.textContent = ""; var ta = $("textarea[data-t='e1.abgleich']", ziel); if (ta) ta.readOnly = true;
      var f = S.w["e1.form1"] || {}, o = D.e1.form1.optionen[f.i];
      rueck.textContent = "";
      if (o) {
        rueck.appendChild(rm(o[1], o[2], "Ihre Wahl"));
        rueck.appendChild(h("details", { class: "mehr" }, h("summary", { text: "Und die anderen Antworten?" }), h("ul", {}, D.e1.form1.optionen.map(function (x, j) { return j === f.i ? null : h("li", {}, h("b", { text: x[0] + " – " + D.urteilKurz[x[1]] + ". " }), document.createTextNode(x[2])); }))));
      }
      rueck.appendChild(kasten("sicherung", null, p("Demokratie als <b>Lebensform</b> ist der zentrale Bestandteil der Demokratiebildung in der Kita. Sie muss erfahrbar sein – am Esstisch, am Wickeltisch, im Streit."), p("Feste Formen helfen, wenn sie gelebt werden. Ein Deckmantel ersetzt den Alltag nicht.")));
      rueck.appendChild(kasten("raum", null, p("Wer hat seine Hypothese aus Auftrag 2 geändert – und warum? Zwei Stimmen.")));
      if (neu2) einblenden(rueck, 220);
      frisch();
    }
    pruefe(); if (w.zu) zeige(false);
  }
}

/* ---------- Auftrag 8: Ihr Urteil – Schlussplädoyer ---------- */
function urteilSeite(box) {
  var hyp = eigeneWahl("e1.hypo", D.e1.hypo.optionen), f1 = eigeneWahl("e1.form1", D.e1.form1.optionen);
  var bisher = kasten("hinweis", "Was Sie bisher gesagt haben", h("dl", { class: "bisher" },
    h("div", {}, h("dt", { text: "Ihre Hypothese (Auftrag 2)" }), h("dd", { text: hyp || "noch offen" })),
    h("div", {}, h("dt", { text: "Ihre Wahl (Auftrag 5)" }), h("dd", { text: f1 || "noch offen" })),
    h("div", {}, h("dt", { text: "Ihr Satz (Auftrag 7)" }), h("dd", { text: txt("e1.spur") || "noch offen" }))));
  bisher.classList.add("sb-weg"); box.appendChild(bisher);
  box.appendChild(h("blockquote", { class: "zitat zitat--klein" }, p(D.e1.dewey.de), p("John Dewey (1916); deutsch im zweiten Teil nach der deutschen Ausgabe (2000, S. 121), im ersten sinngemäß.", "quelle")));
  box.appendChild(kasten("auftrag", "Ihr Schlussplädoyer", p("Beurteilen Sie: Um welche Form der Demokratie geht es in der Demokratiebildung der Kita letztlich – Herrschafts-, Gesellschafts- oder Lebensform?"), liste(["Begründen Sie mit mindestens <b>zwei konkreten Beispielen</b> aus den Fällen oder dem Input.", "Grenzen Sie ab: Was gehört <b>nicht</b> in die Kita – und warum?", "Ordnen Sie die festen Formen ein und beziehen Sie sich auf Dewey."])));
  var kv = vertiefungKasten(D.e1.kontroverse); kv.classList.add("sb-weg"); box.appendChild(kv);
  produkt(box, "e1.urteil", { label: "Mein Urteil:", platz: "In der Kita geht es vor allem um … Das zeigt zum Beispiel … Es geht nicht darum, … Feste Formen wie … Mit Dewey gesagt: …", min: 40, rows: 8,
    kriterien: [["Grundlegend", "Ihr Urteil nennt eine Form und begründet sie mit zwei konkreten Beispielen aus dem Kita-Alltag."], ["Sicher", "Sie grenzen ab: Kinder lernen in der Kita nicht das föderale System, Mandate oder wie Gesetze entstehen – sie erleben Demokratie."], ["Souverän", "Sie ordnen feste Formen ein (Kinderkonferenz, Beschwerdeverfahren: Hilfe und Pflicht, kein Selbstzweck) und stützen sich auf Dewey oder den Fachtext."]],
    danach: function () { return [kasten("sicherung", null, p("Demokratiebildung in der Kita ist vor allem Demokratie als Lebensform: erfahrbar, im Alltag, für jedes Kind. Kinder lernen sie, indem sie sie leben.")), kasten("raum", null, p("Zwei Plädoyers werden vorgelesen. Passt das Klassenbild der Hypothesen an der Tafel noch?"))]; } });
}

/* ---------- Die drei Formen: als Karten (Auftrag 2) oder als schmale Leiste (Auftrag 3) ---------- */
function formenKarten(kompakt) {
  return h("div", { class: "drei" + (kompakt ? " drei--knapp" : "") }, D.e1.formDef.map(function (f) {
    var a = h("article", { class: "form form--" + f.f },
      h("p", { class: "form__marke", text: f.name }),
      h("p", { class: "form__ort", text: "Wo? " + f.ort }),
      h("p", { class: "form__def", text: f.def }),
      h("p", { class: "form__frage", text: "Leitfrage: " + f.frage }));
    if (!kompakt) { a.appendChild(p("<b>Woran man sie erkennt:</b> " + f.merkmale)); a.appendChild(h("details", {}, h("summary", { text: "In der Kita" }), p(f.kita))); }
    return a;
  }));
}

function lesenTeil(box, nachLesen) {
  var w = W("e1.lese", { sel: [] }); w.sel = w.sel || [];
  box.appendChild(kasten("auftrag", null, p("Lesen Sie den Text. Tippen Sie dann auf zwei oder drei Sätze, die zeigen: <b>Demokratie ist mehr als der Wille der Mehrheit.</b> Schreiben Sie in einem Satz auf, warum Sie diese Stellen gewählt haben.")));
  var text = h("div", { class: "lesetext", "aria-label": "Lesetext mit antippbaren Sätzen" });
  D.e1.lesetext.forEach(function (absatz) {
    var pp = h("p");
    absatz.forEach(function (s) {
      var sp = h("span", { class: "satz", role: "button", tabindex: "0", "data-id": s[0], "aria-pressed": String(w.sel.indexOf(s[0]) >= 0), text: s[1] });
      function schalte() {
        if (w.zu) return;
        var i = w.sel.indexOf(s[0]); if (i >= 0) w.sel.splice(i, 1); else w.sel.push(s[0]);
        sp.setAttribute("aria-pressed", String(i < 0)); speichereBald(); pruefe();
      }
      sp.addEventListener("click", schalte);
      sp.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); schalte(); } });
      pp.appendChild(sp); pp.appendChild(document.createTextNode(" "));
    });
    text.appendChild(pp);
  });
  box.appendChild(text);
  box.appendChild(p("Text aus dem Arbeitsblatt Ihrer ersten Stunde. Die Angaben dort (Schmidt 2010; Schultze 2015) sind noch am Original zu prüfen.", "quelle"));
  box.appendChild(h("details", { class: "mehr" }, h("summary", { text: "Schwierige Wörter erklärt" }), h("dl", { class: "woerter" },
    [["unveräußerlich", "kann einem Menschen nicht weggenommen und nicht abgegeben werden"], ["Volkssouveränität", "Das Volk ist die höchste Quelle aller staatlichen Macht."], ["Willkür", "Entscheiden nach Laune, ohne Regel und ohne Begründung"], ["Konfession", "Zugehörigkeit zu einer Glaubensgemeinschaft"]].map(function (x) { return h("div", {}, h("dt", { text: x[0] }), h("dd", { text: x[1] })); }))));
  var stand = h("p", { class: "meta", "aria-live": "polite" });
  var kn = knopf("Mit dem Vorschlag der Lehrkraft vergleichen", { art: "primaer", aus: true, klick: function () { w.zu = true; speichere(); zeige(true); } });
  box.appendChild(feld("e1.lese.warum", { label: "Warum diese Stellen?", platz: "Diese Sätze zeigen, dass …", rows: 2, bei: pruefe, nurLesen: w.zu }));
  box.appendChild(h("div", { class: "reihe" }, kn, stand));
  var rueck = h("div", { class: "fluss", "aria-live": "polite" }); box.appendChild(rueck);
  function pruefe() {
    var n = w.sel.length;
    stand.textContent = w.zu ? "" : (n === 0 ? "Noch keine Stelle markiert." : n + (n === 1 ? " Stelle markiert" : " Stellen markiert") + " (blau gepunktet).");
    kn.disabled = !(n >= 2 && txt("e1.lese.warum").trim().length >= 12);
  }
  function zeige(neu) {
    kn.hidden = true;
    D.e1.leseLk.forEach(function (id) { var s = $(".satz[data-id=" + id + "]", text); if (s) s.setAttribute("data-lk", ""); });
    var gleich = w.sel.filter(function (id) { return D.e1.leseLk.indexOf(id) >= 0; }).length;
    rueck.textContent = "";
    rueck.appendChild(kasten("erklaerung", "Der Vorschlag der Lehrkraft", p(D.e1.leseRueck), p(gleich + " Ihrer " + w.sel.length + " Stellen decken sich mit dem Vorschlag. Welche Stelle würden Sie jetzt noch dazunehmen – oder verteidigen?")));
    if (nachLesen && !rueck.dataset.weiter) { rueck.dataset.weiter = "1"; var w2 = h("div", { class: "fluss" }); rueck.appendChild(w2); nachLesen(w2, neu); }
    if (neu) einblenden(rueck, 240);
    pruefe(); frisch();
  }
  pruefe(); if (w.zu) zeige(false);
}

/* ---------- Auftrag 4: Zwölf Begriffe legen – die Definitionen stehen darüber ---------- */
function legenSeite(box) {
  var w = W("e1.legen", { lage: {} }); w.lage = w.lage || {};
  var B = {}; D.e1.begriffe.forEach(function (b) { B[b.id] = b; });
  var gewaehlt = null, knoepfe = {};
  box.appendChild(h("h2", { class: "abschnitt", text: "Die drei Formen" }));
  box.appendChild(formenKarten(true));
  box.appendChild(kasten("auftrag", null, p("Tippen Sie eine Karte an und dann das Feld, in das sie gehört. Fragen Sie bei jeder Karte mit den Leitfragen oben: <b>Wo ist dieser Begriff zu Hause?</b> Die Felder dazwischen nehmen Sie nur, wenn Sie begründen können, dass er zu zwei Formen gleich stark gehört. Sprechen Sie über jede Karte. Ab fünf Karten können Sie einen Zwischenstand ansehen.")));
  var stapel = h("div", { class: "stapel", role: "group", "aria-label": "Stapel: noch nicht gelegte Karten" });
  var zahl = h("span", { class: "meta" });
  var ansage = h("p", { class: "meta", "aria-live": "polite", text: "Tippen Sie eine Karte an." });
  var matte = h("div", { class: "matte" });
  var ZONEN = [["h", "Herrschaftsform"], ["hg", "Herrschaft + Gesellschaft"], ["g", "Gesellschaftsform"], ["hl", "Herrschaft + Leben"], ["hgl", "alle drei"], ["gl", "Gesellschaft + Leben"], ["l", "Lebensform"]];
  var LANG = { h: "Herrschaftsform", g: "Gesellschaftsform", l: "Lebensform", hg: "Herrschafts- und Gesellschaftsform", hl: "Herrschafts- und Lebensform", gl: "Gesellschafts- und Lebensform", hgl: "alle drei Formen" };
  var felder = {};
  ZONEN.forEach(function (z) {
    var karten = h("div", { class: "feldz__karten" });
    var f = h("div", { class: "feldz feldz--" + z[0], "data-zone": z[0], on: { click: function () { legeIn(z[0]); } } }, h("button", { type: "button", class: "feldz__name", "aria-label": "Gewählte Karte hier ablegen: " + LANG[z[0]], text: z[1] }), karten);
    felder[z[0]] = karten; matte.appendChild(f);
  });
  box.appendChild(h("div", { class: "lege" }, h("div", { class: "lege__stapel" }, h("p", { class: "h4" }, "Stapel ", zahl), stapel, ansage), matte));
  var zw = knopf("Zwischenstand ansehen", { art: "primaer", aus: true, klick: zwischenstand });
  var zur = knopf("Karten mit »passt kaum« zurück in den Stapel", { klick: zuruecklegen });
  zur.hidden = true;
  box.appendChild(h("div", { class: "reihe" }, zw, zur));
  var rueck = h("div", { class: "fluss", "aria-live": "polite" }); box.appendChild(rueck);
  var schluss = h("div", { class: "fluss" }); box.appendChild(schluss);

  D.e1.begriffe.forEach(function (b) {
    var k = h("span", { class: "kartez", role: "button", tabindex: "0", "data-id": b.id, "aria-pressed": "false", text: b.name });
    function tipp(e) { e.stopPropagation(); waehle(gewaehlt === b.id ? null : b.id); if (!gewaehlt) ansage.textContent = "Tippen Sie eine Karte an."; }
    k.addEventListener("click", tipp);
    k.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tipp(e); } });
    knoepfe[b.id] = k;
    (w.lage[b.id] ? felder[w.lage[b.id]] : stapel).appendChild(k);
  });
  stapel.addEventListener("click", function () { legeIn("stapel"); });

  function waehle(id) {
    gewaehlt = id;
    D.e1.begriffe.forEach(function (b) { knoepfe[b.id].setAttribute("aria-pressed", String(b.id === id)); });
    matte.toggleAttribute("data-ziel", !!id); stapel.toggleAttribute("data-ziel", !!id);
    if (id) ansage.textContent = "»" + B[id].name + "« gewählt. Tippen Sie jetzt ein Feld an.";
  }
  function legeIn(z) {
    if (!gewaehlt) return;
    var id = gewaehlt;
    if (z === "stapel") delete w.lage[id]; else w.lage[id] = z;
    (z === "stapel" ? stapel : felder[z]).appendChild(knoepfe[id]);
    knoepfe[id].removeAttribute("data-urteil"); knoepfe[id].removeAttribute("data-wort");
    ansage.textContent = z === "stapel" ? "»" + B[id].name + "« liegt wieder im Stapel." : "»" + B[id].name + "« liegt bei: " + LANG[z] + ".";
    waehle(null); speichere(); stand(); frisch();
  }
  function gelegt() { return Object.keys(w.lage).length; }
  function stand() {
    var n = gelegt(), rest = D.e1.begriffe.length - n;
    zahl.textContent = rest ? "· noch " + rest + (rest === 1 ? " Karte" : " Karten") : "· leer";
    zw.disabled = n < 5; zw.textContent = n < 5 ? "Zwischenstand ansehen (ab 5 Karten)" : (rest ? "Zwischenstand ansehen" : "Mit dem Vorschlag vergleichen");
  }
  function formenText(z) { return z.split("").map(function (c) { return D.e1.formen[c]; }).join(" und "); }
  function urteile(b, z) {
    var hatKern = z.indexOf(b.kern) >= 0;
    var extra = z.split("").filter(function (c) { return c !== b.kern && b.auch.indexOf(c) < 0; });
    var auchDabei = z.split("").some(function (c) { return b.auch.indexOf(c) >= 0; });
    if (hatKern && !extra.length) return ["zentral", b.grund + (b.auch && !auchDabei ? " Auch ein Feld mit " + formenText(b.auch) + " lässt sich begründen." : "")];
    if (hatKern) return ["begruendbar", "Der Schwerpunkt " + D.e1.formen[b.kern] + " ist dabei. Für " + formenText(extra.join("")) + " brauchen Sie eine eigene Begründung."];
    if (auchDabei) return ["begruendbar", "Das lässt sich begründen. Der Schwerpunkt liegt aber bei " + D.e1.formen[b.kern] + ": " + b.grund];
    return ["kaum", "Der Schwerpunkt liegt bei " + D.e1.formen[b.kern] + ": " + b.grund + " Prüfen Sie mit der Leitfrage oben und legen Sie die Karte neu."];
  }
  function zwischenstand(ev, still) {
    var ul = h("ul", { class: "rm-liste" }), kaum = 0;
    D.e1.begriffe.forEach(function (b) {
      var z = w.lage[b.id]; if (!z) return;
      var u = urteile(b, z);
      ul.appendChild(h("li", {}, rm(u[0], u[1], b.name)));
      knoepfe[b.id].setAttribute("data-urteil", u[0]); knoepfe[b.id].setAttribute("data-wort", D.urteilKurz[u[0]]);
      if (u[0] === "kaum") kaum++;
    });
    rueck.textContent = "";
    rueck.appendChild(kasten("erklaerung", (gelegt() < D.e1.begriffe.length ? "Zwischenstand – " : "Vergleich – ") + gelegt() + " von " + D.e1.begriffe.length + " Karten", p("Jede Karte hat einen Schwerpunkt. Manche wirken auch auf einer zweiten Ebene – gerade daran sehen Sie, wie die Formen zusammenhängen."), ul));
    zur.hidden = kaum === 0;
    w.geprueft = true; speichere(); schlussZeigen(); frisch();
    if (!still) einblenden(rueck);
  }
  function zuruecklegen() {
    D.e1.begriffe.forEach(function (b) {
      if (knoepfe[b.id].getAttribute("data-urteil") === "kaum") {
        delete w.lage[b.id];
        knoepfe[b.id].removeAttribute("data-urteil"); knoepfe[b.id].removeAttribute("data-wort"); stapel.appendChild(knoepfe[b.id]);
      }
    });
    zur.hidden = true; speichere(); stand(); frisch();
    ansage.textContent = "Die Karten liegen wieder im Stapel.";
  }
  function schlussZeigen() {
    schluss.textContent = "";
    if (gelegt() < D.e1.begriffe.length) return;
    schluss.appendChild(kasten("sicherung", null, p("Herrschaftsform, Gesellschaftsform, Lebensform: Jeder Begriff hat einen Schwerpunkt – und viele wirken auf mehreren Ebenen. Die drei Formen sind ein Ganzes.")));
    schluss.appendChild(kasten("raum", null, p("Eine Gruppe zeigt ihre Matte am Smartboard. Bei welcher Karte waren Sie sich uneinig – und warum?")));
  }
  stand();
  if (w.geprueft && gelegt() >= 5) zwischenstand(null, true);
}

/* ---------- Prinzipien markieren: je Prinzip »beachtet« oder »verletzt« (noch einmal tippen = zurücknehmen) ---------- */
function prinzipMarken(box, w, opt) {
  opt = opt || {}; w.m = w.m || {};
  var wrap = h("div", { class: "pm" + (opt.nurLesen ? " pm--fest" : "") });
  D.e1.prinzipien.forEach(function (pr) {
    var g = h("div", { class: "pm__wahl", role: "group", "aria-label": pr.name + ": " + pr.frage });
    [["b", "beachtet"], ["v", "verletzt"]].forEach(function (x) {
      g.appendChild(knopf(x[1], { art: "klein", gedrueckt: String(w.m[pr.id] === x[0]), klick: function () {
        if (opt.nurLesen) return;
        if (w.m[pr.id] === x[0]) delete w.m[pr.id]; else w.m[pr.id] = x[0];
        $$("button", g).forEach(function (b, j) { b.setAttribute("aria-pressed", String(w.m[pr.id] === ["b", "v"][j])); b.classList.toggle("pm--b", j === 0); b.classList.toggle("pm--v", j === 1); });
        speichereBald(); if (opt.aendern) opt.aendern();
      } }));
    });
    $$("button", g).forEach(function (b, j) { b.classList.add(j === 0 ? "pm--b" : "pm--v"); if (opt.nurLesen) b.disabled = true; });
    wrap.appendChild(h("div", { class: "pm__zeile" }, h("span", { class: "pm__text" }, h("b", { text: pr.name }), h("span", { text: pr.frage })), g));
  });
  box.appendChild(wrap);
}
function markZahl(w) { return Object.keys((w && w.m) || {}).length; }
function faelleVerglichen() { return D.e1.faelle.filter(function (f) { var w = S.w["e1.f." + f.id]; return w && w.zu; }).length; }

/* ---------- Auftrag 6: sieben Fälle → Prinzipien (ohne Formfrage) → Bild aus den Fällen ---------- */
function faelleSeite(box) {
  box.appendChild(p("Aus den Grundbestandteilen der Demokratie werden in der Kita Fragen des Kindes. Ob sie gelten, sehen Sie nicht im Konzept, sondern in Situationen.", "lauf"));
  box.appendChild(h("div", { class: "tabelle-rahmen" }, h("table", { class: "zf-pruef bruecke" }, h("caption", { class: "sr", text: "Von den Grundbestandteilen zu den Prinzipien in der Kita" }),
    h("thead", {}, h("tr", {}, ["Grundbestandteil (Auftrag 2)", "Prinzip in der Kita", "Die Frage des Kindes"].map(function (x) { return h("th", { scope: "col", text: x }); }))),
    h("tbody", {}, D.e1.prinzipien.map(function (pr) { return h("tr", {}, h("td", { text: pr.von }), h("th", { scope: "row", text: pr.name }), h("td", { text: pr.frage })); })))));
  box.appendChild(kasten("auftrag", null, p("Wählen Sie links einen Fall. Markieren Sie für jedes Prinzip, das berührt ist: <b>beachtet</b> oder <b>verletzt</b>. Nicht jedes Prinzip kommt in jedem Fall vor. Vergleichen Sie dann mit dem Vorschlag."), p("<b>Fertig sind Sie mit mindestens fünf Fällen.</b> Fall D und Fall G sollten dabei sein.")));
  var standZeile = h("p", { class: "meta rund-stand", "aria-live": "polite" });
  box.appendChild(standZeile);
  var nachher = h("div", { class: "fluss" });
  wahlKarte(box, "e1.f.runde", D.e1.faelle.map(function (f) {
    return { id: f.id, nr: f.id, titel: f.titel, unter: f.ort,
      stand: function () { var w = S.w["e1.f." + f.id]; return w && w.zu ? "verglichen" : ""; },
      bau: function (karte, frischListe) { fallKarte(karte, f, function () { frischListe(); standText(); zeigeNachher(true); frisch(); }); } };
  }), { titel: "Fälle", klasse: "wk--faelle" });
  box.appendChild(nachher);
  function standText() { var n = faelleVerglichen(); standZeile.textContent = (n >= D.e1.faelle.length ? "✓ " : "") + n + " von " + D.e1.faelle.length + " Fällen verglichen" + (n < D.e1.faelleZiel ? " – ab " + D.e1.faelleZiel + " erscheint Ihr Bild aus den Fällen." : "."); }
  function zeigeNachher(neu) {
    if (faelleVerglichen() < D.e1.faelleZiel) return;
    if (nachher.firstChild) { var alt = $(".pmx-rahmen", nachher); if (alt) { var neuB = h("div"); bildAusFaellen(neuB, {}); alt.replaceWith(neuB.firstChild); } return; }
    nachher.appendChild(h("h2", { class: "abschnitt", text: "Ihr Bild aus den Fällen" }));
    bildAusFaellen(nachher, {});
    nachher.appendChild(kasten("sicherung", null, p("Die meisten Prinzipien werden im Alltag beachtet oder verletzt – am Wickeltisch, am Mittagstisch, bei einer Beschwerde. Fall D zeigt: Eine Kinderkonferenz allein macht noch keine Demokratie. Fall G zeigt: Ohne Konferenz kann der Alltag demokratisch sein.")));
    nachher.appendChild(kasten("raum", null, p("Das Bild am Smartboard: Wo stehen bei Ihnen die meisten Kreuze – im Alltag oder bei den festen Formen?")));
    if (neu) einblenden(nachher, 240);
  }
  standText(); zeigeNachher(false);
}
function fallKarte(karte, f, nachVergleich) {
  var w = W("e1.f." + f.id, { m: {} }); w.m = w.m || {};
  karte.appendChild(etikett("ausgedachter Fall · Karte " + f.id + " · " + f.ort));
  karte.appendChild(h("h3", { class: "karte__titel", text: f.titel }));
  karte.appendChild(p(esc(f.text), "falltext__text"));
  if (f.quelle) karte.appendChild(p(f.quelle, "quelle"));
  var teil = h("div", { class: "teil" }); karte.appendChild(teil);
  teil.appendChild(h("p", { class: "teil__kopf", text: "Welche Prinzipien werden hier beachtet, welche verletzt?" }));
  var marken = h("div"); teil.appendChild(marken);
  var kn = knopf("Festlegen und vergleichen", { art: "primaer", aus: true, klick: function () { w.zu = true; speichere(); zeige(true); nachVergleich(); } });
  var hin = h("span", { class: "meta hinweis-zeile", text: "Markieren Sie mindestens ein Prinzip." });
  var reihe = h("div", { class: "reihe" }, kn, hin); teil.appendChild(reihe);
  var rueck = h("div", { class: "fluss", "aria-live": "polite" }); teil.appendChild(rueck);
  function baueMarken() { marken.textContent = ""; prinzipMarken(marken, w, { nurLesen: w.zu, aendern: pruefe }); }
  function pruefe() { kn.disabled = markZahl(w) < 1; }
  function zeige(neu) {
    baueMarken(); kn.hidden = true; hin.remove(); reihe.appendChild(stempel(neu));
    var P = {}; D.e1.prinzipien.forEach(function (x) { P[x.id] = x; });
    var ids = D.e1.prinzipien.map(function (x) { return x.id; }).filter(function (id) { return w.m[id] || f.vor[id]; });
    var gleich = ids.filter(function (id) { return w.m[id] && f.vor[id] && w.m[id] === f.vor[id][0]; }).length;
    var wort = { b: "beachtet", v: "verletzt" };
    rueck.textContent = "";
    rueck.appendChild(h("h4", { class: "abschnitt-klein", text: "Der Vorschlag – mit Begründung" }));
    rueck.appendChild(p(gleich + " von " + ids.length + " Markierungen wie im Vorschlag. Gute Gründe für eine andere Markierung zählen – besprechen Sie sie zu zweit.", "meta"));
    rueck.appendChild(h("ul", { class: "vorschlag" }, ids.map(function (id) {
      var eig = w.m[id], v = f.vor[id], ok = eig && v && eig === v[0];
      var wo = "Sie: " + (eig ? wort[eig] : "nicht markiert") + " · Vorschlag: " + (v ? wort[v[0]] : "steht hier nicht im Mittelpunkt");
      return h("li", { "data-gleich": String(!!ok), "data-art": v ? v[0] : (eig || "") }, h("b", { text: P[id].name }), h("span", { class: "vorschlag__wo", text: wo }), h("span", { text: v ? v[1] : "Lässt sich vertreten, wenn Sie es am Fall zeigen können." }));
    })));
    rueck.appendChild(kasten("sicherung", null, p(esc(f.merke))));
    if (neu) einblenden(rueck, 220);
  }
  baueMarken(); pruefe();
  if (w.zu) zeige(false);
}

/* ---------- Das Bild aus den Fällen: Prinzipien × Fälle, getrennt nach Alltag und fester Form ---------- */
function bildAusFaellen(box, opt) {
  opt = opt || {};
  var reihenfolge = D.e1.faelle.filter(function (f) { return f.art === "alltag"; }).concat(D.e1.faelle.filter(function (f) { return f.art === "struktur"; }));
  var nAlltag = reihenfolge.filter(function (f) { return f.art === "alltag"; }).length;
  var gemacht = faelleVerglichen();
  var rahmen = h("div", { class: "pmx-rahmen" });
  if (!gemacht) {
    rahmen.appendChild(kasten("hinweis", null, p("Hier erscheint Ihr Bild aus Auftrag 4, sobald Sie dort Fälle verglichen haben. Haben Sie auf einem anderen Gerät gearbeitet? Dann laden Sie Ihren Stand (»Sichern · Laden · Ansicht« im Register)."), p("Die sechs Prinzipien: " + D.e1.prinzipien.map(function (x) { return "<b>" + x.name + "</b>"; }).join(" · ") + ".")));
    box.appendChild(rahmen); return;
  }
  var kopf1 = h("tr", {}, h("td"), h("th", { scope: "colgroup", colspan: String(nAlltag), class: "pmx__gruppe", text: "Alltag" }), h("th", { scope: "colgroup", colspan: String(reihenfolge.length - nAlltag), class: "pmx__gruppe pmx__gruppe--s", text: "feste Form im Spiel" }));
  var kopf2 = h("tr", {}, h("th", { scope: "col", class: "pmx__ecke", text: "Prinzip" }), reihenfolge.map(function (f, i) { return h("th", { scope: "col", class: i === nAlltag ? "pmx__trenn" : null }, h("b", { text: f.id }), h("span", { text: f.ort })); }));
  var zeilen = D.e1.prinzipien.map(function (pr) {
    var zB = 0, zV = 0;
    var zellen = reihenfolge.map(function (f, i) {
      var w = S.w["e1.f." + f.id], m = w && w.zu && w.m ? w.m[pr.id] : null;
      if (m === "b") zB++; if (m === "v") zV++;
      return h("td", { class: (i === nAlltag ? "pmx__trenn " : "") + (m ? "pmx--" + m : (w && w.zu ? "" : "pmx--offen")), "aria-label": f.id + ": " + (m === "b" ? "beachtet" : (m === "v" ? "verletzt" : (w && w.zu ? "nicht markiert" : "noch nicht bearbeitet"))) }, m === "b" ? "✓" : (m === "v" ? "✗" : (w && w.zu ? "" : "·")));
    });
    return h("tr", {}, h("th", { scope: "row" }, h("b", { text: pr.name }), opt.klein ? null : h("span", { text: pr.frage })), zellen);
  });
  rahmen.appendChild(h("div", { class: "tabelle-rahmen" }, h("table", { class: "pmx" + (opt.klein ? " pmx--klein" : "") }, h("caption", { class: "sr", text: "Ihre Markierungen: Prinzipien in den Fällen, links Alltagssituationen, rechts Fälle mit einer festen Form" }), h("thead", {}, kopf1, kopf2), h("tbody", {}, zeilen))));
  rahmen.appendChild(p("✓ beachtet · ✗ verletzt · leer: nicht markiert · Punkt: Fall noch nicht verglichen. " + gemacht + " von " + D.e1.faelle.length + " Fällen verglichen. Es sind Ihre Markierungen, nicht der Vorschlag.", "meta"));
  box.appendChild(rahmen);
}

/* ---------- Zusammenfassung ---------- */
function zfE1(box) {
  var vor = S.w["e1.vor"] || {}, nach = S.w["e1.nach"] || {};
  zusammenfassung(box, { kopf: "Etappe 1 · Drei Formen – ein Ganzes", frage: "Was ist Demokratie – und wo beginnt sie?",
    kern: "Demokratie beruht auf Menschenwürde, Volkssouveränität, politischer Gleichheit, Grundrechten und Minderheitenschutz. Sie zeigt sich auf drei Ebenen. In der Kita zählt vor allem die Lebensform: Demokratie findet am Esstisch statt.",
    wissen: function () {
      return [h("div", { class: "tabelle-rahmen" }, h("table", { class: "zf-pruef" }, h("thead", {}, h("tr", {}, h("td"), D.e1.formDef.map(function (f) { return h("th", { scope: "col", text: f.name }); }))),
        h("tbody", {}, [["Wo?"].concat(D.e1.formDef.map(function (f) { return f.ort; })), ["Leitfrage"].concat(D.e1.formDef.map(function (f) { return f.frage; })), ["Woran man sie erkennt", "Wahlen, Gewaltenteilung, Rechtsstaat, Minderheitenschutz", "Vielfalt, freie Medien, Vereine, Engagement", "Zuhören, Toleranz, Fairness, Widerspruch"], ["In der Kita", "Kinderkonferenz, Kita-Verfassung, Beschwerdeverfahren", "Familien, Sprachen, Religionen kommen vor", "Essen, Wickeln, Morgenkreis, Streit"]].map(function (r) { return h("tr", {}, h("th", { scope: "row", text: r[0] }), r.slice(1).map(function (x) { return h("td", { text: x }); })); })))),
        h("h3", { text: "Begriffe" }), h("dl", { class: "zf-begriffe" }, [["Herrschaft", "Einige entscheiden verbindlich für andere – und die anderen halten sich daran. Es gibt sie auch in der Kita."], ["Demokratie", "Herrschaft, die von allen ausgeht, begrenzt und an Rechte gebunden ist – und die Überstimmten schützt."], ["Lebensform", "Demokratie im Alltag, von Mensch zu Mensch. Nach Dewey vor allem eine Form des Zusammenlebens."], ["Deckmantel (Fassade)", "Eine feste Form wie die Kinderkonferenz, hinter der im Alltag trotzdem die Erwachsenen allein entscheiden."]].map(function (b) { return h("div", {}, h("dt", { text: b[0] }), h("dd", { text: b[1] })); }))];
    },
    koennen: function () {
      return [h("div", { class: "werk" }, h("b", { text: "Denkwerkzeug: sechs Fragen aus der Sicht des Kindes" }), liste(D.e1.prinzipien.map(function (x) { return "<b>" + x.name + ":</b> " + esc(x.frage); }))),
        h("h3", { text: "Mein Satz" }), mein(txt("e1.spur"), "noch offen – Auftrag 7"),
        h("h3", { text: "Mein Urteil" }), mein(txt("e1.urteil"), "noch offen – Auftrag 8"),
        h("h3", { text: "Meine Position" }), p(typeof vor.wert === "number" ? "Am Anfang: " + vor.wert + " von 10" + (typeof nach.wert === "number" ? " · am Ende: " + nach.wert + " von 10" : "") : "noch offen – Auftrag 1", "mein"),
        txt("e1.praxis.schritt") ? h("div", {}, h("h3", { text: "Mein nächster Schritt in der Praxisstelle" }), mein(txt("e1.praxis.schritt"))) : null];
    } });
}
