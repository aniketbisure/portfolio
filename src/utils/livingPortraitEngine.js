// ===== LIVING PORTRAIT (ANIKET FULL EXPRESSION + 4-WAY GAZE ENGINE) =====
// Loads Aniket's 9 generated studio expressions (rest, closed, grin, wink, shock, left, right, up, down),
// extracts border-seeded alpha cutouts, tracks cursor gaze across the page, blinks naturally,
// reacts to hover/tap/grab/shake, and deforms on an untangled 240Hz WebGL soft-body sheet.
import { playElasticRelease, playPortraitPoke } from './soundEngine';

export function initLivingPortrait() {
  if (window.__faceEngine) return () => {};
  return (() => {
    const IMAGES = {
      rest: '/src/assets/images/aniket_hero_portrait_1796734552655.jpg',
      closed: '/src/assets/images/aniket_portrait_closed_1796734821990.jpg',
      grin: '/src/assets/images/aniket_portrait_grin_1796734823138.jpg',
      wink: '/src/assets/images/aniket_portrait_wink_1796734823537.jpg',
      shock: '/src/assets/images/aniket_portrait_shock_1796734824231.jpg',
      left: '/src/assets/images/aniket_gaze_left_clean.jpg',
      right: '/src/assets/images/aniket_gaze_right_v2_1796735998413.jpg',
      up: '/src/assets/images/aniket_gaze_up_v2_1796735998892.jpg',
      down: '/src/assets/images/aniket_gaze_down_1796735408967.jpg',
    };

    const OVER = 1.7, N = 72, M = N + 1, SPAN = OVER / N, ORIGIN = 0.5 - OVER / 2;
    const WOBBLE = 2.3 * 2 * Math.PI, REACH = 0.085 / SPAN, C = REACH * WOBBLE, GAMMA = 2 * 0.14 * WOBBLE, NU = 0.2 * C;

    const wrap = document.getElementById('magnetWrap');
    const canvas = document.getElementById('faceGl');
    if (!wrap || !canvas) return () => {};
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) return () => {};
    window.__faceEngine = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const VS = `attribute vec2 a, d; attribute float s; varying vec2 vUv; varying float vS;
      uniform vec2 lean; uniform float overS;
      void main(){
        vUv = a;
        vS = s;
        vec2 p = a + d + lean;
        gl_Position = vec4(vec2(p.x - 0.5, 0.5 - p.y) * 2.0 / overS, 0.0, 1.0);
      }`;
    const FS = `precision highp float; varying vec2 vUv; varying float vS;
      uniform sampler2D faceA, faceB;
      uniform float fade;
      void main(){
        if(vUv.x < 0.0 || vUv.y < 0.0 || vUv.x > 1.0 || vUv.y > 1.0){ gl_FragColor = vec4(0.0); return; }
        vec4 c = mix(texture2D(faceA, vUv), texture2D(faceB, vUv), fade);
        if(c.a < 0.004){ gl_FragColor = vec4(0.0); return; }
        gl_FragColor = vec4(c.rgb * vS, c.a);
      }`;

    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      return o;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);

    const U = {
      lean: gl.getUniformLocation(pr, 'lean'),
      over_: gl.getUniformLocation(pr, 'overS'),
      faceA: gl.getUniformLocation(pr, 'faceA'),
      faceB: gl.getUniformLocation(pr, 'faceB'),
      fade: gl.getUniformLocation(pr, 'fade'),
    };
    gl.uniform1f(U.over_, OVER);
    gl.uniform1i(U.faceA, 0);
    gl.uniform1i(U.faceB, 1);

    const count = M * M;
    const ux = new Float32Array(count), uy = new Float32Array(count);
    const vx = new Float32Array(count), vy = new Float32Array(count);
    const rest = new Float32Array(count * 2), dyn = new Float32Array(count * 3);
    const sx = new Float32Array(count), sy = new Float32Array(count);
    for (let j = 0, k = 0; j < M; j++) {
      for (let i = 0; i < M; i++) {
        rest[k++] = ORIGIN + i * SPAN;
        rest[k++] = ORIGIN + j * SPAN;
      }
    }
    const idx = new Uint16Array(N * N * 6);
    for (let j = 0, k = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const a = j * M + i, b = a + 1, c = a + M, d = c + 1;
        idx[k++] = a; idx[k++] = c; idx[k++] = b;
        idx[k++] = b; idx[k++] = c; idx[k++] = d;
      }
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW);
    const aa = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(aa);
    gl.vertexAttribPointer(aa, 2, gl.FLOAT, false, 0, 0);

    const dynBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
    gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
    const ad = gl.getAttribLocation(pr, 'd');
    const as = gl.getAttribLocation(pr, 's');
    gl.enableVertexAttribArray(ad);
    gl.vertexAttribPointer(ad, 2, gl.FLOAT, false, 12, 0);
    gl.enableVertexAttribArray(as);
    gl.vertexAttribPointer(as, 1, gl.FLOAT, false, 12, 8);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    let brush = null;
    function takeHold(u, v, radius = 0.22) {
      const list = [];
      for (let k = 0; k < count; k++) {
        const dx = rest[k * 2] + ux[k] - u;
        const dy = rest[k * 2 + 1] + uy[k] - v;
        const w = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
        if (w > 0.02) list.push([k, w, ux[k], uy[k]]);
      }
      brush = { u, v, list, px: 0, py: 0 };
    }

    const GAP = SPAN * 0.34, lineA = new Float32Array(M), lineB = new Float32Array(M), lineP = new Float32Array(M);
    function order(start, stride, field, base) {
      for (let i = 0; i < M; i++) { const k = start + i * stride; lineP[i] = base[k] + field[k]; }
      lineA[0] = lineP[0];
      for (let i = 1; i < M; i++) lineA[i] = Math.max(lineP[i], lineA[i - 1] + GAP);
      lineB[N] = lineP[N];
      for (let i = N - 1; i >= 0; i--) lineB[i] = Math.min(lineP[i], lineB[i + 1] - GAP);
      for (let i = 0; i < M; i++) { const k = start + i * stride; field[k] = (lineA[i] + lineB[i]) / 2 - base[k]; }
    }
    const restX = new Float32Array(count), restY = new Float32Array(count);
    for (let k = 0; k < count; k++) { restX[k] = rest[k * 2]; restY[k] = rest[k * 2 + 1]; }
    function untangle() {
      for (let pass = 0; pass < 2; pass++) {
        for (let j = 0; j < M; j++) order(j * M, 1, sx, restX);
        for (let i = 0; i < M; i++) order(i, M, sy, restY);
      }
    }

    const H = 1 / 240;
    let simLeft = 0;
    function step(dt) {
      const c2 = C * C, wo2 = WOBBLE * WOBBLE;
      for (let j = 1; j < N; j++) {
        for (let i = 1; i < N; i++) {
          const k = j * M + i, l = k - 1, r = k + 1, t = k - M, b = k + M;
          const lx = ux[l] + ux[r] + ux[t] + ux[b] - 4 * ux[k];
          const ly = uy[l] + uy[r] + uy[t] + uy[b] - 4 * uy[k];
          const lvx = vx[l] + vx[r] + vx[t] + vx[b] - 4 * vx[k];
          const lvy = vy[l] + vy[r] + vy[t] + vy[b] - 4 * vy[k];
          vx[k] += (c2 * lx - wo2 * ux[k] - GAMMA * vx[k] + NU * lvx) * dt;
          vy[k] += (c2 * ly - wo2 * uy[k] - GAMMA * vy[k] + NU * lvy) * dt;
        }
      }
      if (brush) {
        for (const [k, w, u0, v0] of brush.list) {
          const K = 3000 * w, D = 90 * w;
          vx[k] += ((u0 + brush.px * w - ux[k]) * K - vx[k] * D) * dt;
          vy[k] += ((v0 + brush.py * w - uy[k]) * K - vy[k] * D) * dt;
        }
      }
      for (let k = 0; k < count; k++) {
        ux[k] += vx[k] * dt;
        uy[k] += vy[k] * dt;
      }
    }

    function poke(u, v, dx, dy, radius = 0.09) {
      for (let k = 0; k < count; k++) {
        const ax = rest[k * 2] - u, ay = rest[k * 2 + 1] - v;
        const w = Math.exp(-(ax * ax + ay * ay) / (radius * radius));
        vx[k] += dx * w;
        vy[k] += dy * w;
      }
    }

    function createMattedCanvas(img) {
      const S = Math.min(1024, Math.max(img.naturalWidth || 1024, img.naturalHeight || 1024));
      const c = document.createElement('canvas');
      c.width = S;
      c.height = S;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, S, S);
      const imageData = ctx.getImageData(0, 0, S, S);
      const data = imageData.data;
      const total = S * S;
      const bg = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0, tail = 0;

      const isBackdrop = (idx) => {
        const o = idx * 4;
        return data[o] < 18 && data[o + 1] < 18 && data[o + 2] < 18;
      };

      for (let x = 0; x < S; x++) {
        const top = x, bot = (S - 1) * S + x;
        if (!bg[top] && isBackdrop(top)) { bg[top] = 1; queue[tail++] = top; }
        if (!bg[bot] && isBackdrop(bot)) { bg[bot] = 1; queue[tail++] = bot; }
      }
      for (let y = 1; y < S - 1; y++) {
        const left = y * S, right = y * S + (S - 1);
        if (!bg[left] && isBackdrop(left)) { bg[left] = 1; queue[tail++] = left; }
        if (!bg[right] && isBackdrop(right)) { bg[right] = 1; queue[tail++] = right; }
      }

      while (head < tail) {
        const p = queue[head++];
        const x = p % S, y = (p / S) | 0;
        if (x > 0) { const n = p - 1; if (!bg[n] && isBackdrop(n)) { bg[n] = 1; queue[tail++] = n; } }
        if (x < S - 1) { const n = p + 1; if (!bg[n] && isBackdrop(n)) { bg[n] = 1; queue[tail++] = n; } }
        if (y > 0) { const n = p - S; if (!bg[n] && isBackdrop(n)) { bg[n] = 1; queue[tail++] = n; } }
        if (y < S - 1) { const n = p + S; if (!bg[n] && isBackdrop(n)) { bg[n] = 1; queue[tail++] = n; } }
      }

      for (let p = 0; p < total; p++) {
        if (bg[p]) {
          data[p * 4 + 3] = 0;
        } else {
          const x = p % S, y = (p / S) | 0;
          const touchesBg =
            (x > 0 && bg[p - 1]) ||
            (x < S - 1 && bg[p + 1]) ||
            (y > 0 && bg[p - S]) ||
            (y < S - 1 && bg[p + S]);
          if (touchesBg) {
            const o = p * 4;
            const lum = Math.max(data[o], data[o + 1], data[o + 2]);
            data[o + 3] = Math.min(255, Math.max(0, Math.round(((lum - 8) / 24) * 255)));
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      return c;
    }

    const tex = {};
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const loadImage = (src) => new Promise((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => res(null);
      i.src = src;
    });
    function uploadTexture(name, sourceCanvas) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE5);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      tex[name] = t;
    }

    const zoneAt = (u, v) => {
      const a = (u - 0.5) / 0.22, b = (v - 0.42) / 0.28;
      if (a * a + b * b > 1 || v < 0.16) return 'hair';
      if (Math.abs(v - 0.34) < 0.06 && u > 0.34 && u < 0.66) return 'eyes';
      if (v > 0.43 && v < 0.55 && Math.abs(u - 0.5) < 0.1) return 'mouth';
      return 'face';
    };

    let ready = false, alphaMap = null, last = performance.now();
    let pu = 0.5, pv = 0.36, hasPointer = false, onHead = false, zone = null, zoneSince = 0;
    let pressed = false, downAt = 0, downU = 0, downV = 0, lastX = 0, lastY = 0;
    let speed = 0, shake = 0, hintHidden = false;
    let leanX = 0, leanY = 0, lvX = 0, lvY = 0;
    let moodFace = null, moodUntil = 0;
    let faceA = 'rest', faceB = 'rest', fadeT = 0, fadeMs = 1;
    let nextBlink = performance.now() + 2400, blinkUntil = 0;
    let lastInput = performance.now();
    let lastMoveAt = 0;
    let lastScroll = scrollY, scrollUntil = 0;

    function hideHint() {
      if (hintHidden) return;
      hintHidden = true;
      const hint = document.getElementById('portraitHint');
      if (hint) hint.style.opacity = '0';
    }

    function show(n, ms, now) {
      const target = tex[n] ? n : 'rest';
      if (target === faceB) return;
      faceA = (now - fadeT) / fadeMs > 0.5 ? faceB : faceA;
      faceB = target;
      fadeT = now;
      fadeMs = Math.min(70, Math.max(1, ms));
    }

    function buildHitMap(mattedCanvas) {
      const a = document.createElement('canvas');
      a.width = a.height = 128;
      const ac = a.getContext('2d', { willReadFrequently: true });
      ac.drawImage(mattedCanvas, 0, 0, 128, 128);
      alphaMap = ac.getImageData(0, 0, 128, 128).data;
    }

    const toUv = (x, y) => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return [0.5, 0.36];
      return [((x - r.left) / r.width - 0.5) * OVER + 0.5, ((y - r.top) / r.height - 0.5) * OVER + 0.5];
    };
    const solid = (u, v) =>
      alphaMap && u >= 0 && v >= 0 && u < 1 && v < 1 && alphaMap[((v * 128 | 0) * 128 + (u * 128 | 0)) * 4 + 3] > 40;

    const onPointerMove = (e) => {
      const now = performance.now();
      lastInput = now;
      lastMoveAt = now;
      hasPointer = true;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      speed += Math.hypot(dx, dy) * 0.004;
      [pu, pv] = toUv(e.clientX, e.clientY);
      onHead = solid(pu, pv);
      const z = onHead ? zoneAt(pu, pv) : null;
      if (z !== zone) { zone = z; zoneSince = now; }
      wrap.style.cursor = pressed ? 'grabbing' : onHead ? 'grab' : '';
      if (!reduced && onHead && !pressed) {
        poke(pu, pv, dx * 0.00035, dy * 0.00035, 0.07);
      }
      if (pressed && brush) {
        let px = pu - brush.u, py = pv - brush.v;
        const L = Math.hypot(px, py), lim = 0.24;
        if (L > 0) {
          const k = lim * (1 - Math.exp(-L / lim)) / L;
          px *= k; py *= k;
        }
        brush.px = px; brush.py = py;
      }
    };
    addEventListener('pointermove', onPointerMove);

    const onPointerDown = (e) => {
      const now = performance.now();
      lastInput = now;
      const [u, v] = toUv(e.clientX, e.clientY);
      if (!solid(u, v)) return;
      hideHint();
      playPortraitPoke(0.8);
      pressed = true;
      downAt = now;
      downU = u;
      downV = v;
      moodFace = null;
      takeHold(u, v);
      wrap.setPointerCapture(e.pointerId);
      e.preventDefault();
    };
    wrap.addEventListener('pointerdown', onPointerDown);

    function release() {
      if (!pressed) return;
      const now = performance.now();
      const L = brush ? Math.hypot(brush.px, brush.py) : 0;
      const held = now - downAt;
      pressed = false;
      brush = null;
      wrap.style.cursor = onHead ? 'grab' : '';
      if (L < 0.03 && held < 360) {
        const z = zoneAt(downU, downV);
        moodFace = z === 'eyes' ? 'wink' : 'grin';
        moodUntil = now + 950;
        poke(downU, downV, 0, 0.45, 0.06);
        playPortraitPoke(1.25);
      } else if (L > 0.08) {
        moodFace = 'grin';
        moodUntil = now + 800;
        playElasticRelease(L);
      }
    }
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
    const resetPointerToCenter = () => { zone = null; onHead = false; hasPointer = false; };
    addEventListener('pointerleave', resetPointerToCenter);
    document.addEventListener('mouseleave', resetPointerToCenter);
    addEventListener('blur', resetPointerToCenter);
    const onScroll = () => {
      const n = performance.now();
      if (Math.abs(scrollY - lastScroll) > 2) {
        scrollUntil = n + 480;
        lastScroll = scrollY;
      }
      lastInput = n;
    };
    addEventListener('scroll', onScroll, { passive: true });

    const contactButtons = Array.from(document.querySelectorAll('.contact-btn'));
    const onBtnEnter = () => {
      moodFace = 'grin';
      moodUntil = performance.now() + 1e7;
    };
    const onBtnLeave = () => {
      moodFace = 'wink';
      moodUntil = performance.now() + 750;
    };
    contactButtons.forEach((b) => {
      b.addEventListener('pointerenter', onBtnEnter);
      b.addEventListener('pointerleave', onBtnLeave);
    });

    let visible = true;
    let disposed = false;
    let rafId = 0;

    function scheduleFrame() {
      if (disposed || !ready || !visible || document.hidden || rafId) return;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver((es) => {
      visible = es[0]?.isIntersecting ?? true;
      if (visible) {
        scheduleFrame();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }, { threshold: 0 });
    io.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        scheduleFrame();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const ro = new ResizeObserver(() => {
      const r = Math.min(devicePixelRatio || 1, 2);
      const b = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, b.width * r);
      canvas.height = Math.max(1, b.height * r);
      gl.viewport(0, 0, canvas.width, canvas.height);
    });
    ro.observe(canvas);

    const GAZE_IDLE_MS = 1000;

    function pickGaze(now) {
      if (now < scrollUntil && tex.down) return 'down';
      if (!hasPointer || (!pressed && now - lastMoveAt > GAZE_IDLE_MS)) return 'rest';
      const dx = pu - 0.5;
      const dy = pv - 0.36;
      if (Math.hypot(dx, dy) < 0.14) return 'rest';
      if (Math.abs(dx) >= Math.abs(dy)) {
        const dir = dx < 0 ? 'left' : 'right';
        return tex[dir] ? dir : 'rest';
      }
      const dir = dy < 0 ? 'up' : 'down';
      return tex[dir] ? dir : 'rest';
    }

    function frame(now) {
      rafId = 0;
      if (disposed || !ready || !visible || document.hidden) return;
      rafId = requestAnimationFrame(frame);
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;

      const f = (r) => 1 - Math.exp(-dt * r);
      const pointerIdle = !hasPointer || (!pressed && now - lastMoveAt > GAZE_IDLE_MS);
      if (pointerIdle) {
        const recenter = f(6);
        pu += (0.5 - pu) * recenter;
        pv += (0.36 - pv) * recenter;
        zone = null;
        onHead = false;
      }

      speed *= Math.exp(-dt * 6);
      shake += ((speed > 1.5 ? 1 : 0) - shake) * f(speed > 1.5 ? 1.2 : 0.9);

      let want = 'rest';
      const pull = brush ? Math.hypot(brush.px, brush.py) : 0;
      if (pressed && (pull > 0.02 || zoneAt(downU, downV) !== 'hair')) {
        want = 'shock';
      } else if (moodFace && now < moodUntil) {
        want = moodFace;
      } else if (shake > 0.55) {
        want = 'shock';
      } else if (zone && !pointerIdle && now - zoneSince > 80) {
        if (zone === 'eyes') want = 'wink';
        else if (zone === 'mouth') want = 'grin';
        else want = pickGaze(now);
      } else if (now < blinkUntil) {
        want = 'closed';
      } else if (now > nextBlink) {
        blinkUntil = now + 115;
        nextBlink = now + 2400 + Math.random() * 3200;
        want = 'closed';
      } else {
        want = pickGaze(now);
      }

      show(want, want === 'closed' ? 30 : 55, now);

      const tx = reduced ? 0 : (pressed && brush ? brush.px * 0.16 : (pu - 0.5) * 0.012) + Math.sin(now * 0.0009) * 0.0015;
      const ty = reduced ? 0 : (pressed && brush ? brush.py * 0.16 : (pv - 0.36) * 0.008) + Math.sin(now * 0.0013) * 0.0022;
      lvX += ((tx - leanX) * 70 - lvX * 8) * dt;
      lvY += ((ty - leanY) * 70 - lvY * 8) * dt;
      leanX += lvX * dt;
      leanY += lvY * dt;

      simLeft += dt;
      let steps = 0;
      while (simLeft >= H && steps < 9) { step(H); simLeft -= H; steps++; }
      if (steps === 9) simLeft = 0;

      for (let j = 0; j < M; j++) {
        for (let i = 0; i < M; i++) {
          const k = j * M + i, edge = i === 0 || j === 0 || i === N || j === N;
          sx[k] = edge ? ux[k] : (ux[k] * 4 + ux[k - 1] + ux[k + 1] + ux[k - M] + ux[k + M]) / 8;
          sy[k] = edge ? uy[k] : (uy[k] * 4 + uy[k - 1] + uy[k + 1] + uy[k - M] + uy[k + M]) / 8;
        }
      }
      untangle();

      for (let k = 0, o = 0; k < count; k++) {
        dyn[o++] = sx[k];
        dyn[o++] = sy[k];
        const r = k % M, c = (k / M) | 0;
        let sh = 1;
        if (r > 0 && r < N && c > 0 && c < N) {
          sh = Math.max(0.86, Math.min(1.16, 1 - ((sx[k + 1] - sx[k - 1]) + (sy[k + M] - sy[k - M])) * 1.8));
        }
        dyn[o++] = sh;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[faceA] || tex.rest);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex[faceB] || tex.rest);
      gl.uniform1f(U.fade, Math.min(1, (now - fadeT) / fadeMs));
      gl.uniform2f(U.lean, leanX, leanY);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    }

    (async () => {
      const restImg = await loadImage(IMAGES.rest);
      if (!restImg) return;
      const restMatted = createMattedCanvas(restImg);
      buildHitMap(restMatted);
      uploadTexture('rest', restMatted);

      const fallback = document.getElementById('faceFallback');
      if (fallback) fallback.style.visibility = 'hidden';
      ready = true;
      scheduleFrame();

      await Promise.all(
        ['closed', 'grin', 'wink', 'shock', 'left', 'right', 'up', 'down'].map(async (name) => {
          if (disposed) return;
          const img = await loadImage(IMAGES[name]);
          if (!disposed && img) uploadTexture(name, createMattedCanvas(img));
        })
      );
    })();

    return () => {
      disposed = true;
      window.__faceEngine = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      io.disconnect();
      ro.disconnect();
      removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerdown', onPointerDown);
      removeEventListener('pointerup', release);
      removeEventListener('pointercancel', release);
      removeEventListener('pointerleave', resetPointerToCenter);
      document.removeEventListener('mouseleave', resetPointerToCenter);
      removeEventListener('blur', resetPointerToCenter);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      contactButtons.forEach((b) => {
        b.removeEventListener('pointerenter', onBtnEnter);
        b.removeEventListener('pointerleave', onBtnLeave);
      });
    };
  })();
}
