/* =========================================================
   particles.js
   Draws a gently drifting "loom grid" in the hero canvas —
   nodes connected like warp/weft threads, colored indigo
   and saffron. Ties the textile motif to a circuit-like feel.
   ========================================================= */

(function () {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height, nodes;
  const SAFFRON = "232,163,61";
  const OFFWHITE = "250,247,240";

  function resize() {
    width = canvas.width = canvas.offsetWidth * devicePixelRatio;
    height = canvas.height = canvas.offsetHeight * devicePixelRatio;
  }

  function buildGrid() {
    nodes = [];
    const cols = 12;
    const rows = 7;
    const spacingX = width / cols;
    const spacingY = height / rows;
    for (let y = 0; y <= rows; y++) {
      for (let x = 0; x <= cols; x++) {
        nodes.push({
          baseX: x * spacingX,
          baseY: y * spacingY,
          x: x * spacingX,
          y: y * spacingY,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.5,
          amp: 6 + Math.random() * 10,
          col: x,
          row: y
        });
      }
    }
  }

  function nodeAt(col, row, cols) {
    return nodes.find((n) => n.col === col && n.row === row);
  }

  let t = 0;
  function draw() {
    t += 0.01;
    ctx.clearRect(0, 0, width, height);

    // drift nodes like threads gently swaying
    nodes.forEach((n) => {
      n.x = n.baseX + Math.sin(t * n.speed + n.phase) * n.amp;
      n.y = n.baseY + Math.cos(t * n.speed + n.phase) * n.amp * 0.6;
    });

    const cols = 12;
    // weft lines (horizontal-ish threads)
    for (let row = 0; row <= 7; row++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${OFFWHITE},0.08)`;
      ctx.lineWidth = 1 * devicePixelRatio;
      for (let col = 0; col <= cols; col++) {
        const n = nodeAt(col, row, cols);
        if (!n) continue;
        col === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y);
      }
      ctx.stroke();
    }
    // warp lines (vertical-ish threads)
    for (let col = 0; col <= cols; col++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${SAFFRON},0.10)`;
      ctx.lineWidth = 1 * devicePixelRatio;
      for (let row = 0; row <= 7; row++) {
        const n = nodeAt(col, row, cols);
        if (!n) continue;
        row === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y);
      }
      ctx.stroke();
    }
    // node dots at intersections
    nodes.forEach((n, i) => {
      ctx.beginPath();
      ctx.fillStyle = i % 5 === 0 ? `rgba(${SAFFRON},0.5)` : `rgba(${OFFWHITE},0.35)`;
      ctx.arc(n.x, n.y, 1.6 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  function init() {
    resize();
    buildGrid();
  }

  window.addEventListener("resize", init);
  init();

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    requestAnimationFrame(draw);
  } else {
    draw(); // draw a single static frame
  }
})();
