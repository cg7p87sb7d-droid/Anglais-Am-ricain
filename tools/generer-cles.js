#!/usr/bin/env node
/* ============================================
   Générateur de clés de licence
   Usage : node tools/generer-cles.js [nombre]
   Exemple : node tools/generer-cles.js 5
   Affiche les clés EN CLAIR (à vendre) et leurs
   hash SHA-256 (à coller dans js/license.js).
   Nécessite Node.js : https://nodejs.org
   ============================================ */

"use strict";

const crypto = require("crypto");

const COUNT = parseInt(process.argv[2] || "5", 10);
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeKey() {
  let s = "";
  for (let i = 0; i < 8; i++) s += CHARS[crypto.randomInt(CHARS.length)];
  return "AMER-" + s.slice(0, 4) + "-" + s.slice(4);
}

console.log("\n🔑 Nouvelles clés de licence\n");
for (let i = 0; i < COUNT; i++) {
  const key = makeKey();
  const hash = crypto.createHash("sha256").update(key).digest("hex");
  console.log("Clé  : " + key);
  console.log("Hash : \"" + hash + "\",");
  console.log("");
}
console.log("Copiez les lignes Hash dans js/license.js (LICENSE_KEY_HASHES).\n");
