import { useEffect, useRef } from 'react';

function drawDitherCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  level: number,
  color: string
) {
  if (level <= 0) return;
  ctx.fillStyle = color;

  if (level >= 4) {
    ctx.fillRect(x, y, size, size);
    return;
  }

  const step = level === 3 ? 2 : level === 2 ? 3 : 4;
  const dot = level === 3 ? 2 : 1.5;
  for (let py = 0; py < size; py += step) {
    const rowOffset = ((py / step) | 0) % 2 === 1 ? step / 2 : 0;
    for (let px = rowOffset; px < size; px += step) {
      ctx.fillRect(x + px, y + py, dot, dot);
    }
  }
}

export function TerracottaDitherFrame({ color = '#E35336' }: { color?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorRef = useRef(color);
  colorRef.current = color;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let mouseX = -9999;
    let mouseY = -9999;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let lastDraw = 0;
    const render = (now: number) => {
      if (!prefersReduced && now - lastDraw < 140) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastDraw = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const isCompact = w < 640;
      const isPortrait = h > w;
      const cell = isCompact ? 16 : 24;

      ctx.clearRect(0, 0, w, h);

      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const t = prefersReduced ? 0 : now * 0.0012;

      const rx = isCompact || isPortrait ? w * 0.66 : w * 0.48;
      const ry = isCompact || isPortrait ? h * 0.48 : h * 0.45;
      const cyCenter = h * 0.48;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cell;
          const cy = (r + 0.5) * cell;

          if (cy < h * 0.13 && cx > w * 0.28 && cx < w * 0.72) {
            continue;
          }
          if ((isCompact || isPortrait) && cy > h * 0.10 && cy < h * 0.56) {
            continue;
          }
          if ((isCompact || isPortrait) && cy >= h * 0.56 && cx > w * 0.14 && cx < w * 0.86) {
            continue;
          }
          if (!isCompact && !isPortrait && cy > h * 0.14 && cy < h * 0.62 && cx > w * 0.22 && cx < w * 0.78) {
            continue;
          }

          const nx = (cx - w * 0.5) / rx;
          const ny = (cy - cyCenter) / ry;
          const dist = Math.sqrt(nx * nx + ny * ny);

          const wave =
            Math.sin(c * 0.55 + t) * 0.12 +
            Math.cos(r * 0.62 - t * 0.85) * 0.12 +
            Math.sin((c + r) * 0.38 + t * 0.5) * 0.08;

          const dx = cx - mouseX;
          const dy = cy - mouseY;
          const md = Math.sqrt(dx * dx + dy * dy);
          const pointerBoost = md < 160 ? (1 - md / 160) * 0.25 : 0;

          const thresholdShift = isCompact ? 0.06 : 0;
          const score = dist + wave + pointerBoost - thresholdShift;

          let level = 0;
          if (score > 1.24) level = 4;
          else if (score > 1.1) level = 3;
          else if (score > 0.96) level = 2;
          else if (score > 0.83) level = 1;

          if (level > 0) {
            drawDitherCell(ctx, c * cell, r * cell, cell, level, colorRef.current);
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="dither-frame" aria-hidden="true" />;
}
