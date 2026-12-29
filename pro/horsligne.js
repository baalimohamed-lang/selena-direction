/* Uzel Caisse, appli du gérant : consultation sans Internet.
   Une copie de ce que l'appli a lu reste sur le téléphone, chiffrée avec le code à 6 chiffres.
   Hors ligne on lit seulement ; seules les dépenses attendent et partent au retour du réseau. */
const HL = (() => {
  const LECTURES = new Set(["accueil", "ventes", "mois", "ventes_periode", "analyse", "stock", "rupture", "produits", "semaine", "compte_liste",
    "fournisseurs", "fournisseur", "depenses", "charges", "charges_etat", "bilan", "inventaire", "investisseurs", "factu_codes_liste"]);
  const NON = "Hors ligne : consultation seulement. Cette action demande Internet.";
  /* La copie est chiffrée avec une clé publique ; la clé privée, elle, est chiffrée avec le code.
     Ainsi une entrée par Face ID peut mettre la copie à jour, mais seul le code peut la relire. */
  let cle = null, qui = null, nom = "", donnees = {}, maj = 0, minuteur = null;
  const base = () => new Promise((ok, non) => { const r = indexedDB.open("uzel-hl", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("c"); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); });
  const db = async (mode, f) => { const b = await base(); return new Promise((ok, non) => { const t = b.transaction("c", mode), r = f(t.objectStore("c"));
    t.oncomplete = () => { b.close(); ok(r && r.result); }; t.onerror = () => { b.close(); non(t.error); }; }); };
  const liste = () => { try { return JSON.parse(localStorage.getItem("np.hl") || "[]"); } catch (_) { return []; } };
  const noter = (L) => { try { localStorage.setItem("np.hl", JSON.stringify(L)); } catch (_) {} };
  async function deriver(code, s) {
    const m = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: s, iterations: 600000 }, m, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  const EC = { name: "ECDH", namedCurve: "P-256" }, AES = { name: "AES-GCM", length: 256 };
  const octets = (x) => new TextEncoder().encode(JSON.stringify(x));
  const ouvrirAes = async (k, iv, ct) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, k, ct)));
  const partage = (priv, pub, usage) => crypto.subtle.deriveKey({ name: "ECDH", public: pub }, priv, AES, false, [usage]);
  const privee = async (b, code) => crypto.subtle.importKey("jwk", await ouvrirAes(await deriver(code, b.sel), b.ivP, b.ctP), EC, false, ["deriveKey"]);
  const contenu = async (b, priv) => ouvrirAes(await partage(priv, await crypto.subtle.importKey("jwk", b.eph, EC, false, []), "decrypt"), b.iv, b.ct);
  const trousseau = (b) => ({ sel: b.sel, ivP: b.ivP, ctP: b.ctP, pub: b.pub });
  async function ecrire() {
    clearTimeout(minuteur); minuteur = null;
    if (!cle || !qui) return;
    const t = cle, p = qui, clair = octets({ nom, donnees, maj }), iv = crypto.getRandomValues(new Uint8Array(12));
    const e = await crypto.subtle.generateKey(EC, false, ["deriveKey"]);
    const k = await partage(e.privateKey, await crypto.subtle.importKey("jwk", t.pub, EC, false, []), "encrypt");
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, clair);
    const eph = await crypto.subtle.exportKey("jwk", e.publicKey);
    await db("readwrite", (o) => o.put({ ...t, eph, iv, ct }, p));
    noter([...new Set([...liste(), p])]);
  }
  async function effacer(p) {
    if (p === qui) { cle = null; donnees = {}; qui = null; }
    noter(liste().filter((x) => x !== p));
    await db("readwrite", (o) => o.delete(p)).catch(() => {});
  }
  const clef = (fn, a) => fn + ":" + JSON.stringify(a || {});
  return {
    hors: false, h: null, liste, effacer, ecrire,
    get maj() { return maj; },
    estLecture: (fn) => LECTURES.has(fn),
    /* Connexion en ligne avec le code : on reprend la copie de cette personne, ou on en crée une. */
    async ouvrir(p, code, n) {
      try {
        const b = await db("readonly", (o) => o.get(p));
        cle = null; qui = p; nom = n; donnees = {}; maj = 0;
        if (b) try { const d = await contenu(b, await privee(b, code)); donnees = d.donnees || {}; maj = d.maj || 0; cle = trousseau(b); } catch (_) {}
        if (!cle) {
          const sel = crypto.getRandomValues(new Uint8Array(16)), ivP = crypto.getRandomValues(new Uint8Array(12));
          const paire = await crypto.subtle.generateKey(EC, true, ["deriveKey"]);
          const ctP = await crypto.subtle.encrypt({ name: "AES-GCM", iv: ivP }, await deriver(code, sel), octets(await crypto.subtle.exportKey("jwk", paire.privateKey)));
          cle = { sel, ivP, ctP, pub: await crypto.subtle.exportKey("jwk", paire.publicKey) };
        }
        localStorage.removeItem("np.hl.essais." + p);
      } catch (_) { cle = null; }
    },
    /* Entrée par Face ID : on ne connaît pas le code, mais on peut remplir la copie existante. */
    async reprendre(p, n) {
      try { const b = await db("readonly", (o) => o.get(p)); if (!b) return; cle = trousseau(b); qui = p; nom = n; donnees = {}; maj = 0; } catch (_) { cle = null; }
    },
    /* Sans Internet : le code ouvre la copie. Au 10e code faux, la copie est effacée. */
    async deverrouiller(p, code) {
      const b = await db("readonly", (o) => o.get(p)).catch(() => null);
      if (!b) throw new Error("Pas de copie hors ligne : ouvrez d'abord l'application avec Internet.");
      let d;
      try { d = await contenu(b, await privee(b, code)); } catch (_) {
        const n = 1 + Number(localStorage.getItem("np.hl.essais." + p) || 0);
        localStorage.setItem("np.hl.essais." + p, n);
        if (n >= 10) { await effacer(p); throw new Error("Trop d'essais : la copie hors ligne est effacée."); }
        throw new Error("Code incorrect.");
      }
      localStorage.removeItem("np.hl.essais." + p);
      cle = trousseau(b); qui = p; nom = d.nom; donnees = d.donnees || {}; maj = d.maj || 0;
      return { nom: d.nom };
    },
    garder(fn, a, v) {
      if (!cle || !LECTURES.has(fn) || v === undefined) return;
      donnees[clef(fn, a)] = v; maj = Date.now();
      clearTimeout(minuteur); minuteur = setTimeout(() => ecrire().catch(() => {}), 1500);
    },
    lire(fn, a) {
      if (!LECTURES.has(fn)) throw new Error(NON);
      const v = donnees[clef(fn, a)];
      if (v !== undefined) return JSON.parse(JSON.stringify(v));
      throw new Error("Hors ligne : cette page n'est pas encore enregistrée sur ce téléphone.");
    },
    async fermer() { this.hors = false; this.h = null; const e = minuteur ? ecrire().catch(() => {}) : null; cle = null; donnees = {}; qui = null; await e; },
  };
})();
document.addEventListener("visibilitychange", () => { if (document.hidden) HL.ecrire().catch(() => {}); });
