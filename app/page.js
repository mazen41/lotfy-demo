"use client";
import { useEffect, useMemo, useRef, useState } from "react";

const WA = "201040005054";
const IG = "https://www.instagram.com/lotfybags";

/* Product images are referenced by path only: /products/p1.jpg … p16.jpg
   (final photos are placed there externally; missing files never break the build). */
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

const GOVS = [
  ["القاهرة", "Cairo"], ["الجيزة", "Giza"], ["الإسكندرية", "Alexandria"], ["البحيرة", "Beheira"],
  ["الدقهلية", "Dakahlia"], ["الغربية", "Gharbia"], ["المنوفية", "Monufia"], ["القليوبية", "Qalyubia"],
  ["كفر الشيخ", "Kafr El Sheikh"], ["دمياط", "Damietta"], ["بورسعيد", "Port Said"], ["الإسماعيلية", "Ismailia"],
  ["السويس", "Suez"], ["الشرقية", "Sharqia"], ["الفيوم", "Faiyum"], ["بني سويف", "Beni Suef"],
  ["المنيا", "Minya"], ["أسيوط", "Asyut"], ["سوهاج", "Sohag"], ["قنا", "Qena"], ["الأقصر", "Luxor"],
  ["أسوان", "Aswan"], ["البحر الأحمر", "Red Sea"], ["الوادي الجديد", "New Valley"], ["مطروح", "Matrouh"],
  ["شمال سيناء", "North Sinai"], ["جنوب سيناء", "South Sinai"],
];

