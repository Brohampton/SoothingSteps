/* Backend logic. Runs in Google Apps Script when the site is live, and in the browser in preview mode. */
var Core = (function () {
  var S = typeof Shared !== "undefined" ? Shared : require("./shared.js");
  var L = typeof LabForm !== "undefined" ? LabForm : require("./labform.js");
  /* ---- SHA-256, HMAC and PBKDF2 (plain JavaScript, so it runs the same everywhere) ---- */
  var KT = [], H0 = []; (function () { var n = 2, c = 0, f = function (x) { return (x - Math.floor(x)) * 4294967296 | 0; }; while (c < 64) { var p = true; for (var i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (c < 8) H0[c] = f(Math.pow(n, .5)); KT[c++] = f(Math.pow(n, 1 / 3)); } n++; } })();
  var WW = new Int32Array(64);
  function comp(h, m, o) {
    var w = WW, i, a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], k = h[7];
    for (i = 0; i < 16; i++) w[i] = m[o + i];
    for (i = 16; i < 64; i++) { var x = w[i - 15], y = w[i - 2]; w[i] = w[i - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3) + w[i - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10) | 0; }
    for (i = 0; i < 64; i++) { var t = k + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & f ^ ~e & g) + KT[i] + w[i] | 0, u = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c) | 0; k = g; g = f; f = e; e = d + t | 0; d = c; c = b; b = a; a = t + u | 0; }
    h[0] = h[0] + a | 0; h[1] = h[1] + b | 0; h[2] = h[2] + c | 0; h[3] = h[3] + d | 0; h[4] = h[4] + e | 0; h[5] = h[5] + f | 0; h[6] = h[6] + g | 0; h[7] = h[7] + k | 0; return h;
  }
  function utf8(s) { return unescape(encodeURIComponent(s)); }
  function words(b, pre) { var n = b.length, N = (n + 9 + 63 >> 6) << 4, w = new Int32Array(N); for (var i = 0; i < n; i++) w[i >> 2] |= b.charCodeAt(i) << 24 - i % 4 * 8; w[n >> 2] |= 128 << 24 - n % 4 * 8; var bl = (n + (pre || 0)) * 8; w[N - 2] = Math.floor(bl / 4294967296); w[N - 1] = bl | 0; return w; }
  function run(h, b, pre) { var w = words(b, pre); h = Int32Array.from(h); for (var i = 0; i < w.length; i += 16) comp(h, w, i); return h; }
  function hex(h) { var r = ""; for (var i = 0; i < h.length; i++) r += ("0000000" + (h[i] >>> 0).toString(16)).slice(-8); return r; }
  function bin(h) { var r = ""; for (var i = 0; i < h.length; i++) r += String.fromCharCode(h[i] >>> 24, h[i] >>> 16 & 255, h[i] >>> 8 & 255, h[i] & 255); return r; }
  function sha(s) { return hex(run(H0, utf8(s))); }
  function hkey(k) { if (k.length > 64) k = bin(run(H0, k)); var a = new Int32Array(16), b = new Int32Array(16); for (var i = 0; i < 64; i++) { var c = k.charCodeAt(i) || 0; a[i >> 2] |= (c ^ 54) << 24 - i % 4 * 8; b[i >> 2] |= (c ^ 92) << 24 - i % 4 * 8; } return [comp(Int32Array.from(H0), a, 0), comp(Int32Array.from(H0), b, 0)]; }
  function pbkdf2(pw, salt, iter) {
    var K = hkey(utf8(pw)), u = run(K[1], bin(run(K[0], utf8(salt) + "\0\0\0\x01", 64)), 64), out = Int32Array.from(u), m = new Int32Array(16), h = new Int32Array(8); m[8] = 1 << 31; m[15] = 96 * 8;
    for (var i = 1; i < iter; i++) { m.set(u); h.set(K[0]); comp(h, m, 0); m.set(h); h.set(K[1]); comp(h, m, 0); u.set(h); for (var j = 0; j < 8; j++) out[j] ^= u[j]; }
    return hex(out);
  }
  function same(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

  function Fail(m, code) { this.message = m; this.code = code || "error"; this.friendly = true; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function str(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(0, n || 200); }
  function email(v) { v = str(v, 160).toLowerCase(); if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z0-9-]{2,}$/.test(v)) throw new Fail("Enter a valid email address."); return v; }

  return function (env) {
    var db = env.db, DAY = 864e5, ITER = env.iterations || 30000;
    function content() { var r = db.get("Settings", "content"); return r ? r.content : S.clone(env.defaults); }
    function ops() { var r = db.get("Settings", "ops"), d = { lab: { name: "Empire Orthotic", name2: "& Prosthetic Labs", provider: "", location: "", footer: "89 Garden Street, Westbury, NY 11590 Phone:(888) 866-1581 / Fax:(866) 696-9119 www.EmpireOPLabs.com" }, mails: { statusEmails: true } }; if (r) for (var k in r.ops) d[k] = r.ops[k]; return d; }
    function limit(key, max, mins, msg) { var k = "rl:" + sha(key), n = Number(env.cache.get(k)) || 0; if (n >= max) throw new Fail(msg || "Too many tries. Wait a few minutes and try again.", "slow"); env.cache.put(k, String(n + 1), mins * 60); }
    function unlimit(key) { env.cache.put("rl:" + sha(key), "0", 60); }
    function hashPw(p, salt, it) { return pbkdf2(p + env.pepper, salt, it); }
    function newPw(p) { if (String(p || "").length < 8) throw new Fail("Use at least 8 characters for your password."); if (String(p).length > 200) throw new Fail("That password is too long."); var s = env.random(16); return { salt: s, it: ITER, h: hashPw(String(p), s, ITER) }; }
    function okPw(p, r) { return same(hashPw(String(p || "").slice(0, 200), r.salt, r.it), r.h); }
    function userBy(em) { return db.byRef("Users", em)[0]; }
    function pub(u) { return { id: u.id, name: u.name, email: u.email, phone: u.phone || "", address: u.address || null, joined: u.createdAt }; }
    function session(kind, uid, long) { var t = env.random(32), ms = kind === "admin" ? 12 * 36e5 : (long ? 180 : 1) * DAY; db.put("Sessions", sha(t), { id: sha(t), kind: kind, uid: uid, exp: env.now() + ms, long: !!long, at: env.now() }, kind + ":" + uid); return t; }
    function who(tok, kind) {
      if (!tok) throw new Fail("Please sign in.", "auth"); var s = db.get("Sessions", sha(String(tok)));
      if (!s || s.kind !== kind || s.exp < env.now()) throw new Fail("Your session ended. Please sign in again.", "auth");
      if (kind === "admin") { if (s.uid !== env.admin().email) throw new Fail("Please sign in again.", "auth"); return s; }
      var u = db.get("Users", s.uid); if (!u) throw new Fail("Please sign in.", "auth");
      if (s.long && s.exp - env.now() < 150 * DAY) { s.exp = env.now() + 180 * DAY; db.put("Sessions", s.id, s, kind + ":" + s.uid); }
      return u;
    }
    function dropSessions(kind, uid, keep) { db.byRef("Sessions", kind + ":" + uid).forEach(function (s) { if (s.id !== keep) db.del("Sessions", s.id); }); }
    function wrapMail(c, title, body) { return '<div style="background:#EAF4FC;padding:32px 12px;font-family:Helvetica,Arial,sans-serif;color:#0F3557"><div style="max-width:560px;margin:auto;background:#fff;border-radius:16px;padding:32px"><div style="font-family:Georgia,serif;font-size:24px;margin-bottom:20px">' + esc(c.site.name) + '</div><h1 style="font-size:20px;margin:0 0 14px">' + esc(title) + "</h1>" + body + '<p style="font-size:12px;color:#4C6A85;margin-top:28px;border-top:1px solid #D5E5F2;padding-top:14px">' + esc([c.site.name, c.site.phone, c.site.email].filter(Boolean).join("  ")) + "</p></div></div>"; }
    function para(t) { return '<p style="font-size:15px;line-height:1.6;margin:0 0 14px">' + t + "</p>"; }
    function sendCode(em, purpose, extra) {
      limit("code:" + em, 5, 60, "We've sent several codes already. Check your inbox and spam folder, or try again in an hour.");
      var c = content(), code = String(100000 + parseInt(env.random(4), 16) % 900000);
      db.put("Codes", sha(purpose + em), Object.assign({ id: sha(purpose + em), h: sha(code + env.pepper), exp: env.now() + 15 * 6e4, tries: 0 }, extra || {}), "code");
      env.mail({ to: em, subject: code + " is your " + c.site.name + " code", name: c.site.name, text: "Your code is " + code + ". It works for 15 minutes. If you didn't ask for it, ignore this email.", html: wrapMail(c, "Your code", '<p style="font-size:34px;letter-spacing:8px;margin:8px 0 16px;font-weight:bold">' + code + "</p>" + para("It works for 15 minutes. If you didn't ask for it, you can ignore this email.")) });
      return env.demo ? code : undefined;
    }
    function checkCode(em, purpose, code) {
      var id = sha(purpose + em), r = db.get("Codes", id); if (!r || r.exp < env.now()) throw new Fail("That code has expired. Ask for a new one.");
      if (r.tries >= 5) throw new Fail("Too many wrong codes. Ask for a new one.");
      if (!same(sha(str(code, 10).replace(/\D/g, "") + env.pepper), r.h)) { r.tries++; db.put("Codes", id, r, "code"); throw new Fail("That code doesn't match. Check it and try again."); }
      db.del("Codes", id); return r;
    }
    function cleanBuild(c, b) {
      /* keep only answers that exist in the quiz, so nothing unexpected is stored or priced */
      var a = b && b.answers || {}, o = { screen: a.screen === "ok" ? "ok" : "" };
      c.quiz.questions.forEach(function (q) {
        var v = a[q.id]; if (v == null) return;
        if (q.type === "size") o[q.id] = { name: str(v.name, 80), sizing: v.sizing === "women" ? "women" : v.sizing === "men" ? "men" : "", size: str(v.size, 5), sex: /^[FM]$/.test(v.sex) ? v.sex : "" };
        else if (q.type === "text") o[q.id] = str(v, Math.min(1000, Number(q.max) || 400));
        else if (q.type === "footmap") { var f = function (l) { return (Array.isArray(l) ? l : []).filter(function (z, i, s) { return S.ZONES[z] && s.indexOf(z) === i; }); }; o[q.id] = { left: f(v.left), right: f(v.right) }; }
        else if (q.type === "single") { if (S.opt(q, v)) o[q.id] = String(v); }
        else if (q.type === "multi") o[q.id] = (Array.isArray(v) ? v : []).filter(function (x, i, s) { return S.opt(q, x) && s.indexOf(x) === i; });
        else if (q.type === "sided") { var r = {}; for (var k in v) if (S.opt(q, k) && v[k]) { r[k] = { side: /^(left|right|both)$/.test(v[k].side) ? v[k].side : "both" }; if (v[k].val != null && v[k].val !== "") r[k].val = str(v[k].val, 6); } o[q.id] = r; }
      });
      return { answers: o };
    }
    function viewOrder(o) { return { id: o.id, status: o.status, createdAt: o.createdAt, paidAt: o.paidAt, contact: o.contact, address: o.address, items: o.items, quote: o.quote, history: o.history, tracking: o.tracking || "", demo: !!(o.payment && o.payment.demo) }; }
    function mine(u) { return db.byRef("Orders", u.id).filter(function (o) { return o.status !== "awaiting_payment" && o.status !== "abandoned"; }).sort(function (a, b) { return b.createdAt - a.createdAt; }); }
    function saveOrder(o) { db.put("Orders", o.id, o, o.uid); env.orderRow && env.orderRow(o, S.statusLabel(o.status)); }
    function files(c, o) { return { lab: { name: "lab-work-order-" + o.id + ".pdf", data: L.workOrders(c, o, ops().lab) }, receipt: { name: "receipt-" + o.id + ".pdf", data: L.receipt(c, o) } }; }
    function itemsText(c, o) { return o.items.map(function (it, i) { return (i + 1) + ". " + S.styleName(c, it.build) + (it.qty > 1 ? " x " + it.qty : "") + (it.reorderOf ? " (reorder of #" + it.reorderOf + ")" : ""); }).join("\n"); }
    function notifyBusiness(c, o, f) {
      var to = env.businessEmail(); if (!to) throw new Error("No business email is set."); var A = o.address, t = "Order #" + o.id + "\n" + o.quote.pairs + (o.quote.pairs === 1 ? " pair" : " pairs") + ", " + S.money2(o.quote.total) + "\n\n" + itemsText(c, o) + "\n\nShip the foam kit to:\n" + [o.contact.name, A.line1, A.line2, A.city + ", " + A.state + " " + A.zip, A.country].filter(Boolean).join("\n") + "\n\n" + o.contact.email + "\n" + o.contact.phone + "\n\nThe lab work order and receipt are attached.";
      env.mail({ to: to, replyTo: o.contact.email, name: c.site.name, subject: "New order #" + o.id + ": " + o.quote.pairs + (o.quote.pairs === 1 ? " pair" : " pairs") + ", " + S.money2(o.quote.total), text: t, html: wrapMail(c, "New order #" + o.id, para(esc(t).replace(/\n/g, "<br>"))), files: [f.lab, f.receipt] });
    }
    function notifyCustomer(c, o, f) {
      env.mail({ to: o.contact.email, replyTo: env.businessEmail() || undefined, name: c.site.name, subject: "Your " + c.site.name + " receipt, order #" + o.id, text: "Thank you, " + o.contact.name + ". Your order #" + o.id + " is in. Your receipt is attached. Next, watch your mailbox for the foam impression kit.", files: [f.receipt],
        html: wrapMail(c, "Thank you, " + o.contact.name, para("Your order #" + o.id + " is in, and your itemized receipt is attached.") + para(esc(itemsText(c, o)).replace(/\n/g, "<br>") + "<br><strong>Total paid: " + S.money2(o.quote.total) + "</strong>") + para("<strong>What happens next</strong><br>We'll mail you a foam impression kit with instructions. Step into it, then mail it to the address inside. The lab begins once it arrives.")) });
    }
    function finalize(id, pay) {
      var o, fresh = false;
      env.lock(function () { o = db.get("Orders", id); if (!o) throw new Fail("We couldn't find that order."); if (o.status !== "awaiting_payment" && o.status !== "abandoned") return; o.status = "paid"; o.paidAt = env.now(); o.payment = Object.assign(o.payment || {}, pay); o.history = [{ s: "paid", at: o.paidAt }]; o.sent = {}; saveOrder(o); fresh = true; });
      if (!fresh) return o;
      var c = content(), f; o.sent = {};
      var tr = function (k, fn) { try { fn(); o.sent[k] = "ok"; } catch (e) { o.sent[k] = String(e && e.message || e).slice(0, 200); } };
      tr("files", function () { f = files(c, o); });
      if (f) { tr("business", function () { notifyBusiness(c, o, f); }); tr("customer", function () { notifyCustomer(c, o, f); }); }
      tr("whatsapp", function () { env.whatsapp("New order #" + o.id + ": " + o.quote.pairs + (o.quote.pairs === 1 ? " pair, " : " pairs, ") + S.money2(o.quote.total) + ". Details are in your email and admin panel."); });
      env.lock(function () { var n = db.get("Orders", id); n.sent = o.sent; saveOrder(n); o = n; });
      var d = db.get("Drafts", o.uid); if (d) { d.cart = []; if (d.build && d.build.inCart) d.build = null; d.at = env.now(); db.put("Drafts", o.uid, d, o.uid); }
      return o;
    }
    function stripe(method, path, form, idem) {
      var key = env.secret("STRIPE_KEY"); if (!key) throw new Fail("Online payment isn't switched on yet. Please contact us to order.", "nopay");
      var r = env.fetch("https://api.stripe.com/v1/" + path, method, { Authorization: "Bearer " + key, ...(idem ? { "Idempotency-Key": idem } : {}) }, form), j = {}; try { j = JSON.parse(r.text); } catch (e) { }
      if (r.status >= 300) { env.log("Stripe " + r.status + ": " + (j.error && j.error.message || r.text)); throw new Fail("The payment page couldn't open. You haven't been charged. Please try again in a moment."); } return j;
    }
    function paidCheck(o) {
      if (!o.payment || !o.payment.session) return false; var s = stripe("get", "checkout/sessions/" + encodeURIComponent(o.payment.session));
      if (s.payment_status === "paid" && s.metadata && s.metadata.order === o.id && s.amount_total === Math.round(o.quote.total * 100)) { finalize(o.id, { intent: s.payment_intent }); return true; }
      if (s.status === "expired") { env.lock(function () { var n = db.get("Orders", o.id); if (n.status === "awaiting_payment") { n.status = "abandoned"; saveOrder(n); } }); } return false;
    }
    function address(a, c) { a = a || {}; var r = { line1: str(a.line1, 120), line2: str(a.line2, 120), city: str(a.city, 80), state: str(a.state, 60), zip: str(a.zip, 16), country: str(a.country, 60) || "United States" }; [["line1", "street address"], ["city", "city"], ["state", "state"], ["zip", "ZIP code"]].forEach(function (k) { if (!r[k[0]]) throw new Fail("Enter your " + k[1] + "."); }); return r; }
    function revOut(r) { return { id: r.id, kind: r.kind, stars: r.stars, title: r.title, text: r.text, name: r.name, verified: r.verified, at: r.at, reply: r.reply || "" }; }
    function reviewsPublic() { return db.all("Reviews").filter(function (r) { return r.status === "approved"; }).sort(function (a, b) { return b.at - a.at; }).slice(0, 200).map(revOut); }
    function siteUrl(u) { var ok = env.siteUrls(); u = str(u, 300).split(/[?#]/)[0]; if (!ok.length) return u; for (var i = 0; i < ok.length; i++) { var b = ok[i].replace(/\/+$/, ""); if (u === b || u.indexOf(b + "/") === 0) return u; } return ok[0]; }

    var A = {
      /* ---- public ---- */
      content: function () { return { content: content(), reviews: reviewsPublic(), payments: !!(env.demo || env.secret("STRIPE_KEY")) }; },
      register: function (d) {
        var em = email(d.email), nm = str(d.name, 80); if (!nm) throw new Fail("Enter your name."); var pw = newPw(d.password);
        if (userBy(em)) throw new Fail("There's already an account with that email. Sign in, or reset your password.", "exists");
        return { needCode: true, demoCode: sendCode(em, "reg", { name: nm, pw: pw }) };
      },
      verify: function (d) {
        var em = email(d.email), r = checkCode(em, "reg", d.code), u; 
        env.lock(function () { if (userBy(em)) throw new Fail("There's already an account with that email. Please sign in.", "exists"); u = { id: env.random(12), email: em, name: r.name, pw: r.pw, createdAt: env.now() }; db.put("Users", u.id, u, em); });
        return { token: session("user", u.id, d.remember), user: pub(u) };
      },
      login: function (d) {
        var em = email(d.email); limit("login:" + em, 8, 15, "Too many tries. Wait 15 minutes, or reset your password."); var u = userBy(em);
        if (!u) { hashPw("x", "x", ITER); throw new Fail("That email and password don't match."); } if (!okPw(d.password, u.pw)) throw new Fail("That email and password don't match.");
        unlimit("login:" + em); return { token: session("user", u.id, d.remember), user: pub(u) };
      },
      forgot: function (d) { var em = email(d.email), u = userBy(em), code; if (u) code = sendCode(em, "reset"); else limit("code:" + em, 5, 60); return { ok: true, demoCode: code }; },
      reset: function (d) { var em = email(d.email), pw = newPw(d.password); checkCode(em, "reset", d.code); var u = userBy(em); if (!u) throw new Fail("That code has expired. Ask for a new one."); u.pw = pw; db.put("Users", u.id, u, em); dropSessions("user", u.id); unlimit("login:" + em); return { token: session("user", u.id, d.remember), user: pub(u) }; },
      message: function (d) {
        if (d.website) return { ok: true }; var em = email(d.email), t = str(d.text, 3000), nm = str(d.name, 80); if (!nm) throw new Fail("Enter your name."); if (t.length < 5) throw new Fail("Write a short message first.");
        limit("msg:" + em, 4, 60); limit("msg:all", 40, 60); var c = content(), m = { id: env.random(8), name: nm, email: em, text: t, at: env.now(), status: "new" }; db.put("Messages", m.id, m, em);
        try { if (env.businessEmail()) env.mail({ to: env.businessEmail(), replyTo: em, name: c.site.name, subject: "Website message from " + nm, text: t + "\n\n" + nm + "\n" + em, html: wrapMail(c, "Message from " + nm, para(esc(t).replace(/\n/g, "<br>")) + para(esc(em))) }); } catch (e) { env.log(e); } return { ok: true };
      },
      /* ---- signed-in customers ---- */
      me: function (d) { var u = who(d.token, "user"); return { user: pub(u), draft: db.get("Drafts", u.id) || null, orders: mine(u).map(viewOrder) }; },
      profile: function (d) { var u = who(d.token, "user"), n = str(d.name, 80); if (!n) throw new Fail("Enter your name."); u.name = n; u.phone = str(d.phone, 40); if (d.address && (d.address.line1 || d.address.city)) u.address = address(d.address); db.put("Users", u.id, u, u.email); return { user: pub(u) }; },
      password: function (d) { var u = who(d.token, "user"); limit("login:" + u.email, 8, 15); if (!okPw(d.current, u.pw)) throw new Fail("Your current password doesn't match."); u.pw = newPw(d.password); db.put("Users", u.id, u, u.email); dropSessions("user", u.id, sha(d.token)); return { ok: true }; },
      draft: function (d) {
        var u = who(d.token, "user"), c = content(), x = d.draft || {}, cart = (Array.isArray(x.cart) ? x.cart : []).slice(0, 12).map(function (it) { return { id: str(it.id, 24), build: cleanBuild(c, it.build), qty: Math.max(1, Math.min(20, Math.floor(Number(it.qty) || 1))), reorderOf: str(it.reorderOf, 12) }; }), b = null;
        if (x.build) { b = cleanBuild(c, x.build); b.step = str(x.build.step, 40); b.auto = {}; for (var k in x.build.auto || {}) if (/^[\w:-]{1,60}$/.test(k)) b.auto[k] = 1; b.inCart = str(x.build.inCart, 24); }
        db.put("Drafts", u.id, { id: u.id, at: Math.min(Number(x.at) || 0, env.now()) || env.now(), build: b, cart: cart }, u.id); return { ok: true };
      },
      checkout: function (d) {
        var u = who(d.token, "user"), c = content(); limit("co:" + u.id, 15, 30); if (!d.agree) throw new Fail("Tick the box to confirm you've read the payment notice.");
        var items = (Array.isArray(d.items) ? d.items : []).slice(0, 12).map(function (it) { return { build: cleanBuild(c, it.build), qty: Math.max(1, Math.min(20, Math.floor(Number(it.qty) || 1))), reorderOf: str(it.reorderOf, 12) }; }); if (!items.length) throw new Fail("Your cart is empty.");
        items.forEach(function (it) { var e = S.validate(c, it.build, "form"); if (e.length) throw new Fail(e[0].msg, "invalid"); });
        var ct = { name: str(d.contact && d.contact.name, 80), phone: str(d.contact && d.contact.phone, 40), email: u.email }; if (!ct.name) throw new Fail("Enter your name."); if (ct.phone.replace(/\D/g, "").length < 7) throw new Fail("Enter a phone number we can reach you on.");
        var ad = address(d.address, c), q = S.quote(c, items); if (q.pairs > 20) throw new Fail("Please contact us for orders of more than 20 pairs."); if (d.total != null && Math.abs(Number(d.total) - q.total) > .005) throw new Fail("Prices changed since you opened this page. Reload to see the new total.", "price");
        if (!env.demo && !env.secret("STRIPE_KEY")) throw new Fail("Online payment isn't switched on yet. Please contact us to order.", "nopay");
        u.name = u.name || ct.name; u.phone = ct.phone; u.address = ad; db.put("Users", u.id, u, u.email);
        var o = { id: String(env.nextOrder()), uid: u.id, status: "awaiting_payment", createdAt: env.now(), contact: ct, address: ad, items: items, quote: q, payment: {}, history: [], agreed: S.fill(c.checkout.notice + " " + c.checkout.agree, c) };
        if (env.demo) { o.payment.demo = true; saveOrder(o); return { order: o.id, demo: true }; }
        saveOrder(o); var back = siteUrl(d.site), f = { mode: "payment", "payment_method_types[0]": "card", customer_email: u.email, client_reference_id: o.id, "metadata[order]": o.id, "payment_intent_data[metadata][order]": o.id, "payment_intent_data[description]": c.site.name + " order #" + o.id, success_url: back + "?order=" + o.id + "#/thanks", cancel_url: back + "?cancelled=" + o.id + "#/cart" };
        q.lines.forEach(function (l, i) { var p = "line_items[" + i + "]"; f[p + "[quantity]"] = 1; f[p + "[price_data][currency]"] = (c.pricing.currency || "USD").toLowerCase(); f[p + "[price_data][unit_amount]"] = Math.round(l.total * 100); f[p + "[price_data][product_data][name]"] = l.title + (l.base < l.full ? " (second-pair price)" : ""); if (l.addons.length) f[p + "[price_data][product_data][description]"] = l.addons.map(function (a) { return a.label; }).join(", ").slice(0, 400); });
        if (q.shipping) { var sp = "line_items[" + q.lines.length + "]"; f[sp + "[quantity]"] = 1; f[sp + "[price_data][currency]"] = (c.pricing.currency || "USD").toLowerCase(); f[sp + "[price_data][unit_amount]"] = Math.round(q.shipping * 100); f[sp + "[price_data][product_data][name]"] = c.pricing.shippingLabel || "Shipping"; }
        var s = stripe("post", "checkout/sessions", f, "order-" + o.id + "-" + env.random(4)); o.payment.session = s.id; saveOrder(o); return { order: o.id, url: s.url };
      },
      confirm: function (d) { var u = who(d.token, "user"), o = db.get("Orders", str(d.order, 12)); if (!o || o.uid !== u.id) throw new Fail("We couldn't find that order."); if (o.status === "awaiting_payment" || o.status === "abandoned") { if (env.demo) finalize(o.id, { demo: true }); else paidCheck(o); o = db.get("Orders", o.id); } return { order: viewOrder(o), paid: o.status !== "awaiting_payment" && o.status !== "abandoned" }; },
      review: function (d) {
        var u = who(d.token, "user"); limit("rev:" + u.id, 5, 60); var k = d.kind === "comment" ? "comment" : "review", st = Math.round(Number(d.stars)), t = str(d.text, 2000); if (k === "review" && !(st >= 1 && st <= 5)) throw new Fail("Choose a star rating."); if (t.length < 5) throw new Fail("Write a few words first."); var nm = str(d.name, 60) || u.name.split(" ")[0];
        var r = { id: env.random(8), uid: u.id, email: u.email, kind: k, stars: k === "review" ? st : 0, title: str(d.title, 100), text: t, name: nm, verified: mine(u).some(function (o) { return ["cancelled", "refunded"].indexOf(o.status) < 0; }), at: env.now(), status: "pending" }; db.put("Reviews", r.id, r, u.id);
        try { if (env.businessEmail()) env.mail({ to: env.businessEmail(), name: content().site.name, subject: "A new " + k + " is waiting for approval", text: (r.stars ? r.stars + " stars\n" : "") + r.text + "\n\n" + nm + "\n\nApprove or reject it in the admin panel." }); } catch (e) { env.log(e); } return { ok: true };
      },
      logout: function (d) { if (d.token) db.del("Sessions", sha(String(d.token))); return { ok: true }; },
      logoutAll: function (d) { var u = who(d.token, "user"); dropSessions("user", u.id); return { ok: true }; },
      deleteAccount: function (d) { var u = who(d.token, "user"); limit("login:" + u.email, 8, 15); if (!okPw(d.password, u.pw)) throw new Fail("That password doesn't match."); dropSessions("user", u.id); db.del("Drafts", u.id); db.del("Users", u.id); return { ok: true }; },
      /* ---- admin only ---- */
      adminLogin: function (d) {
        var a = env.admin(); if (!a.email || !a.pw) throw new Fail("The admin account isn't set up yet. In your Google Sheet, open Website > Settings.", "setup"); var em = email(d.email); limit("adm", 10, 15); limit("adm:" + em, 6, 15);
        var ok = same(em, a.email) & okPw(d.password, a.pw); if (!ok) throw new Fail("That email and password don't match."); unlimit("adm:" + em); unlimit("adm");
        if (a.twoStep) return { needCode: true, demoCode: sendCode(em, "admin") }; return { token: session("admin", a.email) };
      },
      adminCode: function (d) { var a = env.admin(), em = email(d.email); checkCode(em, "admin", d.code); if (!same(em, a.email)) throw new Fail("That code doesn't match."); return { token: session("admin", a.email) }; },
      adminData: function (d) {
        who(d.token, "admin"); var us = db.all("Users"), od = db.all("Orders");
        return { content: content(), ops: ops(), orders: od.sort(function (a, b) { return b.createdAt - a.createdAt; }), reviews: db.all("Reviews").sort(function (a, b) { return b.at - a.at; }), messages: db.all("Messages").sort(function (a, b) { return b.at - a.at; }),
          customers: us.map(function (u) { var p = pub(u); p.orders = od.filter(function (o) { return o.uid === u.id && o.paidAt; }).length; return p; }).sort(function (a, b) { return b.joined - a.joined; }), history: db.all("History").map(function (h) { return { id: h.id, at: h.at, name: h.content.site.name }; }).sort(function (a, b) { return b.at - a.at; }), status: env.status(), admin: env.admin().email };
      },
      adminPublish: function (d) {
        who(d.token, "admin"); var n = d.content; if (!n || !n.site || !n.quiz || !Array.isArray(n.quiz.questions) || !n.pricing || !Array.isArray(n.pricing.pairs)) throw new Fail("Something is missing from the content, so nothing was published."); if (!str(n.site.name, 80)) throw new Fail("Enter a business name first.");
        env.lock(function () { var old = db.get("Settings", "content") || { content: S.clone(env.defaults), at: env.now() - 1000 }; if (old) { var id = String(env.now()); db.put("History", id, { id: id, at: old.at || env.now(), content: old.content }, "h"); db.all("History").sort(function (a, b) { return b.id - a.id; }).slice(15).forEach(function (h) { db.del("History", h.id); }); } db.put("Settings", "content", { content: n, at: env.now() }, "s"); if (d.ops) db.put("Settings", "ops", { ops: d.ops }, "s"); }); return { ok: true, at: env.now() };
      },
      adminRestore: function (d) { who(d.token, "admin"); var h = db.get("History", str(d.id, 30)); if (!h) throw new Fail("That version is gone."); return { content: h.content }; },
      adminOrder: function (d) {
        who(d.token, "admin"); var o, ch = false, c = content(); env.lock(function () { o = db.get("Orders", str(d.id, 12)); if (!o) throw new Fail("We couldn't find that order."); if (d.tracking != null) o.tracking = str(d.tracking, 200); if (d.note != null) o.note = str(d.note, 2000); if (d.status && d.status !== o.status) { if (!/^(paid|kit_sent|impressions_in|in_production|shipped|delivered|cancelled|refunded)$/.test(d.status)) throw new Fail("Unknown status."); if (!o.paidAt) throw new Fail("This order hasn't been paid."); o.status = d.status; o.history = (o.history || []).concat({ s: d.status, at: env.now() }); ch = true; } saveOrder(o); });
        if (ch && d.tell) { var tx = { kit_sent: "Your foam impression kit is on its way. Follow the instructions in the box, then mail it to the address inside.", impressions_in: "The lab has your foot impressions. Making your orthotics typically takes 10 to 14 business days.", in_production: "Your orthotics are being made.", shipped: "Your orthotics have shipped. When they arrive, follow the break-in guide on our site.", delivered: "Your orthotics were delivered. Follow the break-in guide on our site, and build up your wearing time slowly.", cancelled: "Your order was cancelled. Reply to this email if you have a question.", refunded: "Your order was refunded. Banks usually take several business days to show it." }[d.status]; if (tx) env.mail({ to: o.contact.email, replyTo: env.businessEmail() || undefined, name: c.site.name, subject: "Order #" + o.id + ": " + S.statusLabel(d.status), text: tx + (o.tracking ? "\n\nTracking: " + o.tracking : ""), html: wrapMail(c, "Order #" + o.id + ": " + S.statusLabel(d.status), para(esc(tx)) + (o.tracking ? para("Tracking: " + esc(o.tracking)) : "")) }); }
        return { order: o };
      },
      adminResend: function (d) { who(d.token, "admin"); var o = db.get("Orders", str(d.id, 12)), c = content(); if (!o || !o.paidAt) throw new Fail("This order hasn't been paid."); var f = files(c, o); if (d.to === "customer") notifyCustomer(c, o, f); else notifyBusiness(c, o, f); o.sent = Object.assign(o.sent || {}); o.sent[d.to === "customer" ? "customer" : "business"] = "ok"; saveOrder(o); return { order: o }; },
      adminReview: function (d) { who(d.token, "admin"); var r = db.get("Reviews", str(d.id, 30)); if (!r) throw new Fail("That review is gone."); if (d.status === "delete") { db.del("Reviews", r.id); return { ok: true }; } if (d.status) { if (!/^(approved|rejected|pending)$/.test(d.status)) throw new Fail("Unknown status."); r.status = d.status; r.reason = str(d.reason, 200); } if (d.reply != null) r.reply = str(d.reply, 1000); db.put("Reviews", r.id, r, r.uid); return { review: r }; },
      adminMessage: function (d) { who(d.token, "admin"); var m = db.get("Messages", str(d.id, 30)); if (m) { if (d.status === "delete") db.del("Messages", m.id); else { m.status = d.status === "done" ? "done" : "new"; db.put("Messages", m.id, m, m.email); } } return { ok: true }; },
      adminUpload: function (d) { who(d.token, "admin"); if (!/^image\/(png|jpeg|webp|gif)$/.test(d.mime)) throw new Fail("Use a PNG, JPG, WebP or GIF picture."); if (String(d.data || "").length > 6e6) throw new Fail("That picture is too large."); return { url: env.upload(str(d.name, 80).replace(/[^\w. -]/g, "") || "picture", d.mime, d.data) }; },
      adminTest: function (d) {
        who(d.token, "admin"); var c = content(); if (d.what === "email") { if (!env.businessEmail()) throw new Fail("Add a business email in your Google Sheet first: Website > Settings."); env.mail({ to: env.businessEmail(), name: c.site.name, subject: "Test email from your website", text: "Email works. A blank lab work order is attached.", files: [{ name: "lab-work-order-blank.pdf", data: L.blank(ops().lab) }] }); }
        else if (d.what === "whatsapp") env.whatsapp("Test from your " + c.site.name + " website. WhatsApp alerts work."); else if (d.what === "stripe") { var a = stripe("get", "checkout/sessions?limit=1"); if (!a) throw new Fail("Stripe didn't answer."); } return { ok: true };
      },
      adminLogout: function (d) { if (d.token) db.del("Sessions", sha(String(d.token))); return { ok: true }; }
    };
    return {
      handle: function (d) {
        try { if (!d || typeof d.action !== "string" || !Object.prototype.hasOwnProperty.call(A, d.action)) throw new Fail("Unknown request."); var r = A[d.action](d); r.ok = true; return r; }
        catch (e) { if (e && e.friendly) return { ok: false, error: e.message, code: e.code }; env.log(e && e.stack || e); return { ok: false, error: "Something went wrong on our side. Please try again.", code: "server", detail: /^admin/.test(d && d.action) ? String(e && e.message || e) : undefined }; }
      },
      makeAdminPw: newPw,
      sweep: function () { /* catches payments where the customer closed the tab before returning */
        db.all("Orders").forEach(function (o) { if (o.status === "awaiting_payment" && !(o.payment && o.payment.demo)) { try { if (o.payment && o.payment.session) paidCheck(o); else if (env.now() - o.createdAt > DAY) { o.status = "abandoned"; saveOrder(o); } } catch (e) { env.log(e); } } });
      },
      clean: function () { var t = env.now();["Sessions", "Codes"].forEach(function (k) { db.all(k).forEach(function (r) { if (r.exp < t) db.del(k, r.id); }); }); },
      _: { sha: sha, pbkdf2: pbkdf2 }
    };
  };
})();
if (typeof module !== "undefined") module.exports = Core;
