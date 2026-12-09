/* ===== Lehrkraftansicht und Sichern-Erinnerung (Fassung 5.1, 09.12.2026) =====
   Lehrkraftansicht: Mit dem Passwort sind alle Aufträge offen, und an jedem Auftrag steht oben (eingeklappt) der
   Erwartungshorizont. Die Erwartungshorizonte liegen nur verschlüsselt in der Seite (LK_KISTE aus src/lk-kiste.js):
   AES-GCM 256, Schlüssel per PBKDF2-SHA-256. Das Passwort steht nirgends im Quelltext; Groß- und Kleinschreibung
   zählen nicht. Ein kurzes Wort lässt sich erraten – das ist eine Bremse, kein Tresor. Klartext nur in privat/.
   Die Ansicht gilt für diesen Tab (sessionStorage) und endet mit »Lehrkraftansicht beenden« oder beim Schließen.
   Sichern-Erinnerung: Wer seit dem letzten »Stand als Datei sichern« etwas eingetragen hat, sieht oben
   »Nicht gesichert«. Beim Schließen fragt der Browser nach (auf dem iPad meist nicht – Safari kennt das nicht);
   darum erinnert die Seite beim nächsten Öffnen und am Ende jedes Blatts. */
var LK = { offen: false, daten: null };
var LK_SITZUNG = "wpb-demokratie-lk";

function b64zuBytes(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function lkEntschluesseln(pw) {
  if (!window.crypto || !window.crypto.subtle || typeof LK_KISTE === "undefined") return Promise.reject(new Error("kein-crypto"));
  var k = LK_KISTE;
  return crypto.subtle.importKey("raw", new TextEncoder().encode(String(pw).trim().toLowerCase()), "PBKDF2", false, ["deriveKey"])
    .then(function (basis) { return crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64zuBytes(k.salt), iterations: k.iter, hash: "SHA-256" }, basis, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); })
    .then(function (schl) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64zuBytes(k.iv) }, schl, b64zuBytes(k.daten)); })
    .then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
}
function lkAn(pw, daten) {
  LK.offen = true; LK.daten = daten;
  try { sessionStorage.setItem(LK_SITZUNG, pw); } catch (e) { /* ohne Sitzungsspeicher gilt die Ansicht bis zum Neuladen */ }
  document.documentElement.setAttribute("data-lk", "");
  kopfStatus();
}
function lkAus() {
  LK.offen = false; LK.daten = null;
  try { sessionStorage.removeItem(LK_SITZUNG); } catch (e) { /* nichts zu tun */ }
  document.documentElement.removeAttribute("data-lk");
  kopfStatus(); neuZeigen();
}
function neuZeigen() { if (AKT.blatt && !$("#v-blatt").hidden) zeigeBlatt(AKT.blatt.id, AKT.seite); else if (typeof zeigeKompass === "function") zeigeKompass(); }
/* Beim Laden: Ist der Tab schon entsperrt, still wieder öffnen */
function lkStart() {
  var pw = null; try { pw = sessionStorage.getItem(LK_SITZUNG); } catch (e) { pw = null; }
  if (!pw) return;
  lkEntschluesseln(pw).then(function (d) { lkAn(pw, d); neuZeigen(); }).catch(function () { try { sessionStorage.removeItem(LK_SITZUNG); } catch (e) { /* egal */ } });
}

/* Ein Erwartungshorizont: [[Überschrift, [Punkt, …] oder Absatz], …] */
function ewhInhalt(eintraege) {
  var d = h("div", { class: "ewh__in" });
  (eintraege || []).forEach(function (x) {
    if (x[0]) d.appendChild(h("h3", { class: "ewh__h", text: x[0] }));
    if (Array.isArray(x[1])) d.appendChild(liste(x[1])); else if (x[1]) d.appendChild(p(x[1]));
  });
  return d;
}
function lkEinschub(def, a, teil) {
  if (!LK.offen || !LK.daten || !LK.daten[def.id] || !LK.daten[def.id][a.id]) return;
  teil.appendChild(h("details", { class: "ewh" }, h("summary", {}, h("b", { text: "Erwartungshorizont" }), " · nur in der Lehrkraftansicht"), ewhInhalt(LK.daten[def.id][a.id])));
}
function lkSchloss(def) {
  var box = h("section", { class: "lk-schloss", "aria-labelledby": "lk-schloss-t" }, h("h2", { id: "lk-schloss-t", text: "Lehrkraftansicht" }));
  if (LK.offen) {
    haenge(box, [p("Die Lehrkraftansicht ist an. Alle Aufträge sind offen, und an jedem Auftrag steht oben – eingeklappt – der Erwartungshorizont. Unten auf dieser Seite stehen alle Erwartungshorizonte dieses Blatts."),
      h("div", { class: "reihe" }, knopf("Lehrkraftansicht beenden", { klick: function () { lkAus(); } }), h("span", { class: "meta", text: "Endet auch, wenn Sie den Tab schließen." }))]);
    return box;
  }
  var id = "lk-pw-" + def.id;
  var eingabe = h("input", { type: "password", id: id, autocomplete: "off", autocapitalize: "none", spellcheck: "false" });
  var status = h("p", { class: "meta", role: "status", "aria-live": "polite" });
  var kn = knopf("Entsperren", { art: "primaer", klick: los });
  eingabe.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); los(); } });
  function los() {
    var pw = eingabe.value; if (!pw.trim()) { status.textContent = "Bitte das Passwort eingeben."; return; }
    kn.disabled = true; status.textContent = "Prüfe …";
    lkEntschluesseln(pw).then(function (d) { lkAn(pw, d); zeigeBlatt(def.id, "lk"); })
      .catch(function (e) { kn.disabled = false; status.textContent = e && e.message === "kein-crypto" ? "Dieser Browser kann hier nicht entschlüsseln. Öffnen Sie die Seite über ihre Adresse im Netz (https)." : "Das Passwort passt nicht."; eingabe.select(); });
  }
  haenge(box, [p("Mit dem Passwort öffnen sich alle Aufträge, und die Erwartungshorizonte erscheinen. Nur für das Gerät der Lehrkraft."),
    h("label", { for: id, class: "h4", text: "Passwort" }), eingabe, h("div", { class: "reihe" }, kn), status]);
  return box;
}
function lkAlle(def, main) {
  if (!LK.offen || !LK.daten) return;
  if (!LK.daten[def.id]) { main.appendChild(p("Für dieses Blatt gibt es noch keine Erwartungshorizonte.", "meta")); return; }
  var d = LK.daten[def.id], alle = h("div", { class: "lk-alle" });
  main.appendChild(h("h2", { class: "abschnitt", text: "Erwartungshorizonte dieses Blatts" }));
  if (d._ueber) alle.appendChild(ewhInhalt(d._ueber));
  def.auftraege.forEach(function (a) {
    if (!d[a.id]) return;
    alle.appendChild(h("section", {}, h("h3", { class: "abschnitt-klein" }, (a.zusatz ? "Extra · " : "Auftrag " + a.nr + " · ") + a.name), ewhInhalt(d[a.id]),
      h("div", { class: "reihe nodruck" }, knopf("Zu Auftrag " + a.nr, { art: "klein", klick: function () { geh(def.id, a.id); } }))));
  });
  main.appendChild(alle);
}

