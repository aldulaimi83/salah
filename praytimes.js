// Prayer time calculation (runs on the device, works offline).
// Standard astronomical method used by PrayTimes.org and most athan apps:
// sun position -> Fajr/Isha by twilight angle, Asr by shadow length, Maghrib at sunset.
// Only Sunni calculation methods are included.
(function (root) {
  "use strict";
  const DEG = Math.PI / 180;
  const sin = (d) => Math.sin(d * DEG), cos = (d) => Math.cos(d * DEG), tan = (d) => Math.tan(d * DEG);
  const arcsin = (x) => Math.asin(x) / DEG, arccos = (x) => Math.acos(x) / DEG;
  const arctan2 = (y, x) => Math.atan2(y, x) / DEG, arccot = (x) => Math.atan(1 / x) / DEG;
  const fixAngle = (a) => a - 360 * Math.floor(a / 360);
  const fixHour = (a) => a - 24 * Math.floor(a / 24);

  // fajr / isha: degrees below the horizon, or { min: N } minutes after Maghrib
  const METHODS = {
    ISNA: { name: "ISNA (North America)", ar: "الجمعية الإسلامية لأمريكا الشمالية", fajr: 15, isha: 15 },
    MWL: { name: "Muslim World League", ar: "رابطة العالم الإسلامي", fajr: 18, isha: 17 },
    Makkah: { name: "Umm al-Qura (Makkah)", ar: "أم القرى (مكة)", fajr: 18.5, isha: { min: 90 } },
    Egypt: { name: "Egyptian General Authority", ar: "الهيئة المصرية العامة للمساحة", fajr: 19.5, isha: 17.5 },
    Karachi: { name: "University of Karachi", ar: "جامعة العلوم الإسلامية بكراتشي", fajr: 18, isha: 18 },
    Gulf: { name: "Gulf / UAE", ar: "الخليج / الإمارات", fajr: 18.2, isha: 18.2 },
    Kuwait: { name: "Kuwait", ar: "الكويت", fajr: 18, isha: 17.5 },
    Qatar: { name: "Qatar", ar: "قطر", fajr: 18, isha: { min: 90 } },
    Singapore: { name: "Singapore / Malaysia / Indonesia", ar: "سنغافورة / ماليزيا / إندونيسيا", fajr: 20, isha: 18 },
    Turkey: { name: "Turkey (Diyanet)", ar: "تركيا (ديانت)", fajr: 18, isha: 17 },
    France: { name: "France (UOIF, 12°)", ar: "فرنسا (12°)", fajr: 12, isha: 12 },
    Russia: { name: "Russia", ar: "روسيا", fajr: 16, isha: 15 },
    Jordan: { name: "Jordan / Iraq / Levant (18°)", ar: "الأردن / العراق / الشام (18°)", fajr: 18, isha: 18 }
  };

  // Sensible default method (and Asr school) from the location's time zone.
  function defaultsForZone(tz) {
    tz = tz || "";
    const pick = (m, asr) => ({ method: m, asr: asr || "standard" });
    if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana|Kentucky|Boise|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Montreal|Juneau|Sitka|Menominee|North_Dakota)/.test(tz) || /^(US|Canada)\//.test(tz) || tz === "Pacific/Honolulu") return pick("ISNA");
    if (/Riyadh|Aden/.test(tz)) return pick("Makkah");
    if (/Dubai|Muscat/.test(tz)) return pick("Gulf");
    if (/Kuwait/.test(tz)) return pick("Kuwait");
    if (/Qatar|Bahrain/.test(tz)) return pick("Qatar");
    if (/Cairo|Khartoum|Tripoli/.test(tz)) return pick("Egypt");
    if (/Karachi|Kolkata|Calcutta|Dhaka|Kabul|Colombo|Kathmandu/.test(tz)) return pick("Karachi", "hanafi");
    if (/Istanbul/.test(tz)) return pick("Turkey", "hanafi");
    if (/Singapore|Kuala_Lumpur|Jakarta|Makassar|Jayapura|Brunei|Kuching/.test(tz)) return pick("Singapore");
    if (/Moscow|Kazan|Samara|Volgograd/.test(tz)) return pick("Russia");
    if (/Amman|Baghdad|Damascus|Beirut|Gaza|Hebron/.test(tz)) return pick("Jordan");
    return pick("MWL");
  }

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = arctan2(cos(e) * sin(L), cos(L)) / 15;
    return { declination: arcsin(sin(e) * sin(L)), equation: q / 15 - fixHour(RA) };
  }

  // Returns Date objects (exact instants) for one calendar day at a place.
  // y, m (1-12), d: the calendar date AT THE LOCATION.
  function compute(y, m, d, lat, lng, opts) {
    opts = opts || {};
    const method = METHODS[opts.method] || METHODS.MWL;
    const asrFactor = opts.asr === "hanafi" ? 2 : 1;
    const elev = Math.max(0, opts.elevation || 0);
    const jDate = julian(y, m, d) - lng / (15 * 24);

    const midDay = (t) => fixHour(12 - sunPosition(jDate + t).equation);
    const sunAngleTime = (angle, t, ccw) => {
      const decl = sunPosition(jDate + t).declination, noon = midDay(t);
      const x = (-sin(angle) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat));
      if (x < -1 || x > 1) return NaN;
      const T = arccos(x) / 15;
      return noon + (ccw ? -T : T);
    };
    const asrTime = (factor, t) => {
      const decl = sunPosition(jDate + t).declination;
      return sunAngleTime(-arccot(factor + tan(Math.abs(lat - decl))), t);
    };
    const riseSet = 0.833 + 0.0347 * Math.sqrt(elev);

    // first guesses (hours), refined once with the sun's position at those times
    let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18, isha: 18 };
    for (let i = 0; i < 2; i++) {
      const g = (h) => h / 24;
      t = {
        fajr: sunAngleTime(method.fajr, g(t.fajr), true),
        sunrise: sunAngleTime(riseSet, g(t.sunrise), true),
        dhuhr: midDay(g(t.dhuhr)),
        asr: asrTime(asrFactor, g(t.asr)),
        sunset: sunAngleTime(riseSet, g(t.sunset)),
        isha: typeof method.isha === "number" ? sunAngleTime(method.isha, g(t.isha)) : NaN
      };
      // keep guesses usable for the next pass at high latitudes
      ["fajr", "isha"].forEach((k) => { if (!isFinite(t[k])) t[k] = k === "fajr" ? 5 : 18; });
    }
    // final pass for fajr/isha (NaN if the sun never gets that low)
    t.fajr = sunAngleTime(method.fajr, t.fajr / 24, true);
    if (typeof method.isha === "number") t.isha = sunAngleTime(method.isha, t.isha / 24);

    // to UTC hours
    Object.keys(t).forEach((k) => { t[k] -= lng / 15; });
    t.maghrib = t.sunset;
    if (typeof method.isha !== "number") t.isha = t.maghrib + (opts.ramadan && method.isha.min === 90 ? 120 : method.isha.min) / 60;

    // high latitudes: when twilight never ends, or lasts too long, use a share of the night
    const night = fixHour(t.sunrise - t.sunset);
    const rule = opts.highLat || "angle";
    const portion = (angle) => night * (rule === "middle" ? 1 / 2 : rule === "seventh" ? 1 / 7 : angle / 60);
    if (isFinite(night) && night > 0) {
      const fp = portion(method.fajr);
      if (!isFinite(t.fajr) || fixHour(t.sunrise - t.fajr) > fp) t.fajr = t.sunrise - fp;
      if (typeof method.isha === "number") {
        const ip = portion(method.isha);
        if (!isFinite(t.isha) || fixHour(t.isha - t.sunset) > ip) t.isha = t.sunset + ip;
      }
    }

    // user minute adjustments
    const adj = opts.adjust || {};
    const base = Date.UTC(y, m - 1, d);
    const out = {};
    ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"].forEach((k) => {
      const h = t[k];
      // round to the nearest minute; Dhuhr starts 1 minute after true noon (common safety margin)
      const mins = Math.round(h * 60 + (k === "dhuhr" ? 1 : 0)) + (adj[k] || 0);
      out[k] = isFinite(h) ? new Date(base + mins * 60000) : null;
    });
    return out;
  }

  // Qibla direction (degrees clockwise from true north) and distance to the Kaaba.
  const KAABA = { lat: 21.422487, lng: 39.826206 };
  function qibla(lat, lng) {
    const dl = (KAABA.lng - lng) * DEG, p1 = lat * DEG, p2 = KAABA.lat * DEG;
    const bearing = Math.atan2(Math.sin(dl), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dl)) / DEG;
    const a = Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return { bearing: (bearing + 360) % 360, km: 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) };
  }

  const api = { METHODS, compute, qibla, defaultsForZone, KAABA };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.PrayTimes = api;
})(this);
