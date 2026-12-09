/* ===== Etappe 1 · Arbeitsblatt »Drei Formen – ein Ganzes« (Doppelstunde, 90 Minuten) – Fassung 5.1 =====
   Neu am 09.12.2026 nach der ersten Erprobung: Herrschaft und Demokratie werden zuerst geklärt, die drei Formen
   haben je eine Definition mit Ort und Leitfrage; beim Legen stehen die Definitionen über der Matte, die Verbindungen
   sind gestrichen. Auftrag 4 fragt nicht mehr »Welche Form?«, sondern »Welche Prinzipien werden beachtet oder verletzt?«
   und leitet daraus ab, welche Form in der Kita entscheidet. Auftrag 5 zeigt diese Ergebnisse über dem eigenen Satz.
   Quellen: Arbeitsblätter DS 1, Impulsvortrag Teil I und III (Kap. 9–12). Status: Rückmeldungen sind Vorschläge;
   die Kita-Fälle A–G sind ausgedacht. */
D.e1 = {
  these: "»Demokratie beginnt nicht im Bundestag. Sie beginnt in der Kita.«",
  herrschaft: {
    frage: "Die Fachkräfte legen fest, wann Mittagsruhe ist. Alle Kinder halten sich daran. Ist das Herrschaft?",
    optionen: [
      ["Ja: Erwachsene entscheiden verbindlich für die Kinder, und die Kinder folgen.", "zentral", "Genau. Herrschaft gibt es überall, wo einige verbindlich für andere entscheiden – auch in der Kita. Die Frage ist nicht, ob es sie gibt, sondern wie sie begründet und begrenzt wird."],
      ["Nein: Herrschaft gibt es nur im Staat, mit Gesetzen, Gerichten und Polizei.", "kaum", "Naheliegend, weil man bei Herrschaft an Regierungen denkt. Herrschaft beginnt aber im Kleinen: Wer entscheidet verbindlich für andere – und die folgen?"],
      ["Nur dann, wenn die Fachkräfte dabei Druck machen oder strafen.", "begruendbar", "Druck macht Herrschaft sichtbar. Sie ist aber auch da, wenn alle freundlich folgen. Entscheidend ist, wer verbindlich bestimmt."]]
  },
  lesetext: [
    [["l1", "Demokratie ist mehr als das Kreuz auf dem Wahlzettel."], ["l2", "Und auch mehr als der Wille der Mehrheit."], ["l3", "Demokratie beruht auf der Vorstellung der Menschenwürde: Jeder Mensch hat unveräußerliche Rechte."]],
    [["l4", "Meist ist mit Demokratie eine Herrschaftsform gemeint, die auf Volkssouveränität und politischer Gleichheit gründet."], ["l5", "Volkssouveränität heißt: Die Herrschaft geht vom Volk aus, sie wird durch das Volk oder gewählte Vertreterinnen und Vertreter ausgeübt und zu seinem Nutzen eingesetzt."], ["l6", "Grundrechte und Rechtsstaat schützen den Einzelnen vor staatlicher Willkür."], ["l7", "Politische Gleichheit heißt: Alle Bürgerinnen und Bürger haben die gleichen Wahl- und Beteiligungsrechte – unabhängig von Geschlecht, Herkunft oder Konfession."]]
  ],
  leseLk: ["l2", "l3", "l6"],
  leseRueck: "Die Lehrkraft schlägt drei Stellen vor (gelb, mit Unterstrich): Satz 2 sagt es direkt. Satz 3 nennt den Grund – Rechte, die jedem Menschen zustehen. Satz 6 nennt das Mittel – Grundrechte und Rechtsstaat schützen auch den, der überstimmt wurde. Andere Stellen können ebenfalls passen, wenn Ihre Begründung trägt.",
  formen: { h: "Herrschaftsform", g: "Gesellschaftsform", l: "Lebensform" },
  /* Je Form: Ort · Definition · Leitfrage · Merkmale (Stichworte nach Himmelmann) · Brücke zur Kita */
  formDef: [
    { f: "h", name: "Herrschaftsform", ort: "im Staat und seinen Einrichtungen",
      def: "Demokratie als Herrschaftsform regelt, wie Macht vergeben, kontrolliert und begrenzt wird.",
      frage: "Wer entscheidet – und wer begrenzt die Macht?",
      merkmale: "Wahlen, Gewaltenteilung, Rechtsstaat, Grund- und Menschenrechte, Mehrheitsprinzip <b>und</b> Minderheitenschutz.",
      kita: "Eine Kita ist kein Staat. Trotzdem gibt es Herrschaft: Wer darf was entscheiden? Welche Rechte der Kinder sind verbindlich? Gibt es einen Weg für Beschwerden? Feste Formen dafür sind Kinderkonferenz, Kita-Verfassung und Beschwerdeverfahren." },
    { f: "g", name: "Gesellschaftsform", ort: "zwischen den Gruppen einer Gesellschaft",
      def: "Demokratie als Gesellschaftsform heißt: Verschiedene Gruppen leben frei und friedlich nebeneinander, bringen ihre Interessen ein und tragen Streit fair aus.",
      frage: "Haben alle Gruppen Platz – und eine Stimme?",
      merkmale: "Vielfalt der Lebensweisen (Pluralismus), freie Medien und Öffentlichkeit, Vereine und Verbände, Engagement, friedlicher Streit zwischen Gruppen.",
      kita: "In der Kita begegnen sich verschiedene Familienformen, Sprachen, Religionen und Lebenslagen. Erleben Kinder das als normal? Kommen alle vor – in Büchern, Liedern, Festen?" },
    { f: "l", name: "Lebensform", ort: "im Alltag, von Mensch zu Mensch",
      def: "Demokratie als Lebensform zeigt sich darin, wie Menschen im Alltag miteinander umgehen: ob sie einander achten, zuhören und beteiligen.",
      frage: "Wie gehen wir hier und jetzt miteinander um?",
      merkmale: "Zuhören, Würde achten, Toleranz, Fairness, Kompromisse aushandeln, Solidarität, Ungerechtigkeit widersprechen.",
      kita: "Wird mir zugehört? Darf ich Nein sagen? Wird meine Beschwerde ernst genommen? Kinder erleben das beim Essen, beim Wickeln, im Morgenkreis, im Streit." }
  ],
  /* Legen: je Begriff der Schwerpunkt (kern) und Formen, zu denen er begründet auch passt (auch) */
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
  /* Sechs Prinzipien aus der Sicht des Kindes (nach den Leitfragen der Lehrkraft, 09.12.2026) */
  prinzipien: [
    { id: "p1", name: "Kinderrechte", frage: "Werden meine Rechte geachtet – auch mein Nein?" },
    { id: "p2", name: "Partizipation", frage: "Darf ich mitentscheiden, wenn es mich betrifft?" },
    { id: "p3", name: "Begründung", frage: "Werden Regeln und Verbote begründet?" },
    { id: "p4", name: "Beschwerde", frage: "Darf ich mich beschweren – und passiert dann etwas?" },
    { id: "p5", name: "Minderheitenschutz", frage: "Wird auf die geachtet, die wenige oder anders sind?" },
    { id: "p6", name: "Verantwortung", frage: "Traut man mir zu, Verantwortung zu übernehmen?" }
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
  form: {
    frage: "Welche Form der Demokratie ist für die Kita entscheidend?",
    optionen: [
      ["Vor allem die Herrschaftsform: Ohne Kinderkonferenz, Kita-Verfassung und feste Verfahren bleibt Demokratie in der Kita Zufall.", "begruendbar", "Stimmt zum Teil: Feste Verfahren schützen Kinder vor den Launen einzelner Erwachsener, und Verfahren der Beteiligung und Beschwerde gehören zur Betriebserlaubnis (§ 45 SGB VIII). Aber Fall D zeigt: Eine Konferenz, die übergangen wird, ist ein Deckmantel. Und Fall G zeigt: Auch ohne Konferenz kann der Alltag demokratisch sein."],
      ["Vor allem die Lebensform: Ob Kinder Demokratie erleben, entscheidet sich jeden Tag beim Essen, beim Wickeln und im Streit.", "zentral", "Ihre Fälle zeigen es: Die meisten Prinzipien wurden im Alltag beachtet oder verletzt – am Wickeltisch, am Mittagstisch, bei einer Beschwerde. Feste Verfahren helfen, wenn sie gelebt werden. Ersetzen können sie den Alltag nicht."],
      ["Vor allem die Gesellschaftsform: In der Kita treffen verschiedene Familien, Sprachen und Religionen aufeinander, und alle sollen vorkommen.", "begruendbar", "Vielfalt ist in jeder Kita Alltag (Fälle B, E, F). Ob sie anerkannt wird, entscheidet sich aber im Umgang miteinander – am Familienbaum, beim Auslachen. Das führt zur Lebensform."]]
  }
};

blatt({
  id: "e1", etappe: 1, art: "doppelstunde", dauer: 90, titel: "Drei Formen – ein Ganzes",
  frage: "Was ist Demokratie – und wo beginnt sie?",
  karte: "Sechs Aufträge · 90 Minuten · Herrschaft und Demokratie klären, zwölf Begriffe legen, sieben Kita-Fälle prüfen · am Ende steht Ihr eigener Satz, wann Demokratie in der Kita beginnt.",
  darum: "Drei Kinder schauen von einer Windmühle auf ihren Ort – und erklären sich das Rathaus mit dem Kinderparlament ihrer Kita. Der Vortrag, dem dieses Wahlfach folgt, zieht daraus einen Satz: Demokratie beginnt in der Kita. Heute klären Sie, was Herrschaft und Demokratie sind und was die drei Formen der Demokratie unterscheidet. Dann prüfen Sie sieben Fälle aus Kitas: Welche demokratischen Prinzipien werden beachtet, welche verletzt? Daraus leiten Sie ab, welche Form in der Kita entscheidet.",
  ziele: ["erklären, was Herrschaft ist und was Demokratie daraus macht,", "die drei Formen der Demokratie unterscheiden – Herrschaftsform, Gesellschaftsform, Lebensform,", "in Kita-Situationen erkennen, welche demokratischen Prinzipien beachtet oder verletzt werden,", "begründen, warum Demokratie in der Kita vor allem im Alltag entschieden wird."],
  hinweis: "Der Lesetext in Auftrag 2 liegt auch auf Papier bereit. Der Blick in die eigene Praxisstelle am Ende ist freiwillig und bleibt auf Ihrem Gerät – ohne Namen.",
  spur: "e1.spur", spurAnfang: "Demokratie beginnt in der Kita, wenn …",
  kann: ["Ich kann erklären, was Herrschaft ist und was Demokratie daraus macht.", "Ich kann die drei Formen der Demokratie unterscheiden.", "Ich kann in einer Kita-Situation erkennen, welche demokratischen Prinzipien beachtet oder verletzt werden.", "Ich kann begründen, warum Demokratie in der Kita vor allem Lebensform ist."],
  papier: "Digital ist der Kern dort, wo das Gerät verdeckt, aufdeckt und erklärt: die Szene vor der Festlegung, die Matte mit Rückmeldung, die Fälle mit dem Vorschlag und das Bild, das aus Ihren Fällen entsteht. Der Lesetext liegt auch auf Papier; den eigenen Satz schreiben die Lernenden auch von Hand (Schreibblatt).",
  lk: [
    ["Vor der Stunde", ["Lesetext (Arbeitsblatt 1 aus DS 1) als Kopie bereitlegen.", "Am Gerät vorne mit dem Passwort die Lehrkraftansicht öffnen: Alle Aufträge sind dann offen, und an jedem Auftrag steht oben eingeklappt der Erwartungshorizont."]],
    ["Plenumsstellen", ["Nach Auftrag 1: Positionslinie 0–10, zwei bis drei Begründungen.", "Nach Auftrag 2: kurz klären – Herrschaft gibt es auch in der Kita. Die drei Leitfragen an die Tafel.", "Nach Auftrag 3: Eine Gruppe zeigt ihre Matte am Smartboard. Bei welcher Karte waren Sie sich uneinig?", "Auftrag 4: Das Bild aus den Fällen am Smartboard; dann die Frage nach der Form per Handzeichen. Kernsatz: Demokratie findet am Esstisch statt.", "Auftrag 5: Zwei oder drei Sätze vorlesen, dann den Vorschlag der Lehrkraft zeigen (Erwartungshorizont).", "Auftrag 6: Positionslinie noch einmal; Stimmkarte zählen."]],
    ["Wenn die Zeit knapp wird", ["K1 · Auftrag 4: Paare teilen die Fälle – A bis D und D bis G; Fall D (die Kinderkonferenz) und G (der Mittagstisch) sollten alle haben (– 6 Min.). Fertig ist Auftrag 4 ab fünf verglichenen Fällen.", "K2 · Auftrag 3 ohne Zwischenstand: alle zwölf Karten legen, dann einmal vergleichen (– 3 Min.)."]],
    ["Status der Inhalte", ["Bürgermeister-Szene: nach dem Impulsvortrag, Fundstelle noch zu prüfen.", "Herrschaft: sinngemäß nach Max Weber (1922). Demokratie: Wortherkunft aus dem Griechischen.", "Lesetext aus dem Arbeitsblatt der ersten Stunde; die Angaben dort (Schmidt 2010, Schultze 2015) sind noch am Original zu prüfen.", "Merkmale der drei Formen: nach Himmelmann (2016, Demokratie-Lernen, DeGeDe), mit dem Text abgeglichen am 09.12.2026; Seitenangaben ungefähr. Im Vortrag nach Himmelmann (2004).", "Fälle A–F aus den Arbeitsblättern der ersten Stunde, Fall G ausgedacht. Die Vorschläge zu den Prinzipien und die Rückmeldungen: Vorschlag der Lehrkraft.", "§ 45 SGB VIII: wie in Etappe 3, am Gesetzestext geprüft (01.11.2026). Art. 2 UN-KRK (Diskriminierungsverbot): am Original noch zu prüfen."]]
  ],
  auftraege: [
    { id: "a1", nr: "1", kurz: "Die Szene", phase: "Einstieg", name: "Drei Kinder am Fenster", form: "allein, dann Linie im Raum", min: 10, frei: "offen", prinzip: "Verdecken – erst festlegen, dann deuten", raum: "Positionslinie 0–10",
      fertig: function () { return !!(S.w["e1.vor"] && S.w["e1.vor"].fest && S.w["e1.max"] && S.w["e1.max"].fest); },
      seite: function (box) {
        var e = D.etappen[0];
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

    { id: "a2", nr: "2", kurz: "Klären", phase: "Erarbeitung", name: "Was ist überhaupt Demokratie?", form: "allein · Text auch auf Papier", min: 15, frei: "antwort", nach: "a1", fehlt: "Legen Sie sich zuerst in Auftrag 1 fest.", prinzip: "Verdecken · Rückmelden – erst festlegen, dann der Vergleich", raum: "Die drei Leitfragen an die Tafel",
      fertig: function () { return !!(S.w["e1.lese"] && S.w["e1.lese"].zu); },
      seite: klaerenSeite },

    { id: "a3", nr: "3", kurz: "Legen", phase: "Erarbeitung", name: "Zwölf Begriffe legen", form: "zu zweit an einem Gerät", min: 15, frei: "ansage", gleich: "Sie legen zwölf Begriffe zu den drei Formen der Demokratie.", breit: true, prinzip: "Rückmelden – Zwischenstand ab fünf Karten", raum: "Eine Gruppe zeigt ihre Matte am Smartboard",
      fertig: function () { var w = S.w["e1.legen"]; return !!(w && w.geprueft && Object.keys(w.lage || {}).length >= D.e1.begriffe.length); },
      seite: legenSeite },

    { id: "a4", nr: "4", kurz: "Kita-Fälle", breit: true, phase: "Sichern und üben", name: "Was zählt in der Kita?", form: "zu zweit · sieben kurze Fälle", min: 25, frei: "ansage", gleich: "Sie prüfen sieben Fälle aus Kitas: Welche demokratischen Prinzipien werden beachtet, welche verletzt? Daraus leiten Sie ab, welche Form in der Kita entscheidet.", prinzip: "Bündeln – aus sieben Fällen ein Bild", raum: "Das Bild aus den Fällen am Smartboard; Handzeichen zur Form",
      fertig: function () { return faelleVerglichen() >= D.e1.faelleZiel && !!(S.w["e1.form"] && S.w["e1.form"].fest); },
      seite: faelleSeite },

    { id: "a5", nr: "5", kurz: "Ihr Satz", schreib: true, phase: "Übertragen und Ausblick", name: "Demokratie beginnt in der Kita, wenn …", form: "allein, dann Plenum", min: 12, frei: "ansage", gleich: "Sie schreiben Ihren eigenen Satz: Demokratie beginnt in der Kita, wenn …", prinzip: "keines der sechs – Kriterien erst nach dem eigenen Text", raum: "Zwei oder drei Sätze vorlesen",
      fertig: function () { return !!(S.w["e1.spur"] && S.w["e1.spur"].zu); },
      seite: function (box) {
        box.appendChild(h("h2", { class: "abschnitt", text: "Was Ihre Fälle gezeigt haben" }));
        bildAusFaellen(box, { klein: true });
        box.appendChild(kasten("auftrag", null, p("Was muss zusammenkommen, damit Demokratie in der Kita beginnt? Schreiben Sie Ihren eigenen Satz – so, dass er für <b>jedes Kind</b> stimmt. Nehmen Sie die Prinzipien aus Ihren Fällen auf und sagen Sie, welche Form dabei entscheidet. Ihr Satz geht in Ihre Lernspur.")));
        produkt(box, "e1.spur", { label: "Demokratie beginnt in der Kita, wenn …", platz: "Demokratie beginnt in der Kita, wenn Kinder erleben, dass … Feste Formen wie … helfen dabei, aber …", min: 20, rows: 5,
          kriterien: [["Grundlegend", "Der Satz nennt mindestens drei Prinzipien, die Kinder im Kita-Alltag wirklich erleben können."], ["Sicher", "Der Satz meint jedes Kind – auch die Wenigen, die Leisen und die Jüngsten."], ["Souverän", "Der Satz sagt, welche Form entscheidet, und ordnet feste Formen wie die Kinderkonferenz ein: als Hilfe, nicht als Ersatz für den Alltag."]],
          danach: function () { return [p("Überarbeiten Sie Ihren Satz, wenn etwas fehlt. Er erscheint im Kompass unter »Ihr roter Faden durch das Jahr«."), kasten("raum", null, p("Zwei oder drei Sätze werden im Plenum vorgelesen. Danach zeigt Ihre Lehrkraft einen Vorschlag."))]; } });
      } },

    { id: "a6", nr: "6", kurz: "Rückblick", phase: "Übertragen und Ausblick", name: "Rückblick", form: "allein, dann Linie im Raum", min: 10, frei: "antwort", nach: "a5", fehlt: "Der Rückblick öffnet sich, wenn Sie Ihren Satz verglichen haben (Auftrag 5).", prinzip: "Verdecken – Rückkehr zur ersten Festlegung", raum: "Positionslinie; Stimmkarte zählen",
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
        box.appendChild(feld("e1.rueck", { label: "Was hat beim Legen und bei den Fällen geholfen – was war zu viel? (freiwillig)", platz: "Geholfen hat … Zu viel war …", rows: 2 }));
        ende(box);
      } },

    { id: "aZ", nr: "Z", kurz: "Zusammenfassung", phase: "Sichern und üben", name: "Zusammenfassung zum Abheften", kopf: "Zusammenfassung", form: "zum Abheften", min: 3, frei: "antwort", nach: "a6", fehlt: "Die Zusammenfassung öffnet sich nach Ihrem Rückblick (Auftrag 6).", prinzip: "–", raum: "–",
      fertig: function () { return !!BS("e1").durch.aZ || !!(S.w["e1.zf"] && S.w["e1.zf"].gesehen); },
      seite: function (box) { W("e1.zf").gesehen = true; speichereBald(); zfE1(box); frisch(); } },
    { id: "aX", nr: "＋", kurz: "Extra", name: "Nachgefragt in Ihrer Praxisstelle", form: "freiwillig · in Ihrer Praxisstelle", min: 0, frei: "offen", zusatz: true, schreib: true, phase: "Übertragen und Ausblick", prinzip: "–", raum: "im Gespräch zeigen",
      seite: function (box) { extraSeite(box, "e1.extra", {
        auftrag: "Freiwillig – nur wenn Sie möchten. Fragen Sie in Ihrer Praxisstelle eine Fachkraft: »Wo erleben Kinder bei uns, dass sie mitbestimmen?« Notieren Sie die Antwort in Stichworten – ohne Namen von Kindern, Eltern oder Kolleginnen und Kollegen.",
        felder: [["antwort", "Die Antwort in Stichworten", "Bei uns …"], ["form", "Ist das eher eine feste Form (Kinderkonferenz, Verfassung) oder Alltag? Welche Prinzipien aus Auftrag 4 zeigen sich darin?", "Eher …, weil … (Prinzipien: …)"], ["urteil", "Ein Satz: Hält Ihr Satz aus Auftrag 5 dieser Antwort stand?", "Mein Satz hält (nicht), weil …"]],
        schluss: "Bringen Sie Ihre Notizen ins Gespräch mit. Das Extra zählt nicht zur Zeit und nicht zum Stand des Blatts." }); } }
  ]
});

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

/* ---------- Auftrag 2: Herrschaft klären, Demokratie klären, lesen und markieren, dann die drei Formen ---------- */
function klaerenSeite(box) {
  box.appendChild(kasten("wissen", "Herrschaft", p("<b>Herrschaft</b> heißt: Einige entscheiden verbindlich für andere – und die anderen halten sich daran. Herrschaft gibt es überall, wo Menschen zusammenleben: im Staat, im Betrieb, in der Familie, in der Kita."), p("Sinngemäß nach Max Weber (1922).", "quelle")));
  box.appendChild(kasten("auftrag", null, p("Prüfen Sie die Definition an einem Beispiel. Legen Sie sich fest und begründen Sie in einem Satz.")));
  var weiter = h("div", { class: "fluss" });
  wahl(box, "e1.herrschaft", { frage: D.e1.herrschaft.frage, optionen: D.e1.herrschaft.optionen, danach: function (neu) {
    setTimeout(function () { if (!weiter.firstChild) lesen(weiter, neu); }, 0);
    return null;
  } });
  box.appendChild(weiter);
  /* alter Stand: wer schon gelesen hat, sieht den Text auch ohne die neue Festlegung */
  if (!(S.w["e1.herrschaft"] && S.w["e1.herrschaft"].fest) && S.w["e1.lese"] && S.w["e1.lese"].zu) lesen(weiter, false);

  function lesen(ziel, neu) {
    ziel.appendChild(kasten("wissen", "Demokratie", p("<b>Demokratie</b> kommt aus dem Griechischen: <i>dēmos</i> = Volk, <i>kratein</i> = herrschen. Demokratie ist eine Antwort auf die Frage nach der Herrschaft: Die Macht geht von allen aus. Sie wird auf Zeit vergeben, ist an Rechte gebunden und lässt sich kontrollieren – und sie schützt auch die, die überstimmt wurden.")));
    lesenTeil(ziel);
    if (neu) einblenden(ziel, 240);
    frisch();
  }
}
function lesenTeil(box) {
  var w = W("e1.lese", { sel: [] }); w.sel = w.sel || [];
  box.appendChild(kasten("auftrag", null, p("Lesen Sie den Text. Tippen Sie dann auf zwei oder drei Sätze, die zeigen: <b>Demokratie ist mehr als die Mehrheit.</b> Schreiben Sie in einem Satz auf, warum Sie diese Stellen gewählt haben.")));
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
    rueck.appendChild(h("h2", { class: "abschnitt", text: "Drei Formen – ein Ganzes" }));
    rueck.appendChild(p("Der Lesetext beschreibt vor allem die Demokratie im Staat. Der Politikdidaktiker Gerhard Himmelmann sieht Demokratie auf drei Ebenen: im Staat, zwischen den Gruppen der Gesellschaft und im Alltag zwischen Menschen. Jede Ebene hat ihre eigene Leitfrage.", "lauf"));
    rueck.appendChild(formenKarten(false));
    rueck.appendChild(kasten("erklaerung", "So unterscheiden Sie die drei", liste([
      "Geht es um <b>Macht und Regeln, die für alle gelten</b> – wer entscheidet, wer kontrolliert? → <b>Herrschaftsform</b>",
      "Geht es darum, <b>wie Gruppen nebeneinander leben</b> – ob alle vorkommen und sich einbringen können? → <b>Gesellschaftsform</b>",
      "Geht es darum, <b>wie Menschen sich im direkten Kontakt behandeln</b> – hier und jetzt? → <b>Lebensform</b>"]),
      p("Es sind keine drei Arten von Demokratie, sondern drei Ebenen derselben Demokratie. Demokratische Einrichtungen brauchen eine demokratische Gesellschaft. Eine demokratische Gesellschaft braucht Menschen, die Verschiedenheit anerkennen. Und demokratischer Alltag braucht verlässliche Rechte.")));
    rueck.appendChild(p("Nach Gerhard Himmelmann (2004; 2016). Kita-Beispiele nach Hansen und Knauer (2015), wie im Impulsvortrag wiedergegeben – Fundstellen noch zu prüfen.", "quelle"));
    if (neu) einblenden(rueck, 240);
    pruefe(); frisch();
  }
  pruefe(); if (w.zu) zeige(false);
}

/* ---------- Auftrag 3: Zwölf Begriffe legen – die Definitionen stehen darüber ---------- */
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

/* ---------- Auftrag 4: sieben Fälle → Prinzipien → welche Form entscheidet ---------- */
function faelleSeite(box) {
  box.appendChild(p("Demokratie hat Grundsätze – Prinzipien. Ob sie in einer Kita gelten, sehen Sie nicht im Konzept, sondern in Situationen. Prüfen Sie sieben kurze Fälle.", "lauf"));
  box.appendChild(kasten("auftrag", null, p("Wählen Sie links einen Fall. Markieren Sie für jedes Prinzip, das berührt ist: <b>beachtet</b> oder <b>verletzt</b>. Nicht jedes Prinzip kommt in jedem Fall vor. Vergleichen Sie dann mit dem Vorschlag."), p("<b>Fertig sind Sie mit mindestens fünf Fällen und der Frage unten.</b> Fall D und Fall G sollten dabei sein.")));
  box.appendChild(h("details", { class: "mehr" }, h("summary", { text: "Die sechs Prinzipien – aus der Sicht des Kindes" }), h("ul", { class: "pm-liste" }, D.e1.prinzipien.map(function (pr) { return h("li", {}, h("b", { text: pr.name + ": " }), document.createTextNode(pr.frage)); }))));
  var standZeile = h("p", { class: "meta rund-stand", "aria-live": "polite" });
  box.appendChild(standZeile);
  var nachher = h("div", { class: "fluss" });
  var wk = wahlKarte(box, "e1.f.runde", D.e1.faelle.map(function (f) {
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
    nachher.appendChild(kasten("auftrag", null, p("Schauen Sie auf Ihr Bild: In welchen Situationen wurden die Prinzipien beachtet oder verletzt – in festen Formen oder im Alltag? Beantworten Sie dann die Frage.")));
    wahl(nachher, "e1.form", { frage: D.e1.form.frage, optionen: D.e1.form.optionen, warumLabel: "Ein Satz, warum – mit einem Fall als Beleg:", platz: "Ich wähle das, weil Fall … zeigt, dass …", danach: function () {
      return [kasten("sicherung", null,
        p("Demokratie in der Kita ist vor allem <b>Lebensform</b>: Sie wird am Esstisch, beim Wickeln und im Streit gelernt."),
        p("Kinderkonferenz, Kita-Verfassung und Beschwerdeverfahren sichern sie ab – gegen die Launen der Erwachsenen. Ohne gelebten Alltag werden sie zum Deckmantel."),
        p("Die Prinzipien selbst stammen aus der Herrschaftsform: Rechte, Beteiligung, Begründung, Beschwerde, Minderheitenschutz. Ob sie gelten, entscheidet sich aber im Alltag.")),
        kasten("erklaerung", "Feste Formen und Alltag brauchen einander", liste([
          "<b>Formell ohne informell ist Fassade:</b> ein Kinderrat, der einmal im Monat tagt, während im Alltag die Erwachsenen entscheiden.",
          "<b>Informell ohne formell wird Willkür:</b> heute darf ich, morgen nicht – je nach Fachkraft.",
          "Darum verlangt das Gesetz Verfahren der Beteiligung und der Beschwerde (§ 45 SGB VIII). Ob sie wirken, entscheidet die Haltung im Alltag."]),
          p("Impulsvortrag, Kapitel 9 bis 12, nach Hansen, Knauer und Sturzenhecker sowie der BilDe-Studie (Nentwig-Gesemann u. a. 2024). Himmelmann (2016) betont: Erfahrungen mit Demokratie als Lebensform sollen früh beginnen – sonst fehlt Gesellschafts- und Herrschaftsform später der Boden (sinngemäß; Stelle noch zu prüfen).", "quelle")),
        kasten("raum", null, p("Handzeichen: Wer hat welche Form gewählt? Zwei Begründungen hören – dann der Kernsatz an die Tafel: <b>Demokratie findet am Esstisch statt.</b>"))];
    } });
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
  var fw = S.w["e1.form"];
  if (opt.klein && fw && fw.fest && D.e1.form.optionen[fw.i]) rahmen.appendChild(p("<b>Ihre Antwort auf die Frage nach der Form:</b> " + esc(D.e1.form.optionen[fw.i][0]), "lauf"));
  box.appendChild(rahmen);
}

/* ---------- Zusammenfassung ---------- */
function zfE1(box) {
  var vor = S.w["e1.vor"] || {}, nach = S.w["e1.nach"] || {}, fw = S.w["e1.form"] || {};
  zusammenfassung(box, { kopf: "Etappe 1 · Drei Formen – ein Ganzes", frage: "Was ist Demokratie – und wo beginnt sie?",
    kern: "Demokratie ist eine Antwort auf die Frage nach der Herrschaft: Macht geht von allen aus, ist begrenzt und schützt die Rechte jedes Menschen. In der Kita entscheidet sich Demokratie vor allem im Alltag – am Esstisch, beim Wickeln, im Streit.",
    wissen: function () {
      return [h("div", { class: "tabelle-rahmen" }, h("table", { class: "zf-pruef" }, h("thead", {}, h("tr", {}, h("td"), D.e1.formDef.map(function (f) { return h("th", { scope: "col", text: f.name }); }))),
        h("tbody", {}, [["Wo?"].concat(D.e1.formDef.map(function (f) { return f.ort; })), ["Leitfrage"].concat(D.e1.formDef.map(function (f) { return f.frage; })), ["Woran man sie erkennt", "Wahlen, Gewaltenteilung, Rechtsstaat, Minderheitenschutz", "Vielfalt, freie Medien, Vereine, Engagement", "Zuhören, Toleranz, Fairness, Widerspruch"], ["In der Kita", "Kinderkonferenz, Kita-Verfassung, Beschwerdeverfahren", "Familien, Sprachen, Religionen kommen vor", "Essen, Wickeln, Morgenkreis, Streit"]].map(function (r) { return h("tr", {}, h("th", { scope: "row", text: r[0] }), r.slice(1).map(function (x) { return h("td", { text: x }); })); })))),
        h("h3", { text: "Begriffe" }), h("dl", { class: "zf-begriffe" }, [["Herrschaft", "Einige entscheiden verbindlich für andere – und die anderen halten sich daran. Es gibt sie auch in der Kita."], ["Demokratie", "Herrschaft, die von allen ausgeht, auf Zeit vergeben wird, an Rechte gebunden ist und kontrolliert werden kann."], ["Minderheitenschutz", "Rechte, die keine Mehrheit wegstimmen kann."], ["Deckmantel (Fassade)", "Eine feste Form wie die Kinderkonferenz, hinter der im Alltag trotzdem die Erwachsenen allein entscheiden."]].map(function (b) { return h("div", {}, h("dt", { text: b[0] }), h("dd", { text: b[1] })); }))];
    },
    koennen: function () {
      return [h("div", { class: "werk" }, h("b", { text: "Denkwerkzeug: sechs Fragen aus der Sicht des Kindes" }), liste(D.e1.prinzipien.map(function (x) { return "<b>" + x.name + ":</b> " + esc(x.frage); }))),
        h("h3", { text: "Mein Satz" }), mein(txt("e1.spur"), "noch offen – Auftrag 5"),
        h("h3", { text: "Welche Form in der Kita entscheidet – meine Antwort" }), mein(fw.fest && D.e1.form.optionen[fw.i] ? D.e1.form.optionen[fw.i][0] : "", "noch offen – Auftrag 4"),
        h("h3", { text: "Meine Position" }), p(typeof vor.wert === "number" ? "Am Anfang: " + vor.wert + " von 10" + (typeof nach.wert === "number" ? " · am Ende: " + nach.wert + " von 10" : "") : "noch offen – Auftrag 1", "mein"),
        txt("e1.praxis.schritt") ? h("div", {}, h("h3", { text: "Mein nächster Schritt in der Praxisstelle" }), mein(txt("e1.praxis.schritt"))) : null];
    } });
}