/* ---------- Kopf: Lehrkraftansicht und »Nicht gesichert« ---------- */
function kopfStatus() {
  var k = document.getElementById("kopf-status"); if (!k) return;
  k.textContent = "";
  if (LK.offen) k.appendChild(h("button", { type: "button", class: "kopf__marke kopf__marke--lk", title: "Lehrkraftansicht beenden", "aria-label": "Lehrkraftansicht beenden", on: { click: function () { lkAus(); } } }, "Lehrkraft ✕"));
  if (ungesichert()) k.appendChild(h("button", { type: "button", class: "kopf__marke kopf__marke--sicher", on: { click: function () { sicherDialog(); } } }, "Nicht gesichert"));
}

/* ---------- Warnbildschirm: Haben Sie Ihren Stand gesichert? ---------- */
function sicherDialog(anlass) {
  var dlg = document.getElementById("sicher-dlg");
  if (!dlg) { dlg = h("dialog", { id: "sicher-dlg", class: "sicher-dlg", "aria-labelledby": "sicher-dlg-t" }); document.body.appendChild(dlg); }
  dlg.textContent = "";
  var status = h("p", { class: "meta", role: "status", "aria-live": "polite" });
  function zu() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  var sichern = knopf("Stand als Datei sichern", { art: "primaer", klick: function () { dateiSichern(status); sichern.textContent = "Noch einmal sichern"; schliessen.textContent = "Fertig"; } });
  var schliessen = knopf(anlass === "start" ? "Später" : "Schließen", { klick: zu });
  haenge(dlg, [
    h("h2", { id: "sicher-dlg-t", text: anlass === "start" ? "Beim letzten Mal nicht gesichert" : "Haben Sie Ihren Stand gesichert?" }),
    p(anlass === "start" ? "Seit Sie zuletzt gesichert haben, sind Antworten dazugekommen. Sie liegen nur in diesem Browser auf diesem Gerät. Sichern Sie sie jetzt als Datei." : "Ihre Antworten liegen nur in diesem Browser auf diesem Gerät. Wird der Verlauf gelöscht oder wechseln Sie das Gerät, sind sie weg."),
    h("ol", {}, ["Tippen Sie auf <b>»Stand als Datei sichern«</b>.", "Legen Sie die Datei " + D.sicherOrt + " ab. Auf dem iPad liegt sie zuerst in der Dateien-App unter »Downloads«.", "In der nächsten Stunde: <b>»Stand aus Datei laden«</b> – links im Register unter »Sichern · Laden · Ansicht«."].map(function (t) { return h("li", { html: t }); })),
    h("div", { class: "reihe" }, sichern, schliessen), status]);
  if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); dlg.setAttribute("data-modal", ""); }
  else dlg.setAttribute("open", "");
  sichern.focus();
}
/* Ende eines Blatts: erst sichern, dann umdrehen */
function ende(box) {
  box.appendChild(h("div", { class: "reihe ende-sichern" }, knopf("Stand als Datei sichern", { art: "dunkel", klick: function () { sicherDialog(); } }), h("span", { class: "meta", text: "Bevor Sie das Tablet umdrehen – damit nichts verloren geht." })));
  box.appendChild(p("Fertig? Sichern Sie Ihren Stand, dann drehen Sie Ihr Tablet um.", "ende"));
}
/* Beim Schließen: Der Browser fragt nach, wenn seit dem letzten Sichern etwas dazukam. Eigenen Text erlauben Browser hier nicht. */
window.addEventListener("beforeunload", function (e) { if (ungesichert()) { e.preventDefault(); e.returnValue = ""; return ""; } });
/* Beim Öffnen: Ist die letzte Arbeit älter als 20 Minuten und nicht gesichert, einmal je Sitzung erinnern */
function sicherStart() {
  var schon = false; try { schon = !!sessionStorage.getItem("wpb-demokratie-erinnert"); } catch (e) { schon = true; }
  if (schon || !ungesichert() || Date.now() - (S.aend || 0) < 20 * 60 * 1000) return;
  try { sessionStorage.setItem("wpb-demokratie-erinnert", "1"); } catch (e) { /* egal */ }
  setTimeout(function () { sicherDialog("start"); }, 400);
}
