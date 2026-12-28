/* Slow-moving clouds, drawn on the graphics chip at low resolution so they stay light on phones. */
var Sky = (function () {
  var FS = "precision highp float;uniform vec2 r;uniform float t;uniform vec3 a,b;uniform vec2 m;" +
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}" +
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}" +
    "float f(vec2 p){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;w*=.5;}return s;}" +
    "float d(vec2 p,float y){float c=f(p+vec2(t*.030,0.)+.35*f(p*1.7-t*.016));return smoothstep(.40,.80,c+(.36-y)*.42);}" +
    "void main(){vec2 u=gl_FragCoord.xy/r;float y=u.y;vec2 p=vec2(u.x*r.x/r.y,y*1.7)*1.55+m*.05;" +
    "vec3 sky=mix(b,a,smoothstep(.0,1.,y));float c=d(p,y),l=d(p+vec2(-.16,.24),y);" +
    "float sh=clamp(c-l*.75,0.,1.);vec3 cl=mix(mix(a,vec3(1.),.52),vec3(1.),clamp(.35+sh*1.5,0.,1.));" +
    "vec3 col=mix(sky,cl,c*.96);col=mix(vec3(1.),col,smoothstep(.0,.30,y));gl_FragColor=vec4(col,1.);}";
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }
  function start(cv, top, low, still) {
    var gl; try { gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); } catch (e) { } if (!gl) return { stop: function () { } };
    function sh(k, s) { var x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}")); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return { stop: function () { } }; gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var q = gl.getAttribLocation(p, "q"); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(p, n); }, uR = U("r"), uT = U("t"), uM = U("m"); gl.uniform3fv(U("a"), rgb(top)); gl.uniform3fv(U("b"), rgb(low));
    var on = true, seen = true, last = 0, raf = 0, t0 = performance.now() - 4e4, mx = 0, my = 0, tx = 0, ty = 0, slow = 0, scale = .42;
    function size() { var w = Math.max(2, Math.round(cv.clientWidth * scale)), h = Math.max(2, Math.round(cv.clientHeight * scale)); var k = Math.min(1, 760 / w); w = Math.round(w * k); h = Math.round(h * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } }
    function draw(now) { size(); mx += (tx - mx) * .04; my += (ty - my) * .04; gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, (now - t0) / 1000); gl.uniform2f(uM, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function loop(now) { raf = 0; if (!on || !seen || document.hidden) return; if (now - last > 31) { var g = now - last; draw(now); if (last && g > 90 && g < 1000) { if (++slow > 12 && scale > .16) { scale *= .7; slow = 0; } } last = now; cv.classList.add("on"); } raf = requestAnimationFrame(loop); }
    function kick() { if (!raf && on && seen && !document.hidden && !still) { last = 0; raf = requestAnimationFrame(loop); } }
    var io = window.IntersectionObserver && new IntersectionObserver(function (e) { seen = e[0].isIntersecting; kick(); }); if (io) io.observe(cv);
    function mv(e) { tx = e.clientX / innerWidth - .5; ty = .5 - e.clientY / innerHeight; } function rs() { if (still) draw(t0 + 4e4); }
    window.addEventListener("pointermove", mv, { passive: true }); document.addEventListener("visibilitychange", kick); window.addEventListener("resize", rs);
    if (still) { draw(t0 + 4e4); cv.classList.add("on"); } else kick();
    return { stop: function () { on = false; if (raf) cancelAnimationFrame(raf); if (io) io.disconnect(); window.removeEventListener("pointermove", mv); document.removeEventListener("visibilitychange", kick); window.removeEventListener("resize", rs); var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } };
  }
  return { start: start };
})();
