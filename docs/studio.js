/* ==========================================================================
   j0912hq7-Labs · Interactive Studio Engine (studio.js)
   - WebGL2 Fluid Silk & Seoul Horizon Light-Refraction Shader (Canvas2D fallback)
   - Live Seoul KST Clock & Pointer Parallax Panorama
   - Interactive Tech Bus Readout
   - Dove C² 133.3ms Motion & Luma/RGB/Depth Real-Time Canvas Demo
   - S2C 29716.1001 Arke GPUI / Argus Telemetry / WinRust IME Real-Time Canvas Demo
   - WeChat QR Lightbox & One-Click ID Copy (IXX7oqIZ)
   ========================================================================== */
(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = reducedMotionQuery.matches;
  reducedMotionQuery.addEventListener("change", (e) => {
    prefersReducedMotion = e.matches;
  });

  // ---------------------------------------------------------------------------
  // 1. Theme Controller (Dark Titanium Graphite <-> Cold Mist Light)
  // ---------------------------------------------------------------------------
  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeLabelEl = document.getElementById("theme-label");
  let currentTheme = "dark";

  function applyTheme(mode) {
    currentTheme = mode === "light" ? "light" : "dark";
    rootEl.setAttribute("data-theme", currentTheme);
    if (themeLabelEl) {
      themeLabelEl.textContent = currentTheme === "dark" ? "Titanium" : "Cold Mist";
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Live Seoul KST Clock (UTC+9)
  // ---------------------------------------------------------------------------
  const clockEl = document.getElementById("seoul-clock");
  function updateSeoulClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Seoul",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      clockEl.textContent = `SEOUL · ${fmt.format(new Date())} KST`;
    } catch {
      clockEl.textContent = "SEOUL · UTC+9";
    }
  }
  updateSeoulClock();
  setInterval(updateSeoulClock, 1000);

  // ---------------------------------------------------------------------------
  // 3. Pointer Tracking & Seoul Panorama Subtle Multi-Layer Parallax
  // ---------------------------------------------------------------------------
  const pointer = { x: 0.65, y: 0.35, tx: 0.65, ty: 0.35 };
  const panoramaEl = document.getElementById("seoul-panorama");
  const layerFar = panoramaEl ? panoramaEl.querySelector(".parallax-far") : null;
  const layerMid = panoramaEl ? panoramaEl.querySelector(".parallax-mid") : null;
  const layerNear = panoramaEl ? panoramaEl.querySelector(".parallax-near") : null;

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = Math.min(1, Math.max(0, e.clientX / Math.max(1, window.innerWidth)));
      pointer.ty = Math.min(1, Math.max(0, e.clientY / Math.max(1, window.innerHeight)));

      if (!prefersReducedMotion && panoramaEl) {
        const dx = (pointer.tx - 0.5) * 2;
        const dy = (pointer.ty - 0.5) * 2;
        if (layerFar) layerFar.style.transform = `translate3d(${(-dx * 4).toFixed(2)}px, ${(-dy * 2).toFixed(2)}px, 0)`;
        if (layerMid) layerMid.style.transform = `translate3d(${(-dx * 8).toFixed(2)}px, ${(-dy * 3.5).toFixed(2)}px, 0)`;
        if (layerNear) layerNear.style.transform = `translate3d(${(-dx * 12).toFixed(2)}px, ${(-dy * 4.5).toFixed(2)}px, 0)`;
      }
    },
    { passive: true }
  );

  // ---------------------------------------------------------------------------
  // 4. Interactive Tech Bus Architecture Readout
  // ---------------------------------------------------------------------------
  const TECH_NOTES = {
    rust: {
      key: "RUST CORE",
      desc: "Zero-cost memory safety & deterministic concurrency powering Dove’s 6 workspace crates and S2C’s native WinNT desktop replacement.",
    },
    gpui: {
      key: "GPUI 120HZ",
      desc: "GPU-accelerated declarative UI framework driving Arke Desktop Shell, Argus Task Manager & sub-millisecond window focus transitions.",
    },
    wasm: {
      key: "4× SIMD WASM",
      desc: "Four specialized WebAssembly motion & curve kernels bridged into Adobe After Effects 2027 with 98.6× faster batch keyframe writing.",
    },
    s2c: {
      key: "WINNT · S2C 29716",
      desc: "In-place desktop shell engineering atop Windows Server Insider Preview 29716.1001, mastered into a 4.93 GB bootable desktop ISO.",
    },
    ae: {
      key: "AE 2027 ENGINE",
      desc: "121 live-tested transitions, 3D camera rigs & optical effects with C² 133.3ms velocity continuity and single-base reverse-clock mapping.",
    },
    ml: {
      key: "DIRECTML · CORE ML",
      desc: "Hardware-native on-device AI subject roto matting and monocular depth estimation across Windows x64 DirectML and macOS Apple Silicon Core ML.",
    },
    glsl: {
      key: "GLSL · SHADERS",
      desc: "Luma-first optical wavefronts, dual-LIGHTEN chromatic dispersion, and Rainbow 3.0 perceptual color pipelines.",
    },
  };

  const techNodes = document.querySelectorAll(".tech-node");
  const techReadout = document.getElementById("tech-readout");

  techNodes.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-tech") || "rust";
      techNodes.forEach((n) => {
        const active = n === btn;
        n.classList.toggle("active", active);
        n.setAttribute("aria-selected", active ? "true" : "false");
      });
      const info = TECH_NOTES[id] || TECH_NOTES.rust;
      if (techReadout) {
        techReadout.innerHTML = `<span class="readout-key">${info.key}</span><span class="readout-desc">${info.desc}</span>`;
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 5. WebGL2 Fluid Silk & Seoul Night Light-Refraction Backdrop
  // ---------------------------------------------------------------------------
  function initSeoulBackdrop() {
    const canvas = document.getElementById("seoul-webgl-canvas");
    if (!canvas) return () => {};

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      // Graceful 2D atmospheric fallback
      const ctx = canvas.getContext("2d");
      return (timeSec) => {
        if (!ctx) return;
        const w = (canvas.width = Math.max(1, Math.floor(window.innerWidth * 0.5)));
        const h = (canvas.height = Math.max(1, Math.floor(window.innerHeight * 0.5)));
        const isLight = currentTheme === "light";
        ctx.fillStyle = isLight ? "#f5f5f7" : "#101012";
        ctx.fillRect(0, 0, w, h);
        const gx = w * pointer.x;
        const gy = h * pointer.y;
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.65);
        grad.addColorStop(0, isLight ? "rgba(217, 132, 68, 0.12)" : "rgba(232, 188, 130, 0.10)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        void timeSec;
      };
    }

    const vsSource = `#version 300 es
      in vec2 a_pos;
      out vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSource = `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;
      uniform vec2 u_res;
      uniform vec2 u_ptr;
      uniform float u_time;
      uniform float u_light;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 uv = v_uv;
        float aspect = u_res.x / max(1.0, u_res.y);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
        vec2 ptr = (u_ptr - vec2(0.5, 0.5)) * vec2(aspect, -1.0);

        float dist = length(p - ptr);
        float t = u_time * 0.28;

        // Fluid silk wave interference
        float w1 = sin(p.x * 3.1 + t + sin(p.y * 2.4 - t * 0.7));
        float w2 = cos(p.y * 2.8 - t * 0.8 + cos(p.x * 2.1 + t * 0.5));
        float silk = smoothstep(-0.8, 0.95, (w1 + w2) * 0.5);
        float refractGlow = exp(-dist * 2.35) * (0.55 + 0.45 * silk);

        vec3 darkBase = vec3(0.063, 0.063, 0.071);
        vec3 darkSilk = vec3(0.095, 0.090, 0.098);
        vec3 champagne = vec3(0.910, 0.737, 0.510);
        vec3 seoulAmber = vec3(0.941, 0.565, 0.329);

        vec3 colDark = mix(darkBase, darkSilk, silk * 0.45);
        colDark += champagne * refractGlow * 0.085;
        colDark += seoulAmber * exp(-length(p - vec2(0.35 * aspect, 0.28)) * 1.9) * 0.055;

        vec3 lightBase = vec3(0.961, 0.961, 0.969);
        vec3 lightSilk = vec3(0.935, 0.928, 0.922);
        vec3 colLight = mix(lightBase, lightSilk, silk * 0.55);
        colLight += vec3(0.84, 0.52, 0.26) * refractGlow * 0.075;

        vec3 col = mix(colDark, colLight, u_light);
        // Anti-banding dither
        col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 255.0;
        outColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return () => {};

    const prog = gl.createProgram();
    if (!prog) return () => {};
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const locPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uPtr = gl.getUniformLocation(prog, "u_ptr");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uLight = gl.getUniformLocation(prog, "u_light");

    function syncSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr * 0.65));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr * 0.65));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    syncSize();
    window.addEventListener("resize", syncSize, { passive: true });

    return (timeSec) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uPtr, pointer.x, pointer.y);
      gl.uniform1f(uTime, timeSec);
      gl.uniform1f(uLight, currentTheme === "light" ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
  }

  // ---------------------------------------------------------------------------
  // 6. Idempotent Canvas Metrics Helper (Prevents Layout Inflation)
  // ---------------------------------------------------------------------------
  function syncCanvasMetrics(canvas) {
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(240, Math.round(rect.width));
    const cssH = Math.max(130, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(cssW * dpr);
    const ph = Math.round(cssH * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    return { w: cssW, h: cssH, dpr };
  }

  // ---------------------------------------------------------------------------
  // 7. Flagship 01 Micro-Demo: Dove C² 133.3ms Optical Transition Simulator
  // ---------------------------------------------------------------------------
  function initDoveDemo() {
    const canvas = document.getElementById("dove-canvas");
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    const scrubInput = document.getElementById("dove-scrub");
    const playBtn = document.getElementById("dove-play-btn");
    const frameLabel = document.getElementById("dove-frame-label");
    const modeBtns = document.querySelectorAll("[data-dove-mode]");

    let mode = "luma";
    let playing = !prefersReducedMotion;
    let progress = 0.5; // 0..1 maps to F54..F68 (F61 = 0.5 peak)

    if (playBtn) {
      playBtn.textContent = playing ? "PAUSE" : "PLAY";
      playBtn.addEventListener("click", () => {
        playing = !playing;
        playBtn.textContent = playing ? "PAUSE" : "PLAY";
      });
    }

    if (scrubInput) {
      scrubInput.addEventListener("input", () => {
        playing = false;
        if (playBtn) playBtn.textContent = "PLAY";
        progress = Number(scrubInput.value) / 100;
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-dove-mode") || "luma";
        modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Smooth C² quintic ease & bell derivative
    function c2Ease(u) {
      return u * u * u * (u * (u * 6 - 15) + 10);
    }
    function c2Velocity(u) {
      // Normalized peak = 1.0 at u = 0.5
      const du = 30 * u * u * (u - 1) * (u - 1);
      return Math.min(1, du / 1.875);
    }

    return (timeSec, dt) => {
      if (playing) {
        progress = (progress + dt * 0.24) % 1;
        if (scrubInput) scrubInput.value = String(Math.round(progress * 100));
      }

      const frameNum = 54 + Math.round(progress * 14);
      const vel = c2Velocity(progress);
      const mixT = c2Ease(progress);

      if (frameLabel) {
        frameLabel.textContent =
          frameNum === 61 ? "F61 · PEAK" : `F${frameNum} · ${(vel * 100).toFixed(0)}%`;
      }

      const { w, h, dpr } = syncCanvasMetrics(canvas);
      ctx.save();
      ctx.scale(dpr, dpr);

      // Base Cinema Frame
      ctx.fillStyle = "#0b0c10";
      ctx.fillRect(0, 0, w, h);

      const stageH = h * 0.72;

      // Shot A (Seoul Night Highway Light Streaks) vs Shot B (Golden Architectural Geometry)
      if (mode === "depth") {
        // DirectML / Core ML Depth Field & Subject Roto Visualization
        const bgGrad = ctx.createLinearGradient(0, 0, w, stageH);
        bgGrad.addColorStop(0, "#12131c");
        bgGrad.addColorStop(1, "#251c24");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, stageH);

        // Depth isolines
        for (let i = 0; i < 7; i++) {
          const r = 28 + i * 22 + Math.sin(timeSec * 1.8 + i) * 3;
          ctx.strokeStyle = `rgba(232, 188, 130, ${0.14 + (6 - i) * 0.05})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(w * 0.5, stageH * 0.54, r * 1.35, r * 0.78, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Foreground AI Matte Subject Silhouette
        const subjGrad = ctx.createRadialGradient(
          w * 0.5,
          stageH * 0.48,
          6,
          w * 0.5,
          stageH * 0.52,
          stageH * 0.42
        );
        subjGrad.addColorStop(0, "#f6dbb0");
        subjGrad.addColorStop(0.58, "#d98648");
        subjGrad.addColorStop(1, "rgba(217, 134, 72, 0)");
        ctx.fillStyle = subjGrad;
        ctx.beginPath();
        ctx.arc(w * 0.5, stageH * 0.5, stageH * 0.28 * (0.88 + 0.16 * vel), 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Blend Shot A & Shot B with C² velocity motion stretch & optical dispersion
        const stretch = 1 + vel * 1.65;
        const chromaShift = mode === "rgb" ? vel * 22 : vel * 6;

        // Shot A layer (fading out along C²)
        ctx.save();
        ctx.globalAlpha = 1 - mixT * 0.85;
        const gA = ctx.createLinearGradient(0, 0, w, stageH);
        gA.addColorStop(0, "#0f1422");
        gA.addColorStop(1, "#241922");
        ctx.fillStyle = gA;
        ctx.fillRect(0, 0, w, stageH);

        for (let i = 0; i < 9; i++) {
          const y = stageH * (0.18 + i * 0.085);
          const x = ((i * 83 + timeSec * 70) % (w + 120)) - 60 - mixT * 90;
          const len = (42 + (i % 3) * 28) * stretch;
          ctx.fillStyle = i % 2 === 0 ? "rgba(232,188,130,0.68)" : "rgba(130,168,235,0.52)";
          ctx.fillRect(x, y, len, 2.4);
        }
        ctx.restore();

        // Shot B layer (arriving with Luma-First wavefront)
        ctx.save();
        ctx.globalAlpha = mixT;
        const gB = ctx.createLinearGradient(0, 0, w, stageH);
        gB.addColorStop(0, "#1c1714");
        gB.addColorStop(0.6, "#3b281c");
        gB.addColorStop(1, "#181518");
        ctx.fillStyle = gB;
        ctx.fillRect(0, 0, w, stageH);

        // Architectural light pillars
        for (let k = 0; k < 5; k++) {
          const px = w * (0.18 + k * 0.16) + (1 - mixT) * 48 * stretch;
          ctx.fillStyle = `rgba(246, 219, 176, ${0.18 + k * 0.05})`;
          ctx.fillRect(px - 12, stageH * 0.14, 24, stageH * 0.72);
        }
        ctx.restore();

        // Dual LIGHTEN Chromatic / Luma Wavefront Flash at C² Peak
        if (vel > 0.03) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const cx = w * (0.25 + progress * 0.5);

          // Red-Amber dispersion lobe
          const rGrad = ctx.createRadialGradient(
            cx - chromaShift,
            stageH * 0.5,
            2,
            cx - chromaShift,
            stageH * 0.5,
            w * 0.36
          );
          rGrad.addColorStop(0, `rgba(240, 144, 84, ${(vel * 0.52).toFixed(3)})`);
          rGrad.addColorStop(1, "rgba(240, 144, 84, 0)");
          ctx.fillStyle = rGrad;
          ctx.fillRect(0, 0, w, stageH);

          // Cool Cyan-Silver dispersion lobe
          const bGrad = ctx.createRadialGradient(
            cx + chromaShift,
            stageH * 0.5,
            2,
            cx + chromaShift,
            stageH * 0.5,
            w * 0.36
          );
          bGrad.addColorStop(
            0,
            mode === "rgb"
              ? `rgba(116, 175, 255, ${(vel * 0.52).toFixed(3)})`
              : `rgba(246, 219, 176, ${(vel * 0.42).toFixed(3)})`
          );
          bGrad.addColorStop(1, "rgba(116, 175, 255, 0)");
          ctx.fillStyle = bGrad;
          ctx.fillRect(0, 0, w, stageH);
          ctx.restore();
        }
      }

      // Top-left Live Shader Telemetry Overlay
      ctx.fillStyle = "rgba(16, 16, 19, 0.76)";
      ctx.fillRect(12, 10, 196, 22);
      ctx.strokeStyle = "rgba(232, 188, 130, 0.35)";
      ctx.strokeRect(12, 10, 196, 22);
      ctx.fillStyle = "#e8bc82";
      ctx.font = "600 10.5px 'JetBrains Mono', monospace";
      const badgeText =
        mode === "luma"
          ? "DOVE WASM · C² LUMA FLOW"
          : mode === "rgb"
            ? "DOVE WASM · DUAL LIGHTEN"
            : "DIRECTML · DEPTH MATTE";
      ctx.fillText(badgeText, 20, 24.5);

      // Bottom HUD Strip: Real-Time C² Velocity Derivative Curve
      const hudTop = stageH;
      const hudH = h - stageH;
      ctx.fillStyle = "#121216";
      ctx.fillRect(0, hudTop, w, hudH);
      ctx.strokeStyle = "#2b2b31";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, hudTop);
      ctx.lineTo(w, hudTop);
      ctx.stroke();

      const padX = 24;
      const plotW = w - padX * 2;
      const baseLine = h - 14;
      const amp = hudH - 26;

      // Draw C² bell curve
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const u = i / 64;
        const x = padX + u * plotW;
        const y = baseLine - c2Velocity(u) * amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#e8bc82";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Current Playhead Marker on HUD
      const px = padX + progress * plotW;
      const py = baseLine - vel * amp;
      ctx.strokeStyle = "#f6dbb0";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px, hudTop + 6);
      ctx.lineTo(px, h - 6);
      ctx.stroke();

      ctx.fillStyle = "#f6dbb0";
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };
  }

  // ---------------------------------------------------------------------------
  // 8. Flagship 02 Micro-Demo: S2C 29716.1001 Arke GPUI & Argus Telemetry
  // ---------------------------------------------------------------------------
  function initS2CDemo() {
    const canvas = document.getElementById("s2c-canvas");
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    const modeBtns = document.querySelectorAll("[data-s2c-mode]");
    const statusPill = document.getElementById("s2c-status-pill");
    const focusBtn = document.getElementById("s2c-focus-btn");

    let mode = "arke";
    let focusFlash = 0;
    let activeWin = 0;

    const STATUS_MAP = {
      arke: "ARKE GPUI COMPOSITOR · 0.18ms",
      argus: "ARGUS NT TELEMETRY · 390 TESTS",
      winrust: "WINRUST IME · ZERO-STALL INPUT",
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-s2c-mode") || "arke";
        modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
        if (statusPill) statusPill.textContent = STATUS_MAP[mode] || STATUS_MAP.arke;
        focusFlash = 1.0;
      });
    });

    if (focusBtn) {
      focusBtn.addEventListener("click", () => {
        activeWin = (activeWin + 1) % 2;
        focusFlash = 1.0;
      });
    }

    canvas.addEventListener("click", () => {
      activeWin = (activeWin + 1) % 2;
      focusFlash = 1.0;
    });

    return (timeSec, dt) => {
      focusFlash = Math.max(0, focusFlash - dt * 2.2);
      const { w, h, dpr } = syncCanvasMetrics(canvas);
      ctx.save();
      ctx.scale(dpr, dpr);

      // S2C Desktop Wallpaper (Deep Titanium Horizon)
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#101116");
      bg.addColorStop(1, "#18171d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle desktop grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let gx = 32; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      if (mode === "argus") {
        // ARGUS KERNEL & GPUI FRAME TELEMETRY VIEW
        ctx.fillStyle = "#17171c";
        ctx.strokeStyle = "#34343c";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(18, 16, w - 36, h - 52, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#e8bc82";
        ctx.font = "700 11px 'JetBrains Mono', monospace";
        ctx.fillText("ARGUS TASK MANAGER · WINNT 29716.1001", 32, 36);
        ctx.fillStyle = "#94949e";
        ctx.font = "500 10.5px 'JetBrains Mono', monospace";
        ctx.fillText("arke.exe 0.18ms  |  argus.exe 0.09ms  |  winrust_ime.dll 0.04ms", 32, 54);

        // Live Multi-Channel Oscilloscope
        const plotX = 32;
        const plotY = 68;
        const plotW = w - 64;
        const plotH = h - 120;

        ctx.fillStyle = "#111115";
        ctx.fillRect(plotX, plotY, plotW, plotH);
        ctx.strokeStyle = "#292930";
        ctx.strokeRect(plotX, plotY, plotW, plotH);

        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const u = i / 72;
          const x = plotX + u * plotW;
          const wave =
            Math.sin(u * 11 - timeSec * 3.4) * 0.24 +
            Math.cos(u * 23 - timeSec * 2.1) * 0.12 +
            0.5;
          const y = plotY + plotH * (1 - wave * 0.75 - 0.12);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "#f6dbb0";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (mode === "winrust") {
        // WINRUST ZERO-STALL TRILINGUAL IME PIPELINE
        ctx.fillStyle = "#18181e";
        ctx.strokeStyle = "#e8bc82";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 66, 11);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#e8bc82";
        ctx.font = "700 11px 'JetBrains Mono', monospace";
        ctx.fillText("WINRUST TSF / IMM32 ZERO-STALL INPUT PIPELINE", 40, 46);

        // Editor surface with instant inline composition
        ctx.fillStyle = "#111115";
        ctx.beginPath();
        ctx.roundRect(40, 58, w - 80, 42, 7);
        ctx.fill();

        const phrases = [
          "fn focus_restore() -> 切回窗口接着打字",
          "arke::compositor -> 서울 데스크톱 셸",
          "gpui::frame_lock(0.18ms) -> Zero Stall",
        ];
        const phraseIdx = Math.floor(timeSec * 0.45) % phrases.length;
        const text = phrases[phraseIdx];
        ctx.fillStyle = "#f2f1ef";
        ctx.font = "600 12px 'JetBrains Mono', 'Microsoft YaHei UI', sans-serif";
        ctx.fillText(text, 52, 83);

        // Blinking Golden Caret
        if (Math.floor(timeSec * 2.2) % 2 === 0) {
          const tw = ctx.measureText(text).width;
          ctx.fillStyle = "#f6dbb0";
          ctx.fillRect(55 + Math.min(tw, w - 150), 70, 2, 16);
        }

        // Candidate Floating Strip
        ctx.fillStyle = "#222228";
        ctx.strokeStyle = "#464650";
        ctx.beginPath();
        ctx.roundRect(52, 110, Math.min(310, w - 104), 32, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#e8bc82";
        ctx.font = "600 11px 'JetBrains Mono', 'Microsoft YaHei UI', sans-serif";
        ctx.fillText("1. 丝滑焦点   2. 零帧延迟   3. 직결 입력", 64, 130);
      } else {
        // ARKE GPUI DESKTOP SHELL DUAL-WINDOW FOCUS HANDOFF
        const winAFocused = activeWin === 0;
        const windows = [
          {
            x: 22,
            y: 18,
            ww: w * 0.54,
            wh: h * 0.58,
            title: "arke::shell — workspace.rs",
            focused: winAFocused,
            lines: ["impl GpuiShell for Arke {", "  fn restore_ime_focus(&mut self) {", "    // 0.18ms instant handoff", "  }"],
          },
          {
            x: w * 0.40,
            y: h * 0.24,
            ww: w * 0.55,
            wh: h * 0.54,
            title: "argus::monitor — S2C 29716.1001",
            focused: !winAFocused,
            lines: ["ISO Size : 4.93 GB Bootable", "Shell    : Arke Pure Rust GPUI", "Tests    : 390 / 390 PASS"],
          },
        ];

        // Draw unfocused first, focused on top
        windows
          .slice()
          .sort((a, b) => Number(a.focused) - Number(b.focused))
          .forEach((win) => {
            ctx.fillStyle = win.focused ? "#1d1d23" : "#151519";
            ctx.strokeStyle = win.focused ? "#e8bc82" : "#2f2f36";
            ctx.lineWidth = win.focused ? 1.4 : 1;
            ctx.beginPath();
            ctx.roundRect(win.x, win.y, win.ww, win.wh, 9);
            ctx.fill();
            ctx.stroke();

            // Titlebar
            ctx.fillStyle = win.focused ? "#e8bc82" : "#6a6a73";
            ctx.beginPath();
            ctx.arc(win.x + 13, win.y + 13, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = "600 10px 'JetBrains Mono', monospace";
            ctx.fillStyle = win.focused ? "#f2f1ef" : "#8d8d96";
            ctx.fillText(win.title, win.x + 24, win.y + 16.5);

            ctx.font = "500 10.2px 'JetBrains Mono', monospace";
            win.lines.forEach((ln, idx) => {
              ctx.fillStyle = win.focused ? "#cfced3" : "#787882";
              ctx.fillText(ln, win.x + 14, win.y + 38 + idx * 17);
            });
          });
      }

      // Focus Handoff Golden Ring Pulse
      if (focusFlash > 0.01) {
        ctx.strokeStyle = `rgba(246, 219, 176, ${(focusFlash * 0.65).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(3, 3, w - 6, h - 6);
      }

      // Centered Floating Arke GPUI Taskbar Dock at Bottom
      const dockW = Math.min(230, w * 0.62);
      const dockX = (w - dockW) * 0.5;
      const dockY = h - 27;
      ctx.fillStyle = "rgba(28, 28, 34, 0.94)";
      ctx.strokeStyle = "#3a3a44";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dockX, dockY, dockW, 19, 9.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#e8bc82";
      ctx.beginPath();
      ctx.roundRect(dockX + 14, dockY + 6, 22, 7, 3.5);
      ctx.fill();

      for (let d = 0; d < 3; d++) {
        ctx.fillStyle = d === activeWin ? "#f6dbb0" : "#8e8e98";
        ctx.beginPath();
        ctx.arc(dockX + 56 + d * 20, dockY + 9.5, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#9e9ea8";
      ctx.font = "600 9.2px 'JetBrains Mono', monospace";
      ctx.fillText("汉/가", dockX + dockW - 40, dockY + 13);

      ctx.restore();
    };
  }

  // ---------------------------------------------------------------------------
  // 9. Master Animation Loop (Respects prefers-reduced-motion)
  // ---------------------------------------------------------------------------
  const renderBackdrop = initSeoulBackdrop();
  const renderDove = initDoveDemo();
  const renderS2C = initS2CDemo();

  let lastTime = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    const tSec = now / 1000;

    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;

    renderBackdrop(tSec);
    renderDove(tSec, dt);
    renderS2C(tSec, dt);

    if (!prefersReducedMotion) {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);

  // Re-render once on theme toggle or scrub even if reduced motion is active
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      if (prefersReducedMotion) requestAnimationFrame(tick);
    });
  }
  const doveScrubEl = document.getElementById("dove-scrub");
  if (doveScrubEl) {
    doveScrubEl.addEventListener("input", () => {
      if (prefersReducedMotion) requestAnimationFrame(tick);
    });
  }

  // ---------------------------------------------------------------------------
  // 10. WeChat ID One-Click Copy & Full-Resolution QR Lightbox
  // ---------------------------------------------------------------------------
  const WECHAT_ID = "IXX7oqIZ";
  const copyBtn = document.getElementById("copy-wechat-btn");
  const copyLabel = document.getElementById("copy-btn-label");

  async function copyWeChatId() {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(WECHAT_ID);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = WECHAT_ID;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    if (copyLabel) {
      copyLabel.textContent = ok ? `Copied ${WECHAT_ID} ✓` : `WeChat: ${WECHAT_ID}`;
      setTimeout(() => {
        copyLabel.textContent = "Copy WeChat ID";
      }, 2400);
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", copyWeChatId);
  }

  const lightbox = document.getElementById("qr-lightbox");
  const qrTrigger = document.getElementById("qr-card-trigger");
  const zoomBtn = document.getElementById("zoom-qr-btn");
  const closeBtn = document.getElementById("qr-modal-close");
  const backdrop = document.getElementById("qr-modal-backdrop");

  function openLightbox() {
    if (!lightbox) return;
    lightbox.hidden = false;
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
  }

  if (qrTrigger) qrTrigger.addEventListener("click", openLightbox);
  if (zoomBtn) zoomBtn.addEventListener("click", openLightbox);
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