const T = {
  ar: {
    dir: "rtl", announce: "توصيل لكل محافظات مصر • الدفع عند الاستلام • فروعنا في دمنهور",
    navShop: "تسوقي", navCats: "الأقسام", navStory: "حكاية لطفي", navIg: "إنستجرام",
    kicker: "عالم لطفي — أحذية وشنط حريمي", heroA: "شنط وأحذية", heroB: "تليق بيكي",
    sub: "من دمنهور لكل مصر. اختاري قطعتك، ضيفيها للسلة، واطلبي في دقيقة على واتساب — من غير انتظار رد الرسائل.",
    shopNow: "تسوقي دلوقتي", waOrder: "اطلبي واتساب", heroChip: "الأكثر مبيعاً",
    cats: "تسوقي حسب القسم", catsSub: "أربع أقسام، ذوق واحد.", shop: "التشكيلة",
    shopSub: "قطع مختارة بعناية — الأسعار بالجنيه المصري، والتوصيل لأي مكان في مصر.",
    all: "الكل", bags: "شنط", shoes: "أحذية", boots: "بوت", sneakers: "سنيكرز",
    search: "دوّري على شنطة أو حذاء…", sort: "ترتيب", featured: "المميزة", low: "السعر: من الأقل", high: "السعر: من الأعلى", name: "الاسم",
    add: "أضيفي للسلة", quick: "عرض سريع", details: "التفاصيل", egp: "ج.م", items: "قطعة",
    best: "الأكثر مبيعاً", new: "جديد", evening: "سهرة", one: "مقاس واحد",
    color: "اللون", size: "المقاس", qty: "الكمية", back: "رجوع للتشكيلة", related: "يعجبك كمان",
    desc: "قطعة أصلية من تشكيلة لطفي، خامة ممتازة وتشطيب نظيف يليق بخروجاتك كل يوم. متوفرة بألوان ومقاسات متعددة — اختاري اللي يناسبك واطلبي على واتساب.",
    perks: [["🚚", "توصيل لكل مصر", "اطلبي من أي محافظة ويوصلك لحد باب البيت."],
      ["💵", "دفع مرن", "عند الاستلام، إنستاباي، أو كارت بنكي."],
      ["💬", "طلب في دقيقة", "سلتك بتتبعت جاهزة على واتساب 01040005054."],
      ["📍", "فروع دمنهور", "زورينا في فروعنا بدمنهور أو اطلبي أونلاين."]],
    storyK: "حكاية لطفي", storyH: "من دمنهور… لكل بنت في مصر",
    storyP: "لطفي بدأ من دمنهور بحب التفاصيل: شنطة تتظبط على كتفك، وحذاء يريّحك طول اليوم. النهارده بنوصّل لكل محافظات مصر بنفس العناية.",
    steps: [["١", "اختاري", "تصفحي التشكيلة واختاري اللون والمقاس."], ["٢", "ضيفي للسلة", "جمّعي طلبك وشوفي الإجمالي على طول."], ["٣", "اطلبي واتساب", "طلبك بيتبعت جاهز، وإحنا نأكد ونوصّل."]],
    igH: "من إنستجرام لطفي", igSub: "تابعي الجديد أول بأول",
    cart: "سلة التسوق", wish: "المفضلة", emptyCart: "سلتك فاضية لسه", emptyWish: "لسه مفيش حاجة في المفضلة",
    emptySub: "تصفحي التشكيلة وضيفي اللي يعجبك.", continue: "كمّلي تسوق",
    subtotal: "المجموع", delivery: "التوصيل", deliveryTbd: "يُحسب حسب المحافظة عند التأكيد", total: "الإجمالي",
    checkoutH: "بيانات الطلب", name: "الاسم بالكامل", phone: "رقم الموبايل (01xxxxxxxxx)",
    gov: "اختاري المحافظة", addr: "العنوان بالتفصيل (شارع، عمارة، شقة)", pay: "طريقة الدفع",
    cod: "الدفع عند الاستلام", instapay: "إنستاباي", card: "كارت بنكي (تجريبي)",
    sendWa: "ابعت الطلب على واتساب", added: "اتضافت للسلة ✓", wished: "اتضافت للمفضلة ♥", unwished: "اتشالت من المفضلة",
    viewCart: "شوفي السلة", noResults: "مفيش نتائج مطابقة", reset: "إعادة تعيين",
    errName: "اكتبي الاسم بالكامل", errPhone: "اكتبي رقم موبايل مصري صحيح يبدأ بـ 01", errGov: "اختاري المحافظة", errAddr: "اكتبي العنوان بالتفصيل",
    remove: "حذف", moveCart: "للسلة", footerP: "عالم لطفي للأحذية والشنط الحريمي — دمنهور، وتوصيل لأي مكان في مصر.",
    demo: "نسخة تجريبية للعرض — الأسعار توضيحية.", chat: "كلّمينا واتساب", orderNow: "اطلبي دلوقتي",
    msgHead: "طلب جديد من موقع لطفي 🛍️", msgTotal: "الإجمالي (من غير التوصيل)", msgDelivery: "التوصيل: يُحسب حسب المحافظة",
    msgName: "الاسم", msgPhone: "الموبايل", msgGov: "المحافظة", msgAddr: "العنوان", msgPay: "الدفع",
  },
  en: {
    dir: "ltr", announce: "Delivery across Egypt • Cash on delivery • Stores in Damanhour",
    navShop: "Shop", navCats: "Categories", navStory: "Our story", navIg: "Instagram",
    kicker: "Lotfy World — Women's Shoes & Bags", heroA: "Bags & shoes", heroB: "made for you",
    sub: "From Damanhour to all of Egypt. Pick your piece, add it to the cart, and order in one minute on WhatsApp — no waiting for DM replies.",
    shopNow: "Shop now", waOrder: "Order on WhatsApp", heroChip: "Best seller",
    cats: "Shop by category", catsSub: "Four categories, one taste.", shop: "The collection",
    shopSub: "Carefully picked pieces — prices in EGP, delivered anywhere in Egypt.",
    all: "All", bags: "Bags", shoes: "Shoes", boots: "Boots", sneakers: "Sneakers",
    search: "Search bags & shoes…", sort: "Sort", featured: "Featured", low: "Price: low to high", high: "Price: high to low", name: "Name",
    add: "Add to cart", quick: "Quick view", details: "Details", egp: "EGP", items: "items",
    best: "Best seller", new: "New", evening: "Evening", one: "One size",
    color: "Color", size: "Size", qty: "Quantity", back: "Back to collection", related: "You may also like",
    desc: "An original Lotfy piece with a quality finish made for every day. Available in multiple colors and sizes — pick yours and order on WhatsApp.",
    perks: [["🚚", "Delivery across Egypt", "Order from any governorate, delivered to your door."],
      ["💵", "Flexible payment", "Cash on delivery, InstaPay, or bank card."],
      ["💬", "1-minute ordering", "Your cart arrives ready on WhatsApp 01040005054."],
      ["📍", "Damanhour stores", "Visit us in Damanhour or order online."]],
    storyK: "The Lotfy story", storyH: "From Damanhour… to every woman in Egypt",
    storyP: "Lotfy started in Damanhour with a love of detail: a bag that sits right on your shoulder, shoes that carry you all day. Today we deliver across Egypt with the same care.",
    steps: [["1", "Pick", "Browse the collection and choose color & size."], ["2", "Add to cart", "Build your order and see the total instantly."], ["3", "Order on WhatsApp", "Your order is sent ready-made; we confirm & deliver."]],
    igH: "From Lotfy on Instagram", igSub: "Follow the latest drops",
    cart: "Shopping cart", wish: "Wishlist", emptyCart: "Your cart is empty", emptyWish: "Nothing in your wishlist yet",
    emptySub: "Browse the collection and add what you love.", continue: "Continue shopping",
    subtotal: "Subtotal", delivery: "Delivery", deliveryTbd: "Calculated by governorate on confirmation", total: "Total",
    checkoutH: "Order details", name: "Full name", phone: "Mobile number (01xxxxxxxxx)",
    gov: "Choose governorate", addr: "Full address (street, building, flat)", pay: "Payment method",
    cod: "Cash on delivery", instapay: "InstaPay", card: "Bank card (demo)",
    sendWa: "Send order on WhatsApp", added: "Added to cart ✓", wished: "Added to wishlist ♥", unwished: "Removed from wishlist",
    viewCart: "View cart", noResults: "No matching results", reset: "Reset filters",
    errName: "Please enter your full name", errPhone: "Enter a valid Egyptian mobile starting with 01", errGov: "Choose your governorate", errAddr: "Please enter your full address",
    remove: "Remove", moveCart: "To cart", footerP: "Lotfy World — women's shoes & bags, Damanhour, delivered anywhere in Egypt.",
    demo: "Demo store concept — prices shown for demonstration.", chat: "Chat on WhatsApp", orderNow: "Order now",
    msgHead: "New order from the Lotfy website 🛍️", msgTotal: "Total (excluding delivery)", msgDelivery: "Delivery: calculated by governorate",
    msgName: "Name", msgPhone: "Mobile", msgGov: "Governorate", msgAddr: "Address", msgPay: "Payment",
  },
};

