/* Langues de Selena Direction : français (d'origine), arabe, anglais.
   On traduit ce qui s'affiche ; le code et les données ne changent pas.
   Une ligne : français|arabe|anglais. Un texte absent reste en français. */
(() => {
const T = `
Accueil|الرئيسية|Home
Ventes|المبيعات|Sales
Stock|المخزون|Stock
Trésor|الخزينة|Treasury
Coffre|الصندوق|Safe
Plus|المزيد|More
Bilan|الحصيلة|Summary
Équipe|الفريق|Team
Atelier|الورشة|Workshop
Réglages|الإعدادات|Settings
Salaires|الرواتب|Salaries
Clientes|الزبونات|Clients
Fournisseurs|المورّدون|Suppliers
Soldes|التخفيضات|Sales offers
Formation|التكوين|Training
Site|الموقع|Website
Avance|التسبيق|Advance
Réassort|إعادة التموين|Restock
Direction|الإدارة|Management
aujourd'hui|اليوم|today
Aujourd'hui|اليوم|Today
hier|أمس|yesterday
Rouiba|الرويبة|Rouiba
Alger|الجزائر|Algiers
Les deux|كلاهما|Both
Les deux boutiques|المحلّان|Both shops
Maison|المنزل|Home
Parler à l'appli|تكلّم مع التطبيق|Talk to the app
Fermer|إغلاق|Close
Recadrer la photo|قصّ الصورة|Crop photo
Libre|حر|Free
Portrait|عمودي|Portrait
Carré|مربع|Square
Entière|كاملة|Full
Copier le lien|نسخ الرابط|Copy link
Lien copié ✓|تم نسخ الرابط ✓|Link copied ✓
Produit caché : ce lien s'ouvrira une fois le produit mis en ligne.|المنتج مخفي: سيعمل هذا الرابط بعد نشر المنتج.|Hidden product: this link will open once the product is online.
Annuler|إلغاء|Cancel
Valider|تأكيد|Confirm
✓ Valider|✓ تأكيد|✓ Confirm
Refuser|رفض|Reject
Enregistrer|حفظ|Save
Modifier|تعديل|Edit
Retirer|حذف|Remove
Voir|عرض|View
Voir ›|عرض ›|View ›
Chercher|بحث|Search
Envoyer|إرسال|Send
Payer|دفع|Pay
OK|حسنًا|OK
Chargement…|جارٍ التحميل…|Loading…
Calcul…|جارٍ الحساب…|Calculating…
Ouvrir|فتح|Open
Réessayer|إعادة المحاولة|Try again
Hors ligne : entrez votre code pour consulter.|بدون إنترنت: أدخل رمزك للاطلاع.|Offline: enter your code to view.
Hors ligne : consultation seulement. Cette action demande Internet.|بدون إنترنت: للاطلاع فقط. هذا الإجراء يتطلب الإنترنت.|Offline: view only. This action needs Internet.
Ouvrir avec Face ID|الفتح ببصمة الوجه|Unlock with Face ID
Première fois ? J'ai un code d'activation|أول مرة؟ لديّ رمز تفعيل|First time? I have an activation code
Notifications|التنبيهات|Notifications
Tout marquer comme lu|تعليم الكل كمقروء|Mark all as read
Activer les notifications|تفعيل التنبيهات|Enable notifications
Fermer la session|تسجيل الخروج|Sign out
Apparence|المظهر|Appearance
Sombre, verre dépoli|داكن، زجاج مصنفر|Dark, frosted glass
Claire|فاتح|Light
Passer en clair|الوضع الفاتح|Switch to light
Passer en sombre|الوضع الداكن|Switch to dark
Langue|اللغة|Language
Mois par mois|شهرًا بشهر|Month by month
l'évolution|التطوّر|the trend
Comparer|مقارنة|Compare
deux périodes|فترتان|two periods
Meilleurs tissus|أفضل الأقمشة|Best fabrics
ce mois|هذا الشهر|this month
Les vendeuses|البائعات|Sales staff
dans Équipe ›|في الفريق ›|in Team ›
Ventes + acomptes encaissés.|المبيعات + العربونات المحصّلة.|Sales + deposits received.
par mois · touchez pour le détail|شهريًا · المس للتفاصيل|per month · tap for details
Ventes du jour, tickets et caisse ›|مبيعات اليوم والوصولات والصندوق ›|Today's sales, receipts and till ›
← Toutes les rubriques|← كل الأقسام|← All sections
À traiter|للمعالجة|To do
Codes d'achat|رموز الشراء|Cost codes
Donner un code d'achat aux tissus qui n'en ont pas.|إعطاء رمز شراء للأقمشة التي لا تملكه.|Give a cost code to fabrics without one.
Photos à valider|صور للمصادقة|Photos to approve
Boutique du matin et mannequins envoyés par les vendeuses.|صور المحل صباحًا والمانكان من البائعات.|Morning shop and mannequins sent by staff.
Colis à encaisser|طرود للتحصيل|Parcels to collect
Payés par la cliente à la réception.|تدفعها الزبونة عند الاستلام.|Paid by the client on delivery.
Caisse clôturée|الصندوق مغلق|Till closed
Caisse pas encore clôturée|الصندوق لم يُغلق بعد|Till not closed yet
Dernier envoi du PC :|آخر إرسال من الحاسوب:|Last sync from PC:
Tickets|الوصولات|Receipts
Acomptes|العربونات|Deposits
Panier moyen|متوسط السلة|Average basket
Chiffre total|رقم الأعمال|Total revenue
Encaissé|المحصّل|Received
Prix|السعر|Price
Coût|التكلفة|Cost
Marge|الهامش|Margin
Commandes couture|طلبيات الخياطة|Sewing orders
Équipe et paiements|الفريق والمدفوعات|Team and payments
Paiements|المدفوعات|Payments
Dépenses|المصاريف|Expenses
+ Dépense|+ مصروف|+ Expense
Bilan des dépenses|حصيلة المصاريف|Expense summary
Derniers mouvements|آخر الحركات|Latest movements
Aucune dépense ce mois.|لا مصاريف هذا الشهر.|No expenses this month.
Dépenses du mois|مصاريف الشهر|This month's expenses
Montant (DA)|المبلغ (دج)|Amount (DA)
Date|التاريخ|Date
Catégorie|الفئة|Category
Où ?|أين؟|Where?
Quoi ? (facultatif)|ماذا؟ (اختياري)|What? (optional)
C'est pour quoi ?|لماذا هذا المبلغ؟|What is it for?
Payé avec|الدفع من|Paid with
Argent du coffre|مال الصندوق|Safe money
De ma poche|من جيبي|From my pocket
Du coffre|من الصندوق|From the safe
De la banque|من البنك|From the bank
Banque|البنك|Bank
Carte|البطاقة|Card
Autre|أخرى|Other
Galerie|المعرض|Gallery
Prendre une photo|التقاط صورة|Take a photo
Photo du reçu|صورة الوصل|Receipt photo
Payer un fournisseur|دفع لمورّد|Pay a supplier
Quel fournisseur ?|أي مورّد؟|Which supplier?
— choisir —|— اختر —|— choose —
＋ Nouveau fournisseur|＋ مورّد جديد|＋ New supplier
+ Entrée|+ دخول|+ In
− Sortie|− خروج|− Out
Historique du coffre|سجلّ الصندوق|Safe history
Dernières clôtures de caisse|آخر إغلاقات الصندوق|Latest till closings
toucher pour voir|المس للعرض|tap to show
Avance de Mohammed|تسبيق محمد|Mohammed's advance
Remettre une avance|تسليم تسبيق|Give an advance
Il rend de l'argent|يُرجع مالًا|He returns money
Objectif de l'année|هدف السنة|Yearly target
Charges|الأعباء|Fixed costs
Prochaines échéances|الاستحقاقات القادمة|Upcoming due dates
Échéances à préparer|استحقاقات للتحضير|Payments to prepare
Argent placé|المال المستثمر|Invested money
Libre pour toi|المتاح لك|Free for you
Argent des boutiques|أموال المحلّات|Shop money
Tout l'argent liquide|كل السيولة|All cash
Espèces comptées|النقد المعدود|Cash counted
Écart|الفارق|Difference
Total compté|المجموع المعدود|Total counted
Chercher un tissu|ابحث عن قماش|Search a fabric
Bientôt en rupture|ينفد قريبًا|Running low
voir la liste ›|عرض القائمة ›|see the list ›
Voir la liste|عرض القائمة|See the list
Tissus en stock|الأقمشة المتوفرة|Fabrics in stock
Mètres|الأمتار|Metres
Valeur au prix de vente|القيمة بسعر البيع|Value at sale price
Valeur au prix d'achat|القيمة بسعر الشراء|Value at cost
Mouvements d'aujourd'hui|حركات اليوم|Today's movements
Transferts en route|تحويلات في الطريق|Transfers on the way
Aucun.|لا شيء.|None.
Aucun mouvement.|لا حركة.|No movement.
Aucun tissu trouvé.|لم يُعثر على قماش.|No fabric found.
Désignation|التسمية|Description
Couleur|اللون|Colour
Famille|الصنف|Family
Prix de vente (DA)|سعر البيع (دج)|Sale price (DA)
Prix minimum (DA)|أدنى سعر (دج)|Minimum price (DA)
Stock réel|المخزون الحقيقي|Actual stock
Motif|السبب|Reason
Évolution de l'équipe|تطوّر الفريق|Team progress
Pièces faites|القطع المنجزة|Pieces done
Dû au total|المستحق الإجمالي|Total owed
Payé|مدفوع|Paid
Reste à payer|الباقي للدفع|Left to pay
Nom|الاسم|Name
Téléphone|الهاتف|Phone
Rentabilité|المردودية|Profitability
Caisses passées|الصناديق السابقة|Past tills
Inventaire|الجرد|Inventory
Enregistrer les réglages|حفظ الإعدادات|Save settings
signature en attente|في انتظار التوقيع|awaiting signature
Trésorerie|الخزينة|Treasury
Mes dépenses|مصاريفي|My expenses
Promotions et soldes|العروض والتخفيضات|Promotions and sales
Site Maison Selena|موقع ميزون سيلينا|Maison Selena website
Uzel Caisse|Uzel Caisse|Uzel Caisse
fidèles, couturières, commandes, réseaux|الوفيّات، الخيّاطات، الطلبيات، التواصل|loyal clients, dressmakers, orders, social
commandes en ligne, produits, comptes pro|طلبات الموقع، المنتجات، حسابات المحترفين|online orders, products, pro accounts
commandes couture, équipe, prix|طلبيات الخياطة، الفريق، الأسعار|sewing orders, team, prices
prix en caisse, listes des vendeuses, offres du site|أسعار الصندوق، قوائم البائعات، عروض الموقع|till prices, staff lists, site offers
pointage, vendeuses, primes, comptes|الحضور، البائعات، المكافآت، الحسابات|clock-in, staff, bonuses, accounts
présence, calcul, paiements signés|الحضور، الحساب، دفعات موقّعة|attendance, pay, signed payments
fiches et quiz des vendeuses|بطاقات وأسئلة للبائعات|staff lessons and quizzes
soldes, réceptions, paiements|الأرصدة، الاستلامات، المدفوعات|balances, receipts, payments
rentabilité des boutiques, caisses passées, inventaire|مردودية المحلّات، الصناديق السابقة، الجرد|shop profit, past tills, inventory
tissus sans code|أقمشة بلا رمز|fabrics without a code
notifications, accès, logo|التنبيهات، الدخول، الشعار|notifications, access, logo
clients, abonnements, installations|الزبائن، الاشتراكات، التثبيت|clients, subscriptions, installs
`;
const D = { ar: {}, en: {} };
for (const l of T.split("\n")) { const [f, a, e] = l.split("|"); if (e) { D.ar[f] = a; D.en[f] = e; } }
const lire = () => { try { return localStorage.getItem("selena.langue") || "fr"; } catch (_) { return "fr"; } };
/* Les comptes de l'atelier ont deja leur arabe (darija) : on n'y touche pas. */
const atelier = () => typeof MOI !== "undefined" && !!MOI && /^at\d+$/.test(MOI.personne || "");
const langue = () => (atelier() ? "fr" : lire());
function un(s) {
  const d = D[langue()]; if (!d) return null;
  const t = s.trim(); if (!t) return null;
  if (d[t] != null) return s.replace(t, () => d[t]);
  if (t.includes(" · ")) { let n = 0; const r = t.split(" · ").map((x) => (d[x] != null ? (n++, d[x]) : x)); if (n) return s.replace(t, () => r.join(" · ")); }
  return null;
}
const fait = new WeakMap();
function noeud(n) {
  if (n.nodeType === 3) {
    if (fait.get(n) === n.nodeValue) return;
    /* une option sans "value" envoie son texte : on fige la valeur francaise avant de traduire */
    const p = n.parentElement;
    if (p && p.tagName === "OPTION" && !p.hasAttribute("value") && un(n.nodeValue) != null) p.setAttribute("value", p.textContent);
    const r = un(n.nodeValue); if (r != null) { fait.set(n, r); n.nodeValue = r; }
    return;
  }
  if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
  for (const a of ["placeholder", "title", "aria-label"]) { const v = n.getAttribute(a); if (v) { const r = un(v); if (r != null) n.setAttribute(a, r); } }
  n.childNodes.forEach(noeud);
}
/* Mois et jours dans la langue choisie */
const LOC = { ar: "ar-DZ-u-nu-latn", en: "en-GB" };
const orig = Date.prototype.toLocaleDateString;
Date.prototype.toLocaleDateString = function (l, o) { return orig.call(this, l === "fr-FR" && LOC[langue()] ? LOC[langue()] : l, o); };
function sens() {
  const l = langue(); if (atelier()) return;
  document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
}
window.LANGUES = { lire, sens, choisir(l) { try { localStorage.setItem("selena.langue", l); } catch (_) {} location.reload(); } };
new MutationObserver((ms) => {
  if (!D[langue()]) return;
  for (const m of ms) m.type === "characterData" ? noeud(m.target) : m.addedNodes.forEach(noeud);
}).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
document.addEventListener("DOMContentLoaded", () => { sens(); if (D[langue()]) noeud(document.body); });
})();
