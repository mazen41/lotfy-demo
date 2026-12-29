"use client";
import { useEffect, useMemo, useRef, useState } from "react";

const WA = "201040005054";
const IG = "https://www.instagram.com/lotfybags";
const FREE_SHIP_AT = 3000;
const GIFT_FEE = 50;
const EXPRESS_FEE = 60;

const COL = {
  cream: ["كريمي", "#EFE0C8"], black: ["أسود", "#211712"], burgundy: ["عنابي", "#6E1423"],
  beige: ["بيج", "#D8C3A5"], brown: ["بني", "#7A4A2B"], gold: ["دهبي", "#C9A227"],
  silver: ["فضي", "#C7C2BA"], white: ["أبيض", "#FFFFFF"], nude: ["نود", "#E3BFA8"],
  pink: ["بينك", "#E8B4B8"], grey: ["رمادي", "#9A958F"], olive: ["زيتي", "#6B7250"],
};
const SHOE = ["37", "38", "39", "40", "41"];
const SNEAK = ["37", "38", "39", "40", "41", "42"];
const P = [
  { id: 1, cat: "bags", ar: "شنطة كريمي مطرّزة", en: "Cream Embroidered Bag", price: 1450, tag: "best", colors: ["cream", "beige", "burgundy"], sizes: ["one"] },
  { id: 2, cat: "bags", ar: "توت عنابي كلاسيك", en: "Burgundy Structured Tote", price: 1850, old: 2200, tag: "new", colors: ["burgundy", "black", "beige"], sizes: ["one"] },
  { id: 3, cat: "bags", ar: "شنطة سهرة جليتر", en: "Glitter Evening Bag", price: 1350, old: 1600, tag: "evening", colors: ["black", "gold", "silver"], sizes: ["one"] },
  { id: 4, cat: "bags", ar: "كروس بيج عملي", en: "Everyday Beige Crossbody", price: 950, old: 1150, colors: ["beige", "black", "olive"], sizes: ["one"] },
  { id: 5, cat: "bags", ar: "شنطة سوداء كلاسيك", en: "Classic Black Handbag", price: 1550, old: 1850, tag: "best", colors: ["black", "cream", "pink"], sizes: ["one"] },
  { id: 6, cat: "shoes", ar: "كعب مدبّب أنيق", en: "Pointed Elegant Heels", price: 1290, old: 1550, tag: "evening", colors: ["black", "nude", "burgundy"], sizes: SHOE },
  { id: 7, cat: "shoes", ar: "لوفر جلد مريح", en: "Comfort Leather Loafers", price: 1050, old: 1250, colors: ["black", "brown", "beige"], sizes: SHOE },
  { id: 8, cat: "shoes", ar: "باليرينا فلات", en: "Ballet Flats", price: 750, old: 920, colors: ["nude", "black", "pink"], sizes: SHOE },
  { id: 9, cat: "shoes", ar: "صندل بحزام رفيع", en: "Strappy Sandals", price: 950, old: 1150, tag: "new", colors: ["gold", "black", "beige"], sizes: SHOE },
  { id: 10, cat: "boots", ar: "هاف بوت جلد", en: "Leather Ankle Boots", price: 1650, old: 1990, tag: "best", colors: ["black", "brown", "burgundy"], sizes: SHOE },
  { id: 11, cat: "boots", ar: "بوت كروكو لامع", en: "Croc Patent Boots", price: 1550, old: 1850, tag: "new", colors: ["black", "burgundy"], sizes: SHOE },
  { id: 12, cat: "boots", ar: "بوت كعب عريض", en: "Block-Heel Boots", price: 1490, old: 1750, colors: ["black", "beige", "brown"], sizes: SHOE },
  { id: 13, cat: "sneakers", ar: "كوتشي أطفال بوجي", en: "Kids Bogy Sneakers", price: 1150, old: 1400, tag: "best", colors: ["white", "grey", "black"], sizes: SNEAK },
  { id: 14, cat: "sneakers", ar: "سنيكرز بيج مريح", en: "Beige Comfort Sneakers", price: 1250, old: 1500, colors: ["white", "beige"], sizes: SNEAK },
  { id: 15, cat: "boots", ar: "هاف بوت شمواه أسود", en: "Black Suede Ankle Boots", price: 1390, old: 1650, colors: ["black", "beige", "brown"], sizes: SHOE },
  { id: 16, cat: "boots", ar: "بوت لطفي بمقدمة لامعة", en: "Lotfy Patent-Toe Boots", price: 1490, old: 1750, tag: "new", colors: ["black", "brown"], sizes: SHOE },
].map((p) => ({ ...p, img: `/products/p${p.id}.jpg` }));

/* [arabic, english, standard shipping EGP] */
const GOVS = [
  ["البحيرة", "Beheira", 60], ["الإسكندرية", "Alexandria", 70], ["القاهرة", "Cairo", 85],
  ["الجيزة", "Giza", 85], ["القليوبية", "Qalyubia", 80], ["الدقهلية", "Dakahlia", 75],
  ["الغربية", "Gharbia", 70], ["المنوفية", "Monufia", 70], ["كفر الشيخ", "Kafr El Sheikh", 75],
  ["دمياط", "Damietta", 80], ["الشرقية", "Sharqia", 80], ["بورسعيد", "Port Said", 90],
  ["الإسماعيلية", "Ismailia", 90], ["السويس", "Suez", 95], ["الفيوم", "Faiyum", 95],
  ["بني سويف", "Beni Suef", 100], ["المنيا", "Minya", 110], ["أسيوط", "Asyut", 115],
  ["سوهاج", "Sohag", 120], ["قنا", "Qena", 125], ["الأقصر", "Luxor", 130],
  ["أسوان", "Aswan", 140], ["البحر الأحمر", "Red Sea", 145], ["مطروح", "Matrouh", 130],
  ["الوادي الجديد", "New Valley", 160], ["شمال سيناء", "North Sinai", 150], ["جنوب سيناء", "South Sinai", 160],
];

