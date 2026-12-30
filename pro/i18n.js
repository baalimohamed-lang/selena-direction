/* Langues de l'appli du gérant : français (d'origine), arabe, anglais.
   On traduit ce qui s'affiche ; le code et les données ne changent pas.
   Une ligne : français|arabe|anglais. Un texte absent reste en français. */
(() => {
const T = `
Accueil|الرئيسية|Home
Ventes|المبيعات|Sales
Trésorerie|الخزينة|Treasury
Plus|المزيد|More
Stock|المخزون|Stock
Équipe|الفريق|Team
Catégories|الأصناف|Categories
Investisseurs|المستثمرون|Investors
Réglages|الإعدادات|Settings
Commandes|الطلبات|Orders
Site internet|الموقع الإلكتروني|Website
sur option|اختياري|optional
Carte et photos|القائمة والصور|Menu and photos
Prix et ruptures|الأسعار والنواقص|Prices and stock-outs
Horaires|أوقات العمل|Opening hours
Téléphone et WhatsApp|الهاتف وواتساب|Phone and WhatsApp
articles, ruptures|المنتجات، النواقص|items, stock-outs
comptes, messages, gains|الحسابات، الرسائل، المكافآت|accounts, messages, rewards
couleurs de la caisse, classement|ألوان الصندوق، الترتيب|till colours, sorting
accès en lecture seule|دخول للاطلاع فقط|read-only access
abonnement, code, thème|الاشتراك، الرمز، المظهر|subscription, code, theme
site et borne|الموقع والشاشة|site and kiosk
photos, vidéos et GIF du site|صور وفيديوهات الموقع|site photos, videos and GIFs
prix, suppléments, épuisé|الأسعار، الإضافات، نفد|prices, extras, sold out
ouverture, fermeture, pause|الفتح، الإغلاق، الاستراحة|opening, closing, break
numéros de chaque boutique|أرقام كل محل|numbers of each shop
Aujourd'hui|اليوم|Today
le total du jour|مجموع اليوم|today's total
Ce mois-ci|هذا الشهر|This month
14 derniers jours|آخر 14 يومًا|last 14 days
Ventes du jour|مبيعات اليوم|Today's sales
tous les tickets|كل التذاكر|all tickets
Jour par jour|يومًا بيوم|Day by day
tickets et clôtures|التذاكر والإقفالات|tickets and closings
Mois par mois|شهرًا بشهر|Month by month
les 12 derniers mois|آخر 12 شهرًا|last 12 months
Établissements|المحلات|Shops
comparer|مقارنة|compare
ventes par vendeur|المبيعات حسب البائع|sales by seller
Meilleurs produits|أفضل المنتجات|Best products
ce mois|هذا الشهر|this month
À regarder|للمراجعة|To check
Les 14 derniers jours, toutes boutiques.|آخر 14 يومًا، كل المحلات.|Last 14 days, all shops.
Voir les ventes du jour|عرض مبيعات اليوم|See today's sales
Voir la liste|عرض القائمة|See the list
Total|المجموع|Total
Tickets|التذاكر|Tickets
Détail|التفاصيل|Details
Toutes|الكل|All
Tous|الكل|All
Clôtures de caisse|إقفالات الصندوق|Till closings
Chiffre par mois|المبيعات حسب الشهر|Revenue by month
Chiffre des 12 derniers mois|مبيعات آخر 12 شهرًا|Revenue of the last 12 months
Pas encore de ventes.|لا توجد مبيعات بعد.|No sales yet.
Pas de ventes sur cette période.|لا مبيعات في هذه الفترة.|No sales in this period.
Aucune vente ce jour-là.|لا مبيعات في هذا اليوم.|No sales that day.
Pas encore de ventes ce mois.|لا مبيعات هذا الشهر بعد.|No sales this month yet.
Meilleurs produits ce mois|أفضل منتجات هذا الشهر|Best products this month
Classement de ce mois. La flèche compare les deux derniers mois complets.|ترتيب هذا الشهر. السهم يقارن آخر شهرين كاملين.|This month's ranking. The arrow compares the last two full months.
🎤 Parler à l'appli|🎤 تكلّم مع التطبيق|🎤 Talk to the app
Parler à l'appli|تكلّم مع التطبيق|Talk to the app
J'écoute…|أستمع…|Listening…
Parlez, ça s'arrête tout seul quand vous vous taisez.|تكلّم، يتوقف تلقائيًا عند سكوتك.|Speak, it stops by itself when you go quiet.
Écrire à la place|الكتابة بدل ذلك|Type instead
Je réfléchis…|أفكّر…|Thinking…
Je regarde…|أبحث…|Looking…
🎤 Autre question|🎤 سؤال آخر|🎤 Another question
Je n'ai pas compris.|لم أفهم.|I didn't understand.
🎤 Réessayer|🎤 إعادة المحاولة|🎤 Try again
← Toutes les rubriques|← كل الأقسام|← All sections
Touchez une rubrique|اختر قسمًا|Tap a section
Comptes des vendeuses sur les caisses|حسابات البائعين على الصناديق|Sellers' accounts on the tills
Une couleur par catégorie sur la caisse|لون لكل صنف على الصندوق|One colour per category on the till
Actualiser|تحديث|Refresh
Annuler|إلغاء|Cancel
Enregistrer|حفظ|Save
Chargement…|جارٍ التحميل…|Loading…
Fermer|إغلاق|Close
Supprimer|حذف|Delete
Terminé|تم|Done
Ajouter|إضافة|Add
Modifier|تعديل|Edit
Retirer|حذف|Remove
Valider|تأكيد|Confirm
Continuer|متابعة|Continue
Voir|عرض|View
Copier|نسخ|Copy
Changer|تغيير|Change
Arrêter|إيقاف|Stop
Refuser|رفض|Reject
Classer|ترتيب|Sort
Photo|صورة|Photo
Nom|الاسم|Name
Prénom|الاسم|First name
Date|التاريخ|Date
Mois|الشهر|Month
Montant|المبلغ|Amount
Note|ملاحظة|Note
Titre|العنوان|Title
Message|الرسالة|Message
Couleur|اللون|Colour
Catégorie|الصنف|Category
Boutique|المحل|Shop
Établissement|المحل|Shop
Libellé|البيان|Label
Rubrique|القسم|Section
Fréquence|الدورية|Frequency
Pour|لأجل|For
Payé par|مدفوع بـ|Paid by
Espèces|نقدًا|Cash
Chèque|شيك|Cheque
Carte|بطاقة|Card
Banque|البنك|Bank
Virement|تحويل|Transfer
Banque / virement|بنك / تحويل|Bank / transfer
Autre|آخر|Other
Pointage|تسجيل الحضور|Attendance
Pointage indisponible pour l'instant.|تسجيل الحضور غير متاح حاليًا.|Attendance unavailable for now.
présent|حاضر|present
départ non pointé|لم يُسجَّل الخروج|departure not clocked
Jours précédents|الأيام السابقة|Previous days
Messages et gains|الرسائل والمكافآت|Messages and rewards
Message affiché sur les caisses|الرسالة المعروضة على الصناديق|Message shown on the tills
Retirer ce message|حذف هذه الرسالة|Remove this message
Aucun message en ce moment.|لا توجد رسالة حاليًا.|No message right now.
Afficher sur les caisses|عرض على الصناديق|Show on the tills
Messages précédents|الرسائل السابقة|Previous messages
Gains surprise du mois|مكافآت الشهر المفاجئة|Surprise rewards of the month
Donnés ce mois|مُنحت هذا الشهر|Given this month
Aucun gain ce mois-ci.|لا مكافآت هذا الشهر.|No rewards this month.
Indisponible pour l'instant.|غير متاح حاليًا.|Unavailable for now.
Indisponible.|غير متاح.|Unavailable.
lu|مقروءة|read
pas encore|ليس بعد|not yet
Comptes des vendeuses|حسابات البائعين|Sellers' accounts
actif|نشط|active
sans code|بدون رمز|no code
Aucune vendeuse.|لا يوجد بائعون.|No sellers.
＋ Nouvelle vendeuse|＋ بائع جديد|＋ New seller
Nouvelle vendeuse|بائع جديد|New seller
Créer le compte|إنشاء الحساب|Create account
Nouveau code|رمز جديد|New code
Envoyer par WhatsApp|إرسال عبر واتساب|Send by WhatsApp
Code de facturation|رمز الفوترة|Invoicing code
＋ Donner un code|＋ منح رمز|＋ Give a code
Valable|صالح لمدة|Valid for
1 heure|ساعة واحدة|1 hour
4 heures|4 ساعات|4 hours
3 jours|3 أيام|3 days
7 jours|7 أيام|7 days
Créer le code|إنشاء الرمز|Create code
Aucun code en cours.|لا يوجد رمز حالي.|No active code.
Vos catégories|أصنافك|Your categories
Aucune catégorie.|لا توجد أصناف.|No categories.
＋ Nouvelle catégorie|＋ صنف جديد|＋ New category
Supprimer cette catégorie|حذف هذا الصنف|Delete this category
Ranger ici|وضع هنا|Put here
Aucun article à ranger ici.|لا يوجد منتج لوضعه هنا.|No item to put here.
Catégories indisponibles pour l'instant.|الأصناف غير متاحة حاليًا.|Categories unavailable for now.
Chercher un article…|ابحث عن منتج…|Search an item…
Chercher : nom, numéro, couleur, code…|بحث: الاسم، الرقم، اللون، الرمز…|Search: name, number, colour, code…
＋ Ajouter un produit|＋ إضافة منتج|＋ Add a product
En route vers la caisse|في الطريق إلى الصندوق|On its way to the till
à recommander|للطلب من جديد|to reorder
Rien ne manque pour l'instant.|لا ينقص شيء حاليًا.|Nothing is missing for now.
Mouvements de la semaine|حركات الأسبوع|This week's movements
au prix d'achat|بسعر الشراء|at purchase price
Écarts de comptage|فوارق الجرد|Count differences
Ce qui rapporte le plus|الأكثر ربحًا|Top earners
Articles les plus vendus|المنتجات الأكثر مبيعًا|Best-selling items
Rien vendu depuis 60 jours|لم يُبَع شيء منذ 60 يومًا|Nothing sold for 60 days
Articles|المنتجات|Items
Bientôt en rupture|قريبًا ينفد|Running low
La semaine|الأسبوع|The week
Par modèle|حسب الموديل|By model
Par article|حسب المنتج|By item
Stock qui dort|مخزون راكد|Sleeping stock
Fournisseurs|المورّدون|Suppliers
Charges fixes|المصاريف الثابتة|Fixed costs
Dépenses|المصاريف|Expenses
Bilan de l'année|حصيلة السنة|Year summary
Fin d'année · zakat|نهاية السنة · الزكاة|Year end · zakat
Je dois à mes fournisseurs|ما أدين به للمورّدين|I owe my suppliers
＋ Nouveau fournisseur|＋ مورّد جديد|＋ New supplier
Nouveau fournisseur|مورّد جديد|New supplier
Pays / ville|البلد / المدينة|Country / city
Reste à payer|الباقي للدفع|Left to pay
＋ Achat reçu|＋ شراء مستلَم|＋ Purchase received
＋ Paiement|＋ دفع|＋ Payment
Rien encore.|لا شيء بعد.|Nothing yet.
Ce que vous avez reçu|ما استلمتَه|What you received
Date du paiement|تاريخ الدفع|Payment date
Photo du reçu|صورة الوصل|Receipt photo
Total ramené au mois|المجموع الشهري|Monthly total
📎 reçu|📎 وصل|📎 receipt
Marquer payé|تسجيل كمدفوع|Mark as paid
Aucune charge pour l'instant.|لا مصاريف ثابتة حاليًا.|No fixed costs yet.
＋ Ajouter une charge|＋ إضافة مصروف ثابت|＋ Add a fixed cost
Exemples à ajouter|أمثلة للإضافة|Examples to add
Dépenses du mois|مصاريف الشهر|This month's expenses
＋ Noter une dépense|＋ تسجيل مصروف|＋ Record an expense
Noter une dépense|تسجيل مصروف|Record an expense
Enregistrer la dépense|حفظ المصروف|Save the expense
Les achats de marchandise se notent dans Fournisseurs, pas ici.|مشتريات السلع تُسجَّل في المورّدين، ليس هنا.|Goods purchases go in Suppliers, not here.
Résultat de l'année|نتيجة السنة|Year result
Marge|الهامش|Margin
Bénéfice|الربح|Profit
En dinars.|بالدينار.|In dinars.
Par boutique|حسب المحل|By shop
Où part l'argent|أين يذهب المال|Where the money goes
sous le nisab|تحت النصاب|below nisab
Valeur du stock retenue|قيمة المخزون المعتمدة|Stock value used
Prix d'achat|سعر الشراء|Purchase price
Prix de vente|سعر البيع|Selling price
Pourcentage du prix de vente|نسبة من سعر البيع|Percentage of selling price
Pourcentage|النسبة|Percentage
Ce que je possède|ما أملك|What I own
Ce que je dois|ما عليّ|What I owe
Situation nette|الوضع الصافي|Net position
Zakat|الزكاة|Zakat
Garder une copie|حفظ نسخة|Keep a copy
Banque (comptes)|البنك (الحسابات)|Bank (accounts)
Argent en caisse et à la maison|النقد في الصندوق والبيت|Cash in the till and at home
Or, devises, argent placé|ذهب، عملات، أموال مستثمرة|Gold, currencies, invested money
Marchandise en route|سلع في الطريق|Goods in transit
On me doit (clients, prêts)|ديون لي (زبائن، قروض)|Owed to me (customers, loans)
Avances versées aux fournisseurs|تسبيقات مدفوعة للمورّدين|Advances paid to suppliers
Matériel, mobilier, machines|معدّات، أثاث، آلات|Equipment, furniture, machines
Salaires dus|رواتب مستحقة|Salaries due
Loyers dus|إيجارات مستحقة|Rents due
Impôts, CASNOS dus|ضرائب و CASNOS مستحقة|Taxes, CASNOS due
Dettes (prêts, famille)|ديون (قروض، عائلة)|Debts (loans, family)
Aucun investisseur pour l'instant.|لا يوجد مستثمرون حاليًا.|No investors yet.
＋ Donner un accès|＋ منح دخول|＋ Give access
Donner un accès|منح دخول|Give access
Nom de l'investisseur ou de l'associé|اسم المستثمر أو الشريك|Name of the investor or partner
Créer son accès|إنشاء دخوله|Create access
Il ne peut rien modifier.|لا يستطيع تعديل أي شيء.|He cannot change anything.
Abonnement|الاشتراك|Subscription
Notifications sur ce téléphone|الإشعارات على هذا الهاتف|Notifications on this phone
Notifications activées.|الإشعارات مفعّلة.|Notifications on.
Activer les notifications|تفعيل الإشعارات|Turn on notifications
Envoyer une notification d'essai|إرسال إشعار تجريبي|Send a test notification
Sans Internet|بدون إنترنت|Offline
Sécurité|الأمان|Security
Verrouiller|قفل|Lock
Parrainage|الإحالة|Referral
recommandez, gagnez 10 000 DA|أوصِ واربح 10 000 دج|recommend, earn 10,000 DA
Recommandez Uzel Caisse|أوصِ بـ Uzel Caisse|Recommend Uzel Caisse
Votre code de parrainage|رمز الإحالة الخاص بك|Your referral code
Envoyer par WhatsApp|إرسال عبر واتساب|Send by WhatsApp
Copier le lien|نسخ الرابط|Copy link
＋ Signaler un commerce intéressé|＋ الإبلاغ عن محل مهتم|＋ Report an interested shop
Signaler un commerce intéressé|الإبلاغ عن محل مهتم|Report an interested shop
Vos gains|أرباحك|Your earnings
Vos recommandations|توصياتك|Your referrals
Aucune recommandation pour l'instant.|لا توجد توصيات حالياً.|No referrals yet.
Aucun gain pour l'instant.|لا أرباح حالياً.|No earnings yet.
Nom du commerce|اسم المحل|Shop name
Nom de la personne|اسم الشخص|Contact name
Ouvrir avec Face ID|فتح بـ Face ID|Open with Face ID
Face ID / empreinte|Face ID / البصمة|Face ID / fingerprint
Activer sur cet appareil|تفعيل على هذا الجهاز|Turn on for this device
Désactiver|إيقاف|Turn off
Activé sur cet appareil. Votre code à 6 chiffres reste valable.|مفعّل على هذا الجهاز. رمزك المكوّن من 6 أرقام يبقى صالحاً.|On for this device. Your 6-digit code still works.
Ouvrez l'appli avec votre visage ou votre empreinte, sans taper le code. Le code reste valable en secours.|افتح التطبيق بوجهك أو ببصمتك دون كتابة الرمز. يبقى الرمز صالحاً كحلّ بديل.|Open the app with your face or fingerprint, without typing the code. The code still works as a backup.
Changer mon code|تغيير رمزي|Change my code
Oublier ce téléphone|نسيان هذا الهاتف|Forget this phone
Installer sur l'écran d'accueil|التثبيت على الشاشة الرئيسية|Install on the home screen
Code actuel|الرمز الحالي|Current code
Nouveau code, encore une fois|الرمز الجديد، مرة أخرى|New code, once more
Langue|اللغة|Language
Chaque vente|كل عملية بيع|Every sale
Réduction de plus de 10 %|تخفيض أكثر من 10 %|Discount over 10 %
Versements sur commandes|دفعات على الطلبات|Payments on orders
Ouverture|الفتح|Opening
Fermeture|الإغلاق|Closing
Total à payer|المجموع للدفع|Total to pay
Prête|جاهزة|Ready
Récupérée|تم الاستلام|Collected
Ce téléphone n'est pas encore activé ? J'ai un code|هذا الهاتف غير مفعّل بعد؟ لديّ رمز|This phone isn't activated yet? I have a code
CODE REÇU|الرمز المستلَم|CODE RECEIVED
Vos produits de la caisse sur votre site de vente en ligne, avec le même stock.|منتجات صندوقك على موقع البيع الخاص بك، بنفس المخزون.|Your till products on your online shop, with the same stock.
`;
const D = { ar: {}, en: {} };
for (const l of T.split("\n")) { const [f, a, e] = l.split("|"); if (e) { D.ar[f] = a; D.en[f] = e; } }
const lire = () => { try { return localStorage.getItem("np.langue") || "fr"; } catch (_) { return "fr"; } };
const langue = lire;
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
  if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName) || n.getAttribute("translate") === "no") return;
  for (const a of ["placeholder", "title", "aria-label"]) { const v = n.getAttribute(a); if (v) { const r = un(v); if (r != null) n.setAttribute(a, r); } }
  n.childNodes.forEach(noeud);
}
/* Mois et jours dans la langue choisie */
const LOC = { ar: "ar-DZ-u-nu-latn", en: "en-GB" };
const orig = Date.prototype.toLocaleDateString;
Date.prototype.toLocaleDateString = function (l, o) { return orig.call(this, l === "fr-FR" && LOC[langue()] ? LOC[langue()] : l, o); };
function sens() { const l = langue(); document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr"; }
window.LANGUES = { lire, sens, choisir(l) { try { localStorage.setItem("np.langue", l); } catch (_) {} location.reload(); } };
new MutationObserver((ms) => {
  if (!D[langue()]) return;
  for (const m of ms) m.type === "characterData" ? noeud(m.target) : m.addedNodes.forEach(noeud);
}).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
document.addEventListener("DOMContentLoaded", () => { sens(); if (D[langue()]) noeud(document.body); });
})();
