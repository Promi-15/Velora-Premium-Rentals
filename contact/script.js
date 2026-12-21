(() => {
  "use strict";

  const EMAIL = "promi03133@gmail.com";

  /* ------------------------------------------------------------------------
     1. Interactive Copy Email & Privacy Modal
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-chip-text");
  const copyIcon = document.getElementById("copy-icon");
  const checkIcon = document.getElementById("check-icon");
  const emailLink = document.getElementById("email-link");

  let copyTimer = null;

  async function copyEmailToClipboard() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const temp = document.createElement("textarea");
        temp.value = EMAIL;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showCopiedState();
    } catch {
      // Fallback: let mailto handle if clipboard is blocked
    }
  }

  function showCopiedState() {
    if (!copyBtn || !copyText || !copyIcon || !checkIcon) return;
    copyBtn.classList.add("is-copied");
    copyText.textContent = "Copied!";
    copyIcon.classList.add("hidden");
    checkIcon.classList.remove("hidden");

    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.classList.remove("is-copied");
      copyText.textContent = "Copy Email";
      copyIcon.classList.remove("hidden");
      checkIcon.classList.add("hidden");
    }, 2000);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", copyEmailToClipboard);
  }

  if (emailLink) {
    emailLink.addEventListener("click", () => {
      copyEmailToClipboard();
    });
  }

  const privacyTrigger = document.getElementById("privacy-trigger");
  const privacyModal = document.getElementById("privacy-modal");
  const privacyClose = document.getElementById("privacy-close");

  function openPrivacyModal() {
    if (privacyModal) privacyModal.hidden = false;
  }

  function closePrivacyModal() {
    if (privacyModal) privacyModal.hidden = true;
  }

  if (privacyTrigger) {
    privacyTrigger.addEventListener("click", openPrivacyModal);
  }
  if (privacyClose) {
    privacyClose.addEventListener("click", closePrivacyModal);
  }
  if (privacyModal) {
    privacyModal.addEventListener("click", (e) => {
      if (e.target === privacyModal) closePrivacyModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePrivacyModal();
  });

  /* ------------------------------------------------------------------------
     2. Luminous Particle Wave Ribbons & Corner Constellations (HTML5 Canvas)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;

  // Color palette: cool silver-white, soft ice-blue, subtle champagne dust
  const PALETTE = [
    { r: 232, g: 238, b: 245 }, // silver-white
    { r: 165, g: 204, b: 238 }, // soft ice-blue
    { r: 196, g: 222, b: 246 }, // pale ice-blue
    { r: 230, g: 207, b: 168 }, // subtle champagne dust
    { r: 214, g: 185, b: 140 }, // warm champagne gold
  ];

  // Ribbon particles
  const RIBBON_COUNT = 2600;
  const AMBIENT_STAR_COUNT = 180;
  const ribbonParticles = [];
  const ambientStars = [];

  // Normalized corner constellations matching the editorial reference
  const CONSTELLATIONS = [
    // Top-left: 4-node Y-branch
    {
      nodes: [
        [0.10, 0.19],
        [0.15, 0.16],
        [0.17, 0.12],
        [0.18, 0.24],
      ],
      edges: [
        [0, 1],
        [1, 2],
        [1, 3],
      ],
    },
    // Top-right: 4-node kite/diamond with cross diagonals
    {
      nodes: [
        [0.85, 0.08],
        [0.91, 0.13],
        [0.88, 0.24],
        [0.82, 0.20],
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [0, 2],
        [1, 3],
      ],
    },
    // Bottom-left: 4-node bent quad
    {
      nodes: [
        [0.11, 0.77],
        [0.15, 0.74],
        [0.18, 0.79],
        [0.17, 0.85],
        [0.11, 0.84],
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
      ],
    },
    // Bottom-right: 4-node Y-branch
    {
      nodes: [
        [0.84, 0.73],
        [0.87, 0.77],
        [0.91, 0.76],
        [0.86, 0.85],
      ],
      edges: [
        [0, 1],
        [1, 2],
        [1, 3],
      ],
    },
  ];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function pickColor() {
    const roll = Math.random();
    if (roll < 0.44) return PALETTE[0]; // silver-white
    if (roll < 0.72) return PALETTE[1]; // ice-blue
    if (roll < 0.86) return PALETTE[2]; // pale ice-blue
    if (roll < 0.96) return PALETTE[3]; // champagne dust
    return PALETTE[4];
  }

  function initParticles() {
    ribbonParticles.length = 0;
    ambientStars.length = 0;

    for (let i = 0; i < RIBBON_COUNT; i++) {
      // Distribute along t in [-0.08, 1.08]
      const t = rand(-0.08, 1.08);
      // 2 intertwined primary ribbons + 1 wider gossamer veil
      const strand = i % 3;
      const spread = strand === 2 ? rand(-1, 1) * rand(0.4, 1.4) : rand(-1, 1);
      // Gaussian-like concentration near ribbon core
      const coreBias = Math.pow(Math.abs(spread), 1.65) * Math.sign(spread);

      ribbonParticles.push({
        t,
        strand,
        offset: coreBias,
        phase: rand(0, Math.PI * 2),
        speed: rand(0.00018, 0.00045),
        size: rand(0.45, 1.65) * (Math.random() < 0.08 ? 1.85 : 1),
        alpha: rand(0.16, 0.88),
        color: pickColor(),
        twinkleFreq: rand(0.8, 2.4),
      });
    }

    for (let i = 0; i < AMBIENT_STAR_COUNT; i++) {
      ambientStars.push({
        x: Math.random(),
        y: Math.random(),
        size: rand(0.5, 1.9),
        alpha: rand(0.12, 0.65),
        phase: rand(0, Math.PI * 2),
        color: pickColor(),
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /**
   * Computes the diagonal S-curve ribbon spine at normalized progress t in [0, 1]
   * sweeping from bottom-left to top-right.
   */
  function getRibbonPoint(t, strand, time) {
    const x = t * width;
    // Diagonal baseline from ~0.82h on the left to ~0.26h on the right
    const baseY = height * (0.83 - 0.56 * t);

    // Dual braided harmonic waves
    const waveA =
      Math.sin(t * Math.PI * 2.55 - time * 0.28) * (height * 0.13) +
      Math.cos(t * Math.PI * 1.4 + 0.6) * (height * 0.045);

    const waveB =
      Math.sin(t * Math.PI * 2.25 + 1.15 - time * 0.22) * (height * 0.115) -
      Math.sin(t * Math.PI * 3.1) * (height * 0.03);

    if (strand === 0) {
      return { x, y: baseY + waveA };
    }
    if (strand === 1) {
      return { x, y: baseY + waveB };
    }
    // Gossamer veil between the two strands
    return { x, y: baseY + (waveA + waveB) * 0.5 };
  }

  function drawConstellations(time) {
    ctx.save();
    for (const group of CONSTELLATIONS) {
      // Faint connecting lines
      ctx.strokeStyle = "rgba(215, 228, 244, 0.11)";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (const [a, b] of group.edges) {
        const na = group.nodes[a];
        const nb = group.nodes[b];
        ctx.moveTo(na[0] * width, na[1] * height);
        ctx.lineTo(nb[0] * width, nb[1] * height);
      }
      ctx.stroke();

      // Glowing star vertices
      for (let i = 0; i < group.nodes.length; i++) {
        const [nx, ny] = group.nodes[i];
        const px = nx * width;
        const py = ny * height;
        const pulse = 0.72 + 0.28 * Math.sin(time * 0.9 + i * 1.3);

        // Soft halo
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 7);
        grad.addColorStop(0, `rgba(235, 243, 255, ${0.42 * pulse})`);
        grad.addColorStop(1, "rgba(235, 243, 255, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core dot
        ctx.fillStyle = `rgba(255, 255, 255, ${0.78 * pulse})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function render(now) {
    const time = prefersReducedMotion ? 0 : now * 0.001;

    ctx.clearRect(0, 0, width, height);

    // Draw corner constellations first
    drawConstellations(time);

    // Additive blending for luminous dust particles
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Ambient background bokeh stars
    for (const star of ambientStars) {
      const twinkle = 0.55 + 0.45 * Math.sin(time * 1.1 + star.phase);
      const a = star.alpha * twinkle;
      const sx = star.x * width;
      const sy = star.y * height;

      ctx.fillStyle = `rgba(${star.color.r}, ${star.color.g}, ${star.color.b}, ${a})`;
      ctx.beginPath();
      ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Flowing diagonal particle wave ribbons
    const ribbonThickness = Math.min(width, height) * 0.085;

    for (const p of ribbonParticles) {
      if (!prefersReducedMotion) {
        p.t += p.speed;
        if (p.t > 1.08) p.t = -0.08;
      }

      const spine = getRibbonPoint(p.t, p.strand, time);
      const spreadScale = p.strand === 2 ? ribbonThickness * 1.45 : ribbonThickness;
      const px = spine.x + Math.sin(p.phase + time * 0.4) * 6;
      const py = spine.y + p.offset * spreadScale + Math.cos(p.phase + time * 0.35) * 4;

      // Slightly dim particles directly behind the center hero text for crisp readability
      const dxCenter = (px - width * 0.5) / (width * 0.32);
      const dyCenter = (py - height * 0.47) / (height * 0.16);
      const centerDistSq = dxCenter * dxCenter + dyCenter * dyCenter;
      const centerDim = centerDistSq < 1 ? 0.38 + 0.62 * centerDistSq : 1;

      const twinkle = 0.68 + 0.32 * Math.sin(time * p.twinkleFreq + p.phase);
      const alpha = p.alpha * twinkle * centerDim;

      ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    if (!prefersReducedMotion) {
      requestAnimationFrame(render);
    }
  }

  resize();
  initParticles();
  window.addEventListener("resize", resize);
  requestAnimationFrame(render);
})();