const T = {
  ar: {
    dir: "rtl",
    topL: "دمنهور — مصر", topC: "توصيل لكل المحافظات", topR: "الدفع عند الاستلام متاح",
    mastL: "أحذية وشنط حريمي", mastR: "عدد الموسم — تشكيلة جديدة",
    navShop: "التشكيلة", navCats: "الفهرس", navLook: "اللوك بوك", navStory: "حكاية لطفي", navIg: "إنستجرام",
    heroKicker: "دار لطفي — دمنهور", heroA: "أناقة كلاسيكية،", heroB: "بحضور لا يُنسى",
    sub: "شنط وأحذية حريمي مختارة بعناية من قلب دمنهور، توصلك لباب البيت في أي محافظة. اطلبي من الموقع مباشرة في دقيقة — تأكيد فوري برقم طلب، من غير انتظار رسائل.",
    shopNow: "تصفحي التشكيلة", heroCta2: "اللوك بوك",
    stats: [["93K", "متابعة على إنستجرام"], ["27", "محافظة نوصلها"], ["100%", "دفع عند الاستلام"]],
    heroCapK: "قطعة العدد", issue: "N° 01 — الموسم الجديد", vert: "LOTFY — DAMANHOUR — EGYPT",
    strip: ["شنط", "أحذية", "بوت", "سنيكرز", "توصيل لكل مصر", "@lotfybags"],
    catsNo: "N° 01", cats: "فهرس", catsEm: "الأقسام", catsSub: "أربع أقسام، ذوق واحد لا يتغير. اختاري قسمك وابدئي التصفح.",
    catMeta: { bags: "كلاسيك وسهرة", shoes: "كعب وفلات", boots: "جلد وشمواه", sneakers: "راحة يومية" },
    lookNo: "N° 02", look: "اللوك", lookEm: "بوك", lookSub: "قطع مختارة من العدد الحالي — اسحبي لتصفح اللوحات.",
    lookHint: "اسحبي ←", plate: "لوحة",
    shopNo: "N° 03", shop: "التشكيلة", shopEm: "الكاملة",
    shopSub: "ست عشرة قطعة مختارة — الأسعار بالجنيه المصري شاملة الضريبة، والتوصيل يُحسب حسب المحافظة عند إتمام الطلب.",
    all: "الكل", bags: "شنط", shoes: "أحذية", boots: "بوت", sneakers: "سنيكرز",
    search: "ابحثي عن قطعة…", sort: "ترتيب", featured: "المميزة", low: "السعر: من الأقل", high: "السعر: من الأعلى", name: "الاسم",
    add: "أضيفي للسلة", buyNow: "اشتري الآن", quick: "عرض سريع", details: "كل التفاصيل", egp: "ج.م", items: "قطعة",
    best: "الأكثر مبيعاً", new: "جديد", evening: "سهرة", one: "مقاس واحد",
    color: "اللون", size: "المقاس", qty: "الكمية", back: "رجوع للتشكيلة", related: "من نفس العدد",
    desc: "قطعة أصلية من تشكيلة لطفي، خامة ممتازة وتشطيب نظيف يليق بخروجاتك كل يوم ومناسباتك الخاصة. اختاري اللون والمقاس، واطلبي من الموقع مباشرة — الدفع عند الاستلام أو إنستاباي أو بالكارت.",
    storyNo: "N° 04", storyH: "من دمنهور… إلى كل بيت في مصر",
    quote: "«الشنطة الصح بتكمّل الطقم، والحذاء الصح بيكمّل اليوم.»",
    storyP: "لطفي بدأ من دمنهور بحب التفاصيل: كاونتر رخامي، تشكيلة منتقاة قطعة قطعة، وذوق كلاسيكي لا يتبع الصيحات العابرة. اليوم نوصل لكل محافظات مصر بنفس العناية — ونفس الذوق.",
    steps: [["01", "اختاري قطعتك", "تصفحي التشكيلة وحددي اللون والمقاس."], ["02", "أتممي الطلب", "بيانات التوصيل والدفع في صفحة واحدة."], ["03", "استلمي وادفعي", "تأكيد فوري برقم طلب، والدفع عند الاستلام."]],
    perks: [["توصيل لكل مصر", "من دمنهور إلى باب بيتك في أي محافظة، بتكلفة واضحة قبل تأكيد الطلب."],
      ["دفع كما يناسبك", "عند الاستلام، أو إنستاباي، أو كارت بنكي — اختاري عند إتمام الطلب."],
      ["طلب برقم مؤكد", "كل طلب له رقم وتأكيد فوري على الشاشة، من غير انتظار رد الرسائل."],
      ["فروع دمنهور", "زورينا في فروعنا بدمنهور لتجربة القطع بنفسك، أو اطلبي أونلاين."]],
    igNo: "N° 05", igH: "من إنستجرام", igEm: "لطفي", igSub: "93 ألف متابعة تتابع الجديد أولاً بأول",
    cart: "سلة التسوق", wish: "المفضلة", emptyCart: "سلتك فارغة بعد", emptyWish: "لا شيء في المفضلة بعد",
    emptySub: "تصفحي التشكيلة وأضيفي ما يعجبك.", continue: "متابعة التسوق",
    subtotal: "المجموع الفرعي", delivery: "التوصيل", total: "الإجمالي",
    deliveryAtCo: "يُحسب حسب المحافظة عند إتمام الطلب",
    freeShip: (n) => `أضيفي ${n} ج.م ويصبح التوصيل مجانياً`, freeShipDone: "مبروك — التوصيل مجاني لطلبك",
    goCheckout: "إتمام الطلب ←", helpWa: "تحتاجين مساعدة؟ كلمينا واتساب",
    added: "أُضيفت إلى السلة", wished: "أُضيفت إلى المفضلة", unwished: "أُزيلت من المفضلة",
    viewCart: "عرض السلة", noResults: "لا نتائج مطابقة", reset: "إعادة تعيين",
    remove: "حذف", moveCart: "إلى السلة",
    footerP: "دار لطفي للأحذية والشنط الحريمي — دمنهور، وتوصيل إلى أي مكان في مصر.",
    demo: "نسخة تجريبية للعرض — الأسعار توضيحية ولا يتم تنفيذ دفع حقيقي.",
    contact: "تواصلي معنا", orderNow: "إتمام الطلب", chat: "واتساب",
    /* checkout */
    coNo: "إتمام الطلب", coH: "أنهي طلبك", coSub: "صفحة واحدة: بياناتك، التوصيل، والدفع — ثم تأكيد فوري برقم طلب.",
    coSteps: ["السلة", "البيانات والدفع", "التأكيد"],
    coBack: "→ متابعة التسوق",
    sContact: "بيانات التواصل", sContactSub: "سنرسل تأكيد الطلب وتحديثات التوصيل إليها",
    email: "البريد الإلكتروني", phone: "رقم الموبايل", altPhone: "رقم بديل", optional: "(اختياري)",
    sAddr: "عنوان التوصيل", sAddrSub: "أين نوصّل طلبك؟",
    name: "الاسم بالكامل", gov: "المحافظة", govPh: "اختاري المحافظة",
    city: "المدينة / المركز", area: "الحي / المنطقة", street: "الشارع ورقم العقار",
    building: "العمارة / الدور / الشقة", landmark: "علامة مميزة قريبة",
    cityPh: "مثال: دمنهور", areaPh: "مثال: شارع الجمهورية", streetPh: "مثال: شارع عبد السلام الشاذلي، عقار 12",
    buildingPh: "مثال: عمارة 4، دور 3، شقة 9", landmarkPh: "مثال: أمام صيدلية النور",
    pinH: "حددي موقعك على الخريطة", pinSub: "اضغطي على الخريطة لوضع الدبوس في مكان التوصيل — يساعد المندوب يوصلك أسرع.",
    pinHere: "موقع التوصيل", useLoc: "استخدمي موقعي الحالي", locOk: "تم تحديد موقعك", locFail: "تعذر تحديد الموقع — ضعي الدبوس يدوياً",
    locNote: "ملحوظة للمندوب", locNotePh: "مثال: الاتصال قبل الوصول، الاستلام من البوابة…",
    sShip: "طريقة التوصيل", sShipSub: "اختاري سرعة التوصيل",
    shipStd: "توصيل عادي", shipStdSub: "من 2 إلى 4 أيام عمل",
    shipExp: "توصيل سريع", shipExpSub: "من 1 إلى 2 يوم عمل — أولوية في التجهيز",
    free: "مجاني",
    sPay: "طريقة الدفع", sPaySub: "كل الطرق آمنة — ادفعي بالطريقة الأنسب لك",
    cod: "الدفع عند الاستلام", codSub: "ادفعي نقداً أو بالكارت عند استلام طلبك من المندوب.",
    instapay: "إنستاباي InstaPay", instapaySub: "حوّلي قيمة الطلب فورياً من تطبيق البنك أو المحفظة.",
    card: "كارت بنكي", cardSub: "فيزا / ماستركارد / ميزة — دفع إلكتروني فوري.",
    instaHow: "حوّلي الإجمالي إلى حساب إنستاباي الخاص بلطفي على الرقم 01040005054، ثم اكتبي الرقم الذي حوّلتِ منه لنطابق التحويل بطلبك.",
    instaFrom: "رقم الموبايل المحوَّل منه",
    cardNum: "رقم الكارت", cardName: "الاسم على الكارت", cardExp: "تاريخ الانتهاء", cardCvv: "CVV",
    cardDemo: "نسخة تجريبية: لن يتم خصم أي مبلغ حقيقي. جرّبي أي رقم كارت من 16 رقماً.",
    gift: "تغليف هدية فاخر", giftSub: "علبة لطفي الأنيقة مع كارت إهداء — بدون فاتورة أسعار داخل العلبة.",
    notes: "ملحوظات على الطلب", notesPh: "أي طلب خاص بخصوص المقاس أو التغليف أو موعد التوصيل…",
    summary: "ملخص الطلب", promoPh: "كود الخصم", promoApply: "تطبيق",
    promoHint: "جرّبي كود LOTFY10 لخصم 10%",
    promoOk: "تم تطبيق الخصم", promoBad: "الكود غير صحيح",
    discount: "الخصم", giftFee: "تغليف هدية", vatNote: "الأسعار شاملة ضريبة القيمة المضافة",
    eta: "الوصول المتوقع", place: "تأكيد الطلب", placing: "جارٍ تأكيد طلبك…",
    secure: "طلبك مؤكد برقم فوري على الشاشة. بياناتك لا تُستخدم إلا لتوصيل الطلب.",
    errEmail: "اكتبي بريداً إلكترونياً صحيحاً", errPhone: "اكتبي رقم موبايل مصري صحيح يبدأ بـ 01",
    errName: "اكتبي الاسم بالكامل", errGov: "اختاري المحافظة", errCity: "اكتبي المدينة أو المركز",
    errArea: "اكتبي الحي أو المنطقة", errStreet: "اكتبي الشارع ورقم العقار بالتفصيل",
    errBuilding: "اكتبي العمارة والدور والشقة",
    errInsta: "اكتبي رقم الموبايل المحوَّل منه (01xxxxxxxxx)",
    errCardNum: "اكتبي رقم كارت صحيح من 16 رقماً", errCardName: "اكتبي الاسم كما هو على الكارت",
    errCardExp: "اكتبي تاريخ انتهاء صحيح MM/YY", errCardCvv: "اكتبي رمز CVV من 3 أرقام",
    /* confirmation */
    confH: "تم تأكيد طلبك", confP: "شكراً لثقتك في لطفي. استلمنا طلبك وسنبدأ تجهيزه فوراً — ستصلك رسالة تأكيد على بريدك وموبايلك، وسيتواصل معك فريقنا قبل الشحن.",
    orderNo: "رقم طلبك", confEta: "الوصول المتوقع",
    confItems: "قطع الطلب", confAddr: "عنوان التوصيل", confPay: "الدفع والتوصيل",
    rName: "الاسم", rPhone: "الموبايل", rEmail: "البريد", rAddr: "العنوان", rShip: "التوصيل", rPay: "طريقة الدفع", rTotal: "الإجمالي المستحق",
    confNext: [["01", "التجهيز", "نجهّز قطعك ونغلّفها بعناية في فرع دمنهور."],
      ["02", "الشحن", "يخرج طلبك مع شركة الشحن وتصلك رسالة برقم التتبع."],
      ["03", "الاستلام", "استلمي طلبك وادفعي عند الاستلام إن اخترت ذلك."]],
    confShop: "متابعة التسوق", confWa: "أرسلي نسخة الطلب واتساب",
    waOrderMsg: (no, total) => `مرحباً لطفي، أكدت طلباً من الموقع برقم ${no} بقيمة ${total} ج.م. أريد متابعة حالة الطلب.`,
  },
  en: {
    dir: "ltr",
    topL: "Damanhour — Egypt", topC: "Delivery to all governorates", topR: "Cash on delivery available",
    mastL: "Women's Shoes & Bags", mastR: "The Season Issue — New Collection",
    navShop: "Collection", navCats: "Index", navLook: "Lookbook", navStory: "Our Story", navIg: "Instagram",
    heroKicker: "Maison Lotfy — Damanhour", heroA: "Classic elegance,", heroB: "an unforgettable presence",
    sub: "Women's bags and shoes, hand-picked in the heart of Damanhour and delivered to your door anywhere in Egypt. Order directly on the site in one minute — instant confirmation with an order number, no waiting for DM replies.",
    shopNow: "Browse the collection", heroCta2: "The lookbook",
    stats: [["93K", "Instagram followers"], ["27", "Governorates served"], ["100%", "Cash on delivery"]],
    heroCapK: "Piece of the issue", issue: "N° 01 — New Season", vert: "LOTFY — DAMANHOUR — EGYPT",
    strip: ["Bags", "Shoes", "Boots", "Sneakers", "Delivery across Egypt", "@lotfybags"],
    catsNo: "N° 01", cats: "The", catsEm: "Index", catsSub: "Four departments, one unchanging taste. Choose yours and begin.",
    catMeta: { bags: "Classic & evening", shoes: "Heels & flats", boots: "Leather & suede", sneakers: "Everyday comfort" },
    lookNo: "N° 02", look: "The", lookEm: "Lookbook", lookSub: "Selected plates from the current issue — swipe to browse.",
    lookHint: "Swipe →", plate: "Plate",
    shopNo: "N° 03", shop: "The Complete", shopEm: "Collection",
    shopSub: "Sixteen hand-picked pieces — prices in EGP including VAT; delivery is calculated by governorate at checkout.",
    all: "All", bags: "Bags", shoes: "Shoes", boots: "Boots", sneakers: "Sneakers",
    search: "Search for a piece…", sort: "Sort", featured: "Featured", low: "Price: low to high", high: "Price: high to low", name: "Name",
    add: "Add to cart", buyNow: "Buy now", quick: "Quick view", details: "Full details", egp: "EGP", items: "items",
    best: "Best seller", new: "New", evening: "Evening", one: "One size",
    color: "Color", size: "Size", qty: "Quantity", back: "Back to collection", related: "From the same issue",
    desc: "An original Lotfy piece with a quality finish made for every day and your special occasions. Choose your color and size, then order directly on the site — cash on delivery, InstaPay, or card.",
    storyNo: "N° 04", storyH: "From Damanhour… to every home in Egypt",
    quote: "“The right bag completes the outfit; the right shoes complete the day.”",
    storyP: "Lotfy began in Damanhour with a love of detail: a marble counter, a collection chosen piece by piece, and a classic taste that never chases passing trends. Today we deliver across Egypt with the same care — and the same taste.",
    steps: [["01", "Pick your piece", "Browse the collection and choose color & size."], ["02", "Check out", "Delivery details and payment on one page."], ["03", "Receive & pay", "Instant order-number confirmation; pay on delivery."]],
    perks: [["Delivery across Egypt", "From Damanhour to your door in any governorate, with the fee shown before you confirm."],
      ["Pay your way", "Cash on delivery, InstaPay, or bank card — your choice at checkout."],
      ["Confirmed order number", "Every order gets a number and instant on-screen confirmation. No DM waiting."],
      ["Damanhour stores", "Visit us in Damanhour to try pieces in person, or order online."]],
    igNo: "N° 05", igH: "From Lotfy on", igEm: "Instagram", igSub: "93K followers see every new drop first",
    cart: "Shopping cart", wish: "Wishlist", emptyCart: "Your cart is empty", emptyWish: "Nothing in your wishlist yet",
    emptySub: "Browse the collection and add what you love.", continue: "Continue shopping",
    subtotal: "Subtotal", delivery: "Delivery", total: "Total",
    deliveryAtCo: "Calculated by governorate at checkout",
    freeShip: (n) => `Add ${n} EGP for free delivery`, freeShipDone: "Congratulations — delivery is free",
    goCheckout: "Proceed to checkout →", helpWa: "Need help? Chat on WhatsApp",
    added: "Added to cart", wished: "Added to wishlist", unwished: "Removed from wishlist",
    viewCart: "View cart", noResults: "No matching results", reset: "Reset filters",
    remove: "Remove", moveCart: "To cart",
    footerP: "Maison Lotfy — women's shoes & bags, Damanhour, delivered anywhere in Egypt.",
    demo: "Demo store concept — prices are illustrative and no real payment is processed.",
    contact: "Contact", orderNow: "Checkout", chat: "WhatsApp",
    coNo: "Checkout", coH: "Complete your order", coSub: "One page: your details, delivery, and payment — then instant confirmation with an order number.",
    coSteps: ["Cart", "Details & payment", "Confirmation"],
    coBack: "← Continue shopping",
    sContact: "Contact details", sContactSub: "Order confirmation and delivery updates go here",
    email: "Email address", phone: "Mobile number", altPhone: "Alternative number", optional: "(optional)",
    sAddr: "Delivery address", sAddrSub: "Where should we deliver your order?",
    name: "Full name", gov: "Governorate", govPh: "Choose governorate",
    city: "City / district", area: "Area / neighbourhood", street: "Street & building number",
    building: "Building / floor / flat", landmark: "Nearby landmark",
    cityPh: "e.g. Damanhour", areaPh: "e.g. El Gomhoria St. area", streetPh: "e.g. Abdel Salam El Shazly St., No. 12",
    buildingPh: "e.g. Building 4, floor 3, flat 9", landmarkPh: "e.g. Opposite El Nour Pharmacy",
    pinH: "Pin your location on the map", pinSub: "Tap the map to drop the pin at your delivery spot — it helps the courier reach you faster.",
    pinHere: "Delivery location", useLoc: "Use my current location", locOk: "Location pinned", locFail: "Could not get location — drop the pin manually",
    locNote: "Note for the courier", locNotePh: "e.g. Call before arriving, hand over at the gate…",
    sShip: "Delivery method", sShipSub: "Choose how fast you want it",
    shipStd: "Standard delivery", shipStdSub: "2 to 4 working days",
    shipExp: "Express delivery", shipExpSub: "1 to 2 working days — priority preparation",
    free: "Free",
    sPay: "Payment method", sPaySub: "All methods are secure — pick what suits you",
    cod: "Cash on delivery", codSub: "Pay in cash or by card when the courier hands you your order.",
    instapay: "InstaPay", instapaySub: "Transfer the order total instantly from your bank app or wallet.",
    card: "Bank card", cardSub: "Visa / Mastercard / Meeza — instant online payment.",
    instaHow: "Transfer the total to Lotfy's InstaPay account on 01040005054, then enter the number you sent from so we can match the transfer to your order.",
    instaFrom: "Mobile number you sent from",
    cardNum: "Card number", cardName: "Name on card", cardExp: "Expiry date", cardCvv: "CVV",
    cardDemo: "Demo only: no real amount will be charged. Try any 16-digit card number.",
    gift: "Luxury gift wrapping", giftSub: "The elegant Lotfy box with a gift card — no price invoice inside.",
    notes: "Order notes", notesPh: "Any special request about sizing, wrapping, or delivery timing…",
    summary: "Order summary", promoPh: "Promo code", promoApply: "Apply",
    promoHint: "Try LOTFY10 for 10% off",
    promoOk: "Discount applied", promoBad: "Invalid code",
    discount: "Discount", giftFee: "Gift wrapping", vatNote: "Prices include VAT",
    eta: "Estimated arrival", place: "Place order", placing: "Confirming your order…",
    secure: "Your order is confirmed instantly with an order number. Your details are used only to deliver it.",
    errEmail: "Enter a valid email address", errPhone: "Enter a valid Egyptian mobile starting with 01",
    errName: "Enter your full name", errGov: "Choose your governorate", errCity: "Enter your city or district",
    errArea: "Enter your area or neighbourhood", errStreet: "Enter your street and building number",
    errBuilding: "Enter building, floor, and flat",
    errInsta: "Enter the mobile number you sent from (01xxxxxxxxx)",
    errCardNum: "Enter a valid 16-digit card number", errCardName: "Enter the name exactly as on the card",
    errCardExp: "Enter a valid expiry MM/YY", errCardCvv: "Enter the 3-digit CVV",
    confH: "Your order is confirmed", confP: "Thank you for trusting Lotfy. We have received your order and will start preparing it right away — a confirmation is on its way to your email and mobile, and our team will contact you before shipping.",
    orderNo: "Your order number", confEta: "Estimated arrival",
    confItems: "Order items", confAddr: "Delivery address", confPay: "Payment & delivery",
    rName: "Name", rPhone: "Mobile", rEmail: "Email", rAddr: "Address", rShip: "Delivery", rPay: "Payment", rTotal: "Total due",
    confNext: [["01", "Preparation", "We prepare and carefully pack your pieces in Damanhour."],
      ["02", "Shipping", "Your order leaves with the courier; you get a tracking message."],
      ["03", "Delivery", "Receive your order — and pay on delivery if you chose that."]],
    confShop: "Continue shopping", confWa: "Send order copy on WhatsApp",
    waOrderMsg: (no, total) => `Hello Lotfy, I placed order ${no} on the website for ${total} EGP. I would like to follow up on its status.`,
  },
};

