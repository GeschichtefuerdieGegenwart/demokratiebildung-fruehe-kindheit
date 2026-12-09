// Verschlüsselt die Erwartungshorizonte für die Lehrkraftansicht.
// Aufruf:  LK_PASSWORT='…' node tools/lk-verschluesseln.js privat/erwartungshorizonte.json
// Schreibt src/lk-kiste.js (nur verschlüsselt – darf ins Repository). Danach: python3 build.py
// AES-GCM 256, Schlüssel per PBKDF2-SHA-256 mit 600 000 Runden, Salz und IV zufällig.
// Das Passwort wird klein geschrieben und ohne Leerzeichen am Rand verwendet – wie beim Entsperren in der Seite.
// Ohne Kommandozeile geht dasselbe mit tools/lk-werkzeug.html im Browser.
"use strict";
const fs = require("fs");
const path = require("path");
const { webcrypto } = require("crypto");
const subtle = webcrypto.subtle;

async function main() {
  const quelle = process.argv[2] || "privat/erwartungshorizonte.json";
  const pw = process.env.LK_PASSWORT;
  if (!pw) { console.error("Bitte das Passwort in LK_PASSWORT setzen."); process.exit(1); }
  const klartext = fs.readFileSync(quelle, "utf8");
  JSON.parse(klartext); // bricht ab, wenn die Datei kein gültiges JSON ist
  const iter = 600000;
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const basis = await subtle.importKey("raw", new TextEncoder().encode(pw.trim().toLowerCase()), "PBKDF2", false, ["deriveKey"]);
  const schl = await subtle.deriveKey({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, basis, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const daten = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, schl, new TextEncoder().encode(klartext)));
  const b64 = (u) => Buffer.from(u).toString("base64");
  const ziel = path.join(__dirname, "..", "src", "lk-kiste.js");
  const kiste = { v: 1, iter, salt: b64(salt), iv: b64(iv), daten: b64(daten) };
  fs.writeFileSync(ziel, "/* Erwartungshorizonte, verschlüsselt (AES-GCM 256, PBKDF2-SHA-256). Erzeugt mit tools/lk-verschluesseln.js am " +
    new Date().toISOString().slice(0, 10) + ". Klartext liegt nicht im Repository. */\nvar LK_KISTE = " + JSON.stringify(kiste) + ";\n", "utf8");
  console.log("geschrieben:", path.relative(process.cwd(), ziel), "·", daten.length, "Byte");
}
main().catch((e) => { console.error(e); process.exit(1); });
