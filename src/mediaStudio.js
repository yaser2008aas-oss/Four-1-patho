import {
  TOPIC_STUDIOS
} from "./studioSpecs.js";
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function samplePolyline(pts, u) {
  if (pts.length < 2) return { pt: pts[0] || { x: 0, y: 0 }, angle: 0 };
  const clamped = Math.max(0, Math.min(1, u));
  const segLengths = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1].x - pts[i].x;
    const dy = pts[i + 1].y - pts[i].y;
    const d = Math.hypot(dx, dy);
    segLengths.push(d);
    total += d;
  }
  if (total < 1e-4) return { pt: pts[0], angle: 0 };
  let targetDist = clamped * total;
  for (let i = 0; i < segLengths.length; i++) {
    const len = segLengths[i];
    if (targetDist <= len || i === segLengths.length - 1) {
      const f = len > 1e-4 ? targetDist / len : 0;
      const a = pts[i];
      const b = pts[i + 1];
      return {
        pt: { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) },
        angle: Math.atan2(b.y - a.y, b.x - a.x)
      };
    }
    targetDist -= len;
  }
  return { pt: pts[pts.length - 1], angle: 0 };
}
const DRAW_HELPERS = {
  drawFlowTrack(ctx, pts, t, color = "#38BDF8", opts = {}) {
    if (pts.length < 2) return;
    const width = opts.width ?? 2.6;
    const speed = opts.speed ?? 1;
    const pulseCount = opts.pulseCount ?? 2;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(4, 12, 24, 0.55)";
    ctx.lineWidth = width + 2.4;
    if (opts.dashed) ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    const start = pts[0];
    const end = pts[pts.length - 1];
    const grad = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
    grad.addColorStop(0, color);
    grad.addColorStop(1, "#F8FAFC");
    ctx.strokeStyle = grad;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.setLineDash([]);
    for (let k = 0; k < pulseCount; k++) {
      let phase = (t * speed + k / pulseCount) % 1;
      if (opts.reciprocate) {
        const cyc = (t * speed * 0.8 + k * 0.5) % 1;
        phase = 0.5 - 0.5 * Math.cos(cyc * Math.PI * 2);
      }
      const { pt, angle } = samplePolyline(pts, phase);
      const halo = ctx.createRadialGradient(
        pt.x,
        pt.y,
        0.5,
        pt.x,
        pt.y,
        width * 4.2
      );
      halo.addColorStop(0, "rgba(255,255,255,0.95)");
      halo.addColorStop(0.45, color);
      halo.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, width * 4.2, 0, Math.PI * 2);
      ctx.fill();
      if (opts.showTip) {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(angle);
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(-4, -3.5);
        ctx.lineTo(-4, 3.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  },
  drawSprayStream(ctx, origin, dirRad, spreadRad, lengthPx, t, color = "#67E8F9") {
    ctx.save();
    const count = 14;
    for (let i = 0; i < count; i++) {
      const phase = (t * 1.4 + i / count) % 1;
      const lane = i * 7 % count / (count - 1) - 0.5;
      const angle = dirRad + lane * spreadRad;
      const dist = phase * lengthPx;
      const x = origin.x + Math.cos(angle) * dist;
      const y = origin.y + Math.sin(angle) * dist;
      const alpha = Math.sin(phase * Math.PI) * 0.72;
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + phase * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  },
  drawShockRings(ctx, cx, cy, t, maxR = 28, color = "#2DD4BF") {
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.9 + i / 3) % 1;
      const r = 6 + p * (maxR - 6);
      const alpha = (1 - p) * 0.62;
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1.6 - p * 0.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  },
  drawOrbitPath(ctx, cx, cy, rx, ry, t, opts = {}) {
    const startA = opts.startAngle ?? -Math.PI * 0.85;
    const spanA = opts.spanAngle ?? Math.PI * 1.7;
    const color = opts.color ?? "#38BDF8";
    ctx.save();
    ctx.strokeStyle = "rgba(4, 12, 24, 0.55)";
    ctx.lineWidth = 4;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, startA, startA + spanA);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.setLineDash([]);
    const curA = startA + t * spanA;
    const curPt = { x: cx + Math.cos(curA) * rx, y: cy + Math.sin(curA) * ry };
    if (opts.showCursor !== false) {
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(curPt.x, curPt.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return curPt;
  },
  drawFixedGuide(ctx, p1, p2, label, color = "#FBBF24", dashed = true) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(4, 12, 24, 0.72)";
    ctx.lineWidth = 3.8;
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.setLineDash([]);
    if (label) {
      DRAW_HELPERS.drawCanvasPill(
        ctx,
        (p1.x + p2.x) * 0.5,
        (p1.y + p2.y) * 0.5,
        label,
        color
      );
    }
    ctx.restore();
  },
  drawFixedAngleArc(ctx, vertex, a1, a2, radius, label, color = "#2DD4BF") {
    ctx.save();
    ctx.strokeStyle = "rgba(4, 12, 24, 0.72)";
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(vertex.x, vertex.y, radius, a1, a2);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.9;
    ctx.stroke();
    if (label) {
      const mid = (a1 + a2) * 0.5;
      const lx = vertex.x + Math.cos(mid) * (radius + 14);
      const ly = vertex.y + Math.sin(mid) * (radius + 14);
      DRAW_HELPERS.drawCanvasPill(ctx, lx, ly, label, color);
    }
    ctx.restore();
  },
  drawCanvasPill(ctx, cx, cy, text, borderColor = "#38BDF8") {
    ctx.save();
    ctx.font = '700 11px "IBM Plex Mono", "Cairo", sans-serif';
    const metrics = ctx.measureText(text);
    const pw = metrics.width + 14;
    const ph = 20;
    const x = cx - pw / 2;
    const y = cy - ph / 2;
    ctx.fillStyle = "rgba(7, 15, 29, 0.9)";
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x, y, pw, ph, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#F8FAFC";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  },
  // Bound per-frame inside mountMediaStudio; safe fallbacks for headless verification
  drawExtraImage() {
  },
  drawRegionWarp() {
  },
  drawRegionFilter() {
  },
  drawFocusAperture() {
  }
};
function highlightTopicTextByKeywords(topicId, keywords) {
  const article = document.getElementById("topic-" + topicId);
  if (!article) return;
  article.querySelectorAll("mark.ms-sync-flash").forEach((el) => {
    el.classList.remove("ms-sync-flash");
  });
  const blocks = Array.from(article.querySelectorAll(".en-block, .iq-block"));
  let firstMatched = null;
  const lowerKeys = keywords.map((k) => k.toLowerCase()).filter(Boolean);
  if (!lowerKeys.length) return;
  for (const mk of Array.from(article.querySelectorAll("mark"))) {
    const txt = (mk.textContent || "").toLowerCase();
    if (lowerKeys.some((k) => txt.includes(k))) {
      mk.classList.add("ms-sync-flash");
      const pair = mk.getAttribute("data-pair");
      if (pair) {
        article.querySelectorAll(`mark[data-pair="${pair}"]`).forEach((p) => p.classList.add("ms-sync-flash"));
      }
      if (!firstMatched) firstMatched = mk;
    }
  }
  if (!firstMatched) {
    for (const blk of blocks) {
      const txt = (blk.textContent || "").toLowerCase();
      if (lowerKeys.some((k) => txt.includes(k))) {
        firstMatched = blk;
        break;
      }
    }
  }
  if (firstMatched) {
    firstMatched.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
const activeInstances = [];
function cleanupAllStudios() {
  while (activeInstances.length) {
    const inst = activeInstances.pop();
    try {
      inst?.destroy();
    } catch {
    }
  }
}
function mountMediaStudio(stageEl, topic) {
  const spec = TOPIC_STUDIOS[topic.id] || Object.values(TOPIC_STUDIOS).find((s) => s.simId === topic.simId);
  if (!spec) {
    stageEl.innerHTML = `<div class="p-6 text-center text-sm">لا تتوفر بيانات استوديو لهذا الموضوع</div>`;
    return;
  }
  let scenarioIdx = 0;
  let activeTargetId = spec.scenarios[0].highlightTargetId || spec.targets[0].id;
  let calloutOpen = false;
  let isPlaying = true;
  let speed = 1;
  let userZoom = 1;
  let labelsVisible = true;
  let filterMode = "normal";
  let splitActive = false;
  let splitRatio = 0.5;
  let loupeActive = false;
  let pointerPos = null;
  let caliperActive = false;
  let caliperPts = [];
  let paramVal = spec.interactiveParam.defaultVal;
  let elapsed = 0;
  let lastFrameMs = performance.now();
  let rafId = 0;
  const hasRealXray = Boolean(spec.supportsXray && spec.xrayImageUrl);
  const isXrayView = () => hasRealXray && filterMode === "xray";
  const getActiveTargets = () => isXrayView() && spec.xrayTargets ? spec.xrayTargets : spec.targets;
  const getActiveGizmo = () => isXrayView() && spec.xrayDragGizmo ? spec.xrayDragGizmo : spec.dragGizmo;
  const getScenarioFocus = (sc) => isXrayView() && sc.xrayFocus ? sc.xrayFocus : sc.focus;
  const resolveAssetUrl = (u) => u.startsWith("/src/") ? `.${u}` : u;
  const resolvedImageUrl = resolveAssetUrl(spec.imageUrl);
  const resolvedXrayUrl = hasRealXray ? resolveAssetUrl(spec.xrayImageUrl) : "";
  const extraImgMap = {};
  if (spec.extraImages) {
    Object.entries(spec.extraImages).forEach(([key, url]) => {
      const im = new Image();
      im.referrerPolicy = "no-referrer";
      im.src = resolveAssetUrl(url);
      extraImgMap[key] = im;
    });
  }
  const targetFocus = () => getScenarioFocus(spec.scenarios[scenarioIdx]);
  const curCam = {
    cx: targetFocus().cx,
    cy: targetFocus().cy,
    scale: targetFocus().scale * userZoom
  };
  const xrayButtonsHtml = hasRealXray ? `
        <button type="button" class="sim-btn active" data-ms-mode="normal">طبيعي</button>
        <button type="button" class="sim-btn xray-btn" data-ms-mode="xray">أشعة X-Ray</button>
        <button type="button" class="sim-btn" data-ms-split>تشريح ↔ أشعة</button>
      ` : "";
  stageEl.innerHTML = `
    <div class="ms-stage-viewport" data-ms-viewport style="cursor:grab; touch-action:none;">
      <div class="ms-camera-layer" data-ms-camera>
        <img
          src="${resolvedImageUrl}"
          alt="${spec.imageAlt.replace(/"/g, "&quot;")}"
          class="ms-stage-img"
          referrerpolicy="no-referrer"
          draggable="false"
        />
        ${hasRealXray ? `<img
                src="${resolvedXrayUrl}"
                alt="${spec.imageAlt.replace(/"/g, "&quot;")} Radiograph"
                class="ms-stage-img ms-xray-real-img"
                data-ms-xray-img
                referrerpolicy="no-referrer"
                draggable="false"
              />
              <img
                src="${resolvedXrayUrl}"
                alt=""
                aria-hidden="true"
                class="ms-stage-img ms-split-xray-img"
                data-ms-split-img
                referrerpolicy="no-referrer"
                draggable="false"
              />` : ""}
      </div>
      ${hasRealXray ? `<div class="ms-xray-vignette" aria-hidden="true"></div>` : ""}
      ${hasRealXray ? `<div class="ms-split-line hidden" data-ms-split-line>
              <div class="ms-split-handle" title="اسحب للمقارنة بين التشريح والأشعة">↔</div>
              <span class="ms-split-tag-l">تشريح</span>
              <span class="ms-split-tag-r">أشعة X-Ray</span>
            </div>` : ""}
      <canvas class="ms-overlay-canvas" data-ms-canvas></canvas>
      <svg class="sim-3d-leaders" data-ms-leaders xmlns="http://www.w3.org/2000/svg"></svg>
      <div class="sim-3d-pins" data-ms-pins></div>
      <div class="ms-hud-top-right" data-ms-hud-ar>${spec.hudTitleAr}</div>
      <div class="ms-hud-top-left" data-ms-hud-en>${spec.hudBadgeEn}</div>
    </div>

    <div class="ms-lab-bar">
      <div class="ms-lab-tools">
        <span class="ms-lab-title">أدوات الفحص:</span>
        ${xrayButtonsHtml}
        <button type="button" class="sim-btn" data-ms-loupe>عدسة 2.5x</button>
        <button type="button" class="sim-btn" data-ms-caliper>مسطرة قياس</button>
      </div>

      <div class="ms-physics-row">
        <div class="ms-physics-head">
          <span class="ms-physics-lbl">${spec.interactiveParam.labelAr}</span>
          <span class="ms-physics-badge ok" data-ms-param-badge></span>
        </div>
        <div class="ms-physics-slider-wrap">
          <span class="ms-physics-bound">${spec.interactiveParam.minLabel}</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value="${paramVal}"
            class="ms-scrubber ms-physics-range"
            aria-label="${spec.interactiveParam.labelAr}"
            data-ms-param
          />
          <span class="ms-physics-bound">${spec.interactiveParam.maxLabel}</span>
        </div>
      </div>
    </div>

    <div class="ms-controls-wrap">
      <div class="ms-timeline-row">
        <span class="ms-time-readout tabular-nums" data-ms-time>00:00 / 00:08</span>
        <input
          type="range"
          min="0"
          max="${spec.scenarios[0].duration}"
          step="0.05"
          value="0"
          class="ms-scrubber"
          aria-label="شريط التوقيت التفاعلي"
          data-ms-scrubber
        />
      </div>

      <div class="sim-controls-dock">
        <div class="ms-btn-group">
          ${spec.scenarios.map(
    (sc, i) => `<button type="button" class="sim-btn ${i === 0 ? "active" : ""}" data-ms-scenario="${i}">${sc.labelAr}</button>`
  ).join("")}
        </div>

        <div class="ms-btn-group">
          <button type="button" class="sim-btn active" data-ms-play>إيقاف مؤقت</button>
          <button type="button" class="sim-btn" data-ms-restart>إعادة</button>
          <button type="button" class="sim-btn" data-ms-rew title="ترجيع ثانية">-1s</button>
          <button type="button" class="sim-btn" data-ms-fwd title="تقديم ثانية">+1s</button>
          <button type="button" class="sim-btn" data-ms-speed="0.5">0.5x بطيء</button>
          <button type="button" class="sim-btn active" data-ms-speed="1">1x</button>
          <button type="button" class="sim-btn" data-ms-speed="1.5">1.5x</button>
          <button type="button" class="sim-btn" data-ms-zoom="in">تقريب +</button>
          <button type="button" class="sim-btn" data-ms-zoom="out">إبعاد -</button>
          <button type="button" class="sim-btn" data-ms-labels>إخفاء التسميات</button>
        </div>
      </div>
    </div>

    <div class="sim-iq-guide" data-ms-guide></div>

    <div class="sim-inspector">
      <div class="ms-insp-card">
        <div class="ms-insp-top">
          <div class="ms-insp-titles">
            <span class="ms-insp-en-badge ltr" data-ms-insp-en></span>
            <div class="ms-insp-ar-title" data-ms-insp-ar></div>
          </div>
          <button type="button" class="sim-btn" data-ms-sync-text>اربطه بالنص العلمي ↑</button>
        </div>
        <div class="ms-insp-desc" data-ms-insp-desc></div>
      </div>
      <div class="sim-part-chips" data-ms-chips></div>
    </div>
  `;
  const viewportEl = stageEl.querySelector("[data-ms-viewport]");
  const cameraEl = stageEl.querySelector("[data-ms-camera]");
  const imgEl = stageEl.querySelector(".ms-stage-img");
  const xrayImgEl = stageEl.querySelector("[data-ms-xray-img]");
  const splitImgEl = stageEl.querySelector("[data-ms-split-img]");
  const splitLineEl = stageEl.querySelector("[data-ms-split-line]");
  const canvasEl = stageEl.querySelector("[data-ms-canvas]");
  const leadersSvg = stageEl.querySelector("[data-ms-leaders]");
  const pinsWrap = stageEl.querySelector("[data-ms-pins]");
  const hudArEl = stageEl.querySelector("[data-ms-hud-ar]");
  const hudEnEl = stageEl.querySelector("[data-ms-hud-en]");
  const timeEl = stageEl.querySelector("[data-ms-time]");
  const scrubberEl = stageEl.querySelector("[data-ms-scrubber]");
  const paramSliderEl = stageEl.querySelector("[data-ms-param]");
  const paramBadgeEl = stageEl.querySelector("[data-ms-param-badge]");
  const guideEl = stageEl.querySelector("[data-ms-guide]");
  const inspEnEl = stageEl.querySelector("[data-ms-insp-en]");
  const inspArEl = stageEl.querySelector("[data-ms-insp-ar]");
  const inspDescEl = stageEl.querySelector("[data-ms-insp-desc]");
  const chipsWrap = stageEl.querySelector("[data-ms-chips]");
  const playBtn = stageEl.querySelector("[data-ms-play]");
  const labelsBtn = stageEl.querySelector("[data-ms-labels]");
  const splitBtn = stageEl.querySelector("[data-ms-split]");
  const loupeBtn = stageEl.querySelector("[data-ms-loupe]");
  const caliperBtn = stageEl.querySelector("[data-ms-caliper]");
  const syncTextBtn = stageEl.querySelector("[data-ms-sync-text]");
  imgEl.addEventListener("error", () => {
    viewportEl.style.background = "linear-gradient(135deg, #0B1F3A 0%, #16335B 100%)";
  });
  const pinEls = /* @__PURE__ */ new Map();
  const chipEls = /* @__PURE__ */ new Map();
  spec.targets.forEach((tg, i) => {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "sim-3d-pin";
    pin.setAttribute("data-target-id", tg.id);
    pin.setAttribute("title", `${tg.titleEn} — ${tg.labelAr}`);
    pin.innerHTML = `<span class="sim-pin-num">${i + 1}</span><span class="sim-pin-lbl">${tg.labelAr}</span>`;
    pin.addEventListener("click", () => selectTarget(tg.id, true));
    pinsWrap.appendChild(pin);
    pinEls.set(tg.id, pin);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "sim-part-chip";
    chip.textContent = `${i + 1}. ${tg.labelAr}`;
    chip.addEventListener("click", () => selectTarget(tg.id, true));
    chipsWrap.appendChild(chip);
    chipEls.set(tg.id, chip);
  });
  const activeCalloutEl = document.createElement("button");
  activeCalloutEl.type = "button";
  activeCalloutEl.className = "ms-active-callout hidden";
  activeCalloutEl.innerHTML = `<span class="ms-active-callout-ar"></span><span class="ms-active-callout-en"></span>`;
  activeCalloutEl.addEventListener("click", () => {
    const tg = spec.targets.find((t) => t.id === activeTargetId) || spec.targets[0];
    highlightTopicTextByKeywords(spec.topicId, tg.syncKeywords);
  });
  pinsWrap.appendChild(activeCalloutEl);
  const activeCalloutArEl = activeCalloutEl.querySelector(".ms-active-callout-ar");
  const activeCalloutEnEl = activeCalloutEl.querySelector(".ms-active-callout-en");
  function refreshTargetLabels() {
    const activeTargets = getActiveTargets();
    activeTargets.forEach((tg, i) => {
      const pin = pinEls.get(tg.id);
      if (pin) {
        pin.setAttribute("title", `${tg.titleEn} — ${tg.labelAr}`);
        const lblEl = pin.querySelector(".sim-pin-lbl");
        if (lblEl) lblEl.textContent = tg.labelAr;
      }
      const chip = chipEls.get(tg.id);
      if (chip) {
        chip.textContent = `${i + 1}. ${tg.labelAr}`;
      }
    });
    if (hudArEl) {
      hudArEl.textContent = isXrayView() && spec.xrayHudTitleAr ? spec.xrayHudTitleAr : spec.hudTitleAr;
    }
  }
  function selectTarget(tid, fromUserClick = false) {
    if (fromUserClick && calloutOpen && activeTargetId === tid) {
      calloutOpen = false;
      activeCalloutEl.classList.add("hidden");
      pinEls.forEach((el) => el.classList.remove("active"));
      return;
    }
    calloutOpen = fromUserClick;
    activeTargetId = tid;
    const activeTargets = getActiveTargets();
    const idx = Math.max(
      0,
      activeTargets.findIndex((t) => t.id === tid)
    );
    const tg = activeTargets[idx] || activeTargets[0];
    inspEnEl.textContent = tg.titleEn;
    inspArEl.textContent = `${idx + 1}. ${tg.labelAr}`;
    inspDescEl.textContent = tg.descIq;
    activeCalloutArEl.textContent = `${idx + 1}. ${tg.labelAr}`;
    activeCalloutEnEl.textContent = tg.titleEn;
    activeCalloutEl.classList.toggle("hidden", !calloutOpen);
    pinEls.forEach((el, id) => el.classList.toggle("active", calloutOpen && id === tg.id));
    chipEls.forEach((el, id) => el.classList.toggle("selected", id === tg.id));
  }
  function updateParamReadout() {
    const res = spec.interactiveParam.formatReadout(paramVal);
    paramBadgeEl.textContent = res.text;
    paramBadgeEl.className = `ms-physics-badge ${res.tone}`;
  }
  function setSplitActive(active) {
    splitActive = hasRealXray ? active : false;
    splitBtn?.classList.toggle("active", splitActive);
    viewportEl.classList.toggle("split-active", splitActive);
    splitLineEl?.classList.toggle("hidden", !splitActive);
  }
  function setFilterMode(mode) {
    setSplitActive(false);
    const effectiveMode = hasRealXray ? mode : "normal";
    filterMode = effectiveMode;
    viewportEl.classList.toggle("xray-active", effectiveMode === "xray");
    stageEl.querySelectorAll("[data-ms-mode]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-ms-mode") === effectiveMode);
    });
    refreshTargetLabels();
    selectTarget(activeTargetId, calloutOpen);
    renderWalkthroughCards();
    const m = computeCameraMetrics();
    if (labelsVisible) layoutPerimeterCallouts(m.vw, m.vh, m.toPx);
  }
  function renderWalkthroughCards() {
    const sc = spec.scenarios[scenarioIdx];
    const xr = isXrayView();
    const titleAr = xr && sc.xrayLabelAr ? sc.xrayLabelAr : sc.labelAr;
    const badgeEn = xr && sc.xrayBadgeEn ? sc.xrayBadgeEn : sc.badgeEn;
    const seeIq = xr && sc.xraySeeIq ? sc.xraySeeIq : sc.seeIq;
    const whyIq = xr && sc.xrayWhyIq ? sc.xrayWhyIq : sc.whyIq;
    const tipIq = xr && sc.xrayTipIq ? sc.xrayTipIq : sc.tipIq;
    const tipEn = xr && sc.xrayTipEn ? sc.xrayTipEn : sc.tipEn;
    hudEnEl.textContent = badgeEn;
    scrubberEl.max = String(sc.duration);
    guideEl.innerHTML = `
      <div class="sim-iq-guide-head">
        <div class="sim-iq-guide-title">${titleAr}</div>
        <div class="sim-iq-guide-badge ltr">${badgeEn} · ${sc.duration}s</div>
      </div>
      <div class="sim-iq-cards">
        <div class="sim-iq-card">
          <div class="sim-iq-card-lbl">${xr ? "شدا تشوف هسه بصورة الأشعة؟" : "شدا تشوف هسه باللقطة؟"}</div>
          <div class="sim-iq-card-txt">${seeIq}</div>
        </div>
        <div class="sim-iq-card">
          <div class="sim-iq-card-lbl navy">${xr ? "التفسير الشعاعي والسريري:" : "ليش جاي يصير هيج بالعيادة؟"}</div>
          <div class="sim-iq-card-txt">${whyIq}</div>
        </div>
        <div class="sim-iq-card exam-card">
          <div class="sim-iq-card-lbl gold">${xr ? "زبدة الأشعة للامتحان (عربي + English)" : "زبدة الامتحان (عربي + English)"}</div>
          <div class="sim-iq-card-txt">${tipIq}</div>
          ${tipEn ? `<div class="ms-exam-en-layer ltr">${tipEn}</div>` : ""}
        </div>
      </div>
    `;
  }
  function switchScenario(idx) {
    scenarioIdx = Math.max(0, Math.min(spec.scenarios.length - 1, idx));
    const sc = spec.scenarios[scenarioIdx];
    elapsed = 0;
    userZoom = 1;
    isPlaying = true;
    playBtn.textContent = "إيقاف مؤقت";
    playBtn.classList.add("active");
    if (sc.defaultParam !== void 0) {
      paramVal = sc.defaultParam;
      paramSliderEl.value = String(paramVal);
      updateParamReadout();
    }
    stageEl.querySelectorAll("[data-ms-scenario]").forEach((btn, i) => {
      btn.classList.toggle("active", i === scenarioIdx);
    });
    if (hasRealXray && sc.xraySuggested) setFilterMode("xray");
    else setFilterMode("normal");
    if (sc.highlightTargetId) selectTarget(sc.highlightTargetId);
    renderWalkthroughCards();
  }
  stageEl.querySelectorAll("[data-ms-scenario]").forEach((btn) => {
    btn.addEventListener(
      "click",
      () => switchScenario(Number(btn.getAttribute("data-ms-scenario") || 0))
    );
  });
  playBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    playBtn.textContent = isPlaying ? "إيقاف مؤقت" : "تشغيل الحركة";
    playBtn.classList.toggle("active", isPlaying);
  });
  stageEl.querySelector("[data-ms-restart]")?.addEventListener("click", () => {
    elapsed = 0;
    isPlaying = true;
    playBtn.textContent = "إيقاف مؤقت";
    playBtn.classList.add("active");
  });
  stageEl.querySelector("[data-ms-rew]")?.addEventListener("click", () => {
    const dur = spec.scenarios[scenarioIdx].duration;
    elapsed = (elapsed - 1 + dur) % dur;
  });
  stageEl.querySelector("[data-ms-fwd]")?.addEventListener("click", () => {
    const dur = spec.scenarios[scenarioIdx].duration;
    elapsed = (elapsed + 1) % dur;
  });
  stageEl.querySelectorAll("[data-ms-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      speed = Number(btn.getAttribute("data-ms-speed") || 1);
      stageEl.querySelectorAll("[data-ms-speed]").forEach((b) => {
        b.classList.toggle("active", Number(b.getAttribute("data-ms-speed")) === speed);
      });
    });
  });
  stageEl.querySelectorAll("[data-ms-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-ms-zoom");
      if (dir === "in") userZoom = Math.min(2.1, +(userZoom + 0.25).toFixed(2));
      else userZoom = Math.max(1, +(userZoom - 0.25).toFixed(2));
    });
  });
  labelsBtn.addEventListener("click", () => {
    labelsVisible = !labelsVisible;
    viewportEl.classList.toggle("ms-labels-hidden", !labelsVisible);
    labelsBtn.textContent = labelsVisible ? "إخفاء التسميات" : "إظهار التسميات";
    labelsBtn.classList.toggle("active", !labelsVisible);
    if (!labelsVisible) {
      isHoveringGizmo = false;
      if (dragMode === "gizmo") dragMode = "none";
      if (!loupeActive && !caliperActive) viewportEl.style.cursor = "default";
    } else {
      const m = computeCameraMetrics();
      layoutPerimeterCallouts(m.vw, m.vh, m.toPx);
    }
  });
  if (hasRealXray) {
    stageEl.querySelectorAll("[data-ms-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setFilterMode(btn.getAttribute("data-ms-mode") || "normal");
      });
    });
    splitBtn?.addEventListener("click", () => {
      if (splitActive) {
        setFilterMode("normal");
      } else {
        filterMode = "normal";
        viewportEl.classList.remove("xray-active");
        stageEl.querySelectorAll("[data-ms-mode]").forEach((b) => {
          b.classList.remove("active");
        });
        refreshTargetLabels();
        selectTarget(activeTargetId, calloutOpen);
        renderWalkthroughCards();
        setSplitActive(true);
        const m = computeCameraMetrics();
        if (labelsVisible) layoutPerimeterCallouts(m.vw, m.vh, m.toPx);
      }
    });
  }
  loupeBtn.addEventListener("click", () => {
    loupeActive = !loupeActive;
    loupeBtn.classList.toggle("active", loupeActive);
    if (loupeActive) {
      caliperActive = false;
      caliperBtn.classList.remove("active");
      viewportEl.style.cursor = "none";
    } else {
      viewportEl.style.cursor = "grab";
    }
  });
  caliperBtn.addEventListener("click", () => {
    caliperActive = !caliperActive;
    caliperBtn.classList.toggle("active", caliperActive);
    caliperPts = [];
    if (caliperActive) {
      loupeActive = false;
      loupeBtn.classList.remove("active");
      viewportEl.style.cursor = "crosshair";
    } else {
      viewportEl.style.cursor = "grab";
    }
  });
  paramSliderEl.addEventListener("input", () => {
    paramVal = Number(paramSliderEl.value) || 0;
    updateParamReadout();
  });
  scrubberEl.addEventListener("input", () => {
    elapsed = Number(scrubberEl.value) || 0;
    isPlaying = false;
    playBtn.textContent = "تشغيل الحركة";
    playBtn.classList.remove("active");
  });
  syncTextBtn.addEventListener("click", () => {
    const activeTargets = getActiveTargets();
    const tg = activeTargets.find((t) => t.id === activeTargetId) || activeTargets[0];
    highlightTopicTextByKeywords(spec.topicId, tg.syncKeywords);
  });
  function computeCameraMetrics() {
    const vw = viewportEl.clientWidth || 800;
    const vh = viewportEl.clientHeight || 450;
    const imgRatio = 16 / 9;
    const boxRatio = vw / vh;
    let baseW = vw;
    let baseH = vh;
    let baseX = 0;
    let baseY = 0;
    if (boxRatio > imgRatio) {
      baseW = vw;
      baseH = vw / imgRatio;
      baseY = (vh - baseH) * 0.5;
    } else {
      baseH = vh;
      baseW = vh * imgRatio;
      baseX = (vw - baseW) * 0.5;
    }
    const effScale = curCam.scale;
    const fx = baseX + curCam.cx * baseW;
    const fy = baseY + curCam.cy * baseH;
    let tx = vw * 0.5 - fx * effScale;
    let ty = vh * 0.5 - fy * effScale;
    const minTx = vw - (baseX + baseW) * effScale;
    const maxTx = -baseX * effScale;
    const minTy = vh - (baseY + baseH) * effScale;
    const maxTy = -baseY * effScale;
    if (effScale <= 1.001) {
      tx = 0;
      ty = 0;
    } else {
      tx = Math.min(maxTx, Math.max(minTx, tx));
      ty = Math.min(maxTy, Math.max(minTy, ty));
    }
    const toPx = (nx, ny) => ({
      x: tx + (baseX + nx * baseW) * effScale,
      y: ty + (baseY + ny * baseH) * effScale
    });
    const fromPx = (px, py) => ({
      nx: ((px - tx) / effScale - baseX) / baseW,
      ny: ((py - ty) / effScale - baseY) / baseH
    });
    return { vw, vh, baseW, baseH, baseX, baseY, tx, ty, effScale, toPx, fromPx };
  }
  function getGizmoHandleNorm(gizmo, val) {
    const u = Math.max(0, Math.min(1, val / 100));
    if (gizmo.kind === "line") {
      return {
        nx: lerp(gizmo.p0.x, gizmo.p1.x, u),
        ny: lerp(gizmo.p0.y, gizmo.p1.y, u)
      };
    }
    if (gizmo.kind === "arc") {
      const ang2 = gizmo.startAngle + u * gizmo.spanAngle;
      return {
        nx: gizmo.center.x + Math.cos(ang2) * gizmo.rx,
        ny: gizmo.center.y + Math.sin(ang2) * gizmo.ry
      };
    }
    const r = lerp(gizmo.minR, gizmo.maxR, u);
    const ang = gizmo.angleRad ?? -0.35;
    return {
      nx: gizmo.center.x + Math.cos(ang) * r,
      ny: gizmo.center.y + Math.sin(ang) * r * (16 / 9)
    };
  }
  function projectPointerToGizmo(gizmo, nx, ny) {
    if (gizmo.kind === "line") {
      const dx2 = gizmo.p1.x - gizmo.p0.x;
      const dy2 = gizmo.p1.y - gizmo.p0.y;
      const lenSq = dx2 * dx2 + dy2 * dy2;
      if (lenSq < 1e-6) return 50;
      const u2 = ((nx - gizmo.p0.x) * dx2 + (ny - gizmo.p0.y) * dy2) / lenSq;
      return Math.max(0, Math.min(100, Math.round(u2 * 100)));
    }
    if (gizmo.kind === "arc") {
      const dx2 = (nx - gizmo.center.x) / (gizmo.rx || 0.1);
      const dy2 = (ny - gizmo.center.y) / (gizmo.ry || 0.1);
      let ang = Math.atan2(dy2, dx2);
      const mid = gizmo.startAngle + gizmo.spanAngle * 0.5;
      while (ang - mid > Math.PI) ang -= Math.PI * 2;
      while (ang - mid < -Math.PI) ang += Math.PI * 2;
      const u2 = (ang - gizmo.startAngle) / (gizmo.spanAngle || 1);
      return Math.max(0, Math.min(100, Math.round(u2 * 100)));
    }
    const dx = nx - gizmo.center.x;
    const dy = (ny - gizmo.center.y) / (16 / 9);
    const r = Math.hypot(dx, dy);
    const u = (r - gizmo.minR) / (gizmo.maxR - gizmo.minR || 0.1);
    return Math.max(0, Math.min(100, Math.round(u * 100)));
  }
  let dragMode = "none";
  let isHoveringGizmo = false;
  const getRelPt = (ev) => {
    const rect = viewportEl.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  };
  const applyGizmoValue = (val) => {
    paramVal = val;
    paramSliderEl.value = String(val);
    updateParamReadout();
  };
  viewportEl.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".sim-3d-pin")) return;
    const p = getRelPt(ev);
    const m = computeCameraMetrics();
    if (hasRealXray && splitActive && Math.abs(p.x - splitRatio * m.vw) < 38) {
      dragMode = "split";
      viewportEl.setPointerCapture(ev.pointerId);
      viewportEl.style.cursor = "ew-resize";
      return;
    }
    if (caliperActive) {
      const norm = m.fromPx(p.x, p.y);
      if (caliperPts.length >= 2) caliperPts = [norm];
      else caliperPts.push(norm);
      return;
    }
    if (loupeActive || !labelsVisible) return;
    const gizmo = getActiveGizmo();
    const gNorm = getGizmoHandleNorm(gizmo, paramVal);
    const gPx = m.toPx(gNorm.nx, gNorm.ny);
    const distToGizmo = Math.hypot(p.x - gPx.x, p.y - gPx.y);
    if (distToGizmo <= 72) {
      dragMode = "gizmo";
      const norm = m.fromPx(p.x, p.y);
      applyGizmoValue(projectPointerToGizmo(gizmo, norm.nx, norm.ny));
      viewportEl.setPointerCapture(ev.pointerId);
      viewportEl.style.cursor = "grabbing";
    }
  });
  viewportEl.addEventListener("pointermove", (ev) => {
    const p = getRelPt(ev);
    pointerPos = p;
    const m = computeCameraMetrics();
    if (dragMode === "split") {
      splitRatio = Math.max(0.08, Math.min(0.92, p.x / m.vw));
      return;
    }
    if (!labelsVisible) {
      isHoveringGizmo = false;
      if (!loupeActive && !caliperActive) viewportEl.style.cursor = "default";
      return;
    }
    const gizmo = getActiveGizmo();
    if (dragMode === "gizmo") {
      const norm = m.fromPx(p.x, p.y);
      applyGizmoValue(projectPointerToGizmo(gizmo, norm.nx, norm.ny));
      return;
    }
    const gNorm = getGizmoHandleNorm(gizmo, paramVal);
    const gPx = m.toPx(gNorm.nx, gNorm.ny);
    isHoveringGizmo = Math.hypot(p.x - gPx.x, p.y - gPx.y) <= 68;
    if (!loupeActive && !caliperActive) {
      viewportEl.style.cursor = isHoveringGizmo ? "grab" : "default";
    }
  });
  const endPointerDrag = (ev) => {
    if (dragMode !== "none") {
      dragMode = "none";
      try {
        viewportEl.releasePointerCapture(ev.pointerId);
      } catch {
      }
      if (!loupeActive && !caliperActive) {
        viewportEl.style.cursor = isHoveringGizmo ? "grab" : "default";
      }
    }
  };
  viewportEl.addEventListener("pointerup", endPointerDrag);
  viewportEl.addEventListener("pointercancel", endPointerDrag);
  viewportEl.addEventListener("pointerleave", () => {
    pointerPos = null;
    isHoveringGizmo = false;
    if (dragMode === "none" && !loupeActive && !caliperActive) {
      viewportEl.style.cursor = "default";
    }
  });
  function layoutPerimeterCallouts(vw, vh, toPx) {
    const padX = 10;
    const topSafe = vw < 640 ? 40 : 48;
    const botSafe = splitActive ? 42 : 12;
    const pinGap = vw < 640 ? 6 : 8;
    const minClearance = 32;
    const activeTargets = getActiveTargets();
    const pts = activeTargets.map((tg, idx) => {
      const pin = pinEls.get(tg.id);
      const p = toPx(tg.posPct.x / 100, tg.posPct.y / 100);
      const tx = Math.max(22, Math.min(vw - 22, p.x));
      const ty = Math.max(topSafe + 4, Math.min(vh - botSafe - 8, p.y));
      const pw = pin ? (pin.offsetWidth || (vw < 640 ? 96 : 132)) : 120;
      const ph = pin ? (pin.offsetHeight || (vw < 640 ? 22 : 25)) : 25;
      let side = tx < vw * 0.5 ? "left" : "right";
      // Keep >= 32px clearance between edge-docked pin column and target dot
      if (side === "left" && tx < padX + pw + minClearance && vw - padX - pw - tx >= minClearance) {
        side = "right";
      } else if (side === "right" && vw - padX - pw - tx < minClearance && tx - (padX + pw) >= minClearance) {
        side = "left";
      }
      return { tg, idx, pin, tx, ty, pw, ph, side, px: 0, py: ty - ph * 0.5 };
    });

    const layoutColumn = (colPts, side) => {
      colPts.sort((a, b) => a.ty - b.ty);
      for (let i = 0; i < colPts.length; i++) {
        const it = colPts[i];
        it.px = side === "left" ? padX : Math.max(padX, vw - padX - it.pw);
        let desiredY = Math.max(topSafe, Math.min(vh - botSafe - it.ph, it.ty - it.ph * 0.5));
        if (i > 0) {
          const prev = colPts[i - 1];
          desiredY = Math.max(desiredY, prev.py + prev.ph + pinGap);
        }
        // Push vertically away if horizontal clearance to target dot is under 32px
        const hGap = side === "left" ? it.tx - (it.px + it.pw) : it.px - it.tx;
        if (hGap < minClearance) {
          const vDist = Math.abs(it.ty - (desiredY + it.ph * 0.5));
          if (vDist < minClearance) {
            const pushedDown = it.ty + minClearance;
            if (pushedDown + it.ph <= vh - botSafe) desiredY = Math.max(desiredY, pushedDown);
          }
        }
        it.py = desiredY;
      }
      // Pull up from bottom overflow if needed
      for (let i = colPts.length - 1; i >= 0; i--) {
        const maxBottom = i === colPts.length - 1 ? vh - botSafe : colPts[i + 1].py - pinGap;
        if (colPts[i].py + colPts[i].ph > maxBottom) {
          colPts[i].py = Math.max(topSafe, maxBottom - colPts[i].ph);
        }
      }
      colPts.forEach((it) => {
        if (it.pin) {
          it.pin.style.transform = `translate3d(${Math.round(it.px)}px, ${Math.round(it.py)}px, 0)`;
        }
      });
    };

    layoutColumn(pts.filter((p) => p.side === "left"), "left");
    layoutColumn(pts.filter((p) => p.side === "right"), "right");

    const arrowId = `ms-arrow-${spec.topicId}`;
    const activeArrowId = `ms-arrow-${spec.topicId}-active`;
    let svgBody = `
      <defs>
        <marker id="${arrowId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 L 3 5 Z" fill="rgba(45, 212, 191, 0.88)" />
        </marker>
        <marker id="${activeArrowId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 L 3 5 Z" fill="#FDE68A" />
        </marker>
      </defs>
    `;

    pts.forEach((pt) => {
      const isActive = calloutOpen && pt.tg.id === activeTargetId;
      const isLeft = pt.side === "left";
      const sx = isLeft ? pt.px + pt.pw : pt.px;
      const sy = pt.py + pt.ph * 0.5;
      const dx = pt.tx - sx;
      const dy = pt.ty - sy;
      const dist = Math.hypot(dx, dy) || 1;
      const stopOffset = 7.5;
      const ex = dist > stopOffset ? pt.tx - dx / dist * stopOffset : pt.tx;
      const ey = dist > stopOffset ? pt.ty - dy / dist * stopOffset : pt.ty;
      const curveSpan = Math.max(20, Math.abs(ex - sx) * 0.44);
      const dirSign = isLeft ? 1 : -1;
      const c1x = sx + dirSign * curveSpan;
      const c2x = ex - dirSign * curveSpan * 0.5;
      const dStr = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${sy.toFixed(1)}, ${c2x.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      const lineStroke = isActive ? "#FDE68A" : "rgba(45, 212, 191, 0.78)";
      const markerUrl = isActive ? activeArrowId : arrowId;
      // Sleek Cubic Bezier leader with subtle shadow contrast
      svgBody += `<path d="${dStr}" fill="none" stroke="rgba(4,12,24,0.72)" stroke-width="${isActive ? 3.8 : 2.8}" stroke-linecap="round" />`;
      svgBody += `<path d="${dStr}" fill="none" stroke="${lineStroke}" stroke-width="${isActive ? 2.0 : 1.35}" stroke-linecap="round" marker-end="url(#${markerUrl})" />`;
      // Precision anatomical target marker ONLY: r=3px center dot + r=6px thin outer ring
      svgBody += `<circle cx="${pt.tx.toFixed(1)}" cy="${pt.ty.toFixed(1)}" r="6" fill="none" stroke="${isActive ? "#FDE68A" : "rgba(45, 212, 191, 0.9)"}" stroke-width="${isActive ? 1.8 : 1.2}" />`;
      svgBody += `<circle cx="${pt.tx.toFixed(1)}" cy="${pt.ty.toFixed(1)}" r="3" fill="${isActive ? "#FDE68A" : (pt.tg.color || "#2DD4BF")}" stroke="#061224" stroke-width="1" />`;
    });

    leadersSvg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
    leadersSvg.innerHTML = svgBody;

    if (!calloutOpen) {
      activeCalloutEl.classList.add("hidden");
      return;
    }
    const active = pts.find((p) => p.tg.id === activeTargetId) || pts[0];
    if (!active) return;
    activeCalloutEl.classList.remove("hidden");
    const cw = activeCalloutEl.offsetWidth || 180;
    const ch = activeCalloutEl.offsetHeight || 40;
    const cx = Math.max(padX, Math.min(vw - cw - padX, (vw - cw) * 0.5));
    const cy = active.ty > vh * 0.5 ? topSafe : vh - ch - botSafe;
    activeCalloutEl.style.transform = `translate3d(${Math.round(cx)}px, ${Math.round(cy)}px, 0)`;
  }
  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }
  function drawDiagnosticOverlays(ctx, m) {
    if (caliperActive) {
      if (caliperPts.length === 1) {
        const p1 = m.toPx(caliperPts[0].nx, caliperPts[0].ny);
        ctx.save();
        ctx.fillStyle = "#FBBF24";
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (pointerPos) {
          DRAW_HELPERS.drawFixedGuide(ctx, p1, pointerPos, "اختر النقطة الثانية", "#FBBF24", true);
        }
        ctx.restore();
      } else if (caliperPts.length === 2) {
        const p1 = m.toPx(caliperPts[0].nx, caliperPts[0].ny);
        const p2 = m.toPx(caliperPts[1].nx, caliperPts[1].ny);
        const distNorm = Math.hypot(
          (caliperPts[1].nx - caliperPts[0].nx) * 16,
          (caliperPts[1].ny - caliperPts[0].ny) * 9
        );
        const estMm = distNorm * 4.1;
        DRAW_HELPERS.drawFixedGuide(ctx, p1, p2, `${estMm.toFixed(1)} mm`, "#2DD4BF", false);
        ctx.save();
        [p1, p2].forEach((pt) => {
          ctx.fillStyle = "#2DD4BF";
          ctx.strokeStyle = "#061224";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
      } else if (pointerPos) {
        DRAW_HELPERS.drawCanvasPill(
          ctx,
          pointerPos.x,
          Math.max(24, pointerPos.y - 20),
          "انقر لتثبيت بداية القياس",
          "#2DD4BF"
        );
      }
    }
    if (labelsVisible) {
      const gizmo = getActiveGizmo();
      const gNorm = getGizmoHandleNorm(gizmo, paramVal);
      const gp = m.toPx(gNorm.nx, gNorm.ny);
      const isDraggingThis = dragMode === "gizmo";
      const hot = isDraggingThis || isHoveringGizmo;
      ctx.save();
      if (gizmo.kind === "line") {
        const a = m.toPx(gizmo.p0.x, gizmo.p0.y);
        const b = m.toPx(gizmo.p1.x, gizmo.p1.y);
        ctx.strokeStyle = "rgba(253, 230, 138, 0.35)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = hot ? "#FBBF24" : "rgba(45, 212, 191, 0.85)";
      ctx.lineWidth = hot ? 2.8 : 2;
      ctx.beginPath();
      ctx.arc(gp.x, gp.y, hot ? 18 : 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = hot ? "#F59E0B" : "#0D9488";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(gp.x, gp.y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(gp.x, gp.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      const labelY = gp.y > 46 ? gp.y - 26 : gp.y + 26;
      const badgeTxt = isDraggingThis ? spec.interactiveParam.formatReadout(paramVal).text : gizmo.handleLabel;
      DRAW_HELPERS.drawCanvasPill(
        ctx,
        Math.max(85, Math.min(m.vw - 85, gp.x)),
        labelY,
        badgeTxt,
        hot ? "#FBBF24" : "#2DD4BF"
      );
      ctx.restore();
    }
    const loupeSrc = hasRealXray && xrayImgEl && (filterMode === "xray" || (splitActive && pointerPos && pointerPos.x > splitRatio * m.vw)) ? xrayImgEl : imgEl;
    if (loupeActive && pointerPos && loupeSrc.complete && loupeSrc.naturalWidth > 0) {
      const r = m.vw < 640 ? 54 : 74;
      const zoomFactor = 2.5;
      const cx = pointerPos.x;
      const cy = pointerPos.y;
      const norm = m.fromPx(cx, cy);
      const natW = loupeSrc.naturalWidth;
      const natH = loupeSrc.naturalHeight;
      const sampleSpanX = r * 2 / (m.baseW * m.effScale * zoomFactor) * natW;
      const sampleSpanY = r * 2 / (m.baseH * m.effScale * zoomFactor) * natH;
      const sx = norm.nx * natW - sampleSpanX * 0.5;
      const sy = norm.ny * natH - sampleSpanY * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#061224";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.drawImage(
        loupeSrc,
        sx,
        sy,
        sampleSpanX,
        sampleSpanY,
        cx - r,
        cy - r,
        r * 2,
        r * 2
      );
      ctx.strokeStyle = "rgba(45, 212, 191, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy);
      ctx.lineTo(cx + 14, cy);
      ctx.moveTo(cx, cy - 14);
      ctx.lineTo(cx, cy + 14);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = "#2DD4BF";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      DRAW_HELPERS.drawCanvasPill(ctx, cx, cy + r - 6, "2.5× Loupe", "#2DD4BF");
      ctx.restore();
    }
  }
  function makeFrameHelpers(m) {
    const modeFilterPrefix = "";
    const joinFilters = (a, b) => {
      const parts = [a, b].filter((s) => Boolean(s && s.trim() && s !== "none"));
      return parts.length ? parts.join(" ") : "none";
    };
    const dx = m.tx + m.baseX * m.effScale;
    const dy = m.ty + m.baseY * m.effScale;
    const dw = m.baseW * m.effScale;
    const dh = m.baseH * m.effScale;
    return {
      ...DRAW_HELPERS,
      drawExtraImage(ctx, key, alpha, clipRect) {
        const im = extraImgMap[key];
        if (!im || !im.complete || im.naturalWidth <= 0 || alpha <= 5e-3) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        if (clipRect) {
          ctx.beginPath();
          ctx.rect(
            dx + clipRect.x * dw,
            dy + clipRect.y * dh,
            clipRect.w * dw,
            clipRect.h * dh
          );
          ctx.clip();
        }
        ctx.filter = joinFilters(modeFilterPrefix);
        ctx.drawImage(im, dx, dy, dw, dh);
        ctx.filter = "none";
        ctx.restore();
      },
      drawRegionWarp(ctx, rect, opts = {}) {
        const src = opts.sourceKey ? extraImgMap[opts.sourceKey] : imgEl;
        if (!src || !src.complete || src.naturalWidth <= 0) return;
        const rx = dx + rect.x * dw;
        const ry = dy + rect.y * dh;
        const rw = rect.w * dw;
        const rh = rect.h * dh;
        const sx = rect.x * src.naturalWidth;
        const sy = rect.y * src.naturalHeight;
        const sw = rect.w * src.naturalWidth;
        const sh = rect.h * src.naturalHeight;
        const radius = opts.radiusPx ?? 0;
        ctx.save();
        ctx.beginPath();
        if (radius > 0) ctx.roundRect(rx, ry, rw, rh, radius);
        else ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        const sxFactor = opts.scaleX ?? 1;
        const syFactor = opts.scaleY ?? 1;
        const offX = (opts.offsetX ?? 0) * dw;
        const offY = (opts.offsetY ?? 0) * dh;
        const skew = opts.skewY ?? 0;
        if (Math.abs(sxFactor - 1) > 0.01 || Math.abs(syFactor - 1) > 0.01 || Math.abs(offX) > 0.5 || Math.abs(offY) > 0.5 || Math.abs(skew) > 5e-3) {
          ctx.fillStyle = "#060D1A";
          ctx.fillRect(rx, ry, rw, rh);
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, opts.alpha ?? 1));
        ctx.filter = joinFilters(modeFilterPrefix, opts.filter);
        ctx.save();
        ctx.translate(rx + rw * 0.5 + offX, ry + rh * 0.5 + offY);
        if (Math.abs(skew) > 1e-4) ctx.transform(1, skew, 0, 1, 0, 0);
        ctx.scale(sxFactor, syFactor);
        ctx.drawImage(src, sx, sy, sw, sh, -rw * 0.5, -rh * 0.5, rw, rh);
        ctx.restore();
        ctx.filter = "none";
        if (opts.coneCut && Math.abs(opts.coneCut) > 0.02) {
          const shiftY = opts.coneCut * rh * 0.52;
          const beamCx = rx + rw * 0.5;
          const beamCy = ry + rh * 0.5 + shiftY;
          const beamR = Math.max(rw, rh) * 0.6;
          ctx.beginPath();
          ctx.rect(rx - 2, ry - 2, rw + 4, rh + 4);
          ctx.arc(beamCx, beamCy, beamR, 0, Math.PI * 2, true);
          ctx.fillStyle = "rgba(226, 232, 240, 0.90)";
          ctx.fill("evenodd");
          ctx.strokeStyle = "rgba(148, 163, 184, 0.65)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(beamCx, beamCy, beamR, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      },
      drawRegionFilter(ctx, rect, filter, opts = {}) {
        const src = opts.sourceKey ? extraImgMap[opts.sourceKey] : imgEl;
        if (!src || !src.complete || src.naturalWidth <= 0) return;
        const rx = dx + rect.x * dw;
        const ry = dy + rect.y * dh;
        const rw = rect.w * dw;
        const rh = rect.h * dh;
        const sx = rect.x * src.naturalWidth;
        const sy = rect.y * src.naturalHeight;
        const sw = rect.w * src.naturalWidth;
        const sh = rect.h * src.naturalHeight;
        const radius = opts.radiusPx ?? 0;
        ctx.save();
        ctx.beginPath();
        if (radius > 0) ctx.roundRect(rx, ry, rw, rh, radius);
        else ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        ctx.globalAlpha = Math.max(0, Math.min(1, opts.alpha ?? 1));
        ctx.filter = joinFilters(modeFilterPrefix, filter);
        ctx.drawImage(src, sx, sy, sw, sh, rx, ry, rw, rh);
        ctx.filter = "none";
        if (opts.tint) {
          ctx.fillStyle = opts.tint;
          ctx.fillRect(rx, ry, rw, rh);
        }
        ctx.restore();
      },
      drawFocusAperture(ctx, centerNorm, radiusNorm, dimAlpha = 0.42) {
        const cp = m.toPx(centerNorm.x, centerNorm.y);
        const rPx = Math.max(24, radiusNorm * dw);
        ctx.save();
        const grad = ctx.createRadialGradient(
          cp.x,
          cp.y,
          rPx * 0.58,
          cp.x,
          cp.y,
          rPx * 1.18
        );
        grad.addColorStop(0, "rgba(4, 10, 20, 0)");
        grad.addColorStop(1, `rgba(4, 10, 20, ${Math.max(0, Math.min(0.85, dimAlpha))})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, m.vw, m.vh);
        ctx.strokeStyle = "rgba(45, 212, 191, 0.28)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, rPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    };
  }
  function tick(now) {
    const dt = Math.min(0.1, (now - lastFrameMs) / 1e3);
    lastFrameMs = now;
    const sc = spec.scenarios[scenarioIdx];
    const dur = sc.duration || 8;
    if (isPlaying) {
      elapsed = (elapsed + dt * speed) % dur;
      scrubberEl.value = elapsed.toFixed(2);
    }
    timeEl.textContent = `${formatSec(elapsed)} / ${formatSec(dur)}`;
    const scFocus = getScenarioFocus(sc);
    const desiredScale = Math.min(2.4, scFocus.scale * userZoom);
    const damp = 1 - Math.exp(-dt * 8.5);
    curCam.cx = lerp(curCam.cx, scFocus.cx, damp);
    curCam.cy = lerp(curCam.cy, scFocus.cy, damp);
    curCam.scale = lerp(curCam.scale, desiredScale, damp);
    const metrics = computeCameraMetrics();
    cameraEl.style.transform = `translate3d(${metrics.tx.toFixed(2)}px, ${metrics.ty.toFixed(2)}px, 0) scale(${metrics.effScale.toFixed(4)})`;
    if (hasRealXray && splitActive && splitImgEl && splitLineEl) {
      const splitPxInCam = (splitRatio * metrics.vw - metrics.tx) / metrics.effScale;
      const clipPct = Math.max(0, Math.min(100, splitPxInCam / metrics.vw * 100));
      splitImgEl.style.clipPath = `inset(0 0 0 ${clipPct.toFixed(2)}%)`;
      splitLineEl.style.left = `${(splitRatio * 100).toFixed(2)}%`;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetCW = Math.round(metrics.vw * dpr);
    const targetCH = Math.round(metrics.vh * dpr);
    if (canvasEl.width !== targetCW || canvasEl.height !== targetCH) {
      canvasEl.width = targetCW;
      canvasEl.height = targetCH;
    }
    const ctx = canvasEl.getContext("2d");
    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, metrics.vw, metrics.vh);
      if (labelsVisible) {
        const frameHelpers = makeFrameHelpers(metrics);
        spec.drawOverlay(
          ctx,
          metrics.vw,
          metrics.vh,
          elapsed / dur,
          {
            tNorm: elapsed / dur,
            elapsed,
            duration: dur,
            scenario: sc,
            scenarioIdx,
            activeTargetId,
            xrayMode: filterMode === "xray",
            scale: metrics.effScale,
            paramVal
          },
          metrics.toPx,
          frameHelpers
        );
      }
      drawDiagnosticOverlays(ctx, metrics);
      ctx.restore();
    }
    if (labelsVisible) {
      layoutPerimeterCallouts(metrics.vw, metrics.vh, metrics.toPx);
    }
    rafId = requestAnimationFrame(tick);
  }
  const ro = new ResizeObserver(() => {
    const metrics = computeCameraMetrics();
    if (labelsVisible) {
      layoutPerimeterCallouts(metrics.vw, metrics.vh, metrics.toPx);
    }
  });
  ro.observe(viewportEl);
  updateParamReadout();
  switchScenario(0);
  rafId = requestAnimationFrame(tick);
  activeInstances.push({
    destroy: () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    }
  });
}
export {
  DRAW_HELPERS,
  TOPIC_STUDIOS,
  cleanupAllStudios,
  mountMediaStudio
};
