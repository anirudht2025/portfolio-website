import { useEffect, useRef } from 'react';

const CELL_SIZE = 10;
const PIXEL_GAP = 2;

function hash2d(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export default function PixelGridBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let animationId = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const hoverEnergy = new Map();
    const ambientPixels = [];

    const rebuildAmbient = () => {
      ambientPixels.length = 0;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          if (hash2d(c, r) > 0.992) {
            ambientPixels.push({ c, r });
          }
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL_SIZE);
      rows = Math.ceil(height / CELL_SIZE);
      rebuildAmbient();
    };

    const handleMouseMove = (e) => {
      const centerCol = Math.floor(e.clientX / CELL_SIZE);
      const centerRow = Math.floor(e.clientY / CELL_SIZE);
      const radius = 5;

      for (let dc = -radius; dc <= radius; dc++) {
        for (let dr = -radius; dr <= radius; dr++) {
          const dist = Math.hypot(dc, dr);
          if (dist <= radius) {
            const c = centerCol + dc;
            const r = centerRow + dr;
            if (c >= 0 && c < cols && r >= 0 && r < rows) {
              const strength = Math.pow(1 - dist / radius, 1.5);
              const key = `${c},${r}`;
              const prev = hoverEnergy.get(key) || 0;
              if (strength > prev) {
                hoverEnergy.set(key, strength);
              }
            }
          }
        }
      }
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    resize();

    const pixelSize = CELL_SIZE - PIXEL_GAP;

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Sparse ambient twinkling pixels
      for (let i = 0; i < ambientPixels.length; i++) {
        const { c, r } = ambientPixels[i];
        const twinkle = 0.04 + 0.04 * Math.sin(now * 0.002 + c * 3 + r);
        ctx.fillStyle = isDark
          ? `rgba(237, 237, 237, ${twinkle})`
          : `rgba(23, 23, 23, ${twinkle})`;
        ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, pixelSize, pixelSize);
      }

      // Active hover trail pixels
      for (const [key, val] of hoverEnergy.entries()) {
        const next = val * 0.92;
        if (next < 0.02) {
          hoverEnergy.delete(key);
          continue;
        }
        hoverEnergy.set(key, next);

        const [cStr, rStr] = key.split(',');
        const x = Number(cStr) * CELL_SIZE;
        const y = Number(rStr) * CELL_SIZE;

        ctx.fillStyle =
          next > 0.5
            ? `rgba(16, 185, 129, ${next * (isDark ? 0.28 : 0.22)})`
            : isDark
              ? `rgba(237, 237, 237, ${next * 0.14})`
              : `rgba(23, 23, 23, ${next * 0.12})`;
        ctx.fillRect(x, y, pixelSize, pixelSize);
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0"
    />
  );
}
