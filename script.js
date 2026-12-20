/* =========================================================
   AL MUJTABA TRAVELS — script.js
   Trilingual (English / پښتو / دری, auto RTL). Vanilla JS.
   Flight inquiry, visa checker, packages, contact — all via WhatsApp.
   ========================================================= */
(function () {
  "use strict";

  var SITE = {
    phoneTel: "+93786555593", whatsapp: "93786555593",
    facebook: "https://www.facebook.com/almujtabatravels"
  };
  var LANGS = ["en", "ps", "fa"];
  var lang = "en";
  var RTL = function () { return lang !== "en"; };

  /* ---------- Real photos (Wikimedia Commons) ---------- */
  var PHOTO = {
    hero:      { f: "Kabul skyline -a.jpg", w: 1280, by: "Jim Kelly", place: "Kabul" },
    kaaba:     { f: "Kaaba Masjid Haraam Makkah.jpg", w: 900, by: "Muhammad Mahdi Karim", place: "Makkah" },
    kaabaNight:{ f: "Mosquée Masjid el Haram à la Mecque.jpg", w: 900, by: "Tab59", place: "Makkah" },
    madinah:   { f: "Masjid Nabawi The Prophet's Mosque, Madina.jpg", w: 900, by: "Muhammad Mahdi Karim", place: "Madinah" },
    dubai:     { f: "Dubai Skyline 2016.jpg", w: 900, by: "Tonenight", place: "Dubai" },
    istanbul:  { f: "Blue Mosque.jpg", w: 900, by: "David Spender", place: "Istanbul" },
    islamabad: { f: "Faisal Mosque, Islamabad III.jpg", w: 900, by: "Fassifarooq", place: "Islamabad" },
    tehran:    { f: "Tehran Milad Tower.jpg", w: 900, by: "Morteza Jrk", place: "Tehran" },
    bandeamir: { f: "Lake in National park in Band-e Amir, Bamyan.JPG", w: 900, by: "Jaffnaanna", place: "Band-e-Amir" },
    bamyan:    { f: "Bamyan Valley in 2012.jpg", w: 900, by: "U.S. Army", place: "Bamyan" },
    mazar:     { f: "Blue Mosque in Mazar-e-Sharif.jpg", w: 900, by: "ISAF HQ PAO", place: "Mazar-i-Sharif" }
  };
  function commons(name, w) {
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(name.replace(/ /g, "_")) + "?width=" + w;
  }
  function commonsPage(name) {
    return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(name.replace(/ /g, "_"));
  }
  function photoUrl(key, w) { var p = PHOTO[key]; return commons(p.f, w || p.w); }

  /* ---------- Icons ---------- */
  var PATHS = {
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/>',
    passport: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/>',
    kaaba: '<path d="M4 8 12 4l8 4v10l-8 4-8-4Z"/><path d="M4 8l8 4 8-4M12 12v10"/>',
    hotel: '<path d="M3 21V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14M15 11h4a2 2 0 0 1 2 2v8M3 21h18"/><path d="M7 9h4M7 13h4M7 17h4"/>',
    mountain: '<path d="m3 20 6-11 4 6 2-3 6 8Z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9Z"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z"/><circle cx="7" cy="7" r="1.5"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.7 7L3 21l2-5.3A8 8 0 1 1 21 12Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
  };
  var WA_PATH = '<path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.55 4.2 1.6 6.03L4 28l7.1-1.86a12 12 0 0 0 4.94 1.06C22.68 27.2 28 21.8 28 15.16 28 8.5 22.68 3 16.04 3Zm0 21.9c-1.8 0-3.55-.48-5.08-1.4l-.36-.22-4.22 1.1 1.13-4.1-.24-.38a9.9 9.9 0 0 1-1.52-5.27c0-5.5 4.48-9.98 9.99-9.98 5.5 0 9.98 4.48 9.98 9.98 0 5.5-4.48 9.27-9.68 9.27Zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5a9.1 9.1 0 0 1-1.67-2.08c-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.25-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.08 4.5.7.3 1.26.48 1.7.62.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/>';
  function icon(name, cls, fill, flip) {
    if (name === "wa") return '<svg viewBox="0 0 32 32" class="ic ' + (cls || "") + '" fill="currentColor" aria-hidden="true">' + WA_PATH + "</svg>";
    return '<svg viewBox="0 0 24 24" class="ic ' + (cls || "") + (flip ? " ic-flip" : "") + '" fill="' + (fill ? "currentColor" : "none") +
      '" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PATHS[name] || "") + "</svg>";
  }
  function hydrateIcons(root) {
    var els = (root || document).querySelectorAll("i[data-icon]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i], name = el.getAttribute("data-icon");
      var cls = (el.className || "").replace(/\bic\b/, "").trim();
      var holder = document.createElement("span");
      holder.innerHTML = icon(name, cls, el.getAttribute("data-fill") === "1");
      el.parentNode.replaceChild(holder.firstChild, el);
    }
  }

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function nd(v) { // Eastern Arabic-Indic digits for Pashto / Dari prose
    v = String(v);
    if (!RTL()) return v;
    return v.replace(/[0-9]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[+d]; });
  }
  function fill(str, map) { return String(str).replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : m; }); }
  function L(o) { return (o && (o[lang] != null ? o[lang] : o.en)) || ""; }
  function waLink(msg) { return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg); }
  function openWA(msg) {
    var a = document.createElement("a");
    a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener noreferrer"; a.style.display = "none";
    document.body.appendChild(a); a.click();
    setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
  }
  // No server here: every lead is kept in this browser and sent to the agency through WhatsApp.
  function saveInquiry(p) {
    try {
      var list = JSON.parse(localStorage.getItem("am_leads") || "[]");
      p.createdAt = new Date().toISOString();
      list.push(p);
      localStorage.setItem("am_leads", JSON.stringify(list.slice(-200)));
    } catch (e) { /* ignore */ }
  }

  var WD = {
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    ps: ["یکشنبه", "دوشنبه", "درېشنبه", "څلورشنبه", "پنجشنبه", "جمعه", "شنبه"],
    fa: ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"]
  };
  var MO = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ps: ["جنوري", "فبروري", "مارچ", "اپرېل", "مۍ", "جون", "جولای", "اګسټ", "سېپټمبر", "اکتوبر", "نومبر", "ډسمبر"],
    fa: ["جنوری", "فبروری", "مارچ", "اپریل", "می", "جون", "جولای", "اگست", "سپتمبر", "اکتوبر", "نومبر", "دسمبر"]
  };
  function fmtDate(iso) {
    if (!iso) return "";
    var p = iso.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    if (isNaN(d)) return iso;
    var wd = WD[lang][d.getDay()], mo = MO[lang][d.getMonth()];
    if (lang === "en") return wd + ", " + d.getDate() + " " + mo + " " + d.getFullYear();
    return wd + "، " + nd(d.getDate()) + " " + mo + " " + nd(d.getFullYear());
  }
  function todayISO() {
    var d = new Date(), pad = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  /* =========================================================
     TEXT  — each key: [English, پښتو, دری]
     ========================================================= */
  var D = {
    "site.address": ["Jada-e-Maiwand, Kabul, Afghanistan", "میوند جاده، کابل، افغانستان", "جاده میوند، کابل، افغانستان"],
    "site.hours": ["Saturday – Thursday: 8:00 AM – 6:00 PM", "شنبه – پنجشنبه: سهار ۸:۰۰ – ماښام ۶:۰۰", "شنبه – پنجشنبه: ۸:۰۰ صبح – ۶:۰۰ عصر"],
    "head.book": ["Book via WhatsApp", "د واټسایپ له لارې بکنګ", "رزرو از طریق واتس‌اپ"],
    "aria.home": ["Al Mujtaba Travels home", "د المجتبی ټراولز کورپاڼه", "صفحه اصلی شرکت سیاحتی المجتبی"],
    "aria.menu": ["Toggle menu", "مینو خلاصول یا تړل", "باز و بسته کردن فهرست"],
    "fab.aria": ["Chat with us on WhatsApp", "موږ سره په واټسایپ خبرې وکړئ", "با ما در واتس‌اپ گفتگو کنید"],
    "fab.text": ["Chat with us", "موږ سره خبرې وکړئ", "با ما گفتگو کنید"],
    "meta.title": ["Al Mujtaba Travels | Flights, Visas, Hajj & Umrah from Kabul", "المجتبی ټراولز | د کابل څخه الوتکې، ویزې، حج او عمره", "شرکت سیاحتی المجتبی | بلیط، ویزا، حج و عمره از کابل"],

    "nav.home": ["Home", "کورپاڼه", "خانه"],
    "nav.flights": ["Flight Search", "د الوتکې لټون", "جستجوی پرواز"],
    "nav.visa": ["Visa Services", "د ویزې خدمتونه", "خدمات ویزا"],
    "nav.hajj": ["Hajj & Umrah", "حج او عمره", "حج و عمره"],
    "nav.pkgs": ["Popular Packages", "مشهور پکېجونه", "پکیج‌های محبوب"],
    "nav.about": ["About Us", "زموږ په اړه", "درباره ما"],
    "nav.contact": ["Contact", "اړیکه", "تماس"],

    "hero.badge": ["Kabul's trusted travel agency", "د کابل باوري سفري اجنسي", "نمایندگی مسافرتی معتبر کابل"],
    "hero.h1a": ["15+ Years of Trusted Travel from", "د ۱۵ کلونو څخه زیات باوري سفر له", "بیش از ۱۵ سال سفر مطمئن از"],
    "hero.h1b": ["Kabul", "کابل", "کابل"],
    "hero.h1c": ["to the World", "څخه نړۍ ته", "به سراسر جهان"],
    "hero.sub": ["Instant flight ticketing, fast visa assistance and complete Hajj & Umrah packages, all handled by one friendly team on Jada-e-Maiwand.",
      "سمدستي د الوتکې ټکټ، چټکه د ویزې مرسته او بشپړ حج او عمره پکېجونه، ټول د میوند په جاده کې د یو دوستانه ټیم له خوا.",
      "صدور فوری بلیط هواپیما، کمک سریع در امور ویزا و پکیج‌های کامل حج و عمره، همه توسط یک تیم صمیمی در جاده میوند."],
    "hp.1": ["Instant ticketing", "سمدستي ټکټ", "صدور فوری بلیط"],
    "hp.2": ["Visa assistance", "د ویزې مرسته", "کمک در امور ویزا"],
    "hp.3": ["Hajj & Umrah packages", "د حج او عمرې پکېجونه", "پکیج‌های حج و عمره"],
    "hp.4": ["No hidden fees", "پټ لګښتونه نشته", "بدون هزینه پنهان"],

    /* flight form */
    "fl.aria": ["Flight search", "د الوتکې لټون", "جستجوی پرواز"],
    "trip.oneway": ["One-Way", "یو طرفه", "یک‌طرفه"],
    "trip.round": ["Round-Trip", "تګ او راتګ", "رفت و برگشت"],
    "trip.multi": ["Multi-City", "څو ښاري", "چندشهری"],
    "fl.from": ["From", "له", "از"],
    "fl.to": ["To", "ته", "به"],
    "fl.swap": ["Swap origin and destination", "مبدا او منزل بدلول", "تعویض مبدا و مقصد"],
    "fl.selOrigin": ["Select origin", "مبدا وټاکئ", "مبدا را انتخاب کنید"],
    "fl.selDest": ["Select destination", "منزل وټاکئ", "مقصد را انتخاب کنید"],
    "fl.origin": ["Origin", "مبدا", "مبدا"],
    "fl.dest": ["Destination", "منزل", "مقصد"],
    "fl.popular": ["Popular destinations", "مشهور منزلونه", "مقصدهای محبوب"],
    "fl.more": ["More airports", "نور هوایي ډګرونه", "فرودگاه‌های بیشتر"],
    "fl.depart": ["Departure", "د تګ نېټه", "تاریخ رفت"],
    "fl.return": ["Return", "د راتګ نېټه", "تاریخ برگشت"],
    "fl.date": ["Date", "نېټه", "تاریخ"],
    "fl.pax": ["Passengers", "مسافر", "مسافران"],
    "fl.traveler": ["{n} Traveler", "{n} مسافر", "{n} مسافر"],
    "fl.travelers": ["{n} Travelers", "{n} مسافر", "{n} مسافر"],
    "fl.cabin": ["Cabin class", "د سفر درجه", "کلاس پرواز"],
    "fl.adults": ["Adults", "لوی کسان", "بزرگسالان"],
    "fl.adultsH": ["12+ years", "۱۲ کاله او پورته", "۱۲ سال به بالا"],
    "fl.children": ["Children", "ماشومان", "کودکان"],
    "fl.childrenH": ["2 – 11 years", "۲ – ۱۱ کاله", "۲ – ۱۱ سال"],
    "fl.infants": ["Infants", "نوزادان", "نوزادان"],
    "fl.infantsH": ["Under 2 years", "تر ۲ کلونو کم", "زیر ۲ سال"],
    "fl.dec": ["Decrease {x}", "{x} کمول", "کاهش {x}"],
    "fl.inc": ["Increase {x}", "{x} زیاتول", "افزایش {x}"],
    "fl.done": ["Done", "ښه", "تأیید"],
    "fl.addLeg": ["Add another flight", "بله الوتنه زیاتول", "افزودن پرواز دیگر"],
    "fl.rmLeg": ["Remove flight {n}", "{n} الوتنه حذف کړئ", "حذف پرواز {n}"],
    "fl.leg": ["Flight {n}", "{n} الوتنه", "پرواز {n}"],
    "fl.search": ["Search / Request Fare", "لټون / د کرایې غوښتنه", "جستجو / درخواست نرخ"],
    "fl.note": ["Free quote. We reply with the best fares across Kam Air, Ariana, Emirates, Turkish and more.",
      "وړیا نرخ. موږ د کام ایر، آریانا، امارات، ترکیش او نورو شرکتونو غوره کرایې درکوو.",
      "قیمت رایگان. بهترین نرخ‌ها را از کام ایر، آریانا، امارات، ترکیش و دیگر ایرلاین‌ها برایتان می‌فرستیم."],
    "er.origin": ["Select origin", "مبدا وټاکئ", "مبدا را انتخاب کنید"],
    "er.dest": ["Select a destination", "منزل وټاکئ", "مقصد را انتخاب کنید"],
    "er.same": ["Destination must differ from origin", "منزل باید له مبدا څخه جلا وي", "مقصد باید با مبدا متفاوت باشد"],
    "er.sameShort": ["Must differ from origin", "باید له مبدا څخه جلا وي", "باید با مبدا متفاوت باشد"],
    "er.depart": ["Select departure date", "د تګ نېټه وټاکئ", "تاریخ رفت را انتخاب کنید"],
    "er.date": ["Select date", "نېټه وټاکئ", "تاریخ را انتخاب کنید"],
    "er.past": ["Date is in the past", "نېټه تېره شوې ده", "تاریخ گذشته است"],
    "er.ret": ["Select return date", "د راتګ نېټه وټاکئ", "تاریخ برگشت را انتخاب کنید"],
    "er.retBefore": ["Return is before departure", "د راتګ نېټه د تګ له نېټې مخکې ده", "تاریخ برگشت قبل از رفت است"],
    "er.afterPrev": ["After previous flight", "باید د مخکینۍ الوتنې وروسته وي", "باید بعد از پرواز قبلی باشد"],
    "er.max9": ["Maximum 9 passengers per booking", "په یوه بکنګ کې تر ۹ مسافرو زیات نشي کېدای", "حداکثر ۹ مسافر در هر رزرو"],
    "er.infant": ["Each infant needs one adult", "هر نوزاد ته یو لوی کس اړین دی", "هر نوزاد به یک بزرگسال نیاز دارد"],
    "er.name": ["Please enter your name", "مهرباني وکړئ خپل نوم ولیکئ", "لطفاً نام خود را وارد کنید"],
    "er.phone": ["Enter a valid phone number", "سمه تلیفون شمېره ولیکئ", "شماره تماس معتبر وارد کنید"],
    "er.email": ["Enter a valid email", "سم بریښنالیک ولیکئ", "ایمیل معتبر وارد کنید"],
    "er.msg": ["Please tell us how we can help", "مهرباني وکړئ ووایئ چې موږ څنګه مرسته کولای شو", "لطفاً بگویید چگونه می‌توانیم کمک کنیم"],

    "fm.title": ["Your Flight Inquiry", "ستاسو د الوتکې غوښتنه", "درخواست پرواز شما"],
    "fm.name": ["Your name (optional)", "ستاسو نوم (اختیاري)", "نام شما (اختیاری)"],
    "fm.phone": ["Phone (optional)", "تلیفون (اختیاري)", "شماره تماس (اختیاری)"],
    "fm.send": ["Send Inquiry to WhatsApp", "غوښتنه واټسایپ ته ولېږئ", "ارسال درخواست به واتس‌اپ"],
    "fm.edit": ["Edit details", "معلومات سمول", "ویرایش معلومات"],
    "fm.close": ["Close", "تړل", "بستن"],
    "ln.type": ["Trip type: {v}", "د سفر ډول: {v}", "نوع سفر: {v}"],
    "ln.leg": ["Flight {n}: from {a} to {b} on {d}", "{n} الوتنه: له {a} څخه {b} ته، په {d}", "پرواز {n}: از {a} به {b} در تاریخ {d}"],
    "ln.from": ["From: {v}", "له: {v}", "از: {v}"],
    "ln.to": ["To: {v}", "ته: {v}", "به: {v}"],
    "ln.dep": ["Departure: {v}", "د تګ نېټه: {v}", "تاریخ رفت: {v}"],
    "ln.ret": ["Return: {v}", "د راتګ نېټه: {v}", "تاریخ برگشت: {v}"],
    "ln.pax": ["Passengers: {v}", "مسافرین: {v}", "مسافران: {v}"],
    "ln.cabin": ["Cabin: {v}", "د سفر درجه: {v}", "کلاس پرواز: {v}"],
    "ln.name": ["Name: {v}", "نوم: {v}", "نام: {v}"],
    "ln.phone": ["Phone: {v}", "تلیفون: {v}", "شماره تماس: {v}"],
    "px.a": ["{n} Adult", "{n} لوی کس", "{n} بزرگسال"],
    "px.as": ["{n} Adults", "{n} لوی کسان", "{n} بزرگسال"],
    "px.c": ["{n} Child", "{n} ماشوم", "{n} کودک"],
    "px.cs": ["{n} Children", "{n} ماشومان", "{n} کودک"],
    "px.i": ["{n} Infant", "{n} نوزاد", "{n} نوزاد"],
    "px.is": ["{n} Infants", "{n} نوزادان", "{n} نوزاد"],
    "wa.hello": ["Hello Al Mujtaba Travels, I would like to book a trip. Please assist me.",
      "السلام علیکم، المجتبی ټراولز ته: غواړم یو سفر بکنګ کړم. مهرباني وکړئ مرسته راسره وکړئ.",
      "سلام شرکت سیاحتی المجتبی، می‌خواهم یک سفر رزرو کنم. لطفاً راهنمایی کنید."],
    "wa.fare": ["Hello Al Mujtaba Travels, I would like a fare quote:", "السلام علیکم، المجتبی ټراولز ته: د دې الوتنې د کرایې نرخ غواړم:", "سلام شرکت سیاحتی المجتبی، نرخ بلیط پرواز زیر را درخواست می‌کنم:"],
    "wa.fareEnd": ["Please send me the best available fares.", "مهرباني وکړئ غوره شته نرخونه راولېږئ.", "لطفاً بهترین نرخ‌های موجود را ارسال کنید."],

    /* services */
    "svc.eyebrow": ["Our Services", "زموږ خدمتونه", "خدمات ما"],
    "svc.title": ["Everything for your journey, under one roof", "ستاسو د سفر ټولې اړتیاوې، په یو چت لاندې", "همه نیازهای سفر شما، زیر یک سقف"],
    "svc.text": ["From a single ticket to a full pilgrimage, our Kabul team takes care of the details.",
      "له یوه ټکټ نیولې تر بشپړ زیارت پورې، زموږ د کابل ټیم ټولې جزئیات سمبالوي.",
      "از یک بلیط ساده تا یک سفر کامل زیارتی، تیم ما در کابل همه جزئیات را بر عهده می‌گیرد."],
    "svc.airlines": ["Tickets available on leading airlines", "ټکټونه په مخکښو هوايي شرکتونو کې شته", "بلیط در ایرلاین‌های معتبر موجود است"],
    "svc.premium": ["Premium", "ځانګړی", "ویژه"],
    "svc.helpT": ["Not sure what you need?", "ډاډه نه یاست چې څه غواړئ؟", "مطمئن نیستید به چه چیزی نیاز دارید؟"],
    "svc.helpP": ["Message us on WhatsApp and we'll advise you on routes, visas and the best prices.",
      "موږ ته په واټسایپ پیغام ولیکئ، موږ به تاسو ته د لارو، ویزو او غوره بیو په اړه مشوره درکړو.",
      "در واتس‌اپ پیام بدهید تا درباره مسیرها، ویزا و بهترین قیمت‌ها راهنمایی‌تان کنیم."],
    "svc.helpB": ["Talk to an agent", "له اجنټ سره خبرې وکړئ", "با مشاور صحبت کنید"],

    /* visa */
    "visa.eyebrow": ["Visa Services", "د ویزې خدمتونه", "خدمات ویزا"],
    "visa.title": ["Visa eligibility & document checker", "د ویزې وړتیا او د اسنادو کتنه", "بررسی شرایط ویزا و مدارک"],
    "visa.text": ["Pick a destination to see the documents, processing time and estimated fee.",
      "یو منزل وټاکئ چې اسناد، د پروسس وخت او اټکلي لګښت یې وګورئ.",
      "یک مقصد را انتخاب کنید تا مدارک، زمان پردازش و هزینه تقریبی را ببینید."],
    "v.req": ["{c} visa requirements", "د {c} د ویزې شرایط", "شرایط ویزای {c}"],
    "v.passport": ["Passport", "پاسپورټ", "پاسپورت"],
    "v.photos": ["Photos", "عکسونه", "عکس‌ها"],
    "v.tazkira": ["Tazkira", "تذکره", "تذکره"],
    "v.proc": ["Processing time", "د پروسس وخت", "زمان پردازش"],
    "v.docs": ["Required documents", "اړین اسناد", "مدارک مورد نیاز"],
    "v.fee": ["Estimated fee", "اټکلي لګښت", "هزینه تقریبی"],
    "v.foot": ["Fees and processing times are estimates. We confirm the exact amount before you pay.",
      "لګښتونه او د پروسس وخت اټکلي دي. مخکې له پیسو ورکولو موږ دقیقه اندازه تاییدوو.",
      "هزینه‌ها و زمان پردازش تقریبی است. مبلغ دقیق را پیش از پرداخت تأیید می‌کنیم."],
    "v.ready": ["Ready to apply?", "د غوښتنې لپاره چمتو یاست؟", "آماده درخواست هستید؟"],
    "v.guide": ["Send your details and we'll guide you on {c} visa documents.",
      "خپل معلومات راولېږئ، موږ به تاسو ته د {c} د ویزې د اسنادو په اړه لارښوونه وکړو.",
      "مشخصات خود را ارسال کنید تا درباره مدارک ویزای {c} راهنمایی‌تان کنیم."],
    "v.apply": ["Apply for {c} Visa", "د {c} ویزې لپاره غوښتنه", "درخواست ویزای {c}"],
    "v.ask": ["Ask on WhatsApp", "په واټسایپ وپوښتئ", "پرسش در واتس‌اپ"],
    "v.askMsg": ["Hello Al Mujtaba Travels, I have a question about the {c} visa.", "السلام علیکم، المجتبی ټراولز ته: د {c} د ویزې په اړه یوه پوښتنه لرم.", "سلام شرکت سیاحتی المجتبی، درباره ویزای {c} یک سوال دارم."],
    "v.modal": ["Apply for {c} Visa", "د {c} ویزې لپاره غوښتنه", "درخواست ویزای {c}"],
    "v.name": ["Full name", "بشپړ نوم", "نام کامل"],
    "v.phone": ["Phone / WhatsApp", "تلیفون / واټسایپ", "شماره تماس / واتس‌اپ"],
    "v.date": ["Planned travel date", "د سفر پلان شوې نېټه", "تاریخ برنامه‌ریزی‌شده سفر"],
    "v.people": ["Applicants", "د غوښتونکو شمېر", "تعداد متقاضیان"],
    "v.submit": ["Submit & Continue on WhatsApp", "ولېږئ او په واټسایپ کې دوام ورکړئ", "ارسال و ادامه در واتس‌اپ"],
    "v.sentT": ["Request sent", "غوښتنه ولېږل شوه", "درخواست ارسال شد"],
    "v.sentP": ["WhatsApp should have opened with your details. If it didn't, tap below.",
      "واټسایپ باید ستاسو له معلوماتو سره پرانيستل شوی وي. که نه وي پرانيستل شوی، لاندې ټک وکړئ.",
      "واتس‌اپ باید با مشخصات شما باز شده باشد. اگر باز نشد، روی دکمه زیر بزنید."],
    "v.open": ["Open WhatsApp", "واټسایپ پرانیزئ", "باز کردن واتس‌اپ"],
    "v.msg1": ["Hello Al Mujtaba Travels, I would like to apply for a {c} visa ({t}).", "السلام علیکم، المجتبی ټراولز ته: غواړم د {c} ویزې ({t}) لپاره غوښتنه وکړم.", "سلام شرکت سیاحتی المجتبی، می‌خواهم برای ویزای {c} ({t}) درخواست بدهم."],
    "v.msgEnd": ["Please advise on the documents and process.", "مهرباني وکړئ د اسنادو او پروسې په اړه مې رهنمایي وکړئ.", "لطفاً درباره مدارک و روند کار راهنمایی کنید."],
    "v.msgApp": ["Applicants: {v}", "د غوښتونکو شمېر: {v}", "تعداد متقاضیان: {v}"],
    "v.msgDate": ["Planned travel date: {v}", "د سفر پلان شوې نېټه: {v}", "تاریخ برنامه‌ریزی‌شده سفر: {v}"],

    /* packages */
    "pkg.eyebrow": ["Hajj, Umrah & Packages", "حج، عمره او پکېجونه", "حج، عمره و پکیج‌ها"],
    "pkg.title": ["Featured travel & Umrah packages", "ځانګړي سفري او د عمرې پکېجونه", "پکیج‌های ویژه سفر و عمره"],
    "pkg.text": ["Clear prices and clear inclusions. Prices are starting prices and depend on season and availability.",
      "روښانه بیې او روښانه شامل شیان. بیې د پیل بیې دي او په فصل او شتون پورې اړه لري.",
      "قیمت‌های روشن و خدمات شفاف. قیمت‌ها از مبلغ شروع هستند و به فصل و موجودی بستگی دارند."],
    "pf.all": ["All", "ټول", "همه"],
    "pf.umrah": ["Umrah Packages", "د عمرې پکېجونه", "پکیج‌های عمره"],
    "pf.international": ["International Deals", "نړیوال وړاندیزونه", "پیشنهادهای بین‌المللی"],
    "pf.domestic": ["Domestic Tours", "کورني سفرونه", "تورهای داخلی"],
    "pk.from": ["From", "له", "از"],
    "pk.per": ["per person", "د یو کس لپاره", "برای هر نفر"],
    "pk.book": ["Book Package", "پکېج بکنګ کړئ", "رزرو پکیج"],
    "pk.modal": ["Book This Package", "دا پکېج بکنګ کړئ", "رزرو این پکیج"],
    "pk.trav": ["Travelers", "مسافرین", "مسافران"],
    "pk.date": ["Preferred date", "غوره نېټه", "تاریخ مورد نظر"],
    "pk.submit": ["Book via WhatsApp", "د واټسایپ له لارې بکنګ", "رزرو از طریق واتس‌اپ"],
    "pk.sentT": ["Booking request sent", "د بکنګ غوښتنه ولېږل شوه", "درخواست رزرو ارسال شد"],
    "pk.sentP": ["Continue the chat on WhatsApp. If it didn't open, tap below.", "په واټسایپ کې خبرې ته دوام ورکړئ. که نه وي پرانيستل شوی، لاندې ټک وکړئ.", "گفتگو را در واتس‌اپ ادامه دهید. اگر باز نشد، روی دکمه زیر بزنید."],
    "pk.msg": ["Hello Al Mujtaba Travels, I would like to book: {t} ({p} {n}).", "السلام علیکم، المجتبی ټراولز ته: غواړم دا پکېج بکنګ کړم: {t} ({p}، {n}).", "سلام شرکت سیاحتی المجتبی، می‌خواهم این پکیج را رزرو کنم: {t} ({p}، {n})."],
    "pk.msgEnd": ["Please confirm availability and the next steps.", "مهرباني وکړئ شتون او راتلونکي ګامونه تایید کړئ.", "لطفاً موجودی و مراحل بعدی را تأیید کنید."],
    "pk.msgTrav": ["Travelers: {v}", "د مسافرینو شمېر: {v}", "تعداد مسافران: {v}"],
    "pk.msgDate": ["Preferred date: {v}", "غوره نېټه: {v}", "تاریخ مورد نظر: {v}"],

    /* why us */
    "why.eyebrow": ["Why Al Mujtaba Travels", "ولې المجتبی ټراولز", "چرا شرکت سیاحتی المجتبی"],
    "why.title": ["A travel partner you can trust", "یو باوري سفري ملګری", "همراه مطمئن سفر شما"],
    "why.text": ["We built our name on honesty and reliability. Here is what you can expect when you book with us.",
      "موږ خپل نوم په صداقت او باور جوړ کړی دی. دا هغه څه دي چې له موږ سره د بکنګ پر مهال یې تمه کولای شئ.",
      "ما نام خود را بر پایه صداقت و اعتماد ساخته‌ایم. این‌ها چیزهایی است که هنگام رزرو با ما انتظار دارید."],
    "why.say": ["What our travelers say", "زموږ مسافر څه وايي", "نظر مسافران ما"],
    "why.stars": ["5 out of 5 stars", "۵ له ۵ ستورو", "۵ از ۵ ستاره"],

    /* contact */
    "ct.eyebrow": ["Contact Us", "اړیکه", "تماس با ما"],
    "ct.title": ["Visit our Kabul office or message us", "زموږ د کابل دفتر ته راشئ یا موږ ته پیغام ولیکئ", "به دفتر ما در کابل بیایید یا پیام بدهید"],
    "ct.text": ["Our team replies quickly on WhatsApp, by phone, or in person at Jada-e-Maiwand.",
      "زموږ ټیم په واټسایپ، تلیفون یا د میوند په جاده کې په حضوري توګه ژر ځواب درکوي.",
      "تیم ما در واتس‌اپ، تلفن یا حضوری در جاده میوند سریع پاسخ می‌دهد."],
    "ct.call": ["Call", "زنګ ووهئ", "تماس"],
    "ct.waus": ["WhatsApp Us", "واټسایپ ولیکئ", "پیام در واتس‌اپ"],
    "ct.office": ["Office", "دفتر", "دفتر"],
    "ct.hours": ["Working hours", "کاري ساعتونه", "ساعات کاری"],
    "ct.map": ["Open in Google Maps →", "په ګوګل نقشه کې پرانیزئ ←", "باز کردن در نقشه گوگل ←"],
    "cf.title": ["Send us an inquiry", "موږ ته خپله غوښتنه ولېږئ", "درخواست خود را برای ما ارسال کنید"],
    "cf.email": ["Email (optional)", "بریښنالیک (اختیاري)", "ایمیل (اختیاری)"],
    "cf.subject": ["I'm interested in", "زه د دې په اړه پوښتنه لرم", "درباره این موضوع می‌پرسم"],
    "cf.s1": ["Flight ticket", "د الوتکې ټکټ", "بلیط هواپیما"],
    "cf.s2": ["Visa service", "د ویزې خدمت", "خدمات ویزا"],
    "cf.s3": ["Hajj & Umrah", "حج او عمره", "حج و عمره"],
    "cf.s4": ["Hotel & transfer", "هوټل او انتقال", "هتل و ترانسفر"],
    "cf.s5": ["Domestic tour", "کورني سفر", "تور داخلی"],
    "cf.s6": ["Other", "نور", "سایر"],
    "cf.msg": ["Message", "پیغام", "پیام"],
    "cf.ph": ["Destination, travel dates, number of travelers…", "منزل، د سفر نېټې، د مسافرینو شمېر…", "مقصد، تاریخ سفر، تعداد مسافران…"],
    "cf.send": ["Send Inquiry", "غوښتنه ولېږئ", "ارسال درخواست"],
    "cf.thanks": ["Thank you, {n}!", "مننه، {n}!", "متشکریم، {n}!"],
    "cf.done": ["Your inquiry is ready. Send it on WhatsApp so our team receives it right away.",
      "ستاسو غوښتنه چمتو ده. په واټسایپ یې ولېږئ چې زموږ ټیم سمدستي ترلاسه کړي.",
      "درخواست شما آماده است. آن را در واتس‌اپ ارسال کنید تا تیم ما فوراً دریافت کند."],
    "cf.cont": ["Continue on WhatsApp", "په واټسایپ کې دوام ورکړئ", "ادامه در واتس‌اپ"],
    "cf.again": ["Send another inquiry", "بله غوښتنه ولېږئ", "ارسال درخواست دیگر"],
    "cf.msg1": ["Hello Al Mujtaba Travels, I'm {n}.", "السلام علیکم، المجتبی ټراولز ته: زه {n} یم.", "سلام شرکت سیاحتی المجتبی، من {n} هستم."],
    "cf.topic": ["Topic: {v}", "موضوع: {v}", "موضوع: {v}"],

    /* footer */
    "foot.bio": ["Kabul's trusted travel agency for 15+ years. Flights, visas, Hajj & Umrah and tours.",
      "د کابل باوري سفري اجنسي له ۱۵ کلونو راهیسې. الوتکې، ویزې، حج او عمره او سفرونه.",
      "نمایندگی مسافرتی معتبر کابل، بیش از ۱۵ سال. بلیط، ویزا، حج و عمره و تور."],
    "foot.fb": ["Follow on Facebook", "موږ په فېسبوک تعقیب کړئ", "ما را در فیسبوک دنبال کنید"],
    "foot.links": ["Quick links", "ګړندي لینکونه", "پیوندهای سریع"],
    "foot.services": ["Services", "خدمتونه", "خدمات"],
    "foot.contact": ["Contact", "اړیکه", "تماس"],
    "foot.chat": ["Chat on WhatsApp", "په واټسایپ خبرې وکړئ", "گفتگو در واتس‌اپ"],
    "foot.photos": ["Photos via Wikimedia Commons:", "عکسونه د ویکیمېډیا کامنز له لارې:", "عکس‌ها از ویکی‌مدیا کامنز:"],
    "foot.copy": ["© {y} Al Mujtaba Travels, Jada-e-Maiwand, Kabul. All rights reserved.", "© {y} المجتبی ټراولز، میوند جاده، کابل. ټول حقوق خوندي دي.", "© {y} شرکت سیاحتی المجتبی، جاده میوند، کابل. تمامی حقوق محفوظ است."]
  };
  function t(key, map) {
    var e = D[key];
    if (!e) return key;
    var s = e[lang === "ps" ? 1 : lang === "fa" ? 2 : 0];
    return map ? fill(s, map) : s;
  }

  /* =========================================================
     DATA
     ========================================================= */
  var CITY = {
    KBL: ["Kabul", "کابل", "کابل"], DXB: ["Dubai", "دوبی", "دوبی"], IST: ["Istanbul", "استانبول", "استانبول"],
    ISB: ["Islamabad", "اسلام‌آباد", "اسلام‌آباد"], JED: ["Jeddah", "جده", "جده"], MED: ["Madinah", "مدینه", "مدینه"],
    IKA: ["Tehran", "تهران", "تهران"], DEL: ["Delhi", "دهلي", "دهلی"], MHD: ["Mashhad", "مشهد", "مشهد"],
    PEW: ["Peshawar", "پېښور", "پشاور"], DOH: ["Doha", "دوحه", "دوحه"], TAS: ["Tashkent", "تاشکنت", "تاشکند"],
    DYU: ["Dushanbe", "دوشنبه", "دوشنبه"], KHI: ["Karachi", "کراچۍ", "کراچی"], HEA: ["Herat", "هرات", "هرات"],
    MZR: ["Mazar-i-Sharif", "مزار شریف", "مزار شریف"], KDH: ["Kandahar", "کندهار", "کندهار"]
  };
  var COUNTRY = {
    AF: ["Afghanistan", "افغانستان", "افغانستان"], AE: ["UAE", "متحده عربي امارات", "امارات متحده عربی"],
    TR: ["Turkey", "ترکیه", "ترکیه"], PK: ["Pakistan", "پاکستان", "پاکستان"], SA: ["Saudi Arabia", "سعودي عربستان", "عربستان سعودی"],
    IR: ["Iran", "ایران", "ایران"], IN: ["India", "هند", "هند"], QA: ["Qatar", "قطر", "قطر"],
    UZ: ["Uzbekistan", "ازبکستان", "ازبکستان"], TJ: ["Tajikistan", "تاجکستان", "تاجکستان"]
  };
  var AIRPORTS = [
    ["KBL", "AF"], ["DXB", "AE"], ["IST", "TR"], ["ISB", "PK"], ["JED", "SA"], ["MED", "SA"], ["IKA", "IR"], ["DEL", "IN"],
    ["MHD", "IR"], ["PEW", "PK"], ["DOH", "QA"], ["TAS", "UZ"], ["DYU", "TJ"], ["KHI", "PK"], ["HEA", "AF"], ["MZR", "AF"], ["KDH", "AF"]
  ];
  var POPULAR = ["DXB", "IST", "ISB", "JED", "IKA", "DEL"];
  function idx() { return lang === "ps" ? 1 : lang === "fa" ? 2 : 0; }
  function cityName(code) { return CITY[code] ? CITY[code][idx()] : code; }
  function airportLabel(code) { return code ? cityName(code) + " (" + code + ")" + (RTL() ? "\u200F" : "") : ""; }
  function airportOption(a) {
    return '<option value="' + a[0] + '">' + esc(cityName(a[0]) + " (" + a[0] + ")" + (RTL() ? "\u200F" : "") + " – " + COUNTRY[a[1]][idx()]) + "</option>";
  }
  var CABINS = [
    ["Economy", "اکانومي", "اکونومی"], ["Premium Economy", "پریمیم اکانومي", "پریمیوم اکونومی"],
    ["Business", "بزنس", "بیزنس"], ["First Class", "لومړی ټولګی", "درجه اول"]
  ];
  var AIRLINES = [
    ["Kam Air", "کام ایر", "کام ایر"], ["Ariana Afghan Airlines", "آریانا افغان هوايي شرکت", "ایرلاین آریانا افغان"],
    ["Emirates", "امارات", "امارات"], ["Turkish Airlines", "ترکیش ایرلاینز", "ترکیش ایرلاینز"],
    ["Flydubai", "فلای دوبی", "فلای دوبی"], ["Air Arabia", "ایر عربیه", "ایر عربیا"],
    ["Saudia", "سعودیه", "سعودیا"], ["PIA", "پي آی اې", "پی‌آی‌ای"], ["Mahan Air", "ماهان ایر", "ماهان ایر"]
  ];

  var SERVICES = [
    { id: "ticketing", icon: "plane", href: "#flights",
      title: ["Airline Ticketing", "د الوتکې ټکټ", "فروش بلیط هواپیما"],
      text: ["Domestic and international tickets, issued fast at honest prices.", "کورني او نړیوال ټکټونه، چټک او په صادقانه بیه صادرېږي.", "بلیط داخلی و خارجی، سریع و با قیمت صادقانه صادر می‌شود."],
      items: [["Kam Air", "کام ایر", "کام ایر"], ["Ariana Afghan", "آریانا افغان", "آریانا افغان"], ["Emirates", "امارات", "امارات"], ["Turkish Airlines", "ترکیش ایرلاینز", "ترکیش ایرلاینز"], ["Flydubai", "فلای دوبی", "فلای دوبی"]],
      cta: ["Request a fare", "د کرایې غوښتنه", "درخواست نرخ"] },
    { id: "visa", icon: "passport", href: "#visa",
      title: ["Tourist & Visit Visas", "سیاحتي او لیدنې ویزې", "ویزای توریستی و ملاقاتی"],
      text: ["Documents, applications and follow-up handled for you from start to finish.", "اسناد، غوښتنلیکونه او تعقیب ستاسو لپاره له پیله تر پایه سمبالېږي.", "مدارک، درخواست‌ها و پیگیری از ابتدا تا انتها برایتان انجام می‌شود."],
      items: [["UAE / Dubai", "امارات / دوبی", "امارات / دوبی"], ["Iran", "ایران", "ایران"], ["Pakistan", "پاکستان", "پاکستان"], ["Turkey", "ترکیه", "ترکیه"], ["Tajikistan", "تاجکستان", "تاجکستان"], ["Uzbekistan", "ازبکستان", "ازبکستان"]],
      cta: ["Check requirements", "شرایط وګورئ", "بررسی شرایط"] },
    { id: "hajj", icon: "kaaba", href: "#packages", premium: true,
      title: ["Hajj & Umrah", "حج او عمره", "حج و عمره"],
      text: ["VIP and Economy packages with hotel distance details and guided support.", "VIP او اکانومي پکېجونه د هوټل د واټن له جزئیاتو او لارښود سره.", "پکیج‌های VIP و اقتصادی با جزئیات فاصله هتل و راهنمای همراه."],
      items: [["VIP & Economy", "VIP او اکانومي", "VIP و اقتصادی"], ["Hotels near Haram", "حرم ته نږدې هوټلونه", "هتل‌های نزدیک حرم"], ["Group guides", "ډله ییز لارښودان", "راهنمایان گروهی"], ["Ziyarat tours", "د زیارت سفرونه", "تورهای زیارت"]],
      cta: ["View packages", "پکېجونه وګورئ", "مشاهده پکیج‌ها"] },
    { id: "hotel", icon: "hotel", href: "#contact",
      title: ["Hotels & Transfers", "هوټلونه او انتقالات", "هتل و ترانسفر"],
      text: ["Hotel bookings worldwide, with airport pick-up and drop-off.", "په ټوله نړۍ کې د هوټلونو بکنګ، د هوایي ډګر د رسولو او ورکولو سره.", "رزرو هتل در سراسر جهان، همراه با انتقال از و به فرودگاه."],
      items: [["City hotels", "ښاري هوټلونه", "هتل‌های شهری"], ["Airport pick-up", "د هوایي ډګر انتقال", "استقبال فرودگاهی"], ["Private cars", "شخصي موټرې", "خودروهای خصوصی"], ["Group transport", "ډله ییز ترانسپورت", "حمل‌ونقل گروهی"]],
      cta: ["Ask for a quote", "بیه وپوښتئ", "درخواست قیمت"] },
    { id: "tours", icon: "mountain", href: "#packages",
      title: ["Domestic Tours", "کورني سفرونه", "تورهای داخلی"],
      text: ["Explore Afghanistan with trusted local guides and safe transport.", "افغانستان له باوري سیمه ییزو لارښودانو او خوندي ترانسپورت سره وپېژنئ.", "افغانستان را با راهنمایان محلی مورد اعتماد و حمل‌ونقل ایمن کشف کنید."],
      items: [["Bamyan", "بامیان", "بامیان"], ["Band-e-Amir", "بند امیر", "بند امیر"], ["Herat", "هرات", "هرات"], ["Mazar-i-Sharif", "مزار شریف", "مزار شریف"]],
      cta: ["See tours", "سفرونه وګورئ", "مشاهده تورها"] }
  ];

  /* ---------- Visa data ---------- */
  function F(n) { // fee html (price stays Latin, direction-safe)
    return ["From $" + n, "له <bdi>$" + n + "</bdi> څخه", "از <bdi>$" + n + "</bdi>"];
  }
  var VISA = [
    { id: "uae", code: "UAE",
      country: ["UAE (Dubai)", "امارات (دوبی)", "امارات (دوبی)"], short: ["UAE", "امارات", "امارات"],
      type: ["Tourist / Visit Visa", "سیاحتي / لیدنې ویزه", "ویزای توریستی / ملاقاتی"],
      passport: ["Valid for at least 6 months, with 2 blank pages", "لږ تر لږه ۶ میاشتې اعتبار او ۲ خالي پاڼې ولري", "حداقل ۶ ماه اعتبار و ۲ صفحه خالی داشته باشد"],
      photos: ["2 recent passport photos, white background", "۲ نوي پاسپورټي عکسونه، سپین شالید", "۲ قطعه عکس پاسپورتی جدید با زمینه سفید"],
      tazkira: ["Clear copy of Tazkira (national ID)", "د تذکرې (ملي پېژندپاڼې) روښانه کاپي", "کاپی واضح تذکره (شناسنامه ملی)"],
      processing: ["3 – 7 working days", "۳ – ۷ کاري ورځې", "۳ – ۷ روز کاری"],
      fee: F(250),
      docs: [["Passport scan (all information pages)", "د پاسپورټ سکن (ټولې معلوماتي پاڼې)", "اسکن پاسپورت (تمام صفحات اطلاعات)"],
        ["Confirmed return air ticket", "تایید شوی د تګ راتګ ټکټ", "بلیط رفت و برگشت تأییدشده"],
        ["Hotel booking or host invitation in UAE", "په امارات کې د هوټل بکنګ یا د کوربه بلنه", "رزرو هتل یا دعوت‌نامه میزبان در امارات"],
        ["Proof of funds / bank statement", "د مالي توان سند / د بانک صورتحساب", "سند توان مالی / صورتحساب بانکی"]],
      note: ["Requirements for Afghan passport holders change often. We confirm the latest rules before you pay.", "د افغان پاسپورټ لرونکو لپاره شرایط ډېر بدلېږي. مخکې له دې چې تاسو پیسې ورکړئ، موږ وروستي مقررات تاییدوو.", "شرایط برای دارندگان پاسپورت افغان اغلب تغییر می‌کند. پیش از پرداخت، آخرین مقررات را تأیید می‌کنیم."] },
    { id: "pakistan", code: "PAK",
      country: ["Pakistan", "پاکستان", "پاکستان"], short: ["Pakistan", "پاکستان", "پاکستان"],
      type: ["Visit / Medical / Business Visa", "لیدنې / درملنې / سوداګریزه ویزه", "ویزای ملاقاتی / طبی / تجارتی"],
      passport: ["Valid for at least 6 months", "لږ تر لږه ۶ میاشتې اعتبار ولري", "حداقل ۶ ماه اعتبار داشته باشد"],
      photos: ["2 passport photos, white background", "۲ پاسپورټي عکسونه، سپین شالید", "۲ قطعه عکس پاسپورتی با زمینه سفید"],
      tazkira: ["Copy of Tazkira (original for verification)", "د تذکرې کاپي (د تصدیق لپاره اصلي)", "کاپی تذکره (اصل برای تأیید)"],
      processing: ["5 – 10 working days", "۵ – ۱۰ کاري ورځې", "۵ – ۱۰ روز کاری"],
      fee: F(60),
      docs: [["Passport copy and application form", "د پاسپورټ کاپي او د غوښتنلیک فورمه", "کاپی پاسپورت و فرم درخواست"],
        ["Invitation letter or hospital letter (for medical)", "د بلنې لیک یا د روغتون لیک (د درملنې لپاره)", "دعوت‌نامه یا نامه شفاخانه (برای ویزای طبی)"],
        ["Proof of residence in Kabul", "په کابل کې د استوګنې سند", "سند سکونت در کابل"],
        ["Return ticket reservation", "د تګ راتګ ټکټ بکنګ", "رزرو بلیط رفت و برگشت"]],
      note: ["Medical visas need a letter from the treating hospital.", "د درملنې ویزو لپاره د درملونکي روغتون لیک اړین دی.", "برای ویزای طبی، نامه شفاخانه معالج لازم است."] },
    { id: "iran", code: "IRN",
      country: ["Iran", "ایران", "ایران"], short: ["Iran", "ایران", "ایران"],
      type: ["Tourist / Pilgrimage Visa", "سیاحتي / زیارتي ویزه", "ویزای توریستی / زیارتی"],
      passport: ["Valid for at least 6 months", "لږ تر لږه ۶ میاشتې اعتبار ولري", "حداقل ۶ ماه اعتبار داشته باشد"],
      photos: ["2 recent passport photos (4x6 cm)", "۲ نوي پاسپورټي عکسونه (۴×۶ سانتي متره)", "۲ قطعه عکس پاسپورتی جدید (۴×۶ سانتی‌متر)"],
      tazkira: ["Copy of Tazkira", "د تذکرې کاپي", "کاپی تذکره"],
      processing: ["7 – 14 working days", "۷ – ۱۴ کاري ورځې", "۷ – ۱۴ روز کاری"],
      fee: F(90),
      docs: [["Passport scan and visa application", "د پاسپورټ سکن او د ویزې غوښتنلیک", "اسکن پاسپورت و درخواست ویزا"],
        ["Travel itinerary and hotel reservation", "د سفر پلان او د هوټل بکنګ", "برنامه سفر و رزرو هتل"],
        ["Proof of income or bank statement", "د عاید سند یا د بانک صورتحساب", "سند درآمد یا صورتحساب بانکی"],
        ["Travel insurance (recommended)", "د سفر بیمه (سپارښتل کېږي)", "بیمه مسافرتی (توصیه می‌شود)"]],
      note: ["Mashhad pilgrimage group visas may be processed faster.", "د مشهد د زیارت ډله ییزې ویزې ښايي چټکې بشپړې شي.", "ویزای گروهی زیارت مشهد ممکن سریع‌تر پردازش شود."] },
    { id: "turkey", code: "TUR",
      country: ["Turkey", "ترکیه", "ترکیه"], short: ["Turkey", "ترکیې", "ترکیه"],
      type: ["Tourist / Visit Visa", "سیاحتي / لیدنې ویزه", "ویزای توریستی / ملاقاتی"],
      passport: ["Valid for at least 6 months beyond travel", "د سفر څخه وروسته لږ تر لږه ۶ میاشتې اعتبار ولري", "حداقل ۶ ماه پس از سفر اعتبار داشته باشد"],
      photos: ["2 biometric photos (50x60 mm)", "۲ بایومتریک عکسونه (۵۰×۶۰ ملي متره)", "۲ قطعه عکس بایومتریک (۵۰×۶۰ میلی‌متر)"],
      tazkira: ["Copy of Tazkira", "د تذکرې کاپي", "کاپی تذکره"],
      processing: ["10 – 20 working days", "۱۰ – ۲۰ کاري ورځې", "۱۰ – ۲۰ روز کاری"],
      fee: F(120),
      docs: [["Passport and previous visa copies", "د پاسپورټ او پخوانیو ویزو کاپي", "کاپی پاسپورت و ویزاهای قبلی"],
        ["Hotel booking and return ticket", "د هوټل بکنګ او د تګ راتګ ټکټ", "رزرو هتل و بلیط رفت و برگشت"],
        ["Bank statement (last 3 months)", "د بانک صورتحساب (وروستۍ ۳ میاشتې)", "صورتحساب بانکی (۳ ماه اخیر)"],
        ["Employment or business letter", "د کار یا سوداګرۍ لیک", "نامه کاری یا تجارتی"]],
      note: ["Embassy appointments are limited. Apply early for the best chance.", "د سفارت وختونه محدود دي. د غوره چانس لپاره ژر غوښتنه وکړئ.", "وقت‌های سفارت محدود است. برای شانس بهتر زودتر درخواست دهید."] },
    { id: "saudi", code: "KSA",
      country: ["Saudi Arabia", "سعودي عربستان", "عربستان سعودی"], short: ["Saudi", "سعودي عربستان", "عربستان"],
      type: ["Umrah / Hajj Visa", "د عمرې / حج ویزه", "ویزای عمره / حج"],
      passport: ["Valid for at least 6 months at return", "د بیرته راتګ پر مهال لږ تر لږه ۶ میاشتې اعتبار ولري", "هنگام بازگشت حداقل ۶ ماه اعتبار داشته باشد"],
      photos: ["2 photos, white background, no glasses", "۲ عکسونه، سپین شالید، پرته له عینکو", "۲ قطعه عکس، زمینه سفید، بدون عینک"],
      tazkira: ["Copy of Tazkira", "د تذکرې کاپي", "کاپی تذکره"],
      processing: ["5 – 10 working days", "۵ – ۱۰ کاري ورځې", "۵ – ۱۰ روز کاری"],
      fee: ["Included in Umrah packages", "د عمرې په پکېجونو کې شامله ده", "شامل در پکیج‌های عمره"],
      docs: [["Passport scan", "د پاسپورټ سکن", "اسکن پاسپورت"],
        ["Vaccination certificate (meningitis)", "د واکسین سند (مننژایټس)", "گواهی واکسن (مننژیت)"],
        ["Mahram details for women under 45", "د ۴۵ کلونو څخه کمو ښځو لپاره د محرم معلومات", "معلومات محرم برای زنان زیر ۴۵ سال"],
        ["Marriage certificate (for couples)", "د نکاح سند (د جوړو لپاره)", "سند ازدواج (برای زوجین)"]],
      note: ["Umrah visas are issued through our licensed package plans. Hajj uses the official quota.", "د عمرې ویزې زموږ د جواز لرونکو پکېجونو له لارې ورکول کېږي. حج د رسمي کوټې له مخې دی.", "ویزای عمره از طریق پکیج‌های مجاز ما صادر می‌شود. حج از طریق سهمیه رسمی انجام می‌شود."] }
  ];

  /* ---------- Packages ---------- */
  var INC = {
    visa: ["Visa", "ویزه", "ویزا"], ticket: ["Return Ticket", "د تګ راتګ ټکټ", "بلیط رفت و برگشت"],
    h3: ["3★ Hotel", "۳ ستورې هوټل", "هتل ۳ ستاره"], h5: ["5★ Hotel", "۵ ستورې هوټل", "هتل ۵ ستاره"],
    hotel: ["Hotel", "هوټل", "هتل"], transport: ["Transport", "ترانسپورت", "حمل‌ونقل"],
    guide: ["Guide", "لارښود", "راهنما"], ptrans: ["Private Transport", "شخصي ترانسپورت", "حمل‌ونقل خصوصی"],
    scholar: ["Scholar Guide", "عالم لارښود", "راهنمای عالم دینی"], transfer: ["Airport Transfer", "د هوایي ډګر انتقال", "انتقال فرودگاهی"],
    city: ["City Tour", "ښاري ګرځېدنه", "تور شهری"], vsup: ["Visa Support", "د ویزې مرسته", "پشتیبانی ویزا"],
    dflight: ["Domestic Flight", "کورنۍ الوتنه", "پرواز داخلی"], dflights: ["Domestic Flights", "کورنۍ الوتنې", "پروازهای داخلی"],
    guest: ["Guesthouse", "مېلمستون", "مهمان‌خانه"], meals: ["Meals", "خواړه", "غذا"], lguide: ["Local Guide", "سیمه ییز لارښود", "راهنمای محلی"]
  };
  function days(n) { return ["" + n + " Days", n + " ورځې", n + " روز"]; }
  var PACKAGES = [
    { id: "umrah-14", cat: "umrah", img: "kaaba", price: 1450, dur: days(14),
      title: ["14 Days Umrah Package", "د ۱۴ ورځو د عمرې پکېج", "پکیج عمره ۱۴ روزه"], badge: ["Economy", "اکانومي", "اکونومی"],
      inc: ["visa", "ticket", "h3", "transport", "guide"],
      hl: ["Hotels about 500 – 800 m from Haram. Guided ziyarat.", "هوټلونه له حرم څخه نژدې ۵۰۰ – ۸۰۰ متره لیرې دي. د لارښود سره زیارتونه.", "هتل‌ها حدود ۵۰۰ تا ۸۰۰ متر از حرم فاصله دارند. زیارت همراه با راهنما."] },
    { id: "umrah-vip", cat: "umrah", img: "kaabaNight", price: 2950, dur: days(21), premium: true,
      title: ["VIP Umrah – 21 Days", "VIP عمره – ۲۱ ورځې", "عمره VIP – ۲۱ روزه"], badge: ["VIP", "VIP", "VIP"],
      inc: ["visa", "ticket", "h5", "ptrans", "scholar"],
      hl: ["5★ hotel steps from Haram with Haram-view rooms and VIP support.", "۵ ستورې هوټل د حرم څخه څو ګامه لیرې، د حرم لید لرونکې کوټې او VIP ملاتړ.", "هتل ۵ ستاره چند قدم از حرم، با اتاق‌های رو به حرم و پشتیبانی VIP."] },
    { id: "umrah-madinah", cat: "umrah", img: "madinah", price: 1150, dur: days(10),
      title: ["10 Days Makkah & Madinah", "د مکې او مدینې ۱۰ ورځې", "۱۰ روز مکه و مدینه"], badge: ["Popular", "مشهور", "محبوب"],
      inc: ["visa", "ticket", "hotel", "transport"],
      hl: ["5 nights Makkah and 5 nights Madinah, close to the Prophet's Mosque.", "په مکه کې ۵ شپې او په مدینه کې ۵ شپې، د مسجد نبوي سره نژدې.", "۵ شب مکه و ۵ شب مدینه، نزدیک مسجد نبوی."] },
    { id: "dubai-7", cat: "international", img: "dubai", price: 690, dur: days(7),
      title: ["Dubai City Break – 7 Days", "د دوبی ښاري سفر – ۷ ورځې", "سفر شهری دوبی – ۷ روزه"], badge: ["Hot Deal", "ځانګړی وړاندیز", "پیشنهاد ویژه"],
      inc: ["visa", "ticket", "hotel", "transfer"],
      hl: ["Burj Khalifa, desert safari and the Dubai Mall.", "برج خلیفه، د صحرا سفاري او دوبی مال.", "برج خلیفه، سافاری صحرا و دوبی مال."] },
    { id: "istanbul-8", cat: "international", img: "istanbul", price: 890, dur: days(8),
      title: ["Istanbul Discovery – 8 Days", "د استانبول سیاحت – ۸ ورځې", "گشت‌وگذار در استانبول – ۸ روزه"],
      inc: ["ticket", "hotel", "city", "transfer"],
      hl: ["Blue Mosque, Bosphorus cruise and the Grand Bazaar.", "نیلي جومات، د بسفور کښتۍ سفر او لوی بازار.", "مسجد آبی، گشت دریایی بسفر و بازار بزرگ."] },
    { id: "islamabad-5", cat: "international", img: "islamabad", price: 420, dur: days(5),
      title: ["Islamabad & Murree – 5 Days", "اسلام‌آباد او مري – ۵ ورځې", "اسلام‌آباد و مری – ۵ روزه"],
      inc: ["vsup", "ticket", "hotel", "transport"],
      hl: ["Faisal Mosque, Margalla Hills and Murree. Medical visits can be arranged.", "فیصل جومات، د مرګلې غرونه او مري. د درملنې لیدنې هم تنظیمېدای شي.", "مسجد فیصل، تپه‌های مرگله و مری. ملاقات‌های طبی نیز قابل ترتیب است."] },
    { id: "tehran-6", cat: "international", img: "tehran", price: 540, dur: days(6),
      title: ["Tehran & Mashhad – 6 Days", "تهران او مشهد – ۶ ورځې", "تهران و مشهد – ۶ روزه"],
      inc: ["vsup", "ticket", "hotel", "dflight"],
      hl: ["Milad Tower, the bazaars and the Imam Reza shrine.", "د میلاد برج، بازارونه او د امام رضا زیارت.", "برج میلاد، بازارها و حرم امام رضا."] },
    { id: "bamyan-3", cat: "domestic", img: "bandeamir", price: 180, dur: days(3),
      title: ["Bamyan & Band-e-Amir – 3 Days", "بامیان او بند امیر – ۳ ورځې", "بامیان و بند امیر – ۳ روزه"], badge: ["Local Favorite", "د سیمې خوښ", "محبوب محلی"],
      inc: ["transport", "guest", "meals", "lguide"],
      hl: ["Turquoise lakes of Band-e-Amir and the Buddha cliffs.", "د بند امیر فیروزه‌یي جهیلونه او د بودا ډبرینې دېوالونه.", "دریاچه‌های فیروزه‌ای بند امیر و صخره‌های بودا."] },
    { id: "bamyan-valley", cat: "domestic", img: "bamyan", price: 130, dur: days(2),
      title: ["Bamyan Heritage Tour – 2 Days", "د بامیان د میراث سفر – ۲ ورځې", "تور میراث فرهنگی بامیان – ۲ روزه"],
      inc: ["transport", "guest", "lguide"],
      hl: ["Buddha niches, Shahr-e-Gholghola and the valley viewpoints.", "د بودا طاقونه، شهر غلغله او د درې د لیدلورو ځایونه.", "طاق‌های بودا، شهر غلغله و نقاط دید دره."] },
    { id: "mazar-herat", cat: "domestic", img: "mazar", price: 360, dur: days(5),
      title: ["Mazar-i-Sharif & Herat – 5 Days", "مزار شریف او هرات – ۵ ورځې", "مزار شریف و هرات – ۵ روزه"],
      inc: ["dflights", "hotel", "transport", "guide"],
      hl: ["The Blue Mosque of Mazar and Herat's Friday Mosque and citadel.", "د مزار شریف نیلي جومات، د هرات جمعه جومات او ارګ.", "مسجد کبود مزار شریف، مسجد جامع و قلعه هرات."] }
  ];
  // fix: bamyan-3 / islamabad etc missing cat/img fields default via map below
  var PKG_META = {
    "umrah-14": ["umrah", "kaaba"], "umrah-vip": ["umrah", "kaabaNight"], "umrah-madinah": ["umrah", "madinah"],
    "dubai-7": ["international", "dubai"], "istanbul-8": ["international", "istanbul"], "islamabad-5": ["international", "islamabad"],
    "tehran-6": ["international", "tehran"], "bamyan-3": ["domestic", "bandeamir"], "bamyan-valley": ["domestic", "bamyan"],
    "mazar-herat": ["domestic", "mazar"]
  };
  PACKAGES.forEach(function (p) { p.cat = PKG_META[p.id][0]; p.img = PKG_META[p.id][1]; });

  var WHY = [
    { icon: "shield", title: ["15+ years of proven track record", "د ۱۵+ کلونو ثابت شوې تجربه", "بیش از ۱۵ سال سابقه اثبات‌شده"],
      text: ["Kabul families and businesses have trusted us with their travel for over a decade and a half.", "د کابل کورنیو او سوداګرو له پنځلسو کلونو ډېر وخت راهیسې خپل سفرونه موږ ته سپارلي دي.", "خانواده‌ها و تاجران کابل بیش از پانزده سال است که سفرهای خود را به ما سپرده‌اند."] },
    { icon: "chat", title: ["24/7 WhatsApp support", "۲۴/۷ د واټسایپ ملاتړ", "پشتیبانی ۲۴/۷ واتس‌اپ"],
      text: ["Message us any time, before, during or after your trip. A real person answers.", "هر وخت موږ ته پیغام ولیکئ: د سفر مخکې، په جریان کې یا وروسته. یو ریښتینی انسان ځواب درکوي.", "هر زمان، پیش از سفر، در طول سفر یا پس از آن پیام بدهید. یک انسان واقعی پاسخ می‌دهد."] },
    { icon: "tag", title: ["Transparent pricing", "روښانه بیې", "قیمت‌گذاری شفاف"],
      text: ["You get the full price up front. No hidden fees and no surprise charges at the counter.", "بشپړه بیه له پیله درکول کېږي. پټ لګښتونه نشته او په کاونټر کې هیڅ ناڅاپي لګښت نشته.", "قیمت کامل را از ابتدا می‌گیرید. بدون هزینه پنهان و بدون هزینه‌های غیرمنتظره در باجه."] },
    { icon: "bolt", title: ["Fast ticket issuance", "د ټکټ چټک صدور", "صدور سریع بلیط"],
      text: ["Confirmed e-tickets are sent to your phone within minutes of payment.", "تایید شوي بریښنایي ټکټونه د پیسو له ورکولو څو دقیقې وروسته ستاسو موبایل ته لېږل کېږي.", "بلیط الکترونیکی تأییدشده ظرف چند دقیقه پس از پرداخت به تلفن شما ارسال می‌شود."] }
  ];
  var STATS = [
    ["15+", ["Years of experience", "د تجربې کلونه", "سال تجربه"]], ["24/7", ["WhatsApp support", "د واټسایپ ملاتړ", "پشتیبانی واتس‌اپ"]],
    ["0", ["Hidden fees", "پټ لګښتونه", "هزینه پنهان"]], ["5", ["Core travel services", "اصلي سفري خدمتونه", "خدمات اصلی سفر"]]
  ];
  var TESTI = [
    { name: ["Ahmad Zia Noori", "احمد ضیا نوري", "احمد ضیا نوری"], place: ["Kabul", "کابل", "کابل"],
      text: ["I booked my Dubai ticket and visa in one day. The price was exactly what they quoted, with no surprises. I'll book here again.", "ما د دوبی ټکټ او ویزه په یوه ورځ کې واخیستې. بیه هماغه وه چې ویل شوې وه، پرته له کومې حیرانتیا. بیا به هم له دوی سره بکنګ کوم.", "بلیط و ویزای دوبی را در یک روز گرفتم. قیمت دقیقاً همان بود که گفته بودند، بدون هیچ غافلگیری. دوباره از اینجا رزرو می‌کنم."] },
    { name: ["Hajji Abdul Rahman", "حاجي عبدالرحمن", "حاجی عبدالرحمن"], place: ["Kabul", "کابل", "کابل"],
      text: ["We took my parents on the VIP Umrah package. The hotel was close to Haram and the guide looked after them throughout. May Allah reward the team.", "موږ خپل مور او پلار د VIP عمرې پکېج سره یوړل. هوټل حرم ته نژدې و او لارښود تر پایه ورسره و. الله دې دې ټیم ته اجر ورکړي.", "پدر و مادرم را با پکیج عمره VIP بردیم. هتل نزدیک حرم بود و راهنما در تمام مدت از آن‌ها مراقبت کرد. خداوند به این تیم اجر دهد."] },
    { name: ["Mariam Sadat", "مریم سادات", "مریم سادات"], place: ["Kabul", "کابل", "کابل"],
      text: ["They answered my WhatsApp messages at night and explained every document for my Turkey visa. Professional and polite.", "دوی د شپې زما د واټسایپ پیغامونو ته ځواب راکړ او زما د ترکیې د ویزې هر سند یې شرح کړ. مسلکي او مؤدب.", "شب‌ها هم به پیام‌های واتس‌اپم پاسخ دادند و هر مدرک ویزای ترکیه‌ام را توضیح دادند. حرفه‌ای و مؤدب."] }
  ];
  var PLACE = {
    Kabul: "کابل", Makkah: "مکه", Madinah: "مدینه", Dubai: "دوبی", Istanbul: "استانبول", Islamabad: "اسلام‌آباد",
    Tehran: "تهران", "Band-e-Amir": "بند امیر", Bamyan: "بامیان", "Mazar-i-Sharif": "مزار شریف"
  };

  /* =========================================================
     STATE
     ========================================================= */
  var S = { trip: "round", from: "KBL", to: "", depart: "", ret: "", adults: 1, children: 0, infants: 0, cabin: 0,
    legs: [{ from: "KBL", to: "", date: "" }, { from: "", to: "", date: "" }], errors: {}, paxOpen: false, name: "", phone: "" };
  var V = { id: "uae", name: "", phone: "", date: "", people: "1", errors: {}, sent: false };
  var P = { sel: null, name: "", phone: "", trav: "1", date: "", errors: {}, sent: false };
  var C = { name: "", phone: "", email: "", subject: 0, message: "", errors: {}, done: false };
  var filter = "all";
  var M = null; // open modal: "flight" | "visa" | "pkg"

  function numTxt(n) { return nd(n); }
  function paxText() {
    var a = S.adults, c = S.children, i = S.infants, parts = [];
    parts.push(t(a > 1 ? "px.as" : "px.a", { n: numTxt(a) }));
    if (c) parts.push(t(c > 1 ? "px.cs" : "px.c", { n: numTxt(c) }));
    if (i) parts.push(t(i > 1 ? "px.is" : "px.i", { n: numTxt(i) }));
    return parts.join(RTL() ? "، " : ", ");
  }
  function totalPax() { return S.adults + S.children + S.infants; }
  function tripLabel() { return t("trip." + S.trip); }

  /* =========================================================
     FLIGHT FORM
     ========================================================= */
  function err(k) { return S.errors[k] ? '<p class="err" role="alert">' + esc(S.errors[k]) + "</p>" : ""; }
  function airportSelect(id, key, value, invalid, ph, idxAttr) {
    var pop = AIRPORTS.filter(function (a) { return POPULAR.indexOf(a[0]) > -1; });
    var oth = AIRPORTS.filter(function (a) { return POPULAR.indexOf(a[0]) < 0; });
    function opts(list) { return list.map(function (a) { return airportOption(a).replace('value="' + a[0] + '"', 'value="' + a[0] + '"' + (a[0] === value ? " selected" : "")); }).join(""); }
    return '<select id="' + id + '" class="field" data-k="' + key + '"' + (idxAttr != null ? ' data-i="' + idxAttr + '"' : "") + (invalid ? ' aria-invalid="true"' : "") + ">" +
      '<option value=""' + (value ? "" : " selected") + ">" + esc(ph) + "</option>" +
      '<optgroup label="' + esc(t("fl.popular")) + '">' + opts(pop) + "</optgroup>" +
      '<optgroup label="' + esc(t("fl.more")) + '">' + opts(oth) + "</optgroup></select>";
  }
  function dateInput(id, key, value, min, invalid, idxAttr) {
    return '<input id="' + id + '" type="date" class="field" data-k="' + key + '"' + (idxAttr != null ? ' data-i="' + idxAttr + '"' : "") +
      (min ? ' min="' + min + '"' : "") + ' value="' + esc(value) + '"' + (invalid ? ' aria-invalid="true"' : "") + " />";
  }
  function paxButton(id) {
    return '<label class="label" for="' + id + '">' + esc(t("fl.pax")) + '</label><button id="' + id + '" type="button" class="field pax-btn" data-act="pax" aria-expanded="' + S.paxOpen + '">' +
      "<span>" + esc(t(totalPax() > 1 ? "fl.travelers" : "fl.traveler", { n: numTxt(totalPax()) })) + "</span>" + icon("user", "ic-16") + "</button>" + err("pax");
  }
  function cabinSelect(id) {
    return '<select id="' + id + '" class="field" data-k="cabin">' + CABINS.map(function (c, i) {
      return '<option value="' + i + '"' + (i === S.cabin ? " selected" : "") + ">" + esc(c[idx()]) + "</option>";
    }).join("") + "</select>";
  }
  function counter(who, label, hint, val, min, max) {
    var lab = t("fl." + who);
    return '<div class="counter"><div><p>' + esc(label) + "</p><p>" + esc(hint) + '</p></div><div class="counter-ctl">' +
      '<button type="button" class="cbtn" data-act="dec" data-who="' + who + '" aria-label="' + esc(t("fl.dec", { x: lab })) + '"' + (val <= min ? " disabled" : "") + ">" + icon("minus", "ic-16") + "</button>" +
      '<span class="cnum" aria-live="polite">' + numTxt(val) + "</span>" +
      '<button type="button" class="cbtn" data-act="inc" data-who="' + who + '" aria-label="' + esc(t("fl.inc", { x: lab })) + '"' + (val >= max ? " disabled" : "") + ">" + icon("plus", "ic-16") + "</button></div></div>";
  }
  function flightHTML() {
    var today = todayISO(), h = "";
    h += '<form class="fs" id="flightForm" novalidate aria-label="' + esc(t("fl.aria")) + '">';
    h += '<div class="tabs" role="tablist">' + ["oneway", "round", "multi"].map(function (k) {
      return '<button type="button" role="tab" class="tab" aria-selected="' + (S.trip === k) + '" data-act="trip" data-v="' + k + '">' + esc(t("trip." + k)) + "</button>";
    }).join("") + "</div>";
    if (S.trip !== "multi") {
      h += '<div class="fs-grid"><div class="c5"><div class="route-row">' +
        "<div><label class=\"label\" for=\"from\">" + esc(t("fl.from")) + "</label>" + airportSelect("from", "from", S.from, !!S.errors.from, t("fl.selOrigin")) + err("from") + "</div>" +
        '<button type="button" class="swap" data-act="swap" aria-label="' + esc(t("fl.swap")) + '">' + icon("swap", "ic-16") + "</button>" +
        "<div><label class=\"label\" for=\"to\">" + esc(t("fl.to")) + "</label>" + airportSelect("to", "to", S.to, !!S.errors.to, t("fl.selDest")) + err("to") + "</div></div></div>";
      h += '<div class="c3"><div class="date-row' + (S.trip === "round" ? " two" : "") + '">' +
        "<div><label class=\"label\" for=\"depart\">" + esc(t("fl.depart")) + "</label>" + dateInput("depart", "depart", S.depart, today, !!S.errors.depart) + err("depart") + "</div>" +
        (S.trip === "round" ? "<div><label class=\"label\" for=\"ret\">" + esc(t("fl.return")) + "</label>" + dateInput("ret", "ret", S.ret, S.depart || today, !!S.errors.ret) + err("ret") + "</div>" : "") +
        "</div></div>";
      h += '<div class="c2">' + paxButton("pax") + "</div>";
      h += '<div class="c2"><label class="label" for="cabin">' + esc(t("fl.cabin")) + "</label>" + cabinSelect("cabin") + "</div></div>";
    } else {
      h += '<div class="legs">';
      S.legs.forEach(function (l, i) {
        var prev = i > 0 && S.legs[i - 1].date ? S.legs[i - 1].date : today;
        h += '<div class="leg"><span class="leg-num" aria-label="' + esc(t("fl.leg", { n: numTxt(i + 1) })) + '">' + numTxt(i + 1) + "</span>" +
          "<div><label class=\"label\" for=\"mfrom" + i + "\">" + esc(t("fl.from")) + "</label>" + airportSelect("mfrom" + i, "lfrom", l.from, !!S.errors["from" + i], t("fl.origin"), i) + err("from" + i) + "</div>" +
          "<div><label class=\"label\" for=\"mto" + i + "\">" + esc(t("fl.to")) + "</label>" + airportSelect("mto" + i, "lto", l.to, !!S.errors["to" + i], t("fl.dest"), i) + err("to" + i) + "</div>" +
          "<div><label class=\"label\" for=\"mdate" + i + "\">" + esc(t("fl.date")) + "</label>" + dateInput("mdate" + i, "ldate", l.date, prev, !!S.errors["date" + i], i) + err("date" + i) + "</div>" +
          (S.legs.length > 2 ? '<button type="button" class="leg-del" data-act="rmleg" data-i="' + i + '" aria-label="' + esc(t("fl.rmLeg", { n: numTxt(i + 1) })) + '">' + icon("trash", "ic-16") + "</button>" : '<span class="leg-spacer"></span>') + "</div>";
      });
      h += '<div class="multi-foot">' + (S.legs.length < 4 ? '<button type="button" class="add-leg" data-act="addleg">' + icon("plus", "ic-16") + " " + esc(t("fl.addLeg")) + "</button>" : "") +
        '<div class="mf-field">' + paxButton("pax") + '</div><div class="mf-field"><label class="label" for="cabin2">' + esc(t("fl.cabin")) + "</label>" + cabinSelect("cabin2") + "</div></div></div>";
    }
    if (S.paxOpen) {
      h += '<div class="pax-pop">' + counter("adults", t("fl.adults"), t("fl.adultsH"), S.adults, 1, 9) + counter("children", t("fl.children"), t("fl.childrenH"), S.children, 0, 8) +
        counter("infants", t("fl.infants"), t("fl.infantsH"), S.infants, 0, 4) + '<button type="button" class="btn-done" data-act="paxdone">' + esc(t("fl.done")) + "</button></div>";
    }
    h += '<button type="submit" class="btn-search">' + icon("plane", "ic-20") + " " + esc(t("fl.search")) + "</button>";
    h += '<p class="fs-note">' + esc(t("fl.note")) + "</p></form>";
    return h;
  }
  function renderFlight(focusSel) {
    $("#flightRoot").innerHTML = flightHTML();
    if (focusSel) { var el = $(focusSel, $("#flightRoot")); if (el) el.focus(); }
  }
  function validateFlight() {
    var e = {}, today = todayISO();
    if (S.trip === "multi") {
      S.legs.forEach(function (l, i) {
        if (!l.from) e["from" + i] = t("er.origin");
        if (!l.to) e["to" + i] = t("er.dest");
        if (l.from && l.to && l.from === l.to) e["to" + i] = t("er.sameShort");
        if (!l.date) e["date" + i] = t("er.date");
        else if (l.date < today) e["date" + i] = t("er.past");
        else if (i > 0 && S.legs[i - 1].date && l.date < S.legs[i - 1].date) e["date" + i] = t("er.afterPrev");
      });
    } else {
      if (!S.from) e.from = t("er.origin");
      if (!S.to) e.to = t("er.dest");
      if (S.from && S.to && S.from === S.to) e.to = t("er.same");
      if (!S.depart) e.depart = t("er.depart");
      else if (S.depart < today) e.depart = t("er.past");
      if (S.trip === "round") {
        if (!S.ret) e.ret = t("er.ret");
        else if (S.depart && S.ret < S.depart) e.ret = t("er.retBefore");
      }
    }
    if (S.adults + S.children > 9) e.pax = t("er.max9");
    if (S.infants > S.adults) e.pax = t("er.infant");
    S.errors = e;
    return Object.keys(e).length === 0;
  }
  function routeLines() {
    if (S.trip === "multi") return S.legs.map(function (l, i) { return t("ln.leg", { n: numTxt(i + 1), a: airportLabel(l.from), b: airportLabel(l.to), d: fmtDate(l.date) }); });
    var r = [t("ln.from", { v: airportLabel(S.from) }), t("ln.to", { v: airportLabel(S.to) }), t("ln.dep", { v: fmtDate(S.depart) })];
    if (S.trip === "round") r.push(t("ln.ret", { v: fmtDate(S.ret) }));
    return r;
  }
  function flightMessage() {
    var m = [t("wa.fare"), "", t("ln.type", { v: tripLabel() })].concat(routeLines());
    m.push(t("ln.pax", { v: paxText() }), t("ln.cabin", { v: CABINS[S.cabin][idx()] }));
    if (S.name) m.push(t("ln.name", { v: S.name }));
    if (S.phone) m.push(t("ln.phone", { v: S.phone }));
    m.push("", t("wa.fareEnd"));
    return m.join("\n");
  }
  function firstErrorFocus() {
    var el = $('#flightRoot [aria-invalid="true"]');
    if (el) el.focus();
  }
  function onFlightClick(e) {
    var b = e.target.closest("[data-act]");
    if (!b || !$("#flightRoot").contains(b)) return;
    var a = b.getAttribute("data-act");
    if (a === "trip") { S.trip = b.getAttribute("data-v"); S.errors = {}; renderFlight(); }
    else if (a === "swap") { if (S.to) { var f = S.from; S.from = S.to; S.to = f; renderFlight(); } }
    else if (a === "pax") { S.paxOpen = !S.paxOpen; renderFlight(); }
    else if (a === "paxdone") { S.paxOpen = false; renderFlight("#pax"); }
    else if (a === "inc" || a === "dec") {
      var w = b.getAttribute("data-who"), lim = { adults: [1, 9], children: [0, 8], infants: [0, 4] }[w];
      var v = S[w] + (a === "inc" ? 1 : -1);
      if (v >= lim[0] && v <= lim[1]) S[w] = v;
      if (S.errors.pax) delete S.errors.pax;
      var sel = '[data-act="' + a + '"][data-who="' + w + '"]';
      renderFlight(); var again = $(sel, $("#flightRoot")); if (again && !again.disabled) again.focus();
    }
    else if (a === "addleg") { S.legs.push({ from: S.legs[S.legs.length - 1].to, to: "", date: "" }); renderFlight(); }
    else if (a === "rmleg") { S.legs.splice(+b.getAttribute("data-i"), 1); S.errors = {}; renderFlight(); }
  }
  function onFlightChange(e) {
    var el = e.target, k = el.getAttribute("data-k");
    if (!k) return;
    var i = el.getAttribute("data-i");
    if (k === "from" || k === "to" || k === "depart" || k === "ret") S[k] = el.value;
    else if (k === "cabin") S.cabin = +el.value;
    else if (k === "lfrom") S.legs[+i].from = el.value;
    else if (k === "lto") S.legs[+i].to = el.value;
    else if (k === "ldate") { S.legs[+i].date = el.value; var nx = document.getElementById("mdate" + (+i + 1)); if (nx && el.value) nx.min = el.value; }
    if (k === "depart") {
      if (S.ret && S.depart > S.ret) { S.ret = ""; renderFlight("#ret"); }
      else { var r = document.getElementById("ret"); if (r) r.min = S.depart || todayISO(); }
    }
    if (k === "cabin") { var o = document.getElementById("cabin") || document.getElementById("cabin2"); if (o) o.value = S.cabin; }
  }
  function onFlightSubmit(e) {
    e.preventDefault();
    if (validateFlight()) { S.errors = {}; renderFlight(); openModal("flight"); }
    else { renderFlight(); firstErrorFocus(); }
  }

  /* =========================================================
     MODALS
     ========================================================= */
  function openModal(kind) { M = kind; renderModal(true); document.body.style.overflow = "hidden"; }
  function closeModal() {
    M = null; $("#modalRoot").innerHTML = ""; document.body.style.overflow = "";
    P.sent = false; V.sent = false; P.errors = {}; V.errors = {};
  }
  function fld(id, label, inner) { return "<div><label class=\"label\" for=\"" + id + "\">" + esc(label) + "</label>" + inner + "</div>"; }
  function inp(id, key, val, type, extra) {
    return '<input id="' + id + '" class="field" data-m="' + key + '" type="' + (type || "text") + '" value="' + esc(val) + '" ' + (extra || "") + " />";
  }
  function okBox(title, text, msg) {
    return '<div class="okbox"><span class="tick">' + icon("check", "ic-28") + "</span><h4>" + esc(title) + "</h4><p>" + esc(text) + "</p>" +
      '<button type="button" class="btn-wa block lg" data-act="wa" data-msg="' + esc(msg) + '">' + icon("wa", "ic-20") + " " + esc(t("v.open")) + "</button></div>";
  }
  function visaOf(id) { return VISA.filter(function (v) { return v.id === id; })[0]; }
  function visaMessage() {
    var v = visaOf(V.id), m = [t("v.msg1", { c: L2(v.country), t: L2(v.type) }), t("ln.name", { v: V.name }), t("ln.phone", { v: V.phone }), t("v.msgApp", { v: numTxt(V.people) })];
    if (V.date) m.push(t("v.msgDate", { v: fmtDate(V.date) }));
    m.push(t("v.msgEnd")); return m.join("\n");
  }
  function pkgOf(id) { return PACKAGES.filter(function (p) { return p.id === id; })[0]; }
  function priceStr(p) { return "$" + String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function pkgMessage() {
    var p = pkgOf(P.sel), m = [t("pk.msg", { t: L2(p.title), p: priceStr(p), n: L2(NOTE_PER) }), "", t("ln.name", { v: P.name }), t("ln.phone", { v: P.phone }), t("pk.msgTrav", { v: numTxt(P.trav) })];
    if (P.date) m.push(t("pk.msgDate", { v: fmtDate(P.date) }));
    m.push("", t("pk.msgEnd")); return m.join("\n");
  }
  var NOTE_PER = null; // set below once t() is usable
  function L2(arr) { return arr[idx()]; }
  function renderModal(first) {
    if (!M) return;
    var title, body;
    if (M === "flight") {
      title = t("fm.title");
      body = '<div class="sum"><span class="tag">' + esc(tripLabel()) + "</span><ul>" + routeLines().map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") +
        "<li>" + esc(t("ln.pax", { v: paxText() })) + "</li><li>" + esc(t("ln.cabin", { v: CABINS[S.cabin][idx()] })) + "</li></ul></div>" +
        '<div class="g2" style="margin-top:1rem">' + fld("fq-name", t("fm.name"), inp("fq-name", "name", S.name, "text", 'autocomplete="name"')) +
        fld("fq-phone", t("fm.phone"), inp("fq-phone", "phone", S.phone, "tel", 'autocomplete="tel" inputmode="tel"')) + "</div>" +
        '<button type="button" class="btn-wa block lg" style="margin-top:1.25rem" data-act="fsend">' + icon("wa", "ic-20") + " " + esc(t("fm.send")) + "</button>" +
        '<button type="button" class="btn-ghost" data-act="mclose">' + esc(t("fm.edit")) + "</button>";
    } else if (M === "visa") {
      var v = visaOf(V.id); title = t("v.modal", { c: L2(v.country) });
      if (V.sent) body = okBox(t("v.sentT"), t("v.sentP"), visaMessage());
      else {
        body = '<form data-form="visa" novalidate class="stack"><p class="vchip">' + esc(L2(v.country) + " – " + L2(v.type)) + "</p>" +
          fld("vm-name", t("v.name"), inp("vm-name", "name", V.name, "text", 'autocomplete="name"' + (V.errors.name ? ' aria-invalid="true"' : ""))) + (V.errors.name ? '<p class="err">' + esc(V.errors.name) + "</p>" : "") +
          fld("vm-phone", t("v.phone"), inp("vm-phone", "phone", V.phone, "tel", 'autocomplete="tel" inputmode="tel" placeholder="07xx xxx xxx"' + (V.errors.phone ? ' aria-invalid="true"' : ""))) + (V.errors.phone ? '<p class="err">' + esc(V.errors.phone) + "</p>" : "") +
          '<div class="g2 always">' + fld("vm-date", t("v.date"), inp("vm-date", "date", V.date, "date", 'min="' + todayISO() + '"')) +
          fld("vm-people", t("v.people"), '<select id="vm-people" class="field" data-m="people">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '"' + (String(n) === String(V.people) ? " selected" : "") + ">" + numTxt(n) + "</option>"; }).join("") + "</select>") + "</div>" +
          '<button type="submit" class="btn-wa block lg">' + icon("wa", "ic-20") + " " + esc(t("v.submit")) + "</button></form>";
      }
    } else {
      var p = pkgOf(P.sel); title = t("pk.modal");
      var sum = '<div class="pk-sum"><div class="th">' + pkgImg(p, 300) + "</div><div><p>" + esc(L2(p.title)) + "</p><p>" + esc(durTxt(p)) + " · " + esc(t("pk.from")) + " <b dir=\"ltr\">" + priceStr(p) + "</b> " + esc(t("pk.per")) + "</p></div></div>";
      if (P.sent) body = sum + okBox(t("pk.sentT"), t("pk.sentP"), pkgMessage());
      else body = sum + '<form data-form="pkg" novalidate class="stack">' +
        fld("pm-name", t("v.name"), inp("pm-name", "name", P.name, "text", 'autocomplete="name"' + (P.errors.name ? ' aria-invalid="true"' : ""))) + (P.errors.name ? '<p class="err">' + esc(P.errors.name) + "</p>" : "") +
        fld("pm-phone", t("v.phone"), inp("pm-phone", "phone", P.phone, "tel", 'autocomplete="tel" inputmode="tel" placeholder="07xx xxx xxx"' + (P.errors.phone ? ' aria-invalid="true"' : ""))) + (P.errors.phone ? '<p class="err">' + esc(P.errors.phone) + "</p>" : "") +
        '<div class="g2 always">' + fld("pm-trav", t("pk.trav"), '<select id="pm-trav" class="field" data-m="trav">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return '<option value="' + n + '"' + (String(n) === String(P.trav) ? " selected" : "") + ">" + numTxt(n) + "</option>"; }).join("") + "</select>") +
        fld("pm-date", t("pk.date"), inp("pm-date", "date", P.date, "date", 'min="' + todayISO() + '"')) + "</div>" +
        '<button type="submit" class="btn-wa block lg">' + icon("wa", "ic-20") + " " + esc(t("pk.submit")) + "</button></form>";
    }
    $("#modalRoot").innerHTML = '<div class="overlay" data-act="overlay"><div class="dialog" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<div class="dlg-head"><h3>' + esc(title) + '</h3><button type="button" class="dlg-close" data-act="mclose" aria-label="' + esc(t("fm.close")) + '">' + icon("close", "ic-20") + "</button></div>" +
      '<div class="dlg-body">' + body + "</div></div></div>";
    var f = $("#modalRoot [aria-invalid=\"true\"]") || (first ? $("#modalRoot .field") : null);
    if (f && f.type !== "date") f.focus();
  }
  function modTarget() { return M === "flight" ? S : M === "visa" ? V : P; }
  function onModalClick(e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var a = b.getAttribute("data-act");
    if (a === "overlay") { if (e.target === b) closeModal(); }
    else if (a === "mclose") closeModal();
    else if (a === "fsend") {
      var msg = flightMessage();
      saveInquiry({ type: "flight", name: S.name, phone: S.phone, message: msg, details: { trip: S.trip, from: S.from, to: S.to, depart: S.depart, ret: S.ret, legs: S.trip === "multi" ? S.legs : undefined, adults: S.adults, children: S.children, infants: S.infants, cabin: CABINS[S.cabin][0] } });
      openWA(msg);
    }
    else if (a === "wa") openWA(b.getAttribute("data-msg"));
  }
  function onModalInput(e) {
    var k = e.target.getAttribute("data-m"); if (!k) return;
    modTarget()[k] = e.target.value;
  }
  function onModalSubmit(e) {
    e.preventDefault();
    var kind = e.target.getAttribute("data-form"), o = kind === "visa" ? V : P, er = {};
    if (o.name.trim().length < 2) er.name = t("er.name");
    if (o.phone.replace(/\D/g, "").length < 9) er.phone = t("er.phone");
    o.errors = er;
    if (Object.keys(er).length) { renderModal(); return; }
    if (kind === "visa") {
      var v = visaOf(V.id), m = visaMessage();
      saveInquiry({ type: "visa", name: V.name, phone: V.phone, message: m, details: { country: v.country[0], visaType: v.type[0], people: V.people, travelDate: V.date } });
      V.sent = true; renderModal(); openWA(m);
    } else {
      var p = pkgOf(P.sel), m2 = pkgMessage();
      saveInquiry({ type: "package", name: P.name, phone: P.phone, message: m2, details: { package: p.title[0], price: priceStr(p), travelers: P.trav, date: P.date } });
      P.sent = true; renderModal(); openWA(m2);
    }
  }

  /* =========================================================
     STATIC / SECTION RENDERERS
     ========================================================= */
  var NAV = [["nav.home", "#home"], ["nav.flights", "#flights"], ["nav.visa", "#visa"], ["nav.hajj", "#packages"], ["nav.pkgs", "#packages"], ["nav.about", "#about"], ["nav.contact", "#contact"]];
  function renderNav() {
    var d = NAV.map(function (n) { return '<a href="' + n[1] + '">' + esc(t(n[0])) + "</a>"; }).join("");
    $("#navDesktop").innerHTML = d; $("#navMobileGrid").innerHTML = d;
    $("#footLinks").innerHTML = NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + esc(t(n[0])) + "</a></li>"; }).join("");
    $("#footServices").innerHTML = SERVICES.map(function (s) { return '<li><a href="' + s.href + '">' + esc(L2(s.title)) + "</a></li>"; }).join("");
  }
  function renderHero() {
    $("#heroPoints").innerHTML = [1, 2, 3, 4].map(function (i) { return "<li>" + icon("check", "ic-16 gold") + esc(t("hp." + i)) + "</li>"; }).join("");
  }
  function renderServices() {
    var h = SERVICES.map(function (s) {
      return '<article class="svc' + (s.premium ? " premium" : "") + '">' + (s.premium ? '<span class="svc-badge">' + esc(t("svc.premium")) + "</span>" : "") +
        '<span class="svc-ico">' + icon(s.icon, "ic-24") + "</span><h3>" + esc(L2(s.title)) + "</h3><p>" + esc(L2(s.text)) + "</p>" +
        '<ul class="chips">' + s.items.map(function (i) { return "<li>" + esc(L2(i)) + "</li>"; }).join("") + "</ul>" +
        '<a class="svc-cta" href="' + s.href + '">' + esc(L2(s.cta)) + " " + icon("arrow", "ic-16", false, true) + "</a></article>";
    }).join("");
    h += '<article class="svc-help"><h3>' + esc(t("svc.helpT")) + "</h3><p>" + esc(t("svc.helpP")) + '</p><a href="#contact">' + esc(t("svc.helpB")) + " " + icon("arrow", "ic-16", false, true) + "</a></article>";
    $("#svcGrid").innerHTML = h;
    $("#airlineList").innerHTML = AIRLINES.map(function (a) { return "<li>" + esc(L2(a)) + "</li>"; }).join("");
  }
  function renderVisa() {
    $("#visaTabs").innerHTML = VISA.map(function (v) {
      return '<button type="button" role="tab" class="vtab" aria-selected="' + (v.id === V.id) + '" data-act="vtab" data-id="' + v.id + '"><span class="vcode">' + v.code + "</span>" + esc(L2(v.country)) + "</button>";
    }).join("");
    var v = visaOf(V.id), c = L2(v.country);
    $("#visaBody").innerHTML = '<div><p class="v-type">' + esc(L2(v.type)) + '</p><h3 class="v-title">' + esc(t("v.req", { c: c })) + "</h3>" +
      '<dl class="v-dl">' + [["v.passport", v.passport], ["v.photos", v.photos], ["v.tazkira", v.tazkira], ["v.proc", v.processing]].map(function (r) {
        return "<div><dt>" + esc(t(r[0])) + "</dt><dd>" + esc(L2(r[1])) + "</dd></div>";
      }).join("") + "</dl>" +
      '<h4 class="v-h4">' + esc(t("v.docs")) + '</h4><ul class="v-docs">' + v.docs.map(function (d) { return "<li>" + icon("check", "ic-16") + "<span>" + esc(L2(d)) + "</span></li>"; }).join("") + "</ul>" +
      '<div class="v-fee"><div><p class="k">' + esc(t("v.fee")) + '</p><p class="p">' + L2(v.fee) + '</p></div><p class="n">' + esc(L2(v.note)) + "</p></div>" +
      '<p class="v-foot">' + esc(t("v.foot")) + "</p></div>" +
      '<aside class="v-aside"><h4>' + esc(t("v.ready")) + "</h4><p>" + esc(t("v.guide", { c: c })) + '</p><button type="button" class="btn-navy" data-act="vapply">' + esc(t("v.apply", { c: L2(v.short) })) + "</button>" +
      '<a class="btn-wa block" target="_blank" rel="noopener noreferrer" href="' + esc(waLink(t("v.askMsg", { c: c }))) + '">' + icon("wa", "ic-20") + " " + esc(t("v.ask")) + "</a></aside>";
  }
  function durTxt(p) { return nd(L2(p.dur)); }
  function pkgImg(p, w) {
    return '<img src="' + photoUrl(p.img, w || 800) + '" alt="' + esc(L2(p.title)) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'img-fail\')" />';
  }
  var FILTERS = ["all", "umrah", "international", "domestic"];
  function renderPackages() {
    $("#pkgFilters").innerHTML = FILTERS.map(function (f) {
      return '<button type="button" role="tab" class="pill" aria-selected="' + (filter === f) + '" data-act="pfilter" data-f="' + f + '">' + esc(t("pf." + f)) + "</button>";
    }).join("");
    $("#pkgGrid").innerHTML = PACKAGES.filter(function (p) { return filter === "all" || p.cat === filter; }).map(function (p) {
      return '<article class="pkg' + (p.premium ? " premium" : "") + '"><div class="pkg-img">' + pkgImg(p) + '<div class="pkg-shade"></div>' +
        (p.badge ? '<span class="pkg-badge">' + esc(L2(p.badge)) + "</span>" : "") +
        '<span class="pkg-price"><small>' + esc(t("pk.from")) + '</small><b dir="ltr">' + priceStr(p) + "</b></span>" +
        '<span class="pkg-dur">' + icon("clock", "ic-14") + " " + esc(durTxt(p)) + "</span></div>" +
        '<div class="pkg-body"><h3>' + esc(L2(p.title)) + "</h3><p>" + esc(L2(p.hl)) + "</p>" +
        '<ul class="chips">' + p.inc.map(function (k) { return "<li>" + icon("check", "ic-14") + esc(L2(INC[k])) + "</li>"; }).join("") + "</ul>" +
        '<button type="button" class="btn-book" data-act="book" data-id="' + p.id + '">' + esc(t("pk.book")) + "</button></div></article>";
    }).join("");
  }
  function renderWhy() {
    $("#whyGrid").innerHTML = WHY.map(function (w) {
      return '<div class="why"><span class="why-ico">' + icon(w.icon, "ic-24") + "</span><h3>" + esc(L2(w.title)) + "</h3><p>" + esc(L2(w.text)) + "</p></div>";
    }).join("");
    $("#statGrid").innerHTML = STATS.map(function (s) {
      var val = RTL() ? nd(s[0]) : s[0];
      return '<div><dt class="sr-only">' + esc(L2(s[1])) + '</dt><dd><bdi dir="ltr">' + esc(val) + '</bdi></dd><p class="sl">' + esc(L2(s[1])) + "</p></div>";
    }).join("");
    var q = RTL() ? ["«", "»"] : ["“", "”"], stars = "";
    for (var i = 0; i < 5; i++) stars += icon("star", "ic-16", true);
    $("#testiGrid").innerHTML = TESTI.map(function (x) {
      var nm = L2(x.name);
      return '<figure class="testi"><div class="stars" role="img" aria-label="' + esc(t("why.stars")) + '">' + stars + "</div><blockquote>" + q[0] + esc(L2(x.text)) + q[1] +
        '</blockquote><figcaption><span class="avatar" aria-hidden="true">' + esc(nm.charAt(0)) + '</span><span><span class="nm">' + esc(nm) + '</span><span class="pl">' + esc(L2(x.place)) + "</span></span></figcaption></figure>";
    }).join("");
  }
  function renderContact() {
    var h, subs = ["cf.s1", "cf.s2", "cf.s3", "cf.s4", "cf.s5", "cf.s6"];
    function e(k) { return C.errors[k] ? '<p class="err">' + esc(C.errors[k]) + "</p>" : ""; }
    function cin(id, k, type, extra) { return '<input id="' + id + '" class="field" data-c="' + k + '" type="' + type + '" value="' + esc(C[k]) + '"' + (C.errors[k] ? ' aria-invalid="true"' : "") + " " + (extra || "") + " />"; }
    if (C.done) {
      h = '<div class="done"><span class="tick">' + icon("check", "ic-28") + "</span><h3>" + esc(t("cf.thanks", { n: C.name.trim().split(/\s+/)[0] })) + "</h3><p>" + esc(t("cf.done")) + "</p>" +
        '<button type="button" class="btn-wa lg" data-act="cwa">' + icon("wa", "ic-20") + " " + esc(t("cf.cont")) + '</button><button type="button" class="again" data-act="cagain">' + esc(t("cf.again")) + "</button></div>";
    } else {
      h = '<form class="cform" id="cForm" novalidate><h3>' + esc(t("cf.title")) + "</h3>" +
        '<div class="cf-row"><div><label class="label" for="c-name">' + esc(t("v.name")) + "</label>" + cin("c-name", "name", "text", 'autocomplete="name"') + e("name") + "</div>" +
        '<div><label class="label" for="c-phone">' + esc(t("v.phone")) + "</label>" + cin("c-phone", "phone", "tel", 'autocomplete="tel" inputmode="tel" placeholder="07xx xxx xxx"') + e("phone") + "</div>" +
        '<div><label class="label" for="c-email">' + esc(t("cf.email")) + "</label>" + cin("c-email", "email", "email", 'autocomplete="email"') + e("email") + "</div>" +
        '<div><label class="label" for="c-subject">' + esc(t("cf.subject")) + '</label><select id="c-subject" class="field" data-c="subject">' +
        subs.map(function (k, i) { return '<option value="' + i + '"' + (i === C.subject ? " selected" : "") + ">" + esc(t(k)) + "</option>"; }).join("") + "</select></div></div>" +
        '<div><label class="label" for="c-msg">' + esc(t("cf.msg")) + '</label><textarea id="c-msg" class="field" rows="4" data-c="message"' + (C.errors.message ? ' aria-invalid="true"' : "") + ' placeholder="' + esc(t("cf.ph")) + '">' + esc(C.message) + "</textarea>" + e("message") + "</div>" +
        '<button type="submit" class="btn-submit">' + icon("chat", "ic-20") + " " + esc(t("cf.send")) + "</button></form>";
    }
    $("#contactForm").innerHTML = h;
  }
  function contactMessage() {
    return [t("cf.msg1", { n: C.name }), t("cf.topic", { v: t("cf.s" + (C.subject + 1)) }), C.message, t("ln.phone", { v: C.phone })].join("\n");
  }
  function renderFooter() {
    var keys = Object.keys(PHOTO);
    $("#creditList").innerHTML = keys.map(function (k) {
      var p = PHOTO[k], nm = lang === "en" ? p.place : (PLACE[p.place] || p.place);
      return '<a href="' + commonsPage(p.f) + '" target="_blank" rel="noopener noreferrer">' + esc(nm) + " (<bdi>" + esc(p.by) + "</bdi>)</a>";
    }).join(" · ");
    $("#copyText").textContent = t("foot.copy", { y: nd(new Date().getFullYear()) });
  }
  function applyStatic() {
    $$("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    $$("[data-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-aria"))); });
    document.title = t("meta.title");
    var wl = waLink(t("wa.hello"));
    ["headWa", "headWaIcon", "footWa", "ctWa", "fab"].forEach(function (id) { var el = document.getElementById(id); if (el) el.href = wl; });
  }
  function renderAll() {
    applyStatic(); renderNav(); renderHero(); renderFlight(); renderServices(); renderVisa(); renderPackages(); renderWhy(); renderContact(); renderFooter();
    if (M) renderModal();
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("am_lang", l); } catch (e) { }
    var h = document.documentElement;
    h.lang = l; h.dir = l === "en" ? "ltr" : "rtl";
    $$(".lang-btn").forEach(function (b) { var on = b.getAttribute("data-lang") === l; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
    renderAll();
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    hydrateIcons();
    var img = $("#heroImg");
    img.onerror = function () { img.style.display = "none"; };
    img.referrerPolicy = "no-referrer";
    img.src = photoUrl("hero");
    NOTE_PER = D["pk.per"];

    var fr = $("#flightRoot");
    fr.addEventListener("click", onFlightClick);
    fr.addEventListener("change", onFlightChange);
    fr.addEventListener("submit", onFlightSubmit);

    var mr = $("#modalRoot");
    mr.addEventListener("click", onModalClick);
    mr.addEventListener("input", onModalInput);
    mr.addEventListener("change", onModalInput);
    mr.addEventListener("submit", onModalSubmit);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && M) closeModal(); });

    $("#visaTabs").addEventListener("click", function (e) {
      var b = e.target.closest('[data-act="vtab"]'); if (!b) return;
      V.id = b.getAttribute("data-id"); renderVisa();
    });
    $("#visaBody").addEventListener("click", function (e) {
      if (e.target.closest('[data-act="vapply"]')) { V.sent = false; V.errors = {}; openModal("visa"); }
    });
    $("#pkgFilters").addEventListener("click", function (e) {
      var b = e.target.closest('[data-act="pfilter"]'); if (!b) return;
      filter = b.getAttribute("data-f"); renderPackages();
    });
    $("#pkgGrid").addEventListener("click", function (e) {
      var b = e.target.closest('[data-act="book"]'); if (!b) return;
      P.sel = b.getAttribute("data-id"); P.sent = false; P.errors = {}; openModal("pkg");
    });

    var cf = $("#contactForm");
    cf.addEventListener("input", function (e) {
      var k = e.target.getAttribute("data-c"); if (!k) return;
      C[k] = k === "subject" ? +e.target.value : e.target.value;
    });
    cf.addEventListener("change", function (e) { var k = e.target.getAttribute("data-c"); if (k === "subject") C.subject = +e.target.value; });
    cf.addEventListener("submit", function (e) {
      e.preventDefault();
      var er = {};
      if (C.name.trim().length < 2) er.name = t("er.name");
      if (C.phone.replace(/\D/g, "").length < 9) er.phone = t("er.phone");
      if (C.email && !/^\S+@\S+\.\S+$/.test(C.email)) er.email = t("er.email");
      if (C.message.trim().length < 5) er.message = t("er.msg");
      C.errors = er;
      if (Object.keys(er).length) { renderContact(); var bad = $('#contactForm [aria-invalid="true"]'); if (bad) bad.focus(); return; }
      var m = contactMessage();
      saveInquiry({ type: "contact", name: C.name, phone: C.phone, email: C.email, message: C.message, details: { subject: CF_EN[C.subject] } });
      C.done = true; renderContact(); openWA(m);
    });
    cf.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      if (b.getAttribute("data-act") === "cwa") openWA(contactMessage());
      if (b.getAttribute("data-act") === "cagain") { C = { name: "", phone: "", email: "", subject: 0, message: "", errors: {}, done: false }; renderContact(); }
    });

    $$(".lang-btn").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });

    var burger = $("#burger"), nm = $("#navMobile");
    function setNav(open) {
      nm.hidden = !open; burger.setAttribute("aria-expanded", open);
      burger.innerHTML = icon(open ? "close" : "menu", "ic-20");
    }
    burger.addEventListener("click", function () { setNav(nm.hidden); });
    nm.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1280) setNav(false); });

    var header = $("#header");
    function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    var saved = "en";
    try { saved = localStorage.getItem("am_lang") || "en"; } catch (e) { }
    setLang(LANGS.indexOf(saved) > -1 ? saved : "en");
  }
  var CF_EN = ["Flight ticket", "Visa service", "Hajj & Umrah", "Hotel & transfer", "Domestic tour", "Other"];

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