const fmt = (n) => n.toLocaleString("en-US");

export default function Home() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);
  const [drawer, setDrawer] = useState(null); // "cart" | "wish"
  const [quick, setQuick] = useState(null);
  const [detail, setDetail] = useState(null);
  const [sel, setSel] = useState({});
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", gov: "", addr: "", pay: "cod" });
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

  const add = (p, amount = 1) => {
    const { color, size } = pick(p);
    const key = `${p.id}|${color}|${size}`;
    setCart((c) => {
      const f = c.find((x) => x.key === key);
      if (f) return c.map((x) => (x.key === key ? { ...x, qty: x.qty + amount } : x));
      return [...c, { key, id: p.id, qty: amount, color, size }];
    });
    showToast(`${lang === "ar" ? p.ar : p.en} — ${t.added}`, "cart");
  };

  const toggleWish = (p) => {
    if (wish.includes(p.id)) { setWish(wish.filter((x) => x !== p.id)); showToast(t.unwished); }
    else { setWish([...wish, p.id]); showToast(t.wished); }
  };

  const cartLines = cart.map((c) => ({ ...c, p: P.find((x) => x.id === c.id) })).filter((c) => c.p);
  const total = cartLines.reduce((s, c) => s + c.p.price * c.qty, 0);
  const cartCount = cartLines.reduce((s, c) => s + c.qty, 0);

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
    setCat(c);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  const checkout = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = t.errName;
    if (!/^01[0125][0-9]{8}$/.test(form.phone.replace(/[\s-]/g, ""))) e.phone = t.errPhone;
    if (!form.gov) e.gov = t.errGov;
    if (form.addr.trim().length < 8) e.addr = t.errAddr;
    setErrors(e);
    if (Object.keys(e).length) return;
    const lines = cartLines.map((c, i) =>
      `${i + 1}. ${lang === "ar" ? c.p.ar : c.p.en} — ${t.color}: ${lang === "ar" ? COL[c.color][0] : c.color} / ${t.size}: ${c.size === "one" ? t.one : c.size} ×${c.qty} = ${fmt(c.p.price * c.qty)} ${t.egp}`);
    const msg = [
      t.msgHead, "——————", ...lines, "——————",
      `${t.msgTotal}: ${fmt(total)} ${t.egp}`, t.msgDelivery, "——————",
      `${t.msgName}: ${form.name.trim()}`, `${t.msgPhone}: ${form.phone.trim()}`,
      `${t.msgGov}: ${form.gov}`, `${t.msgAddr}: ${form.addr.trim()}`,
      `${t.msgPay}: ${t[form.pay]}`,
    ].join("\n");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const sizeLabel = (z) => (z === "one" ? t.one : z);
  const colorLabel = (c) => (lang === "ar" ? COL[c][0] : c[0].toUpperCase() + c.slice(1));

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
      {p.old && <span className="off">-{Math.round((1 - p.price / p.old) * 100)}%</span>}
    </div>
  );

  const card = (p, i) => (
    <article className="card" key={p.id} style={{ animationDelay: `${(i % 8) * 60}ms` }}>
      <div className="card-img">
        <img src={p.img} alt={lang === "ar" ? p.ar : p.en} loading="lazy" onClick={() => { setDetail(p); setQty(1); }} />
        {p.tag && <span className="tag">{t[p.tag]}</span>}
        <button className={"heart" + (wish.includes(p.id) ? " on" : "")} aria-label={t.wish} onClick={() => toggleWish(p)}>♥</button>
        <button className="quickbtn" onClick={() => setQuick(p)}>{t.quick}</button>
      </div>
      <div className="card-body">
        <div className="cat">{t[p.cat]}</div>
        <h3 onClick={() => { setDetail(p); setQty(1); }}>{lang === "ar" ? p.ar : p.en}</h3>
        <div className="dots">{p.colors.map((c) => <i key={c} style={{ background: COL[c][1] }} />)}</div>
        {priceRow(p)}
        <button className="add" onClick={() => add(p)}>{t.add}</button>
      </div>
    </article>
  );

  return (
    <div dir={t.dir} className="site">
      <div className="announce">{t.announce}</div>

      <header className="top">
        <a className="logo" href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          L O T F Y<span>.</span>
        </a>
        <nav className="nav">
          <a href="#shop">{t.navShop}</a><a href="#cats">{t.navCats}</a>
          <a href="#story">{t.navStory}</a><a href="#ig">{t.navIg}</a>
        </nav>
        <div className="top-actions">
          <button className="chip" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
          <button className="iconbtn ghostbtn" aria-label={t.wish} onClick={() => setDrawer("wish")}>
            ♥{wish.length > 0 && <b className="count">{wish.length}</b>}
          </button>
          <button className="iconbtn" aria-label={t.cart} onClick={() => setDrawer("cart")}>
            🛍{cartCount > 0 && <b className="count">{cartCount}</b>}
          </button>
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-word" aria-hidden="true">LOTFY</div>
        <div className="hero-copy">
          <div className="kicker">{t.kicker}</div>
          <h1>{t.heroA}<br /><em>{t.heroB}</em></h1>
          <p className="sub">{t.sub}</p>
          <div className="cta">
            <a className="primary" href="#shop">{t.shopNow} ↓</a>
            <a className="ghost" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 {t.waOrder}</a>
          </div>
          <div className="hero-badges">
            <span>🚚 {lang === "ar" ? "توصيل لكل مصر" : "Delivery across Egypt"}</span>
            <span>💵 {t.cod}</span>
            <span>📍 {lang === "ar" ? "دمنهور" : "Damanhour"}</span>
          </div>
        </div>
        <div className="collage" aria-hidden="true">
          <img className="col-a" src="/products/p1.jpg" alt="" />
          <img className="col-b" src="/products/p10.jpg" alt="" />
          <img className="col-c" src="/products/p3.jpg" alt="" />
          <div className="hero-chip">✨ {t.heroChip}<br /><b>{lang === "ar" ? P[0].ar : P[0].en} — {fmt(P[0].price)} {t.egp}</b></div>
          <div className="hero-stamp">LOTFY • EGYPT • LOTFY • EGYPT •</div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>L O T F Y ✦ {t.bags} ✦ {t.shoes} ✦ {t.boots} ✦ {t.sneakers} ✦ {lang === "ar" ? "توصيل لكل مصر" : "Delivery across Egypt"} ✦ WhatsApp 01040005054 ✦ @lotfybags ✦&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ---------- CATEGORIES ---------- */}
      <section className="section" id="cats">
        <div className="sec-head"><h2>{t.cats}</h2><p>{t.catsSub}</p></div>
        <div className="cats">
          {[["bags", "/products/p2.jpg"], ["shoes", "/products/p6.jpg"], ["boots", "/products/p10.jpg"], ["sneakers", "/products/p13.jpg"]].map(([c, img]) => (
            <button key={c} className="catcard" onClick={() => goCat(c)}>
              <img src={img} alt={t[c]} loading="lazy" />
              <span className="catcard-label">{t[c]}<small>{P.filter((p) => p.cat === c).length} {t.items} ←</small></span>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- SHOP ---------- */}
      <section className="section shop" id="shop">
        <div className="sec-head"><h2>{t.shop}</h2><p>{t.shopSub}</p></div>
        <div className="toolbar">
          <div className="filters">
            {["all", "bags", "shoes", "boots", "sneakers"].map((c) => (
              <button key={c} className={"chip" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>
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
        <p className="result-count">{list.length} {t.items}</p>
        {list.length === 0 ? (
          <div className="empty">
            <div className="empty-ico">🔍</div><h3>{t.noResults}</h3>
            <button className="primary" onClick={() => { setQ(""); setCat("all"); }}>{t.reset}</button>
          </div>
        ) : (
          <div className="grid" key={cat + sort + q}>{list.map(card)}</div>
        )}
      </section>

      {/* ---------- STORY / STEPS ---------- */}
      <section className="story" id="story">
        <div className="story-img"><img src="/products/p8.jpg" alt="Lotfy" loading="lazy" /></div>
        <div className="story-copy">
          <div className="kicker light">{t.storyK}</div>
          <h2>{t.storyH}</h2>
          <p>{t.storyP}</p>
          <div className="steps">
            {t.steps.map(([n, h, p]) => (
              <div className="step" key={n}><b>{n}</b><div><h3>{h}</h3><p>{p}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="why">
          {t.perks.map(([ico, h, p]) => (
            <div key={h}><div className="why-ico">{ico}</div><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      {/* ---------- INSTAGRAM ---------- */}
      <section className="section ig" id="ig">
        <div className="sec-head">
          <h2>{t.igH}</h2>
          <p>{t.igSub} — <a href={IG} target="_blank" rel="noreferrer" dir="ltr">@lotfybags</a></p>
        </div>
        <div className="iggrid">
          {P.slice(0, 8).map((p) => (
            <a key={p.id} href={IG} target="_blank" rel="noreferrer" aria-label="@lotfybags">
              <img src={p.img} alt="" loading="lazy" /><span>📷</span>
            </a>
          ))}
        </div>
      </section>

      <footer>
        <div className="foot-word" aria-hidden="true">LOTFY</div>
        <div className="foot-grid">
          <div>
            <div className="logo light">L O T F Y<span>.</span></div>
            <p>{t.footerP}</p>
          </div>
          <div>
            <h4>{t.cats}</h4>
            {["bags", "shoes", "boots", "sneakers"].map((c) => (
              <button key={c} className="foot-link" onClick={() => goCat(c)}>{t[c]}</button>
            ))}
          </div>
          <div>
            <h4>{lang === "ar" ? "تواصلي معانا" : "Contact"}</h4>
            <a className="foot-link" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" dir="ltr">WhatsApp 01040005054</a>
            <a className="foot-link" href={IG} target="_blank" rel="noreferrer" dir="ltr">Instagram @lotfybags</a>
            <span className="foot-link">📍 {lang === "ar" ? "دمنهور، مصر" : "Damanhour, Egypt"}</span>
          </div>
        </div>
        <small>{t.demo}</small>
      </footer>

      {/* ---------- STICKY WHATSAPP BAR ---------- */}
      <div className="stickybar">
        <a className="sticky-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 {t.chat}</a>
        {cartCount > 0 ? (
          <button className="sticky-cart" onClick={() => setDrawer("cart")}>
            🛍 {cartCount} {t.items} • {fmt(total)} {t.egp} — {t.orderNow}
          </button>
        ) : (
          <a className="sticky-cart" href="#shop">{t.shopNow}</a>
        )}
      </div>

      {/* ---------- TOAST ---------- */}
      {toast && (
        <div className="toast" role="status">
          <span>{toast.msg}</span>
          {toast.action === "cart" && (
            <button onClick={() => { setToast(null); setDrawer("cart"); }}>{t.viewCart}</button>
          )}
        </div>
      )}

      {/* ---------- QUICK VIEW ---------- */}
      {quick && (
        <div className="modal" onClick={() => setQuick(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <img src={quick.img} alt={lang === "ar" ? quick.ar : quick.en} />
            <div className="modal-copy">
              <button className="close" aria-label="✕" onClick={() => setQuick(null)}>✕</button>
              <div className="cat">{t[quick.cat]}{quick.tag ? ` • ${t[quick.tag]}` : ""}</div>
              <h2>{lang === "ar" ? quick.ar : quick.en}</h2>
              {priceRow(quick)}
              {options(quick)}
              <button className="primary wide" onClick={() => { add(quick); setQuick(null); }}>{t.add}</button>
              <button className="ghost wide" onClick={() => { setQuick(null); setDetail(quick); setQty(1); }}>{t.details}</button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- PRODUCT DETAIL ---------- */}
      {detail && (
        <div className="detail" role="dialog" aria-modal="true">
          <div className="detail-inner">
            <button className="back" onClick={() => setDetail(null)}>← {t.back}</button>
            <div className="detail-grid">
              <div className="detail-img">
                <img src={detail.img} alt={lang === "ar" ? detail.ar : detail.en} />
                {detail.tag && <span className="tag">{t[detail.tag]}</span>}
              </div>
              <div className="detail-copy">
                <div className="cat">{t[detail.cat]} • LOTFY</div>
                <h2>{lang === "ar" ? detail.ar : detail.en}</h2>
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
                  <button className="primary" onClick={() => add(detail, qty)}>{t.add} — {fmt(detail.price * qty)} {t.egp}</button>
                  <button className={"heart big-heart" + (wish.includes(detail.id) ? " on" : "")} aria-label={t.wish} onClick={() => toggleWish(detail)}>♥</button>
                </div>
                <ul className="detail-perks">
                  <li>🚚 {lang === "ar" ? "توصيل لكل محافظات مصر" : "Delivery to all Egyptian governorates"}</li>
                  <li>💵 {t.cod} • {t.instapay}</li>
                  <li>📍 {lang === "ar" ? "متوفرة في فروع دمنهور" : "Available in our Damanhour stores"}</li>
                </ul>
              </div>
            </div>
            <h3 className="related-h">{t.related}</h3>
            <div className="grid related">
              {P.filter((p) => p.cat === detail.cat && p.id !== detail.id).concat(P.filter((p) => p.cat !== detail.cat)).slice(0, 4).map(card)}
            </div>
          </div>
        </div>
      )}

      {/* ---------- DRAWERS ---------- */}
      {drawer && (
        <div className="drawer" onClick={() => setDrawer(null)}>
          <aside className="panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="panel-head">
              <h2>{drawer === "cart" ? `🛍 ${t.cart}` : `♥ ${t.wish}`}</h2>
              <button className="close" aria-label="✕" onClick={() => setDrawer(null)}>✕</button>
            </div>

            {drawer === "wish" && (
              wish.length === 0 ? (
                <div className="empty"><div className="empty-ico">♥</div><h3>{t.emptyWish}</h3><p>{t.emptySub}</p>
                  <button className="primary" onClick={() => setDrawer(null)}>{t.continue}</button></div>
              ) : P.filter((p) => wish.includes(p.id)).map((p) => (
                <div className="line" key={p.id}>
                  <img src={p.img} alt="" />
                  <div className="line-body">
                    <b>{lang === "ar" ? p.ar : p.en}</b>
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
                <div className="empty"><div className="empty-ico">🛍</div><h3>{t.emptyCart}</h3><p>{t.emptySub}</p>
                  <button className="primary" onClick={() => setDrawer(null)}>{t.continue}</button></div>
              ) : (
                <>
                  {cartLines.map((c) => (
                    <div className="line" key={c.key}>
                      <img src={c.p.img} alt="" />
                      <div className="line-body">
                        <b>{lang === "ar" ? c.p.ar : c.p.en}</b>
                        <span>{colorLabel(c.color)} / {sizeLabel(c.size)}</span>
                        <span className="line-price">{fmt(c.p.price * c.qty)} {t.egp}</span>
                        <div className="line-actions">
                          <div className="qty">
                            <button onClick={() => setCart(cart.map((x) => x.key === c.key ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}>−</button>
                            <b>{c.qty}</b>
                            <button onClick={() => setCart(cart.map((x) => x.key === c.key ? { ...x, qty: Math.min(9, x.qty + 1) } : x))}>+</button>
                          </div>
                          <button className="mini danger" onClick={() => setCart(cart.filter((x) => x.key !== c.key))}>{t.remove}</button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="totals">
                    <div><span>{t.subtotal}</span><b>{fmt(total)} {t.egp}</b></div>
                    <div><span>{t.delivery}</span><small>{t.deliveryTbd}</small></div>
                    <div className="grand"><span>{t.total}</span><b>{fmt(total)} {t.egp}</b></div>
                  </div>

                  <h3 className="checkout-h">{t.checkoutH}</h3>
                  <label className="fieldwrap">
                    <input className="field" placeholder={t.name} value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    {errors.name && <small className="err">{errors.name}</small>}
                  </label>
                  <label className="fieldwrap">
                    <input className="field" placeholder={t.phone} inputMode="tel" dir="ltr" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    {errors.phone && <small className="err">{errors.phone}</small>}
                  </label>
                  <label className="fieldwrap">
                    <select className="field" value={form.gov} onChange={(e) => setForm({ ...form, gov: e.target.value })}>
                      <option value="">{t.gov}</option>
                      {GOVS.map(([ar, en]) => <option key={ar} value={lang === "ar" ? ar : en}>{lang === "ar" ? ar : en}</option>)}
                    </select>
                    {errors.gov && <small className="err">{errors.gov}</small>}
                  </label>
                  <label className="fieldwrap">
                    <textarea className="field" rows="2" placeholder={t.addr} value={form.addr}
                      onChange={(e) => setForm({ ...form, addr: e.target.value })} />
                    {errors.addr && <small className="err">{errors.addr}</small>}
                  </label>

                  <div className="opt-label">{t.pay}</div>
                  <div className="pay">
                    {[["cod", "💵"], ["instapay", "📱"], ["card", "💳"]].map(([v, ico]) => (
                      <label key={v} className={form.pay === v ? "on" : ""}>
                        <input type="radio" name="pay" checked={form.pay === v}
                          onChange={() => setForm({ ...form, pay: v })} />
                        {ico} {t[v]}
                      </label>
                    ))}
                  </div>
                  <button className="wa" onClick={checkout}>💬 {t.sendWa}</button>
                </>
              )
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
