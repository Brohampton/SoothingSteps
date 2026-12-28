/* Talks to the backend. With no backend set, it runs the same backend code inside this browser (preview mode). */
var Api = (function () {
  var url = (window.SITE_CONFIG && SITE_CONFIG.backend || "").trim(), base = (document.currentScript && document.currentScript.src || "").replace(/api\.js.*$/, ""), core = null, wait = null;
  var mem = {}; var store = {
    get: function (k) { try { var v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return mem[k] || null; } },
    set: function (k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { } },
    sget: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }, sset: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }, sdel: function (k) { try { sessionStorage.removeItem(k); } catch (e) { } }
  };
  function script(n) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = base + n; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function previewCore() {
    if (core) return Promise.resolve(core); if (wait) return wait;
    return wait = (window.LabForm ? Promise.resolve() : script("labform.js")).then(function () { return window.Core ? 0 : script("core.js"); }).then(function () {
      var D = store.get("preview-db") || {}, C = {}, save = function () { if (!store.set("preview-db", D)) console.warn("Preview storage is full."); };
      var db = { get: function (t, i) { var r = D[t] && D[t][i]; return r ? Shared.clone(r.o) : null; }, put: function (t, i, o, ref) { (D[t] = D[t] || {})[i] = { o: Shared.clone(o), r: String(ref == null ? "" : ref) }; save(); }, del: function (t, i) { if (D[t]) delete D[t][i]; save(); }, all: function (t) { return Object.keys(D[t] || {}).map(function (i) { return Shared.clone(D[t][i].o); }); }, byRef: function (t, ref) { return Object.keys(D[t] || {}).filter(function (i) { return D[t][i].r === String(ref); }).map(function (i) { return Shared.clone(D[t][i].o); }); } };
      var env = { db: db, defaults: SITE_CONTENT, demo: true, iterations: 500, pepper: "preview", now: Date.now, random: function (n) { var a = new Uint8Array(n); (window.crypto || msCrypto).getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); },
        cache: { get: function (k) { return C[k]; }, put: function (k, v) { C[k] = v; } }, log: function (e) { console.warn(e); }, lock: function (f) { return f(); }, secret: function () { return ""; }, businessEmail: function () { return "preview@example.com"; }, siteUrls: function () { return []; }, mail: function (m) { Api.lastMail = m; }, whatsapp: function () { }, fetch: function () { throw new Error("off"); },
        admin: function () { return { email: "preview@example.com", pw: adminPw, twoStep: false }; }, status: function () { return { live: false }; }, nextOrder: function () { D.no = (D.no || 1000) + 1; save(); return D.no; }, upload: function (n, m, d) { return "data:" + m + ";base64," + d; } };
      core = Core(env); var adminPw = core.makeAdminPw("preview-admin"); return core;
    });
  }
  function call(action, data) {
    var body = {}; for (var k in data || {}) body[k] = data[k]; body.action = action;
    if (!url) return previewCore().then(function (c) { return new Promise(function (ok) { setTimeout(function () { ok(c.handle(Shared.clone(body))); }, 60); }); }).then(done);
    var ctl = window.AbortController ? new AbortController() : null, tm = ctl && setTimeout(function () { ctl.abort(); }, 45000);
    return fetch(url, { method: "POST", body: JSON.stringify(body), redirect: "follow", signal: ctl ? ctl.signal : undefined, credentials: "omit" }).then(function (r) { return r.json(); }).then(function (r) { clearTimeout(tm); return done(r); }, function () { clearTimeout(tm); throw { message: "We couldn't reach the server. Check your connection and try again.", code: "offline" }; });
  }
  function done(r) { if (!r.ok) throw { message: r.error + (r.detail ? " (" + r.detail + ")" : ""), code: r.code }; return r; }
  return { call: call, store: store, live: !!url, lastMail: null };
})();