const fmt = (n) => n.toLocaleString("en-US");
const egPhone = (v) => /^01[0125][0-9]{8}$/.test(String(v).replace(/[\s-]/g, ""));

export default function Home() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [view, setView] = useState("shop"); // shop | checkout | confirmed
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);
  const [drawer, setDrawer] = useState(null);
  const [quick, setQuick] = useState(null);
  const [detail, setDetail] = useState(null);
  const [sel, setSel] = useState({});
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null);
  const [promo, setPromo] = useState("");
  const [promoState, setPromoState] = useState(null); // ok | bad
  const [pin, setPin] = useState({ x: 50, y: 46, coords: null, set: false });
  const [form, setForm] = useState({
    email: "", phone: "", altPhone: "", name: "", gov: "", city: "", area: "",
    street: "", building: "", landmark: "", locNote: "", notes: "",
    ship: "std", pay: "cod", instaFrom: "", cardNum: "", cardName: "", cardExp: "", cardCvv: "",
    gift: false,
  });
  const [errors, setErrors] = useState({});
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem("lotfy-cart") || "[]");
      const w = JSON.parse(localStorage.getItem("lotfy-wish") || "[]");
      if (Array.isArray(c)) setCart(c);
      if (Array.isArray(w)) setWish(w);
    } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem("lotfy-cart", JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { try { localStorage.setItem("lotfy-wish", JSON.stringify(wish)); } catch {} }, [wish]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setQuick(null); setDetail(null); setDrawer(null); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer || quick || detail ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer, quick, detail]);

  const showToast = (msg, action) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, action });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };

  const pick = (p) => sel[p.id] || { color: p.colors[0], size: p.sizes[0] };
  const setPick = (p, patch) => setSel((s) => ({ ...s, [p.id]: { ...pick(p), ...patch } }));
  const setF = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));
  };

  const add = (p, amount = 1, silent = false) => {
    const { color, size } = pick(p);
    const key = `${p.id}|${color}|${size}`;
    setCart((c) => {
      const f = c.find((x) => x.key === key);
      if (f) return c.map((x) => (x.key === key ? { ...x, qty: Math.min(9, x.qty + amount) } : x));
      return [...c, { key, id: p.id, qty: amount, color, size }];
    });
    if (!silent) showToast(`${lang === "ar" ? p.ar : p.en} — ${t.added}`, "cart");
  };
  const buyNow = (p, amount = 1) => {
    add(p, amount, true);
    setQuick(null); setDetail(null); setDrawer(null);
    setView("checkout");
    window.scrollTo({ top: 0 });
  };
  const toggleWish = (p) => {
    if (wish.includes(p.id)) { setWish(wish.filter((x) => x !== p.id)); showToast(t.unwished); }
    else { setWish([...wish, p.id]); showToast(t.wished); }
  };
  const setLineQty = (key, d) =>
    setCart((c) => c.map((x) => (x.key === key ? { ...x, qty: Math.max(1, Math.min(9, x.qty + d)) } : x)));

  const cartLines = cart.map((c) => ({ ...c, p: P.find((x) => x.id === c.id) })).filter((c) => c.p);
  const subtotal = cartLines.reduce((s, c) => s + c.p.price * c.qty, 0);
  const cartCount = cartLines.reduce((s, c) => s + c.qty, 0);
  const discount = promoState === "ok" ? Math.round(subtotal * 0.1) : 0;
  const govRow = GOVS.find((g) => g[1] === form.gov);
  const baseShip = govRow ? govRow[2] : 0;
  const shipping = !govRow ? null
    : (subtotal - discount >= FREE_SHIP_AT && form.ship === "std" ? 0
      : baseShip + (form.ship === "exp" ? EXPRESS_FEE : 0));
  const giftFee = form.gift ? GIFT_FEE : 0;
  const grand = subtotal - discount + (shipping || 0) + giftFee;

  const etaText = (ship = form.ship) => {
    const [a, b] = ship === "exp" ? [1, 2] : [2, 4];
    const f = (d) => new Date(Date.now() + d * 864e5).toLocaleDateString(
      lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    return `${f(a)} — ${f(b)}`;
  };

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = P.filter((p) =>
      (cat === "all" || p.cat === cat) &&
      (!needle || p.ar.includes(needle) || p.en.toLowerCase().includes(needle) || t[p.cat].toLowerCase().includes(needle)));
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "name") out = [...out].sort((a, b) => (lang === "ar" ? a.ar : a.en).localeCompare(lang === "ar" ? b.ar : b.en));
    return out;
  }, [cat, q, sort, lang, t]);

  const goCat = (c) => {
    setCat(c); setView("shop");
    setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 30);
  };
  const goCheckout = () => {
    if (!cartLines.length) return;
    setDrawer(null); setView("checkout");
    window.scrollTo({ top: 0 });
  };

  const applyPromo = () => {
    setPromoState(promo.trim().toUpperCase() === "LOTFY10" ? "ok" : "bad");
  };

  const validate = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = t.errEmail;
    if (!egPhone(form.phone)) e.phone = t.errPhone;
    if (form.altPhone.trim() && !egPhone(form.altPhone)) e.altPhone = t.errPhone;
    if (form.name.trim().length < 3) e.name = t.errName;
    if (!form.gov) e.gov = t.errGov;
    if (form.city.trim().length < 2) e.city = t.errCity;
    if (form.area.trim().length < 2) e.area = t.errArea;
    if (form.street.trim().length < 6) e.street = t.errStreet;
    if (form.building.trim().length < 2) e.building = t.errBuilding;
    if (form.pay === "instapay" && !egPhone(form.instaFrom)) e.instaFrom = t.errInsta;
    if (form.pay === "card") {
      if (form.cardNum.replace(/\s/g, "").length !== 16) e.cardNum = t.errCardNum;
      if (form.cardName.trim().length < 3) e.cardName = t.errCardName;
      const m = form.cardExp.match(/^(\d{2})\/(\d{2})$/);
      const now = new Date();
      if (!m || +m[1] < 1 || +m[1] > 12 ||
        new Date(2000 + +m[2], +m[1], 0) < now) e.cardExp = t.errCardExp;
      if (!/^\d{3,4}$/.test(form.cardCvv)) e.cardCvv = t.errCardCvv;
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      setTimeout(() => document.querySelector(`[data-field="${first}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" }), 30);
    }
    return !first;
  };

  const placeOrder = () => {
    if (!cartLines.length || placing) return;
    if (!validate()) return;
    setPlacing(true);
    setTimeout(() => {
      const no = `LOT-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrder({
        no, lines: cartLines, subtotal, discount, shipping, giftFee, grand,
        form: { ...form }, govLabel: lang === "ar" ? govRow[0] : govRow[1],
        eta: etaText(), pin: pin.set ? { ...pin } : null,
      });
      setCart([]); setPromo(""); setPromoState(null);
      setPlacing(false); setView("confirmed");
      window.scrollTo({ top: 0 });
    }, 1300);
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) { showToast(t.locFail); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPin({ x: 50, y: 46, set: true,
          coords: `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}` });
        showToast(t.locOk);
      },
      () => showToast(t.locFail),
      { timeout: 8000 });
  };
  const dropPin = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.min(94, Math.max(10, ((e.clientY - r.top) / r.height) * 100));
    setPin({ x, y, set: true, coords: null });
  };

  const sizeLabel = (z) => (z === "one" ? t.one : z);
  const colorLabel = (c) => (lang === "ar" ? COL[c][0] : c[0].toUpperCase() + c.slice(1));
  const pname = (p) => (lang === "ar" ? p.ar : p.en);
  const payLabel = (v) => (v === "cod" ? t.cod : v === "instapay" ? t.instapay : t.card);

  const options = (p) => (
    <>
      <div className="opt-label">{t.color}: <b>{colorLabel(pick(p).color)}</b></div>
      <div className="opts">
        {p.colors.map((c) => (
          <button key={c} aria-label={colorLabel(c)} title={colorLabel(c)}
            className={"swatch" + (pick(p).color === c ? " on" : "")}
            style={{ background: COL[c][1] }} onClick={() => setPick(p, { color: c })} />
        ))}
      </div>
      <div className="opt-label">{t.size}</div>
      <div className="opts">
        {p.sizes.map((z) => (
          <button key={z} className={"opt" + (pick(p).size === z ? " on" : "")}
            onClick={() => setPick(p, { size: z })}>{sizeLabel(z)}</button>
        ))}
      </div>
    </>
  );

  const priceRow = (p) => (
    <div className="price">{fmt(p.price)} <small>{t.egp}</small>
      {p.old && <s>{fmt(p.old)}</s>}
      {p.old && <span className="off">−{Math.round((1 - p.price / p.old) * 100)}%</span>}
    </div>
  );

  const card = (p, i) => (
    <article className="card" key={p.id} style={{ animationDelay: `${(i % 8) * 55}ms` }}>
      <div className="card-img">
        <img src={p.img} alt={pname(p)} loading="lazy" onClick={() => { setDetail(p); setQty(1); }} />
        {p.tag && <span className="tag">{t[p.tag]}</span>}
        <button className={"heart" + (wish.includes(p.id) ? " on" : "")} aria-label={t.wish} onClick={() => toggleWish(p)}>♥</button>
        <button className="quickbtn" onClick={() => setQuick(p)}>{t.quick}</button>
      </div>
      <div className="card-body">
        <div className="card-top"><span className="cat">{t[p.cat]}</span>
          <span className="card-no">N° {String(p.id).padStart(2, "0")}</span></div>
        <h3 onClick={() => { setDetail(p); setQty(1); }}>{pname(p)}</h3>
        <div className="dots">{p.colors.map((c) => <i key={c} style={{ background: COL[c][1] }} />)}</div>
        {priceRow(p)}
        <button className="add" onClick={() => add(p)}>{t.add}</button>
      </div>
    </article>
  );

  const secHead = (no, a, em, sub, extra) => (
    <>
      <div className="sec-rule" />
      <div className="sec-head">
        <span className="sec-no">{no}</span>
        <div><h2>{a} <em>{em}</em></h2>{sub && <p>{sub}</p>}</div>
        {extra || <span />}
      </div>
    </>
  );

  const field = (k, label, props = {}, req = true) => (
    <label className="fieldwrap" data-field={k}>
      <span>{label} {req ? <i>*</i> : <em>{t.optional}</em>}</span>
      <input className={"field" + (errors[k] ? " bad" : "")} value={form[k]}
        onChange={(e) => setF(k, e.target.value)} {...props} />
      {errors[k] && <small className="err">{errors[k]}</small>}
    </label>
  );

  const header = (
    <>
      <div className="topbar"><span>{t.topL}</span><span><b>✦</b> {t.topC} <b>✦</b></span><span>{t.topR}</span></div>
      <header className="masthead">
        <div className="mast-row">
          <div className="mast-meta">{t.mastL}<br />{lang === "ar" ? "منذ دمنهور إلى كل مصر" : "Damanhour to all Egypt"}</div>
          <div className="logo" onClick={() => { setView("shop"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            L O T F Y<span>.</span>
          </div>
          <div className="mast-meta end">{t.mastR}<br /><span dir="ltr">@lotfybags — 93K</span></div>
        </div>
        <div className="navrow">
          <nav className="nav">
            <a href="#cats" onClick={() => setView("shop")}>{t.navCats}</a>
            <a href="#look" onClick={() => setView("shop")}>{t.navLook}</a>
            <a href="#shop" onClick={() => setView("shop")}>{t.navShop}</a>
            <a href="#story" onClick={() => setView("shop")}>{t.navStory}</a>
            <a href="#ig" onClick={() => setView("shop")}>{t.navIg}</a>
          </nav>
          <div className="actions">
            <button className="txtbtn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
            <button className="iconbtn" aria-label={t.wish} onClick={() => setDrawer("wish")}>
              ♥{wish.length > 0 && <b className="count">{wish.length}</b>}
            </button>
            <button className="iconbtn" aria-label={t.cart} onClick={() => setDrawer("cart")}>
              🛍{cartCount > 0 && <b className="count">{cartCount}</b>}
            </button>
          </div>
        </div>
      </header>
    </>
  );

  const homeView = (
    <>
      <section className="hero">
        <div className="hero-panel">
          <div className="hero-kicker">{t.heroKicker}</div>
          <h1>{t.heroA}<br /><em>{t.heroB}</em></h1>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-cta">
            <a className="btn-solid" href="#shop">{t.shopNow}</a>
            <a className="btn-line light" href="#look">{t.heroCta2}</a>
          </div>
          <div className="hero-stats">
            {t.stats.map(([n, s]) => <div key={s}><b>{n}</b><span>{s}</span></div>)}
          </div>
        </div>
        <div className="hero-media">
          <img src="/products/p2.jpg" alt={pname(P[1])} />
          <span className="issue">{t.issue}</span>
          <span className="vert">{t.vert}</span>
          <div className="hero-cap">
            <small>{t.heroCapK}</small>
            <b>{pname(P[1])}</b><br />
            <span className="cap-price">{fmt(P[1].price)} {t.egp}</span>
          </div>
        </div>
      </section>

      <div className="rule-strip" aria-hidden="true">
        {t.strip.map((s, i) => <span key={s}>{i > 0 && <i>✦&nbsp;&nbsp;</i>}{s}</span>)}
      </div>

      <section className="section" id="cats">
        {secHead(t.catsNo, t.cats, t.catsEm, t.catsSub)}
        <div className="index-list">
          {[["bags", "/products/p1.jpg"], ["shoes", "/products/p6.jpg"],
            ["boots", "/products/p10.jpg"], ["sneakers", "/products/p13.jpg"]].map(([c, img], i) => (
            <button key={c} className="index-row" onClick={() => goCat(c)}>
              <span className="idx-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="idx-name">{t[c]}</span>
              <span className="idx-meta">{t.catMeta[c]}<br />{P.filter((p) => p.cat === c).length} {t.items}</span>
              <img className="idx-thumb" src={img} alt={t[c]} loading="lazy" />
              <span className="idx-arrow">{lang === "ar" ? "←" : "→"}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="lookbook" id="look">
        {secHead(t.lookNo, t.look, t.lookEm, t.lookSub, <span className="look-hint">{t.lookHint}</span>)}
        <div className="look-track">
          {[P[0], P[9], P[2], P[5], P[1], P[10], P[7], P[15]].map((p, i) => (
            <article className="plate" key={p.id} onClick={() => { setDetail(p); setQty(1); }}>
              <div className="plate-img">
                <img src={p.img} alt={pname(p)} loading="lazy" />
                <span className="plate-no">{t.plate} {String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="plate-cap">
                <div><b>{pname(p)}</b><small>{t[p.cat]}{p.tag ? ` — ${t[p.tag]}` : ""}</small></div>
                <span>{fmt(p.price)} {t.egp}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shop" id="shop">
        {secHead(t.shopNo, t.shop, t.shopEm, t.shopSub)}
        <div className="toolbar">
          <div className="tabs">
            {["all", "bags", "shoes", "boots", "sneakers"].map((c) => (
              <button key={c} className={"tab" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>
                {t[c]}{c !== "all" && <small> {P.filter((p) => p.cat === c).length}</small>}
              </button>
            ))}
          </div>
          <div className="tools">
            <input className="search" placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
            <label className="sortwrap">{t.sort}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{t.featured}</option>
                <option value="low">{t.low}</option>
                <option value="high">{t.high}</option>
                <option value="name">{t.name}</option>
              </select>
            </label>
          </div>
        </div>
        <p className="result-count">{list.length} {t.items} — LOTFY</p>
        {list.length === 0 ? (
          <div className="empty">
            <div className="empty-ico">✦</div><h3>{t.noResults}</h3>
            <button className="btn-solid" onClick={() => { setQ(""); setCat("all"); }}>{t.reset}</button>
          </div>
        ) : (
          <div className="grid" key={cat + sort + q}>{list.map(card)}</div>
        )}
      </section>

      <section className="story" id="story">
        <figure className="story-media">
          <img src="/products/p8.jpg" alt="Lotfy" loading="lazy" />
          <figcaption>Lotfy — Damanhour</figcaption>
        </figure>
        <div className="story-copy">
          <span className="sec-no">{t.storyNo}</span>
          <h2>{t.storyH}</h2>
          <blockquote className="quote">{t.quote}</blockquote>
          <p>{t.storyP}</p>
          <div className="steps">
            {t.steps.map(([n, h, p]) => (
              <div className="step" key={n}><b>{n}</b><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="perks">
          {t.perks.map(([h, p], i) => (
            <div className="perk" key={h}>
              <span className="p-no">N° {String(i + 1).padStart(2, "0")}</span>
              <h3>{h}</h3><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="ig" style={{ paddingTop: 0 }}>
        {secHead(t.igNo, t.igH, t.igEm,
          <>{t.igSub} — <a href={IG} target="_blank" rel="noreferrer" dir="ltr">@lotfybags</a></>)}
        <div className="iggrid">
          {P.slice(0, 8).map((p) => (
            <a key={p.id} href={IG} target="_blank" rel="noreferrer" aria-label="@lotfybags">
              <img src={p.img} alt="" loading="lazy" /><span>@LOTFYBAGS</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );

  const stepsBar = (active) => (
    <div className="steps-bar">
      {t.coSteps.map((s, i) => (
        <div key={s} data-n={i + 1}
          className={"stepdot" + (i === active ? " on" : i < active ? " done" : "")}>{s}</div>
      ))}
    </div>
  );

  const checkoutView = cartLines.length === 0 ? (
    <main className="co-wrap">
      <div className="empty">
        <div className="empty-ico">✦</div><h3>{t.emptyCart}</h3><p>{t.emptySub}</p>
        <button className="btn-solid" onClick={() => setView("shop")}>{t.continue}</button>
      </div>
    </main>
  ) : (
    <main className="co-wrap">
      <button className="co-back" onClick={() => setView("shop")}>{t.coBack}</button>
      <div className="co-head">
        <span className="sec-no">{t.coNo}</span>
        <h1>{t.coH}</h1>
        <p>{t.coSub}</p>
      </div>
      {stepsBar(1)}
      <div className="co-grid">
        <div>
          {/* 1 — contact */}
          <section className="co-card">
            <div className="co-card-h"><span className="n">1</span>
              <div><h2>{t.sContact}</h2><small>{t.sContactSub}</small></div></div>
            <div className="co-body fgrid">
              {field("email", t.email, { type: "email", dir: "ltr", placeholder: "name@example.com", autoComplete: "email" })}
              {field("phone", t.phone, { inputMode: "tel", dir: "ltr", placeholder: "01xxxxxxxxx", autoComplete: "tel" })}
              {field("altPhone", t.altPhone, { inputMode: "tel", dir: "ltr", placeholder: "01xxxxxxxxx" }, false)}
            </div>
          </section>

          {/* 2 — address */}
          <section className="co-card">
            <div className="co-card-h"><span className="n">2</span>
              <div><h2>{t.sAddr}</h2><small>{t.sAddrSub}</small></div></div>
            <div className="co-body">
              <div className="fgrid">
                <div className="full">{field("name", t.name, { autoComplete: "name" })}</div>
                <label className="fieldwrap" data-field="gov">
                  <span>{t.gov} <i>*</i></span>
                  <select className={"field" + (errors.gov ? " bad" : "")} value={form.gov}
                    onChange={(e) => setF("gov", e.target.value)}>
                    <option value="">{t.govPh}</option>
                    {GOVS.map(([ar, en, fee]) => (
                      <option key={en} value={en}>{lang === "ar" ? ar : en} — {t.delivery} {fee} {t.egp}</option>
                    ))}
                  </select>
                  {errors.gov && <small className="err">{errors.gov}</small>}
                </label>
                {field("city", t.city, { placeholder: t.cityPh })}
                {field("area", t.area, { placeholder: t.areaPh })}
                {field("street", t.street, { placeholder: t.streetPh })}
                {field("building", t.building, { placeholder: t.buildingPh })}
                {field("landmark", t.landmark, { placeholder: t.landmarkPh }, false)}
              </div>

              <div className="opt-label" style={{ marginTop: 26 }}>{t.pinH}</div>
              <p className="hint" style={{ marginBottom: 12 }}>{t.pinSub}</p>
              <div className="mapbox" onClick={dropPin} role="button" tabIndex={0}
                aria-label={t.pinH}
                onKeyDown={(e) => { if (e.key === "Enter") setPin({ x: 50, y: 46, set: true, coords: null }); }}>
                <span className="mappin" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>📍</span>
                <span className="map-label">
                  {pin.set ? `📍 ${t.pinHere}${pin.coords ? ` — ${pin.coords}` : ""}`
                    : (form.city || form.area || t.pinH)}
                </span>
              </div>
              <div className="map-actions">
                <button type="button" className="mini" onClick={useMyLocation}>◎ {t.useLoc}</button>
                {pin.coords && <span className="coords" dir="ltr">{pin.coords}</span>}
              </div>
              <div style={{ marginTop: 18 }}>
                {field("locNote", t.locNote, { placeholder: t.locNotePh }, false)}
              </div>
            </div>
          </section>

          {/* 3 — shipping */}
          <section className="co-card">
            <div className="co-card-h"><span className="n">3</span>
              <div><h2>{t.sShip}</h2><small>{t.sShipSub}</small></div></div>
            <div className="co-body ship-opts">
              <label className={"payopt" + (form.ship === "std" ? " on" : "")}>
                <input type="radio" name="ship" checked={form.ship === "std"} onChange={() => setF("ship", "std")} />
                <span><b>🚚 {t.shipStd}</b><small>{t.shipStdSub} — {etaText("std")}</small></span>
                <span className="fee">{!govRow ? "—"
                  : subtotal - discount >= FREE_SHIP_AT ? t.free : `${fmt(baseShip)} ${t.egp}`}</span>
              </label>
              <label className={"payopt" + (form.ship === "exp" ? " on" : "")}>
                <input type="radio" name="ship" checked={form.ship === "exp"} onChange={() => setF("ship", "exp")} />
                <span><b>⚡ {t.shipExp}</b><small>{t.shipExpSub} — {etaText("exp")}</small></span>
                <span className="fee">{!govRow ? "—" : `${fmt(baseShip + EXPRESS_FEE)} ${t.egp}`}</span>
              </label>
              <label className="checkline">
                <input type="checkbox" checked={form.gift} onChange={(e) => setF("gift", e.target.checked)} />
                <span><b>🎁 {t.gift} — {GIFT_FEE} {t.egp}</b><small>{t.giftSub}</small></span>
              </label>
            </div>
          </section>

          {/* 4 — payment */}
          <section className="co-card">
            <div className="co-card-h"><span className="n">4</span>
              <div><h2>{t.sPay}</h2><small>{t.sPaySub}</small></div></div>
            <div className="co-body pay-opts">
              <label className={"payopt" + (form.pay === "cod" ? " on" : "")}>
                <input type="radio" name="pay" checked={form.pay === "cod"} onChange={() => setF("pay", "cod")} />
                <span><b>💵 {t.cod}</b><small>{t.codSub}</small></span>
              </label>

              <label className={"payopt" + (form.pay === "instapay" ? " on" : "")}>
                <input type="radio" name="pay" checked={form.pay === "instapay"} onChange={() => setF("pay", "instapay")} />
                <span><b>📱 {t.instapay}</b><small>{t.instapaySub}</small></span>
              </label>
              {form.pay === "instapay" && (
                <div className="pay-detail">
                  <p>{t.instaHow} <b>{fmt(grand)} {t.egp}</b></p>
                  {field("instaFrom", t.instaFrom, { inputMode: "tel", dir: "ltr", placeholder: "01xxxxxxxxx" })}
                </div>
              )}

              <label className={"payopt" + (form.pay === "card" ? " on" : "")}>
                <input type="radio" name="pay" checked={form.pay === "card"} onChange={() => setF("pay", "card")} />
                <span><b>💳 {t.card}</b><small>{t.cardSub}</small></span>
              </label>
              {form.pay === "card" && (
                <div className="pay-detail">
                  <p>{t.cardDemo}</p>
                  <div className="fgrid">
                    <div className="full">
                      {field("cardNum", t.cardNum, {
                        inputMode: "numeric", dir: "ltr", placeholder: "1234 5678 9012 3456", autoComplete: "cc-number",
                        onChange: (e) => setF("cardNum",
                          e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ")),
                      })}
                    </div>
                    {field("cardName", t.cardName, { dir: "ltr", autoComplete: "cc-name" })}
                    <div className="fgrid" style={{ gap: 12 }}>
                      {field("cardExp", t.cardExp, {
                        inputMode: "numeric", dir: "ltr", placeholder: "MM/YY", autoComplete: "cc-exp",
                        onChange: (e) => {
                          let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                          if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                          setF("cardExp", v);
                        },
                      })}
                      {field("cardCvv", t.cardCvv, {
                        inputMode: "numeric", dir: "ltr", placeholder: "123", autoComplete: "cc-csc",
                        onChange: (e) => setF("cardCvv", e.target.value.replace(/\D/g, "").slice(0, 4)),
                      })}
                    </div>
                  </div>
                </div>
              )}

              <label className="fieldwrap" style={{ marginTop: 6 }}>
                <span>{t.notes} <em>{t.optional}</em></span>
                <textarea className="field" rows="2" placeholder={t.notesPh} value={form.notes}
                  onChange={(e) => setF("notes", e.target.value)} />
              </label>
            </div>
          </section>
        </div>

        {/* summary */}
        <aside className="summary">
          <div className="summary-h"><h2>{t.summary}</h2><span>{cartCount} {t.items}</span></div>
          <div className="sum-lines">
            {cartLines.map((c) => (
              <div className="sum-line" key={c.key}>
                <img src={c.p.img} alt="" />
                <div className="sb">
                  <b>{pname(c.p)}</b>
                  <span>{colorLabel(c.color)} / {sizeLabel(c.size)}</span>
                  <div className="qty">
                    <button onClick={() => setLineQty(c.key, -1)} aria-label="−">−</button>
                    <b style={{ fontFamily: "inherit" }}>{c.qty}</b>
                    <button onClick={() => setLineQty(c.key, 1)} aria-label="+">+</button>
                    <button onClick={() => setCart(cart.filter((x) => x.key !== c.key))}
                      aria-label={t.remove} style={{ border: 0, color: "#F0A3A3" }}>✕</button>
                  </div>
                </div>
                <span className="sum-price">{fmt(c.p.price * c.qty)} {t.egp}</span>
              </div>
            ))}
          </div>
          <div className="promo-row">
            <input placeholder={t.promoPh} value={promo} dir="ltr"
              onChange={(e) => { setPromo(e.target.value); setPromoState(null); }}
              onKeyDown={(e) => { if (e.key === "Enter") applyPromo(); }} />
            <button onClick={applyPromo}>{t.promoApply}</button>
          </div>
          {promoState === "ok" && <p className="promo-msg ok">✓ {t.promoOk} — LOTFY10 (−10%)</p>}
          {promoState === "bad" && <p className="promo-msg bad">{t.promoBad}</p>}
          {!promoState && <p className="promo-msg" style={{ color: "#B9A888" }}>{t.promoHint}</p>}
          <div className="sum-rows">
            <div><span>{t.subtotal}</span><b>{fmt(subtotal)} {t.egp}</b></div>
            {discount > 0 && <div className="disc"><span>{t.discount} (LOTFY10)</span><b>−{fmt(discount)} {t.egp}</b></div>}
            <div><span>{t.delivery}{govRow ? ` — ${lang === "ar" ? govRow[0] : govRow[1]}` : ""}</span>
              <b>{shipping === null ? "—" : shipping === 0 ? t.free : `${fmt(shipping)} ${t.egp}`}</b></div>
            {giftFee > 0 && <div><span>{t.giftFee}</span><b>{fmt(giftFee)} {t.egp}</b></div>}
            <div className="grand"><span>{t.total}</span><b>{fmt(grand)} {t.egp}</b></div>
          </div>
          <p className="eta">🚚 {t.eta}: {etaText()}<br />{t.vatNote}</p>
          <button className="place-btn" onClick={placeOrder} disabled={placing}>
            {placing ? <><span className="spinner" />{t.placing}</> : `${t.place} — ${fmt(grand)} ${t.egp}`}
          </button>
          <p className="secure-note">🔒 {t.secure}</p>
          <a className="wa-secondary" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
            💬 {t.helpWa}
          </a>
        </aside>
      </div>
      {/* phone-only sticky place-order bar: summary sits below the whole form */}
      <div className="co-sticky">
        <span className="cs-total"><small>{t.total}</small><b>{fmt(grand)} {t.egp}</b></span>
        <button onClick={placeOrder} disabled={placing}>
          {placing ? <><span className="spinner" />{t.placing}</> : t.place}
        </button>
      </div>
    </main>
  );

  const confirmedView = order && (
    <main className="conf-wrap">
      <div className="conf-badge"><i>✓</i></div>
      <h1>{t.confH}</h1>
      <p>{t.confP}</p>
      <div className="conf-num" dir="ltr">{order.no}</div>
      <div className="conf-eta">{t.orderNo} · {t.confEta}: {order.eta}</div>
      {stepsBar(2)}
      <div className="conf-grid">
        <div className="conf-card">
          <h3>{t.confItems}</h3>
          {order.lines.map((c) => (
            <div className="row" key={c.key}>
              <span>{pname(c.p)}<br /><small>{colorLabel(c.color)} / {sizeLabel(c.size)} × {c.qty}</small></span>
              <b>{fmt(c.p.price * c.qty)} {t.egp}</b>
            </div>
          ))}
          <div className="row"><span>{t.subtotal}</span><b>{fmt(order.subtotal)} {t.egp}</b></div>
          {order.discount > 0 && <div className="row"><span>{t.discount}</span><b>−{fmt(order.discount)} {t.egp}</b></div>}
          <div className="row"><span>{t.delivery}</span>
            <b>{order.shipping === 0 ? t.free : `${fmt(order.shipping)} ${t.egp}`}</b></div>
          {order.giftFee > 0 && <div className="row"><span>{t.giftFee}</span><b>{fmt(order.giftFee)} {t.egp}</b></div>}
          <div className="row grand"><span>{t.rTotal}</span><b>{fmt(order.grand)} {t.egp}</b></div>
        </div>
        <div>
          <div className="conf-card" style={{ marginBottom: 22 }}>
            <h3>{t.confAddr}</h3>
            <div className="row"><span>{t.rName}</span><b>{order.form.name}</b></div>
            <div className="row"><span>{t.rPhone}</span><b dir="ltr">{order.form.phone}</b></div>
            <div className="row"><span>{t.rEmail}</span><b dir="ltr">{order.form.email}</b></div>
            <div className="row"><span>{t.rAddr}</span>
              <b>{order.govLabel} — {order.form.city}، {order.form.area}<br />
                {order.form.street}، {order.form.building}
                {order.form.landmark ? <><br />{order.form.landmark}</> : null}
                {order.pin?.coords ? <><br /><span dir="ltr">📍 {order.pin.coords}</span></> : null}
              </b></div>
          </div>
          <div className="conf-card">
            <h3>{t.confPay}</h3>
            <div className="row"><span>{t.rShip}</span>
              <b>{order.form.ship === "exp" ? t.shipExp : t.shipStd}</b></div>
            <div className="row"><span>{t.rPay}</span><b>{payLabel(order.form.pay)}</b></div>
            {order.form.pay === "card" && (
              <div className="row"><span>{t.cardNum}</span>
                <b dir="ltr">•••• {order.form.cardNum.replace(/\s/g, "").slice(-4)}</b></div>)}
            {order.form.pay === "instapay" && (
              <div className="row"><span>{t.instaFrom}</span><b dir="ltr">{order.form.instaFrom}</b></div>)}
            <div className="row grand"><span>{t.rTotal}</span><b>{fmt(order.grand)} {t.egp}</b></div>
          </div>
        </div>
      </div>
      <div className="conf-next">
        {t.confNext.map(([n, h, p]) => (
          <div key={n}><b>{n}</b><h3 style={{ marginBottom: 6 }}>{h}</h3><p>{p}</p></div>
        ))}
      </div>
      <div className="conf-cta">
        <button className="btn-solid" onClick={() => { setView("shop"); window.scrollTo({ top: 0 }); }}>
          {t.confShop}
        </button>
        <a className="btn-line" target="_blank" rel="noreferrer"
          href={`https://wa.me/${WA}?text=${encodeURIComponent(t.waOrderMsg(order.no, fmt(order.grand)))}`}>
          💬 {t.confWa}
        </a>
      </div>
    </main>
  );

  return (
    <div dir={t.dir} className="site">
      {header}
      {view === "shop" && homeView}
      {view === "checkout" && checkoutView}
      {view === "confirmed" && confirmedView}

      <footer>
        <div className="foot-word" aria-hidden="true">LOTFY</div>
        <div className="foot-grid">
          <div>
            <div className="logo light">L O T F Y<span>.</span></div>
            <p>{t.footerP}</p>
          </div>
          <div>
            <h4>{t.navCats}</h4>
            {["bags", "shoes", "boots", "sneakers"].map((c) => (
              <button key={c} className="foot-link" onClick={() => goCat(c)}>{t[c]}</button>
            ))}
          </div>
          <div>
            <h4>{t.contact}</h4>
            <a className="foot-link" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" dir="ltr">WhatsApp 01040005054</a>
            <a className="foot-link" href={IG} target="_blank" rel="noreferrer" dir="ltr">Instagram @lotfybags</a>
            <span className="foot-link">📍 {lang === "ar" ? "دمنهور، مصر" : "Damanhour, Egypt"}</span>
          </div>
        </div>
        <small>{t.demo}</small>
      </footer>

      {view === "shop" && (
        <div className="stickybar">
          {cartCount > 0 ? (
            <button className="sticky-main" onClick={goCheckout}>
              🛍 {cartCount} {t.items} • {fmt(subtotal)} {t.egp} — {t.orderNow}
            </button>
          ) : (
            <a className="sticky-main" href="#shop">{t.shopNow}</a>
          )}
          <a className="sticky-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 {t.chat}</a>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <span>{toast.msg}</span>
          {toast.action === "cart" && (
            <button onClick={() => { setToast(null); setDrawer("cart"); }}>{t.viewCart}</button>
          )}
        </div>
      )}

      {quick && (
        <div className="modal" onClick={() => setQuick(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <img src={quick.img} alt={pname(quick)} />
            <div className="modal-copy">
              <button className="close" aria-label="✕" onClick={() => setQuick(null)}>✕</button>
              <div className="cat">{t[quick.cat]}{quick.tag ? ` — ${t[quick.tag]}` : ""}</div>
              <h2>{pname(quick)}</h2>
              {priceRow(quick)}
              {options(quick)}
              <button className="btn-solid wide" style={{ marginTop: 22 }}
                onClick={() => { add(quick); setQuick(null); }}>{t.add}</button>
              <button className="btn-line wide" style={{ marginTop: 10 }}
                onClick={() => buyNow(quick)}>{t.buyNow}</button>
              <button className="wa-secondary" style={{ width: "100%" }}
                onClick={() => { setQuick(null); setDetail(quick); setQty(1); }}>{t.details}</button>
            </div>
          </div>
        </div>
      )}

      {detail && (
        <div className="detail" role="dialog" aria-modal="true">
          <div className="detail-inner">
            <button className="back" onClick={() => setDetail(null)}>
              {lang === "ar" ? "→" : "←"} {t.back}
            </button>
            <div className="detail-grid">
              <div className="detail-img">
                <img src={detail.img} alt={pname(detail)} />
                {detail.tag && <span className="tag">{t[detail.tag]}</span>}
              </div>
              <div className="detail-copy">
                <div className="card-top"><span className="cat">{t[detail.cat]} — LOTFY</span>
                  <span className="card-no">N° {String(detail.id).padStart(2, "0")}</span></div>
                <h2>{pname(detail)}</h2>
                {priceRow(detail)}
                <p className="desc">{t.desc}</p>
                {options(detail)}
                <div className="opt-label">{t.qty}</div>
                <div className="qty big">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <b>{qty}</b>
                  <button onClick={() => setQty(Math.min(9, qty + 1))}>+</button>
                </div>
                <div className="detail-cta">
                  <button className="btn-solid" onClick={() => add(detail, qty)}>
                    {t.add} — {fmt(detail.price * qty)} {t.egp}
                  </button>
                  <button className="btn-line" onClick={() => buyNow(detail, qty)}>{t.buyNow}</button>
                  <button className={"heart big-heart" + (wish.includes(detail.id) ? " on" : "")}
                    aria-label={t.wish} onClick={() => toggleWish(detail)}>♥</button>
                </div>
                <ul className="detail-perks">
                  <li><b>✦</b> {lang === "ar" ? "توصيل لكل محافظات مصر — التكلفة تظهر عند إتمام الطلب" : "Delivery to all governorates — fee shown at checkout"}</li>
                  <li><b>✦</b> {t.cod} • {t.instapay} • {t.card}</li>
                  <li><b>✦</b> {lang === "ar" ? `توصيل مجاني للطلبات فوق ${fmt(FREE_SHIP_AT)} ${t.egp}` : `Free standard delivery over ${fmt(FREE_SHIP_AT)} ${t.egp}`}</li>
                  <li><b>✦</b> {lang === "ar" ? "متوفرة في فروع دمنهور" : "Available in our Damanhour stores"}</li>
                </ul>
              </div>
            </div>
            <h3 className="related-h serif">{t.related}</h3>
            <div className="grid">
              {P.filter((p) => p.cat === detail.cat && p.id !== detail.id)
                .concat(P.filter((p) => p.cat !== detail.cat)).slice(0, 4).map(card)}
            </div>
          </div>
        </div>
      )}

      {drawer && (
        <div className="drawer" onClick={() => setDrawer(null)}>
          <aside className="panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="panel-head">
              <h2>{drawer === "cart" ? t.cart : t.wish}</h2>
              <button className="close" aria-label="✕" onClick={() => setDrawer(null)}>✕</button>
            </div>

            {drawer === "wish" && (
              wish.length === 0 ? (
                <div className="empty"><div className="empty-ico">♥</div><h3>{t.emptyWish}</h3><p>{t.emptySub}</p>
                  <button className="btn-solid" onClick={() => setDrawer(null)}>{t.continue}</button></div>
              ) : P.filter((p) => wish.includes(p.id)).map((p) => (
                <div className="line" key={p.id}>
                  <img src={p.img} alt="" />
                  <div className="line-body">
                    <b>{pname(p)}</b>
                    <span>{fmt(p.price)} {t.egp}</span>
                    <div className="line-actions">
                      <button className="mini" onClick={() => add(p)}>{t.moveCart}</button>
                      <button className="mini danger" onClick={() => toggleWish(p)}>{t.remove}</button>
                    </div>
                  </div>
                </div>
              ))
            )}

            {drawer === "cart" && (
              cartLines.length === 0 ? (
                <div className="empty"><div className="empty-ico">✦</div><h3>{t.emptyCart}</h3><p>{t.emptySub}</p>
                  <button className="btn-solid" onClick={() => setDrawer(null)}>{t.continue}</button></div>
              ) : (
                <>
                  {cartLines.map((c) => (
                    <div className="line" key={c.key}>
                      <img src={c.p.img} alt="" />
                      <div className="line-body">
                        <b>{pname(c.p)}</b>
                        <span>{colorLabel(c.color)} / {sizeLabel(c.size)}</span>
                        <span className="line-price">{fmt(c.p.price * c.qty)} {t.egp}</span>
                        <div className="line-actions">
                          <div className="qty">
                            <button onClick={() => setLineQty(c.key, -1)}>−</button>
                            <b>{c.qty}</b>
                            <button onClick={() => setLineQty(c.key, 1)}>+</button>
                          </div>
                          <button className="mini danger"
                            onClick={() => setCart(cart.filter((x) => x.key !== c.key))}>{t.remove}</button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="totals">
                    <div><span>{t.subtotal}</span><b>{fmt(subtotal)} {t.egp}</b></div>
                    <div><span>{t.delivery}</span><small>{t.deliveryAtCo}</small></div>
                    <div className="grand"><span>{t.total}</span><b>{fmt(subtotal)} {t.egp}</b></div>
                    <p className="free-note">
                      {subtotal >= FREE_SHIP_AT ? `✓ ${t.freeShipDone}`
                        : t.freeShip(fmt(FREE_SHIP_AT - subtotal))}
                    </p>
                  </div>
                  <button className="btn-solid wide" onClick={goCheckout}>{t.goCheckout}</button>
                  <a className="wa-secondary" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
                    💬 {t.helpWa}
                  </a>
                </>
              )
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
