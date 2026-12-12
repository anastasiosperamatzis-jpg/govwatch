/* Επιδόματα Τώρα — συγκατάθεση για ανώνυμα στατιστικά (χωρίς cookies).
   Τίποτα δεν φορτώνεται πριν πατήσει ο επισκέπτης «Αποδοχή». Ανάκληση: «Ρυθμίσεις απορρήτου» κάτω αριστερά. */
(function () {
  "use strict";
  var KEY = "et_consent_v1", MAX_AGE = 365 * 864e5;
  var CF_TOKEN = "b1b70c2e91e347a0ab8295d0add23bc7";

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && (v.c === "granted" || v.c === "denied") && Date.now() - v.t < MAX_AGE) return v.c;
    } catch (e) {}
    return null;
  }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {} }

  function loadAnalytics() {
    if (window.__etAnalyticsLoaded) return;
    window.__etAnalyticsLoaded = true;
    var cf = document.createElement("script");
    cf.defer = true;
    cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
    cf.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN, spa: true }));
    document.head.appendChild(cf);
  }

  var css = "#et-consent{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:520px;margin:0 auto;" +
    "background:#0d2b52;color:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 6px 24px rgba(0,0,0,.25);" +
    "font:14px/1.5 system-ui,-apple-system,'Segoe UI',sans-serif}" +
    "#et-consent p{margin:0 0 10px}#et-consent a{color:#ffd27a}" +
    "#et-consent .et-b{display:flex;gap:8px}#et-consent button{flex:1;min-height:40px;border-radius:8px;" +
    "border:1px solid #fff;background:transparent;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}" +
    "#et-consent button:focus-visible{outline:3px solid #ffd27a;outline-offset:2px}" +
    "#et-privacy-link{position:fixed;left:8px;bottom:8px;z-index:9998;background:rgba(13,43,82,.85);color:#fff;" +
    "border:0;border-radius:6px;padding:4px 8px;font:12px system-ui,sans-serif;cursor:pointer;opacity:.8}";

  function addStyle() {
    if (document.getElementById("et-consent-css")) return;
    var s = document.createElement("style"); s.id = "et-consent-css"; s.textContent = css;
    document.head.appendChild(s);
  }

  function showBanner() {
    addStyle();
    if (document.getElementById("et-consent")) return;
    var box = document.createElement("div");
    box.id = "et-consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-live", "polite");
    box.setAttribute("aria-label", "Συγκατάθεση για στατιστικά");
    box.innerHTML = "<p>Θέλουμε να μετράμε <b>ανώνυμα</b> πόσοι επισκέπτονται το site και ποιες σελίδες διαβάζονται, " +
      "για να το βελτιώνουμε. Χωρίς cookies και χωρίς διαφημίσεις. Συμφωνείτε; " +
      "<a href=\"/aporrito\">Περισσότερα</a></p>" +
      "<div class=\"et-b\"><button type=\"button\" data-c=\"denied\">Απόρριψη</button>" +
      "<button type=\"button\" data-c=\"granted\">Αποδοχή</button></div>";
    box.addEventListener("click", function (e) {
      var c = e.target && e.target.getAttribute && e.target.getAttribute("data-c");
      if (!c) return;
      var before = read();
      save(c);
      box.parentNode.removeChild(box);
      showLink();
      if (c === "granted") loadAnalytics();
      else if (before === "granted" && window.__etAnalyticsLoaded) location.reload();  // ανάκληση: σταματά αμέσως
    });
    document.body.appendChild(box);
  }

  function showLink() {
    addStyle();
    if (document.getElementById("et-privacy-link")) return;
    var b = document.createElement("button");
    b.id = "et-privacy-link"; b.type = "button"; b.textContent = "Ρυθμίσεις απορρήτου";
    b.addEventListener("click", showBanner);
    document.body.appendChild(b);
  }

  window.etConsentOpen = showBanner;

  function init() {
    var c = read();
    if (c === "granted") { loadAnalytics(); showLink(); }
    else if (c === "denied") { showLink(); }
    else { showBanner(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
