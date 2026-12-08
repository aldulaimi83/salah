// Athan app for salah.youooo.com — prayer times, athan alerts, Qibla compass, tasbeeh.
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const STORE = "salah_athan_v1";
  const store = {
    load() { try { return JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { return {}; } },
    save() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* storage off */ } }
  };

  // ---------- text ----------
  const T = {
    en: {
      appName: "Athan", backLearn: "← Learn Salah", setLocation: "Set your location", nextPrayer: "Next prayer",
      welcomeTitle: "Assalamu alaikum 👋", welcomeText: "Choose your location to see today's prayer times. They update automatically wherever you are.",
      useMyLocation: "📍 Use my location", searchCity: "🔎 Search a city", alertsTitle: "Athan alerts",
      alertsOff: "Turn on alerts so the athan plays at each prayer time.", alertsOn: "On ✓ — the athan will play while the app is open.",
      alertsBlocked: "Notifications are blocked in your browser settings. The athan still plays while the app is open.",
      turnOn: "Turn on", turnedOn: "On ✓",
      openHint: "Tip: tap the bell next to a prayer to choose athan 🔊, a silent notification 🔔 or nothing 🔕. The athan plays while this app is open; phones pause websites when they are locked, so keep it open (the screen can dim) for the athan.",
      qiblaTitle: "Qibla direction", startCompass: "🧭 Start compass", compassOn: "🧭 Compass on",
      qiblaHint: "Hold your phone flat, away from metal and magnets. Turn slowly until the Kaaba 🕋 reaches the arrow at the top.",
      qiblaInfo: "The Qibla is {deg}° from North ({dir}) · {km} km to Makkah",
      facing: "✓ You are facing the Qibla", turn: "Turn {side} {deg}°", left: "left", right: "right",
      noCompass: "No compass on this device. Face North, then turn {deg}° to the right.", needLoc: "Set your location first.",
      afterPrayer: "After prayer 33·33·34", freeCount: "Free counter", reset: "↺ Reset", todayTotal: "Today: {n} · All time: {all}",
      afterDone: "Complete ✓ Now say: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
      settings: "Settings", location: "Location", autoLoc: "Update automatically from my phone's location", calc: "Calculation", method: "Method",
      asr: "Asr time", asrStd: "Standard (Shafi'i, Maliki, Hanbali)", asrHanafi: "Hanafi", highLat: "Far north / south",
      hlAngle: "Angle based (recommended)", hlMiddle: "Middle of the night", hlSeventh: "One seventh of the night",
      autoMethod: "The method is chosen for your region automatically. Change it to match your local mosque.",
      adjustTitle: "Adjust minutes (to match your mosque)", athanSound: "Athan sound", fajrVoice: "Fajr athan", otherVoice: "Other prayers",
      testFajr: "▶ Test Fajr", testOther: "▶ Test athan", volume: "Volume", install: "Install the app",
      installText: "Add it to your home screen to open it like an app.", installIos: "On iPhone: tap Share ⬆️ in Safari, then “Add to Home Screen”.",
      installed: "Installed ✓ — you're using the app.", installBtn: "⬇ Install", credits: "Credits",
      duaHint: "After the athan, say the du'a for the Prophet ﷺ", stop: "■ Stop",
      tabTimes: "Prayer", tabQibla: "Qibla", tabTasbeeh: "Tasbeeh", tabSettings: "Settings",
      finding: "Finding your location…", locFail: "Couldn't get your location. Allow location access, or search for your city.",
      noResults: "No places found.", myLocation: "My location", timeTo: "{name} in", now: "It's time for {name}",
      notifTitle: "🕌 Time for {name}", notifBody: "{name} · {time} · {place}",
      modeAthan: "Athan", modeNotif: "Notification", modeOff: "Off",
      names: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", jumuah: "Jumu'ah", asr: "Asr", maghrib: "Maghrib", isha: "Isha" },
      dirs: ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"]
    },
    ar: {
      appName: "الأذان", backLearn: "→ تعلّم الصلاة", setLocation: "اختر موقعك", nextPrayer: "الصلاة القادمة",
      welcomeTitle: "السلام عليكم 👋", welcomeText: "اختر موقعك لتظهر مواقيت الصلاة اليوم. تتحدث تلقائياً أينما كنت.",
      useMyLocation: "📍 استخدم موقعي", searchCity: "🔎 ابحث عن مدينة", alertsTitle: "تنبيهات الأذان",
      alertsOff: "فعّل التنبيهات ليُرفع الأذان في كل وقت صلاة.", alertsOn: "مفعّلة ✓ — يُرفع الأذان والتطبيق مفتوح.",
      alertsBlocked: "الإشعارات محظورة في إعدادات المتصفح. سيُرفع الأذان والتطبيق مفتوح.",
      turnOn: "تفعيل", turnedOn: "مفعّل ✓",
      openHint: "اضغط على الجرس بجانب الصلاة لاختيار: أذان 🔊 أو إشعار صامت 🔔 أو إيقاف 🔕. يُرفع الأذان والتطبيق مفتوح؛ الهواتف توقف المواقع عند قفل الشاشة، لذا اترك التطبيق مفتوحاً (يمكن أن تخفت الشاشة).",
      qiblaTitle: "اتجاه القبلة", startCompass: "🧭 تشغيل البوصلة", compassOn: "🧭 البوصلة تعمل",
      qiblaHint: "أمسك الهاتف بشكل مسطح بعيداً عن المعادن والمغناطيس، واستدر ببطء حتى تصل الكعبة 🕋 إلى السهم في الأعلى.",
      qiblaInfo: "القبلة على بعد {deg}° من الشمال ({dir}) · {km} كم إلى مكة",
      facing: "✓ أنت تتجه إلى القبلة", turn: "استدر {side} {deg}°", left: "يساراً", right: "يميناً",
      noCompass: "لا توجد بوصلة في هذا الجهاز. اتجه إلى الشمال ثم استدر {deg}° إلى اليمين.", needLoc: "اختر موقعك أولاً.",
      afterPrayer: "بعد الصلاة ٣٣·٣٣·٣٤", freeCount: "عدّاد حر", reset: "↺ تصفير", todayTotal: "اليوم: {n} · المجموع: {all}",
      afterDone: "تمّ ✓ ثم قل: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
      settings: "الإعدادات", location: "الموقع", autoLoc: "تحديث تلقائي من موقع الهاتف", calc: "طريقة الحساب", method: "الطريقة",
      asr: "وقت العصر", asrStd: "الجمهور (الشافعي، المالكي، الحنبلي)", asrHanafi: "الحنفي", highLat: "المناطق الشمالية / الجنوبية البعيدة",
      hlAngle: "حسب الزاوية (موصى به)", hlMiddle: "منتصف الليل", hlSeventh: "سُبع الليل",
      autoMethod: "تُختار الطريقة تلقائياً حسب منطقتك. غيّرها لتطابق مسجدك.",
      adjustTitle: "تعديل الدقائق (لتطابق مسجدك)", athanSound: "صوت الأذان", fajrVoice: "أذان الفجر", otherVoice: "باقي الصلوات",
      testFajr: "▶ تجربة الفجر", testOther: "▶ تجربة الأذان", volume: "مستوى الصوت", install: "تثبيت التطبيق",
      installText: "أضفه إلى الشاشة الرئيسية ليفتح كتطبيق.", installIos: "في الآيفون: اضغط مشاركة ⬆️ في سفاري ثم “إضافة إلى الشاشة الرئيسية”.",
      installed: "مثبّت ✓ — أنت تستخدم التطبيق.", installBtn: "⬇ تثبيت", credits: "المصادر",
      duaHint: "بعد الأذان قل الدعاء للنبي ﷺ", stop: "■ إيقاف",
      tabTimes: "الصلاة", tabQibla: "القبلة", tabTasbeeh: "التسبيح", tabSettings: "الإعدادات",
      finding: "جارٍ تحديد موقعك…", locFail: "تعذّر تحديد موقعك. اسمح بالوصول إلى الموقع أو ابحث عن مدينتك.",
      noResults: "لا توجد نتائج.", myLocation: "موقعي", timeTo: "{name} بعد", now: "حان وقت {name}",
      notifTitle: "🕌 حان وقت صلاة {name}", notifBody: "{name} · {time} · {place}",
      modeAthan: "أذان", modeNotif: "إشعار", modeOff: "إيقاف",
      names: { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", jumuah: "الجمعة", asr: "العصر", maghrib: "المغرب", isha: "العشاء" },
      dirs: ["الشمال", "الشمال الشرقي", "الشرق", "الجنوب الشرقي", "الجنوب", "الجنوب الغربي", "الغرب", "الشمال الغربي"]
    }
  };

  // ---------- athan recordings ----------
  const VOICES = {
    khalafFajr: { en: "Fajr — Ahmed Khalaf", ar: "أذان الفجر — أحمد خلف", file: "audio/fajr-ahmed-khalaf.mp3", fajr: true },
    malmoFajr: { en: "Fajr — Malmö Mosque", ar: "أذان الفجر — مسجد مالمو", file: "audio/fajr-malmo-mosque.mp3", fajr: true },
    khalaf1: { en: "Ahmed Khalaf (1)", ar: "أحمد خلف (1)", file: "audio/athan-ahmed-khalaf-1.mp3" },
    khalaf2: { en: "Ahmed Khalaf (2)", ar: "أحمد خلف (2)", file: "audio/athan-ahmed-khalaf-2.mp3" },
    madinah: { en: "The Prophet's Mosque (Madinah)", ar: "المسجد النبوي (المدينة)", file: "audio/athan-prophets-mosque.mp3" },
    adam: { en: "Adam", ar: "آدم", file: "audio/athan-adam.mp3" },
    andrewler: { en: "Andrewler", ar: "أندرولر", file: "audio/athan-andrewler.mp3" },
    beep: { en: "Gentle chime (no voice)", ar: "تنبيه خفيف (بدون صوت أذان)", chime: true }
  };

  const PRAYERS = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
  const ICONS = { fajr: "🌄", sunrise: "☀️", dhuhr: "🌞", asr: "🌤️", maghrib: "🌇", isha: "🌙" };
  const DHIKR = [
    { ar: "سُبْحَانَ اللَّهِ", tr: "SubhanAllah", en: "Glory be to Allah", t: 33 },
    { ar: "الْحَمْدُ لِلَّهِ", tr: "Alhamdulillah", en: "All praise is for Allah", t: 33 },
    { ar: "اللَّهُ أَكْبَرُ", tr: "Allahu Akbar", en: "Allah is the Greatest", t: 34 },
    { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "La ilaha illa Allah", en: "There is no god but Allah", t: 100 },
    { ar: "أَسْتَغْفِرُ اللَّهَ", tr: "Astaghfirullah", en: "I seek Allah's forgiveness", t: 100 },
    { ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", tr: "SubhanAllahi wa bihamdihi", en: "Glory and praise be to Allah", t: 100 },
    { ar: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", tr: "La hawla wa la quwwata illa billah", en: "No power except with Allah", t: 100 },
    { ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", tr: "Allahumma salli 'ala Muhammad", en: "O Allah, send blessings on Muhammad", t: 100 }
  ];

  // ---------- state ----------
  const deviceTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return "UTC"; } })();
  let savedLang = null; try { savedLang = localStorage.getItem("salah_kids_language"); } catch (e) { /* */ }
  const S = Object.assign({
    lang: savedLang === "ar" || (!savedLang && /^ar/i.test(navigator.language || "")) ? "ar" : "en",
    loc: null, autoLoc: true, method: null, asr: null, methodAuto: true, highLat: "angle", adjust: {},
    modes: { fajr: "athan", sunrise: "off", dhuhr: "athan", asr: "athan", maghrib: "athan", isha: "athan" },
    fajrVoice: "khalafFajr", otherVoice: "khalaf1", vol: 0.9, alerts: false, fired: {},
    tas: { mode: "after", idx: 0, count: 0, target: 33, sound: false, today: 0, day: "", all: 0 }, tab: "times"
  }, store.load());
  if (!VOICES[S.fajrVoice]) S.fajrVoice = "khalafFajr";
  if (!VOICES[S.otherVoice] || VOICES[S.otherVoice].fajr) S.otherVoice = "khalaf1";
  const t = (k, vars) => { let s = (T[S.lang][k] ?? T.en[k] ?? k); if (vars) Object.keys(vars).forEach((v) => { s = s.replace("{" + v + "}", vars[v]); }); return s; };
  const nameOf = (k, date) => (k === "dhuhr" && date && weekdayIn(date) === 5 ? T[S.lang].names.jumuah : T[S.lang].names[k]);

  // ---------- time helpers (always in the location's time zone) ----------
  const tz = () => (S.loc && S.loc.tz) || deviceTz;
  function ymdIn(date) {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: tz(), year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
    const [y, m, d] = p.split("-").map(Number); return { y, m, d, key: p };
  }
  function weekdayIn(date) { const w = new Intl.DateTimeFormat("en-US", { timeZone: tz(), weekday: "short" }).format(date); return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(w); }
  const loc = () => (S.lang === "ar" ? "ar-u-nu-latn" : "en-US");
  const fmtTime = (d) => (d ? new Intl.DateTimeFormat(loc(), { timeZone: tz(), hour: "numeric", minute: "2-digit" }).format(d) : "—");
  function hijriMonth(date) {
    try { const p = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { timeZone: tz(), month: "numeric" }).formatToParts(date).find((x) => x.type === "month"); return Number(p && p.value); } catch (e) { return 0; }
  }
  function timesFor(date) {
    if (!S.loc) return null;
    const { y, m, d } = ymdIn(date);
    return PrayTimes.compute(y, m, d, S.loc.lat, S.loc.lng, { method: S.method || "MWL", asr: S.asr || "standard", highLat: S.highLat, adjust: S.adjust, elevation: S.loc.elev || 0, ramadan: hijriMonth(date) === 9 });
  }
  function schedule(now) {
    const today = timesFor(now); if (!today) return null;
    const tomorrow = timesFor(new Date(now.getTime() + 86400000));
    const list = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
    let next = list.map((k) => ({ k, at: today[k] })).find((p) => p.at && p.at > now);
    if (!next && tomorrow) next = { k: "fajr", at: tomorrow.fajr, tomorrow: true };
    let current = null; list.forEach((k) => { if (today[k] && today[k] <= now) current = k; });
    if (current === "fajr" && today.sunrise && now >= today.sunrise) current = null; // Fajr ends at sunrise
    return { today, next, current };
  }

  // ---------- language ----------
  function applyLang() {
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
    $$("[data-t]").forEach((el) => { const v = t(el.dataset.t); if (v) el.textContent = v; });
    $("#langBtn").textContent = S.lang === "ar" ? "EN" : "ع";
    fillSelects(); renderAll();
  }

  // ---------- render: prayer times ----------
  function renderTimes() {
    const now = new Date();
    $("#welcome").hidden = !!S.loc;
    $("#nextCard").hidden = !S.loc; $("#timesList").hidden = !S.loc;
    $("#locName").textContent = S.loc ? S.loc.name : t("setLocation");
    $("#gDate").textContent = new Intl.DateTimeFormat(S.lang === "ar" ? "ar-u-nu-latn" : "en-US", { timeZone: tz(), weekday: "long", day: "numeric", month: "long" }).format(now);
    try { $("#hDate").textContent = new Intl.DateTimeFormat(S.lang === "ar" ? "ar-SA-u-ca-islamic-umalqura-nu-latn" : "en-u-ca-islamic-umalqura", { timeZone: tz(), day: "numeric", month: "long", year: "numeric" }).format(now); } catch (e) { $("#hDate").textContent = ""; }
    const sc = schedule(now); if (!sc) return;
    $("#nextName").textContent = nameOf(sc.next.k, sc.next.at);
    $("#nextTime").textContent = fmtTime(sc.next.at);
    $("#timesList").innerHTML = PRAYERS.map((k) => {
      const at = sc.today[k], mode = S.modes[k] || "off";
      const cls = [k === "sunrise" ? "sun" : "", sc.current === k ? "now" : "", at && at <= now && sc.current !== k ? "past" : ""].join(" ");
      const bell = mode === "athan" ? "🔊" : mode === "notif" ? "🔔" : "🔕";
      const label = mode === "athan" ? t("modeAthan") : mode === "notif" ? t("modeNotif") : t("modeOff");
      return `<li class="${cls}"><span class="ic">${ICONS[k]}</span><span class="nm">${nameOf(k, at)}</span><span class="tm">${fmtTime(at)}</span><button type="button" class="bell" data-bell="${k}" aria-label="${nameOf(k, at)}: ${label}" title="${label}">${bell}</button></li>`;
    }).join("");
    tick();
  }
  function tick() {
    const sc = S.loc && schedule(new Date()); if (!sc) return;
    const ms = sc.next.at - new Date();
    if (ms <= 0) { renderTimes(); return; }
    const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
    $("#countdown").textContent = `${h ? h + ":" : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(s).padStart(2, "0")}`;
  }
  function renderAlerts() {
    const perm = "Notification" in window ? Notification.permission : "unsupported";
    const on = S.alerts;
    $("#alertsCard").classList.toggle("on", on);
    $("#alertsText").textContent = on ? (perm === "denied" ? t("alertsBlocked") : t("alertsOn")) : t("alertsOff");
    $("#alertsBtn").textContent = on ? t("turnedOn") : t("turnOn");
  }

  // ---------- athan playback ----------
  const audio = $("#athanAudio");
  let actx = null;
  function chime() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      [0, .45, .9].forEach((d, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), at = actx.currentTime + d;
        o.type = "sine"; o.frequency.value = [659, 784, 988][i];
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.25 * S.vol, at + .03); g.gain.exponentialRampToValueAtTime(.001, at + 1.4);
        o.connect(g).connect(actx.destination); o.start(at); o.stop(at + 1.5);
      });
    } catch (e) { /* no audio */ }
  }
  function playAthan(prayer, title) {
    const v = VOICES[prayer === "fajr" ? S.fajrVoice : S.otherVoice] || VOICES[prayer === "fajr" ? "khalafFajr" : "khalaf1"];
    $("#playTitle").textContent = title || t("now", { name: nameOf(prayer, new Date()) });
    if (v.chime) { chime(); $("#playing").hidden = false; setTimeout(() => { $("#playing").hidden = true; }, 4000); return; }
    audio.volume = S.vol;
    audio.src = v.file;
    $("#playing").hidden = false;
    audio.play().catch(() => { /* blocked until the person taps; the bar stays with Stop */ });
  }
  audio.addEventListener("ended", () => { $("#playing").hidden = true; });
  function stopAthan() { audio.pause(); audio.currentTime = 0; $("#playing").hidden = true; }
  // phones only allow sound after a tap: "unlock" audio on the first tap anywhere
  let unlocked = false;
  document.addEventListener("pointerdown", () => {
    if (unlocked) return; unlocked = true;
    try { audio.muted = true; audio.src = VOICES.khalaf1.file; audio.play().then(() => { audio.pause(); audio.muted = false; }).catch(() => { audio.muted = false; }); } catch (e) { /* */ }
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) { /* */ }
  }, { once: true });

  async function notify(prayer, at) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const title = t("notifTitle", { name: nameOf(prayer, at) });
    const body = t("notifBody", { name: nameOf(prayer, at), time: fmtTime(at), place: S.loc ? S.loc.name : "" });
    try { const reg = await navigator.serviceWorker.ready; reg.showNotification(title, { body, icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "athan-" + prayer, renotify: true }); }
    catch (e) { try { new Notification(title, { body, icon: "icons/icon-192.png" }); } catch (e2) { /* */ } }
  }
  // check every few seconds; fire each prayer once, only within 2 minutes of its time
  function checkAlerts() {
    if (!S.loc) return;
    const now = new Date(), sc = schedule(now); if (!sc) return;
    const day = ymdIn(now).key;
    PRAYERS.forEach((k) => {
      const at = sc.today[k], mode = S.modes[k];
      if (!at || mode === "off") return;
      const key = day + ":" + k, diff = now - at;
      if (diff >= 0 && diff < 120000 && !S.fired[key]) {
        S.fired[key] = 1;
        Object.keys(S.fired).forEach((x) => { if (!x.startsWith(day)) delete S.fired[x]; });
        store.save();
        if (S.alerts || mode === "athan") notify(k, at);
        if (mode === "athan" && k !== "sunrise") playAthan(k);
        renderTimes();
      }
    });
  }

  // ---------- location ----------
  function setLoc(l, fromGps) {
    S.loc = l;
    if (S.methodAuto || !S.method) { const d = PrayTimes.defaultsForZone(l.tz); S.method = d.method; S.asr = S.asr && !S.methodAuto ? S.asr : d.asr; }
    if (fromGps !== undefined) S.autoLoc = !!fromGps;
    store.save(); fillSelects(); renderAll();
  }
  function placeName(lat, lng) {
    return fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=${S.lang === "ar" ? "ar" : "en"}`)
      .then((r) => r.json()).then((j) => [j.city || j.locality || j.principalSubdivision, j.countryName].filter(Boolean).join(", ")).catch(() => "");
  }
  function useGps(quiet) {
    if (!navigator.geolocation) { if (!quiet) alert(t("locFail")); return; }
    if (!quiet) $("#locName").textContent = t("finding");
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = +pos.coords.latitude.toFixed(4), lng = +pos.coords.longitude.toFixed(4);
      // only refresh if we moved more than ~10 km (keeps the name stable at home)
      if (quiet && S.loc && Math.abs(S.loc.lat - lat) < 0.09 && Math.abs(S.loc.lng - lng) < 0.09) return;
      const name = (await placeName(lat, lng)) || `${t("myLocation")} (${lat.toFixed(2)}, ${lng.toFixed(2)})`;
      setLoc({ name, lat, lng, tz: deviceTz, elev: Math.max(0, pos.coords.altitude || 0) }, true);
    }, () => { if (!quiet) { renderTimes(); alert(t("locFail")); } }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
  }
  // city search (Open-Meteo geocoding: free, no key)
  let searchTimer = 0;
  function openSheet() { $("#sheet").hidden = false; $("#cityInput").value = ""; $("#results").innerHTML = ""; setTimeout(() => $("#cityInput").focus(), 50); }
  $("#cityInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer); const q = e.target.value.trim(); if (q.length < 2) { $("#results").innerHTML = ""; return; }
    searchTimer = setTimeout(() => {
      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=${S.lang === "ar" ? "ar" : "en"}&format=json`)
        .then((r) => r.json()).then((j) => {
          const rs = j.results || [];
          $("#results").innerHTML = rs.length ? rs.map((r, i) => `<li><button type="button" data-i="${i}">${r.name}<small>${[r.admin1, r.country].filter(Boolean).join(", ")}</small></button></li>`).join("") : `<li class="muted" style="padding:12px">${t("noResults")}</li>`;
          $$("#results button").forEach((b) => b.addEventListener("click", () => {
            const r = rs[+b.dataset.i];
            setLoc({ name: [r.name, r.country].filter(Boolean).join(", "), lat: r.latitude, lng: r.longitude, tz: r.timezone || deviceTz, elev: Math.max(0, r.elevation || 0) }, false);
            $("#sheet").hidden = true;
          }));
        }).catch(() => { $("#results").innerHTML = `<li class="muted" style="padding:12px">${t("noResults")}</li>`; });
    }, 300);
  });
  $("#sheetClose").addEventListener("click", () => { $("#sheet").hidden = true; });
  $("#sheet").addEventListener("click", (e) => { if (e.target.id === "sheet") $("#sheet").hidden = true; });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-act]"); if (!a) return;
    if (a.dataset.act === "gps") useGps(false); else openSheet();
  });
  $("#locBtn").addEventListener("click", openSheet);

  // bells: athan -> notification -> off
  $("#timesList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bell]"); if (!b) return;
    const k = b.dataset.bell, order = ["athan", "notif", "off"];
    S.modes[k] = order[(order.indexOf(S.modes[k] || "off") + 1) % 3];
    if (k === "sunrise" && S.modes[k] === "athan") S.modes[k] = "notif";
    store.save(); renderTimes();
  });
  $("#alertsBtn").addEventListener("click", async () => {
    S.alerts = true; store.save();
    if ("Notification" in window && Notification.permission === "default") { try { await Notification.requestPermission(); } catch (e) { /* */ } }
    renderAlerts();
  });

  // ---------- Qibla compass ----------
  let heading = null, shown = 0, compassOn = false, lastBuzz = 0;
  function renderQibla() {
    if (!S.loc) { $("#qiblaInfo").textContent = t("needLoc"); return; }
    const q = PrayTimes.qibla(S.loc.lat, S.loc.lng);
    const dir = T[S.lang].dirs[Math.round(q.bearing / 45) % 8];
    $("#qiblaInfo").textContent = t("qiblaInfo", { deg: Math.round(q.bearing), dir, km: Math.round(q.km).toLocaleString(loc()) });
    $("#kaaba").style.transform = `rotate(${q.bearing}deg)`;
    $("#qline").style.transform = `rotate(${q.bearing + 180}deg)`;
    if (heading === null) { $("#dial").style.transform = "rotate(0deg)"; if (!compassOn) $("#qStatus").textContent = ""; return; }
    // rotate the dial so North points to real north; keep rotation continuous to avoid spinning
    let target = -heading; while (target - shown > 180) target -= 360; while (target - shown < -180) target += 360; shown = target;
    $("#dial").style.transform = `rotate(${shown}deg)`;
    let diff = ((q.bearing - heading) % 360 + 540) % 360 - 180; // -180..180
    const ok = Math.abs(diff) <= 5;
    $("#dial").classList.toggle("aligned", ok);
    $("#qStatus").classList.toggle("ok", ok);
    $("#qStatus").textContent = ok ? t("facing") : t("turn", { side: diff > 0 ? t("right") : t("left"), deg: Math.round(Math.abs(diff)) });
    if (ok && Date.now() - lastBuzz > 2500 && navigator.vibrate) { navigator.vibrate(60); lastBuzz = Date.now(); }
  }
  function onOrient(e) {
    let h = null;
    if (typeof e.webkitCompassHeading === "number") h = e.webkitCompassHeading;
    else if (e.absolute && typeof e.alpha === "number") h = 360 - e.alpha;
    if (h === null) return;
    const so = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    heading = (h + so + 360) % 360;
    renderQibla();
  }
  $("#compassBtn").addEventListener("click", async () => {
    try {
      if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
        const p = await DeviceOrientationEvent.requestPermission(); if (p !== "granted") throw new Error("denied");
      }
    } catch (e) { $("#qStatus").textContent = t("noCompass", { deg: S.loc ? Math.round(PrayTimes.qibla(S.loc.lat, S.loc.lng).bearing) : "—" }); return; }
    compassOn = true; $("#compassBtn").textContent = t("compassOn");
    if ("ondeviceorientationabsolute" in window) window.addEventListener("deviceorientationabsolute", onOrient);
    window.addEventListener("deviceorientation", onOrient);
    setTimeout(() => { if (heading === null) $("#qStatus").textContent = t("noCompass", { deg: S.loc ? Math.round(PrayTimes.qibla(S.loc.lat, S.loc.lng).bearing) : "—" }); }, 2500);
  });

  // ---------- Tasbeeh ----------
  const AFTER = [0, 1, 2];
  function dayKey() { return new Date().toDateString(); }
  function tasTarget() { if (S.tas.mode === "after") S.tas.idx = Math.min(2, Math.max(0, S.tas.idx | 0)); return S.tas.mode === "after" ? DHIKR[AFTER[S.tas.idx]].t : S.tas.target; }
  function renderTas() {
    const T2 = S.tas; if (T2.day !== dayKey()) { T2.day = dayKey(); T2.today = 0; }
    $$("#tMode button").forEach((b) => b.classList.toggle("on", b.dataset.mode === T2.mode));
    const list = T2.mode === "after" ? AFTER.map((i) => DHIKR[i]) : DHIKR;
    const idx = T2.mode === "after" ? Math.min(T2.idx, 2) : T2.idx;
    $("#dhikrChips").innerHTML = list.map((d, i) => `<button type="button" data-d="${i}" class="${i === idx ? "on" : ""}">${d.ar}${T2.mode === "after" ? ` · ${d.t}` : ""}</button>`).join("");
    const d = T2.mode === "after" ? DHIKR[AFTER[idx]] : DHIKR[idx] || DHIKR[0];
    $("#dAr").textContent = d.ar; $("#dTr").textContent = d.tr; $("#dMean").textContent = S.lang === "ar" ? "" : d.en;
    const target = tasTarget();
    $("#tCount").textContent = T2.count;
    $("#tTarget").textContent = target ? "/ " + target : "";
    const frac = target ? Math.min(1, T2.count / target) : (T2.count % 33) / 33;
    $("#ring").style.strokeDashoffset = String(339.3 * (1 - frac));
    $("#tapBtn").classList.toggle("done", !!target && T2.count >= target);
    $("#tTargetSel").hidden = T2.mode === "after"; $("#tTargetSel").value = String(T2.target);
    $("#tSound").textContent = T2.sound ? "🔊" : "🔈";
    $("#tTotal").textContent = T2.allDone ? t("afterDone") : t("todayTotal", { n: T2.today, all: T2.all });
  }
  function click() {
    if (!S.tas.sound) return;
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(), at = actx.currentTime; o.frequency.value = 880; g.gain.setValueAtTime(.12, at); g.gain.exponentialRampToValueAtTime(.001, at + .08); o.connect(g).connect(actx.destination); o.start(at); o.stop(at + .1); } catch (e) { /* */ }
  }
  $("#tapBtn").addEventListener("click", () => {
    const T2 = S.tas, target = tasTarget();
    if (T2.mode === "after" && T2.allDone) { T2.allDone = false; T2.idx = 0; T2.count = 0; store.save(); renderTas(); return; }
    if (T2.mode === "after" && target && T2.count >= target) return; // moving to the next dhikr
    T2.count++; T2.today++; T2.all++; click();
    if (navigator.vibrate) navigator.vibrate(12);
    if (target && T2.count >= target) {
      if (navigator.vibrate) navigator.vibrate([60, 60, 60]);
      if (T2.mode === "after") {
        if (T2.idx < 2) { setTimeout(() => { T2.idx = Math.min(2, T2.idx + 1); T2.count = 0; store.save(); renderTas(); }, 450); }
        else T2.allDone = true;
      }
    }
    store.save(); renderTas();
  });
  $("#tMode").addEventListener("click", (e) => { const b = e.target.closest("[data-mode]"); if (!b) return; S.tas.mode = b.dataset.mode; S.tas.idx = 0; S.tas.count = 0; S.tas.allDone = false; store.save(); renderTas(); });
  $("#dhikrChips").addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (!b) return; S.tas.idx = +b.dataset.d; S.tas.count = 0; S.tas.allDone = false; if (S.tas.mode === "free") S.tas.target = DHIKR[S.tas.idx].t === 34 ? 33 : DHIKR[S.tas.idx].t; store.save(); renderTas(); });
  $("#tTargetSel").addEventListener("change", (e) => { S.tas.target = +e.target.value; store.save(); renderTas(); });
  $("#tReset").addEventListener("click", () => { S.tas.count = 0; S.tas.idx = S.tas.mode === "after" ? 0 : S.tas.idx; S.tas.allDone = false; store.save(); renderTas(); });
  $("#tSound").addEventListener("click", () => { S.tas.sound = !S.tas.sound; store.save(); renderTas(); });

  // ---------- settings ----------
  function fillSelects() {
    const L = S.lang;
    $("#methodSel").innerHTML = Object.entries(PrayTimes.METHODS).map(([k, m]) => `<option value="${k}">${L === "ar" ? m.ar : m.name}</option>`).join("");
    $("#methodSel").value = S.method || "MWL";
    $("#asrSel").value = S.asr || "standard"; $("#hlSel").value = S.highLat || "angle";
    const opts = (fajr) => Object.entries(VOICES).filter(([, v]) => fajr || !v.fajr).map(([k, v]) => `<option value="${k}">${L === "ar" ? v.ar : v.en}</option>`).join("");
    $("#fajrVoice").innerHTML = opts(true); $("#fajrVoice").value = S.fajrVoice;
    $("#otherVoice").innerHTML = opts(false); $("#otherVoice").value = S.otherVoice;
    $("#vol").value = S.vol; $("#autoLoc").checked = !!S.autoLoc;
    $("#adjustRows").innerHTML = PRAYERS.map((k) => `<div class="adj"><span>${T[L].names[k]}</span><div class="stepper"><button type="button" data-adj="${k}" data-d="-1">−</button><span>${(S.adjust[k] || 0) > 0 ? "+" : ""}${S.adjust[k] || 0} min</span><button type="button" data-adj="${k}" data-d="1">+</button></div></div>`).join("");
    $("#setLoc").textContent = S.loc ? `${S.loc.name} · ${S.loc.lat.toFixed(3)}, ${S.loc.lng.toFixed(3)} · ${S.loc.tz}` : t("setLocation");
  }
  $("#methodSel").addEventListener("change", (e) => { S.method = e.target.value; S.methodAuto = false; store.save(); renderAll(); });
  $("#asrSel").addEventListener("change", (e) => { S.asr = e.target.value; S.methodAuto = false; store.save(); renderAll(); });
  $("#hlSel").addEventListener("change", (e) => { S.highLat = e.target.value; store.save(); renderAll(); });
  $("#fajrVoice").addEventListener("change", (e) => { S.fajrVoice = e.target.value; store.save(); });
  $("#otherVoice").addEventListener("change", (e) => { S.otherVoice = e.target.value; store.save(); });
  $("#vol").addEventListener("input", (e) => { S.vol = +e.target.value; audio.volume = S.vol; store.save(); });
  $("#autoLoc").addEventListener("change", (e) => { S.autoLoc = e.target.checked; store.save(); if (S.autoLoc) useGps(false); });
  $("#adjustRows").addEventListener("click", (e) => { const b = e.target.closest("[data-adj]"); if (!b) return; const k = b.dataset.adj; S.adjust[k] = Math.max(-30, Math.min(30, (S.adjust[k] || 0) + +b.dataset.d)); store.save(); fillSelects(); renderTimes(); });
  $("#testFajr").addEventListener("click", () => playAthan("fajr", "▶ " + nameOf("fajr")));
  $("#testOther").addEventListener("click", () => playAthan("dhuhr", "▶ " + T[S.lang].names.dhuhr));
  $("#stopBtn").addEventListener("click", stopAthan);
  $("#langBtn").addEventListener("click", () => { S.lang = S.lang === "ar" ? "en" : "ar"; try { localStorage.setItem("salah_kids_language", S.lang); } catch (e) { /* */ } store.save(); applyLang(); });

  // ---------- tabs ----------
  function showTab(name) {
    S.tab = name; store.save();
    $$(".panel").forEach((p) => { p.hidden = p.dataset.panel !== name; });
    $$(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === name));
    if (name === "qibla") renderQibla();
    window.scrollTo(0, 0);
  }
  $$(".tabs button").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));

  // ---------- install ----------
  let deferredInstall = null;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  function renderInstall() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    $("#installText").textContent = standalone ? t("installed") : ios ? t("installIos") : t("installText");
    $("#installBtn").hidden = standalone || !deferredInstall;
  }
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; renderInstall(); });
  $("#installBtn").addEventListener("click", () => { if (!deferredInstall) return; deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; renderInstall(); }); });

  function renderAll() { renderTimes(); renderAlerts(); renderQibla(); renderTas(); renderInstall(); }

  // ---------- start ----------
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  applyLang();
  showTab(new URLSearchParams(location.search).get("tab") || S.tab || "times");
  if (S.loc && S.autoLoc) useGps(true); // follow the person when they travel
  setInterval(() => { tick(); checkAlerts(); }, 1000);
  setInterval(renderTimes, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { renderTimes(); if (S.loc && S.autoLoc) useGps(true); } });
  window.__athan = { S, schedule, timesFor, playAthan, checkAlerts, renderAll, setLoc };
})();
