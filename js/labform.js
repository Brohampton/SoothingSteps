/* ============================================================
   LAB FORM + RECEIPT PDFs
   Draws the lab's orthotic work order and fills it in with lab terms.
   To use a new form later, only the LAB FORM part below has to change.
   ============================================================ */
var LabForm = (function () {
  var S = typeof Shared !== "undefined" ? Shared : require("./shared.js");
  var W = {"H":[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,350,556,350,222,556,333,1000,556,556,333,1000,667,333,1000,350,611,350,350,222,222,333,333,350,556,1000,333,1000,500,333,944,350,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],"HB":[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,350,556,350,278,556,500,1000,556,556,333,1000,667,333,1000,350,611,350,350,278,278,500,500,350,556,1000,333,1000,556,333,944,350,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],"T":[250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541,350,500,350,333,500,444,1000,500,500,333,1000,556,333,889,350,611,350,350,333,333,444,444,350,500,1000,333,980,389,333,722,350,444,722,250,333,500,500,500,500,200,500,333,760,276,500,564,333,760,333,400,564,300,300,333,500,453,250,333,300,310,500,750,750,750,444,722,722,722,722,722,722,889,667,611,611,611,611,333,333,333,333,722,722,722,722,722,722,722,564,722,722,722,722,722,722,556,500,444,444,444,444,444,444,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,564,500,500,500,500,500,500,500,500],"TB":[250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520,350,500,350,333,500,500,1000,500,500,333,1000,556,333,1000,350,667,350,350,333,333,500,500,350,500,1000,333,1000,389,333,722,350,444,722,250,333,500,500,500,500,220,500,333,747,300,500,570,333,747,333,400,570,300,300,333,556,540,250,333,300,330,500,750,750,750,500,722,722,722,722,722,722,1000,722,667,667,667,667,389,389,389,389,722,722,778,778,778,778,778,570,778,722,722,722,722,722,611,556,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,500,556,500],"HO":[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,350,556,350,222,556,333,1000,556,556,333,1000,667,333,1000,350,611,350,350,222,222,333,333,350,556,1000,333,1000,500,333,944,350,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500]};
  var FN = { H: "Helvetica", HB: "Helvetica-Bold", T: "Times-Roman", TB: "Times-Bold", HO: "Helvetica-Oblique" };
  var CYR = { "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"zh","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"kh","ц":"ts","ч":"ch","ш":"sh","щ":"shch","ъ":"","ы":"y","ь":"","э":"e","ю":"yu","я":"ya","і":"i","ї":"yi","є":"ye","ґ":"g","ə":"a","ı":"i","ł":"l","đ":"d" };
  var WIN = { "\u2018":145,"\u2019":146,"\u201c":147,"\u201d":148,"\u2022":149,"\u2013":150,"\u2014":151,"\u2026":133,"\u20ac":128,"\u2122":153 };
  /* text -> WinAnsi, writing names from other alphabets in Latin letters */
  function enc(s) {
    var r = ""; s = String(s == null ? "" : s).normalize("NFC");
    for (var ch of s) {
      var cc = ch.charCodeAt(0), lo = ch.toLowerCase();
      if (cc === 9 || cc === 10 || cc === 13) r += " ";
      else if (cc >= 32 && cc < 127 || cc >= 160 && cc < 256) r += ch;
      else if (WIN[ch]) r += String.fromCharCode(WIN[ch]);
      else if (CYR[lo] !== undefined) { var t = CYR[lo]; r += ch === lo ? t : t.charAt(0).toUpperCase() + t.slice(1); }
      else { var n = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); r += n && n.charCodeAt(0) < 256 && n.charCodeAt(0) >= 32 ? n : cc < 32 || cc >= 0x200b && cc <= 0x200f ? "" : "?"; }
    }
    return r;
  }
  function tw(s, f, z) { var n = 0; for (var i = 0; i < s.length; i++) n += W[f][s.charCodeAt(i) - 32] || 556; return n * z / 1000; }
  function wrap(s, f, z, w) {
    var out = [], line = ""; enc(s).split(/\s+/).forEach(function (wd) {
      while (tw(wd, f, z) > w) { var k = wd.length; while (k > 1 && tw(wd.slice(0, k), f, z) > w) k--; if (line) { out.push(line); line = ""; } out.push(wd.slice(0, k)); wd = wd.slice(k); }
      var t = line ? line + " " + wd : wd; if (tw(t, f, z) > w) { out.push(line); line = wd; } else line = t;
    }); if (line) out.push(line); return out;
  }
  function n2(n) { return (Math.round(n * 100) / 100).toString(); }
  function Doc() { this.pages = []; }
  Doc.prototype.page = function () { this.c = []; this.pages.push(this.c); return this; };
  Doc.prototype.raw = function (s) { this.c.push(s); };
  Doc.prototype.color = function (h) { var a = [1, 3, 5].map(function (i) { return n2(parseInt(h.substr(i, 2), 16) / 255); }).join(" "); this.raw(a + " rg " + a + " RG"); };
  Doc.prototype.text = function (s, x, y, f, z, o) {
    o = o || {}; s = o.raw ? s : enc(s); var w = tw(s, f, z) * (o.sx || 1); if (o.align === "c") x -= w / 2; if (o.align === "r") x -= w;
    this.raw("BT /" + f + " " + n2(z) + " Tf " + (o.sx ? n2(o.sx * 100) + " Tz " : "100 Tz ") + n2(x) + " " + n2(792 - y) + " Td (" + s.replace(/([\\()])/g, "\\$1") + ") Tj ET"); return x + w;
  };
  Doc.prototype.line = function (x1, y1, x2, y2, w) { this.raw(n2(w || .7) + " w " + n2(x1) + " " + n2(792 - y1) + " m " + n2(x2) + " " + n2(792 - y2) + " l S"); };
  Doc.prototype.rect = function (x, y, w, h, lw) { this.raw(n2(lw || .7) + " w " + n2(x) + " " + n2(792 - y - h) + " " + n2(w) + " " + n2(h) + " re S"); };
  Doc.prototype.box = function (x, y, w, h) { this.raw(n2(x) + " " + n2(792 - y - h) + " " + n2(w) + " " + n2(h) + " re f"); };
  Doc.prototype.curve = function (p, close, lw, fillIt) { /* smooth curve through points */
    var n = p.length, g = function (i) { return close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; }, s = n2(lw || .8) + " w " + n2(p[0][0]) + " " + n2(792 - p[0][1]) + " m ";
    for (var i = 0; i < (close ? n : n - 1); i++) { var a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); s += [b[0] + (c[0] - a[0]) / 6, 792 - b[1] - (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, 792 - c[1] + (d[1] - b[1]) / 6, c[0], 792 - c[1]].map(n2).join(" ") + " c "; }
    this.raw(s + (fillIt ? "f" : close ? "s" : "S"));
  };
  Doc.prototype.circle = function (x, y, r, w, dash) { var q = []; for (var i = 0; i < 12; i++) q.push([x + r * Math.cos(i * Math.PI / 6), y + r * Math.sin(i * Math.PI / 6)]); this.curve(q, true, w); };
  /* -> the finished file as a binary string */
  Doc.prototype.out = function (title) {
    var o = [], keys = Object.keys(FN), self = this, np = this.pages.length, fb = 3, pb = 3 + keys.length;
    o[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    o[2] = "<< /Type /Pages /Count " + np + " /Kids [" + this.pages.map(function (p, i) { return (pb + i * 2) + " 0 R"; }).join(" ") + "] >>";
    keys.forEach(function (k, i) { o[fb + i] = "<< /Type /Font /Subtype /Type1 /BaseFont /" + FN[k] + " /Encoding /WinAnsiEncoding >>"; });
    this.pages.forEach(function (p, i) {
      var s = p.join("\n"); o[pb + i * 2] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents " + (pb + i * 2 + 1) + " 0 R /Resources << /Font << " + keys.map(function (k, j) { return "/" + k + " " + (fb + j) + " 0 R"; }).join(" ") + " >> >> >>";
      o[pb + i * 2 + 1] = "<< /Length " + s.length + " >>\nstream\n" + s + "\nendstream";
    });
    var info = o.length; o[info] = "<< /Title (" + enc(title || "").replace(/([\\()])/g, "\\$1") + ") >>";
    var s = "%PDF-1.4\n%\xe2\xe3\xcf\xd3\n", off = [];
    for (var i = 1; i < o.length; i++) { off[i] = s.length; s += i + " 0 obj\n" + o[i] + "\nendobj\n"; }
    var x = s.length; s += "xref\n0 " + o.length + "\n0000000000 65535 f \n"; for (i = 1; i < o.length; i++) s += ("0000000000" + off[i]).slice(-10) + " 00000 n \n";
    return s + "trailer\n<< /Size " + o.length + " /Root 1 0 R /Info " + info + " 0 R >>\nstartxref\n" + x + "\n%%EOF";
  };

  /* ---------------- LAB FORM ----------------
     Coordinates were traced from the lab's paper form (1500 x 1960 units). */
  var K = .3837, OX = 18.2, OY = 20, X = function (v) { return OX + v * K; }, Y = function (v) { return OY + v * K; };
  var INK = "#111111", PEN = "#12309A";
  function drawForm(d, on, F, lab) {
    var T = function (s, x, y, f, z, o) { return (d.text(s, X(x), Y(y), f, z * K, o) - OX) / K; };
    var L = function (a, b, c, e, w) { d.line(X(a), Y(b), X(c), Y(e), w); };
    var R = function (x, y, w, h, lw) { d.rect(X(x), Y(y), w * K, h * K, lw); };
    /* checkbox: key, left, baseline, size */
    var B = function (key, x, y, z, lw) {
      R(x, y - z, z, z, lw || .8);
      if (key && on[key]) { d.color(PEN); d.line(X(x + z * .16), Y(y - z * .84), X(x + z * .84), Y(y - z * .16), 1.7); d.line(X(x + z * .84), Y(y - z * .84), X(x + z * .16), Y(y - z * .16), 1.7); d.color(INK); }
      return x + z;
    };
    var caps = function (s, x, y, z, o) { o = o || {}; for (var i = 0; i < s.length; i++) { var c = s[i], up = c !== c.toLowerCase() || !/[a-z]/.test(c); x = T(c.toUpperCase(), x, y, "HB", up ? z : z * .78, { sx: o.sx || 1.12 }); } return x; };
    var P = function (s, x, y, w, z) { if (!s) return; s = enc(s); var f = "HB", q = z || 27; while (q > 13 && tw(s, f, q * K) > w * K) q -= .5; while (s.length > 1 && tw(s, f, q * K) > w * K) s = s.slice(0, -1); d.color(PEN); T(s, x, y, f, q, { raw: 1 }); d.color(INK); };
    var LR = function (key, x, y, z, b, font) { x = B(key + ".L", x, y + 2, b); x = T("L, ", x, y, font || "H", z); x = B(key + ".R", x, y + 2, b); return T("R", x, y, font || "H", z); };
    d.color(INK);
    R(0, 0, 1500, 1960, 2.6); R(8, 8, 1484, 1944, .6);
    T((lab.name || "").toUpperCase(), 750, 74, "T", 50, { align: "c", sx: 1.12 }); T((lab.name2 || "").toUpperCase().split("").join(" "), 750, 104, "T", 20, { align: "c", sx: 1.1 });
    var tx = 452; tx = caps("Orthotic Work Order", tx, 172, 51, { sx: 1.15 }); L(452, 181, tx, 181, 1.2);
    T("Patient:", 28, 246, "H", 32); L(152, 248, 636, 248); P(F.patient, 160, 241, 470, 32);
    T("Shoe Size:", 648, 243, "H", 32); L(812, 248, 910, 248); P(F.size, 815, 240, 94, 28);
    T("Sex:", 922, 245, "H", 32); L(990, 250, 1085, 250); P(F.sex, 1022, 241, 60, 30);
    T("Date:", 1096, 245, "H", 32); L(1188, 248, 1266, 248); T("-", 1267, 243, "H", 32); L(1280, 248, 1354, 248); T("-", 1355, 243, "H", 32); L(1368, 248, 1444, 248);
    if (F.date) { P(F.date[0], 1210, 240, 60, 30); P(F.date[1], 1300, 240, 60, 30); P(F.date[2], 1384, 240, 60, 30); }
    var px = T("Provider/Account: ", 28, 324, "H", 32); if (lab.provider) P(lab.provider, px + 4, 323, 770 - px, 32); else L(px + 4, 328, 760, 328, .5);
    px = T("Location: ", 796, 324, "H", 32); if (lab.location) P(lab.location, px + 4, 323, 1470 - px, 28); else L(px + 4, 328, 1462, 328, .5);
    /* custom foot orthotics */
    R(16, 368, 1462, 814, 2.4); R(24, 376, 1446, 798, .9);
    var e = T("Custom Foot Orthotics", 216, 430, "HB", 47); L(216, 438, e, 438, 1.2);
    [["type.sport", "Sport", 48], ["type.semi", "Semi-Flex", 286], ["type.dress", "Dress", 626]].forEach(function (t) { var x = B(t[0], t[2], 581, 34, 1); var z = caps(t[1], x + 4, 583, 43, { sx: 1.0 }); L(x + 4, 590, z, 590, 1); });
    R(874, 387, 582, 332, .9); e = T("Modifications:", 1024, 444, "T", 47); L(1024, 453, e, 453, .8);
    [["mod.met", "Metatarsal Pad (", 496], ["mod.spur", "Heel Spur Pad  (", 545], ["mod.deep", "Deep Heel Cup (", 594], ["mod.post", "Extnc Heel Post(", 642]].forEach(function (m) { var x = B(m[0], 898, m[2], 30); x = T(m[1], x + 4, m[2], "H", 41, { sx: .93 }); x = B(m[0] + ".L", x + 5, m[2], 28); x = T("L, ", x, m[2], "H", 41, { sx: .93 }); x = B(m[0] + ".R", x + 3, m[2], 28); T("R)", x, m[2], "H", 41, { sx: .93 }); });
    L(894, 662, 1412, 662, .6); T("Refurbish", B("", 922, 705, 28) + 6, 705, "H", 40); T("Repair", B("", 1237, 703, 28) + 6, 703, "H", 40);
    e = T("Top Cover:", 55, 723, "TB", 38); L(45, 731, e, 731, 1);
    [["top.spenco", "Spenco", 50], ["top.perf", "Perforated Eva", 236], ["top.leather", "Leather", 616], ["top.multi", "Multi-Color Eva", 834], ["top.plastazote", "Plastazote", 1198]].forEach(function (t) { var s = t[1].toUpperCase(), x = B(t[0], t[2], 764, 25), z = 31; T(s.charAt(0), x + 3, 764, "HB", z, { sx: 1.02 }); T(s.slice(1), x + 3 + tw(s.charAt(0), "HB", z) * 1.02, 764, "HB", z * .82, { sx: 1.02 }); });
    L(48, 770, 1450, 770, 1); T("(w/o padding)", B("", 664, 796, 18) + 8, 797, "T", 25);
    e = T("Extension:", 236, 869, "HB", 39); [["ext.full", " Full", 555], ["ext.sulcus", " Sulcus", 818], ["ext.met", "Methead", 1137]].forEach(function (t) { T(t[1], B(t[0], t[2], 870, 26, 1.1) + 4, 870, "HB", 35); }); L(236, 877, 1318, 877, 1);
    e = T("Other (+$10):", 46, 960, "H", 41); L(46, 967, e, 967, 1);
    e = T("GLOBE Orthotic: Plastazote under spenco top; leather bottom", B("oth.globe", 424, 960, 33) + 6, 962, "H", 32, { sx: 1.0 }); L(463, 969, e, 969, .8);
    var z1 = 29, b1 = 21;
    T("UCBL", B("oth.ucbl", 50, 1039, 31) + 6, 1041, "H", z1);
    var x = B("oth.mortons", 281, 1040, 31); x = T("(", x + 20, 1042, "H", z1); x = B("", x + 3, 1042, b1); x = T("Reverse) Morton's Extension ", x + 2, 1042, "H", z1, { sx: .97 }); LR("oth.mortons", x + 2, 1042, z1, b1);
    x = T("Scaphoid Arch Pad ", B("", 994, 1041, 31) + 20, 1043, "H", z1, { sx: .97 }); LR("", x + 2, 1043, z1, b1);
    x = T("Gait Plate ", B("", 50, 1091, 31) + 6, 1092, "H", z1); x = LR("", x, 1092, z1, b1); x = T("(To Induce: ", x, 1092, "H", z1); x = T("Out-Toe  ", B("", x, 1092, b1) + 2, 1092, "H", z1); T("In-toe)", B("", x, 1092, b1) + 2, 1092, "H", z1);
    x = T("Toe Filler ", B("oth.filler", 998, 1091, 31) + 8, 1092, "H", z1); LR("oth.filler", x + 2, 1092, z1, b1);
    x = T("Met-head Cutout: ", B("oth.cut", 50, 1141, 31) + 14, 1142, "H", z1); x = T("1st   ", B("oth.cut1", x, 1142, b1) + 2, 1142, "H", z1); T("5th", B("oth.cut5", x, 1142, b1) + 2, 1142, "H", z1);
    x = T("Arch Reinforcement ", B("oth.arch", 582, 1141, 31) + 6, 1143, "H", z1, { sx: .97 }); LR("oth.arch", x + 2, 1143, z1, b1);
    x = T("Heel Lift ", B("oth.lift", 1035, 1141, 31) + 5, 1143, "H", z1); x = LR("oth.lift", x + 1, 1143, z1, b1); L(x, 1146, x + 72, 1146); P(F.lift, x + 20, 1141, 48, 27); T("mm", x + 74, 1143, "H", z1);
    /* AFO: printed, never filled */
    R(18, 1190, 1450, 336, 1.2);
    e = T("AFO", B("", 46, 1257, 44, 1.6) + 6, 1257, "H", 58); L(44, 1265, e, 1265, 1.2);
    e = T("Device:", 330, 1254, "HB", 43); T("Left", B("", 528, 1256, 36, 1.5) + 6, 1257, "H", 36); T("Right", B("", 730, 1256, 36, 1.5) + 6, 1257, "H", 36); e = T("B/L", B("", 923, 1256, 36, 1.5) + 18, 1257, "H", 36); L(328, 1264, e, 1264, 1);
    T("Hinged AFO w/90\u00b0 stop", B("", 136, 1339, 31, 1.4) + 6, 1340, "T", 38); T("Solid AFO", B("", 655, 1338, 31, 1.4) + 6, 1339, "T", 38); T("SMO", B("", 949, 1337, 32, 1.4) + 16, 1339, "T", 36); T("ARIZONA", B("", 1148, 1338, 32, 1.4) + 6, 1339, "T", 36);
    x = T("Richie AFO(", B("", 138, 1418, 31, 1.4) + 6, 1420, "T", 38); T("Low Profile/Stirrup)", B("", x, 1419, 24) + 2, 1419, "H", 31); T("Knee AFO", B("", 820, 1416, 31, 1.4) + 16, 1418, "H", 35); T("Crow Boot", B("", 1148, 1417, 32, 1.4) + 6, 1418, "T", 37);
    x = T("(", 288, 1501, "H", 36); T("Dorsi Flex", B("", x + 2, 1501, 26) + 4, 1501, "H", 36); L(547, 1466, 547, 1510, 2); T("White", B("", 604, 1500, 26) + 4, 1501, "H", 36); T("Black", B("", 762, 1500, 26) + 4, 1501, "H", 36); L(922, 1466, 922, 1510, 2); T("No Padding)", B("", 960, 1500, 26) + 4, 1501, "H", 36);
    /* foot diagram: soles, R on the left like the paper form */
    R(24, 1530, 1444, 344, 1); L(420, 1530, 420, 1874, 1);
    var sole = [[116, 1830], [92, 1812], [80, 1770], [70, 1715], [54, 1660], [49, 1622], [62, 1606], [90, 1596], [128, 1584], [158, 1586], [181, 1602], [186, 1640], [176, 1680], [165, 1718], [167, 1768], [160, 1812], [140, 1828]];
    var toes = [[[134, 1580], [134, 1552], [152, 1541], [174, 1545], [182, 1566], [176, 1588]], [[110, 1588], [112, 1564], [124, 1556], [135, 1568], [134, 1583]], [[88, 1594], [90, 1574], [101, 1567], [111, 1577], [111, 1589]], [[68, 1602], [70, 1585], [80, 1578], [89, 1587], [89, 1597]], [[50, 1614], [51, 1598], [60, 1591], [69, 1598], [69, 1606]]];
    var tr = function (p, m) { return p.map(function (q) { return [X(m ? 408 - q[0] : q[0]), Y(q[1])]; }); };
    [0, 1].forEach(function (m) { d.curve(tr(sole, m), true, 1); toes.forEach(function (t) { d.curve(tr(t, m), false, .9); }); });
    T("R", 104, 1862, "H", 34); T("L", 280, 1862, "H", 34);
    var Z = { bigtoe: [158, 1564, 17], toes: [96, 1580, 24], ball: [118, 1624, 33], between: [96, 1604, 14], arch: [146, 1698, 26], outer: [80, 1700, 24], heel: [122, 1790, 30] };
    d.color("#C22A1C"); [["right", 0], ["left", 1]].forEach(function (s) { (F.pain && F.pain[s[0]] || []).forEach(function (z) { var c = Z[z]; if (c) d.circle(X(s[1] ? 408 - c[0] : c[0]), Y(c[1]), c[2] * K, 1.5); }); }); d.color(INK);
    T("Additional modifications/instructions:", 440, 1568, "H", 31);
    [1629, 1684, 1740, 1795, 1850].forEach(function (y) { L(440, y, 1433, y, .6); });
    /* notes: grow smaller until they fit, then continue on another page */
    var lines, step, z, y0, rest = [], opt = [[27, 55.2, 5, 1622], [22, 27.6, 10, 1595]], para = F.notes.join("   \u2022   ");
    for (var i = 0; i < opt.length; i++) { z = opt[i][0]; step = opt[i][1]; lines = wrap(para, "H", z * K, 985 * K); y0 = opt[i][3]; if (lines.length <= opt[i][2]) break; }
    if (lines.length > 10) { rest = lines.slice(9); lines = lines.slice(0, 9); lines.push("(continued on next page)"); }
    d.color(PEN); lines.forEach(function (s, k) { T(s, 446, y0 + k * step, "H", z, { raw: 1 }); }); d.color(INK);
    T(lab.footer || "", 748, 1906, "HB", 26, { align: "c" });
    if (rest.length) { d.page(); d.color(INK); d.text("Additional modifications/instructions, continued", 40, 50, "HB", 13); d.text(F.patient + "   " + F.ref, 40, 68, "H", 10); d.color(PEN); rest.forEach(function (s, k) { d.text(s, 40, 92 + k * 15, "H", 10, { raw: 1 }); }); }
  }
  /* turn one pair's answers into ticks and notes, in lab terms only */
  function fill(c, b, order, n, total, item) {
    var on = {}, notes = [], F = { notes: notes }, a = b.answers, z = a.size || {}, dt = S.eastern(order.createdAt), p2 = function (n) { return ("0" + n).slice(-2); };
    F.date = [p2(dt.m), p2(dt.d), p2(dt.y)]; F.patient = z.name || order.contact && order.contact.name || ""; F.size = (z.size || "") + (z.sizing === "women" ? " W" : z.sizing === "men" ? " M" : ""); F.sex = z.sex || ""; F.pain = a.pain;
    F.ref = "Order #" + order.id + ", pair " + n + " of " + total; notes.push(F.ref + (item && item.reorderOf ? ". REORDER of #" + item.reorderOf : ""));
    var extra = [];
    c.quiz.questions.forEach(function (q) {
      if (q.show === false || q.type === "size") return; var v = a[q.id]; if (S.empty(q, v)) return;
      if (q.type === "footmap") { extra.push((q.lab || q.title) + ": " + S.say(c, q, v, true).join("; ")); return; }
      if (q.type === "text") { extra.push((q.lab || q.title) + ": " + v); return; }
      var un = [];
      S.chosen(q, v).forEach(function (x) {
        var o = x.o, s = x.v && x.v.side, f = o.form;
        if (o.skipLab) return;
        if (f) {
          on[f] = 1; if (f === "oth.cut1" || f === "oth.cut5") { on["oth.cut"] = 1; if (s) un.push((o.lab || o.label) + " (" + S.sideTxt(s, 1) + ")"); }
          else if (s && !o.noSide) { if (s !== "right") on[f + ".L"] = 1; if (s !== "left") on[f + ".R"] = 1; }
          if (f === "oth.lift") F.lift = x.v.val;
          else if (x.v && x.v.val) un.push((o.lab || o.label) + " " + x.v.val + (o.input ? " " + o.input.unit : ""));
        } else un.push((o.lab || o.label) + (x.v && x.v.val ? " " + x.v.val + (o.input ? " " + o.input.unit : "") : "") + (s && !o.noSide ? " (" + S.sideTxt(s, 1) + ")" : ""));
      });
      if (un.length) (q.type === "sided" ? notes : extra).push(q.type === "sided" ? un.join("; ") : (q.lab || q.title) + ": " + un.join(", "));
    });
    /* build instructions first, background after */
    var bt = extra.filter(function (s) { return /^Bottom cover/i.test(s); }); extra = extra.filter(function (s) { return bt.indexOf(s) < 0; });
    F.notes = notes.concat(bt, extra); return { on: on, F: F };
  }
  function workOrders(c, order, lab) {
    var d = new Doc(), list = []; order.items.forEach(function (it) { for (var i = 0; i < (it.qty || 1); i++) list.push(it); });
    list.forEach(function (it, i) { var f = fill(c, it.build, order, i + 1, list.length, it); d.page(); drawForm(d, f.on, f.F, lab || {}); });
    return d.out("Orthotic work order " + order.id);
  }
  function blank(lab) { var d = new Doc(); d.page(); drawForm(d, {}, { notes: [] }, lab || {}); return d.out("Orthotic work order"); }

  /* ---------------- RECEIPT ---------------- */
  function receipt(c, order) {
    var d = new Doc(), ink = "#0F3557", y = 64, q = order.quote, name = c.site.name; d.page();
    var brk = function (n) { if (y + n > 730) { d.page(); d.color(ink); y = 60; } };
    d.color("#EAF4FC"); d.box(0, 0, 612, 104); d.color(ink); d.text(name, 48, 58, "T", 28); d.text("Receipt", 564, 50, "HB", 13, { align: "r" }); d.text("Order #" + order.id, 564, 66, "H", 10, { align: "r" }); d.text(S.eastern(order.paidAt || order.createdAt).long, 564, 80, "H", 10, { align: "r" });
    if (c.site.tagline) d.text(c.site.tagline, 48, 76, "H", 10); y = 136;
    d.text("Billed and shipped to", 48, y, "HB", 10); var A = order.address || {}, ct = order.contact || {}; [ct.name, A.line1, A.line2, [A.city, A.state, A.zip].filter(Boolean).join(", "), A.country, ct.email, ct.phone].filter(Boolean).forEach(function (s) { y += 14; d.text(s, 48, y, "H", 10); });
    y += 34; d.text("Item", 48, y, "HB", 10); d.text("Amount", 564, y, "HB", 10, { align: "r" }); y += 7; d.line(48, y, 564, y, .8); y += 18;
    q.lines.forEach(function (l, i) {
      brk(40 + l.addons.length * 14); d.text((l.title || "Custom orthotics, 1 pair"), 48, y, "HB", 10.5); d.text(S.money2(l.base), 564, y, "H", 10.5, { align: "r" });
      if (l.who) { y += 13; d.text("Made for " + l.who + (l.base < l.full ? ". Second-pair price" : ""), 48, y, "H", 9); }
      l.addons.forEach(function (a) { y += 14; d.text(a.label, 60, y, "H", 10); d.text(S.money2(a.price), 564, y, "H", 10, { align: "r" }); }); y += 10; d.color("#C9DDED"); d.line(48, y, 564, y, .5); d.color(ink); y += 18;
    });
    brk(120); [["Subtotal", q.subtotal], [c.pricing.shippingLabel || "Shipping", q.shipping]].forEach(function (r) { d.text(r[0], 400, y, "H", 10); d.text(r[1] ? S.money2(r[1]) : r[0] === "Subtotal" ? S.money2(0) : "Free", 564, y, "H", 10, { align: "r" }); y += 16; });
    d.line(400, y - 8, 564, y - 8, .8); y += 8; d.text("Total paid", 400, y, "HB", 12); d.text(S.money2(q.total), 564, y, "HB", 12, { align: "r" }); y += 16; d.text(order.payment && order.payment.demo ? "Preview order. No payment was taken." : "Paid by card (credit, debit, FSA or HSA)", 564, y, "H", 9, { align: "r" });
    y += 40; brk(70); wrap("Custom-made foot orthotics, made to order from impressions of the wearer's feet. We do not accept insurance or file claims. Keep this itemized receipt for your FSA or HSA records.", "H", 9, 516).forEach(function (s) { d.text(s, 48, y, "H", 9, { raw: 1 }); y += 12; });
    var ln = [c.site.phone, c.site.email, c.site.location].filter(Boolean).join("   "); if (ln) d.text(ln, 48, 752, "H", 9);
    return d.out("Receipt " + order.id);
  }
  return { workOrders: workOrders, blank: blank, receipt: receipt, fill: fill, enc: enc };
})();
if (typeof module !== "undefined") module.exports = LabForm;
