/* ============================================
   SYSTÈME DE LICENCE — Parle comme un Américain
   Les clés valides sont stockées sous forme de
   empreintes SHA-256 (impossible de les deviner).
   Pour ajouter des clés : générez-les avec
   tools/generer-cles.js puis collez les hash ici.
   ============================================ */

"use strict";

/* Empreintes SHA-256 des clés valides (format AMER-XXXX-XXXX) */
const LICENSE_KEY_HASHES = [
  "72a3cf5d71210dac79961da6ae6c2ffa5433d5ee1256c374b55a4dfe44840741",
  "a14b7e5df868668f149860fcf8d1cc2409acd95b92bc806bcb49cf4b821f2606",
  "f7185d5fbc3c4326ae6f40d79c5512ff91825dc0c9c5e854cabe0fcce41e3e0f",
  "06d0ee21bdc492ffb5828bdf0624656267d2258f9447ae8a5724773adb809a9a",
  "7c822ff01d7240342c564ef252118288639aeab5ed79fa694f9a6bc5bafa0d23",
  "e1f87a66abae0dcc3eb80ed557f77b4a4e27644c654d415c3aa7499cfddffe29",
  "15360347ea9fac31515cdc35dd24989cd4b408dd488b18fb2addb072e68bd43c",
  "09f1d9399e56236f55bc3a8c52313a8aa2ec786adc41ea73bb8bfe675053f213",
  "79396937c5cfd93815fc5c90b1d802d1914c5aa9221ad18997145cfaa0773ec5",
  "4f59b8e9ff38f0505d8f379ec30d09a8abdbb907b9e0c195e864791a4590f1ea"
];

const License = {
  STORAGE_KEY: "parle-americain-license",

  isPremium() {
    try { return localStorage.getItem(this.STORAGE_KEY) === "active"; }
    catch (e) { return false; }
  },

  async checkKey(key) {
    const clean = (key || "").trim().toUpperCase();
    if (!/^AMER-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(clean)) return false;
    const hash = await this._sha256(clean);
    return LICENSE_KEY_HASHES.includes(hash);
  },

  async activate(key) {
    const ok = await this.checkKey(key);
    if (ok) {
      try { localStorage.setItem(this.STORAGE_KEY, "active"); } catch (e) { /* ignore */ }
    }
    return ok;
  },

  deactivate() {
    try { localStorage.removeItem(this.STORAGE_KEY); } catch (e) { /* ignore */ }
  },

  async _sha256(text) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf))
      .map(b => b.toString(16).padStart(2, "0")).join("");
  }
};
