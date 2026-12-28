/* Rules used by both the website and the backend: prices, checks, wording. */
var Shared = (function () {
  function money(n) { n = Math.round(Number(n || 0) * 100) / 100; return "$" + (n % 1 ? n.toFixed(2) : String(n)); }
  function money2(n) { return "$" + Number(n || 0).toFixed(2); }
  function pairPrice(c, i) { var p = c.pricing.pairs && c.pricing.pairs.length ? c.pricing.pairs : [0]; return Number(p[i % p.length]) || 0; }
  function fill(s, c) {
    var p1 = pairPrice(c, 0), p2 = pairPrice(c, 1);
    var m = { name: c.site.name, price1: money(p1), price2: money(p2), price_two: money(p1 + p2), save_two: money(Math.max(0, p1 * 2 - p1 - p2)), email: c.site.email, phone: c.site.phone };
    return String(s == null ? "" : s).replace(/\{(\w+)\}/g, function (a, k) { return m[k] !== undefined ? m[k] : a; });
  }
  function qs(c, where) { return c.quiz.questions.filter(function (q) { return q.show !== false && (where !== "form" || q.onForm); }); }
  function q(c, id) { return c.quiz.questions.filter(function (x) { return x.id === id; })[0]; }
  function opts(qn) { return (qn.options || []).filter(function (o) { return o.show !== false; }); }
  function opt(qn, id) { return (qn && qn.options || []).filter(function (o) { return o.id === id; })[0]; }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  /* chosen options for one question: [{o, v}] */
  function chosen(qn, v) {
    if (v == null || v === "") return [];
    if (qn.type === "single") { var o = opt(qn, v); return o ? [{ o: o, v: true }] : []; }
    if (qn.type === "multi") return (Array.isArray(v) ? v : []).map(function (id) { return { o: opt(qn, id), v: true }; }).filter(function (x) { return x.o; });
    if (qn.type === "sided") return (qn.options || []).filter(function (o) { return has(v, o.id) && v[o.id]; }).map(function (o) { return { o: o, v: v[o.id] }; });
    return [];
  }
  function addons(c, b) {
    var r = []; c.quiz.questions.forEach(function (qn) { if (qn.show === false) return; chosen(qn, b.answers[qn.id]).forEach(function (x) { var p = Number(x.o.price) || 0; if (p) r.push({ label: x.o.label, lab: x.o.lab, price: p }); }); }); return r;
  }
  function styleName(c, b, lab) { var s = q(c, "style"), o = s && opt(s, b.answers.style); return o ? (lab ? o.lab : o.label) : "Custom"; }
  function quote(c, items) {
    var lines = [], sub = 0, i = 0;
    items.forEach(function (it, k) {
      var ad = addons(c, it.build), n = Math.max(1, Math.min(20, Math.floor(Number(it.qty) || 1)));
      for (var j = 0; j < n; j++, i++) {
        var base = pairPrice(c, i), t = base; ad.forEach(function (a) { t += a.price; });
        lines.push({ item: k, title: styleName(c, it.build) + " custom orthotics, 1 pair", who: it.build.answers.size && it.build.answers.size.name || "", base: base, full: pairPrice(c, 0), addons: ad, total: t }); sub += t;
      }
    });
    var ship = lines.length ? Number(c.pricing.shipping) || 0 : 0;
    return { lines: lines, pairs: lines.length, subtotal: sub, shipping: ship, total: sub + ship };
  }
  var ZONES = { bigtoe: "Big toe", toes: "Smaller toes", ball: "Ball of foot", between: "Between the toes", arch: "Arch", outer: "Outer edge", heel: "Heel" };
  var ZLAB = { bigtoe: "hallux", toes: "lesser toes", ball: "met heads", between: "3rd interspace", arch: "medial arch", outer: "lateral border", heel: "heel" };
  function sideTxt(s, lab) { return s === "left" ? (lab ? "L" : "left foot") : s === "right" ? (lab ? "R" : "right foot") : (lab ? "L, R" : "both feet"); }
  function empty(qn, v) {
    if (v == null || v === "") return true;
    if (qn.type === "multi") return !v.length;
    if (qn.type === "sided") return !Object.keys(v).some(function (k) { return v[k]; });
    if (qn.type === "footmap") return !((v.left || []).length + (v.right || []).length);
    if (qn.type === "size") return !(v.size && v.sizing && v.name);
    return false;
  }
  /* plain-English or lab wording of an answer, as a list of strings */
  function say(c, qn, v, lab) {
    if (empty(qn, v) && qn.type !== "size") return [];
    if (qn.type === "size") { v = v || {}; return [v.name, v.size ? (v.sizing === "women" ? "Women's " : "Men's ") + v.size : "", v.sex ? (v.sex === "F" ? "Female" : "Male") : ""].filter(Boolean); }
    if (qn.type === "text") return [String(v)];
    if (qn.type === "footmap") return ["left", "right"].filter(function (s) { return (v[s] || []).length; }).map(function (s) { return (lab ? (s === "left" ? "L " : "R ") : (s === "left" ? "Left: " : "Right: ")) + v[s].map(function (z) { return (lab ? ZLAB : ZONES)[z] || z; }).join(", ") });
    return chosen(qn, v).map(function (x) {
      var t = lab ? x.o.lab || x.o.label : x.o.label;
      if (qn.type === "sided") { if (x.v.val) t += " " + x.v.val + (x.o.input ? " " + x.o.input.unit : ""); if (!x.o.noSide) t += lab ? " (" + sideTxt(x.v.side, 1) + ")" : ", " + sideTxt(x.v.side); }
      return t;
    });
  }
  function qtitle(id, n) { return id; }
  function validate(c, b, where) {
    var er = [], a = b && b.answers || {};
    if (a.screen !== "ok") er.push({ id: "screen", msg: "Confirm that you are 18 or older and do not have diabetes or numb feet." });
    qs(c).forEach(function (qn) {
      var v = a[qn.id];
      if (qn.type === "size") {
        v = v || {};
        if (!String(v.name || "").trim()) er.push({ id: qn.id, msg: "Enter the name of the person who will wear these." });
        if (!v.sizing) er.push({ id: qn.id, msg: "Choose men's or women's sizing." });
        var n = Number(v.size); if (!v.size || !(n >= 3 && n <= 20)) er.push({ id: qn.id, msg: "Enter a US shoe size between 3 and 20." });
        return;
      }
      if (qn.required && (where !== "form" || qn.onForm) && empty(qn, v)) er.push({ id: qn.id, msg: "Choose an answer for \u201c" + qn.title + "\u201d" });
      chosen(qn, v).forEach(function (x) {
        if (x.o.show === false) er.push({ id: qn.id, msg: x.o.label + " is no longer offered. Choose something else." });
        if (x.o.input && qn.type === "sided") { var h = Number(x.v.val); if (!x.v.val || !(h >= Number(x.o.input.min) && h <= Number(x.o.input.max))) er.push({ id: qn.id, msg: "Enter the " + x.o.label.toLowerCase() + " height, from " + x.o.input.min + " to " + x.o.input.max + " " + x.o.input.unit + "." }); }
        for (var k in x.o.needs || {}) { var t = q(c, k); if (t && a[k] && x.o.needs[k].indexOf(a[k]) < 0) er.push({ id: k, msg: x.o.label + " needs " + ((opt(t, x.o.needs[k][0]) || {}).label || x.o.needs[k][0]) + "." }); }
      });
    });
    return er;
  }
  /* which options does a build force for question qid? -> {allowed:[ids], why:label} or null */
  function forced(c, b, qid) {
    var r = null; c.quiz.questions.forEach(function (qn) { if (qn.show === false) return; chosen(qn, b.answers[qn.id]).forEach(function (x) { if (x.o.needs && x.o.needs[qid]) r = { allowed: x.o.needs[qid], why: x.o.label }; }); }); return r;
  }
  function clone(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  /* set an answer, applying a style's starting choices and anything an option needs */
  function choose(c, b, qid, v) {
    var qn = q(c, qid), a = b.answers; b.auto = b.auto || {};
    if (qn && qn.type === "single" && a[qid] !== v) {
      var old = opt(qn, a[qid]), nw = opt(qn, v);
      if (old && old.presets) for (var k in old.presets) if (b.auto[k]) { if (typeof old.presets[k] === "object") { for (var m in old.presets[k]) if (a[k] && b.auto[k + ":" + m]) { delete a[k][m]; delete b.auto[k + ":" + m]; } } else delete a[k]; delete b.auto[k]; }
      a[qid] = v; 
      if (nw && nw.presets) for (var j in nw.presets) {
        var t = q(c, j), p = nw.presets[j]; if (!t || t.show === false) continue;
        if (typeof p === "object") { a[j] = a[j] || {}; for (var z in p) { var po = opt(t, z); if (po && po.show !== false && !a[j][z]) { a[j][z] = clone(p[z]); b.auto[j] = 1; b.auto[j + ":" + z] = 1; } } }
        else { var qo = opt(t, p); if (qo && qo.show !== false && !a[j]) { a[j] = p; b.auto[j] = 1; } }
      }
    } else a[qid] = v;
    delete b.auto[qid]; 
    if (qn) chosen(qn, a[qid]).forEach(function (x) { for (var k in x.o.needs || {}) if (x.o.needs[k].indexOf(a[k]) < 0) { a[k] = x.o.needs[k][0]; delete b.auto[k]; } });
    c.quiz.questions.forEach(function (x) { var f = x.type === "single" && forced(c, b, x.id); if (f && a[x.id] && f.allowed.indexOf(a[x.id]) < 0) a[x.id] = f.allowed[0]; });
    return b;
  }
  function suggested(o, a) {
    return (o.suggest || []).some(function (s) { var p = s.split(":"), v = a[p[0]]; if (!v) return false; if (typeof v === "string") return v === p[1]; if (Array.isArray(v)) return v.indexOf(p[1]) >= 0; if (p[0] === "pain") return (v.left || []).concat(v.right || []).indexOf(p[1]) >= 0; return !!v[p[1]]; });
  }
  /* New York date without relying on the server's locale support */
  function eastern(ts) {
    var y = new Date(ts).getUTCFullYear(), sun = function (m, n) { var d = new Date(Date.UTC(y, m, 1)); return Date.UTC(y, m, 1 + (7 - d.getUTCDay()) % 7 + (n - 1) * 7); };
    var dst = ts >= sun(2, 2) + 7 * 36e5 && ts < sun(10, 1) + 6 * 36e5, d = new Date(ts - (dst ? 4 : 5) * 36e5), M = "January February March April May June July August September October November December".split(" ");
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), long: M[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear() };
  }
  var STATUS = [["paid", "Order received"], ["kit_sent", "Foam kit shipped"], ["impressions_in", "Impressions received"], ["in_production", "Being made"], ["shipped", "Orthotics shipped"], ["delivered", "Delivered"]];
  function statusLabel(s) { var r = STATUS.filter(function (x) { return x[0] === s; })[0]; return r ? r[1] : { awaiting_payment: "Waiting for payment", cancelled: "Cancelled", refunded: "Refunded", abandoned: "Not completed" }[s] || s; }
  return { money: money, money2: money2, pairPrice: pairPrice, fill: fill, qs: qs, q: q, opts: opts, opt: opt, chosen: chosen, addons: addons, styleName: styleName, quote: quote, ZONES: ZONES, ZLAB: ZLAB, sideTxt: sideTxt, empty: empty, say: say, validate: validate, forced: forced, choose: choose, suggested: suggested, clone: clone, eastern: eastern, STATUS: STATUS, statusLabel: statusLabel };
})();
if (typeof module !== "undefined") module.exports = Shared;
