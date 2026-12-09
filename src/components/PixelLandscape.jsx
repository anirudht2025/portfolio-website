import { useEffect, useRef } from 'react';

const CELL_SIZE = 10;
const PIXEL_GAP = 2;

// Pixel-art cloud templates (1 = solid pixel)
const CLOUD_PATTERNS = [
  [
    '0001111000',
    '0011111100',
    '0111111110',
    '1111111111',
    '0111111110',
  ],
  [
    '0011110000',
    '0111111100',
    '1111111111',
    '0111111110',
  ],
  [
    '000111000',
    '001111100',
    '011111110',
    '111111111',
  ],
];

// Deterministic pseudo-random helper for stable stars & mountain ridges
function hash2d(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

// Compute mountain height (in grid rows from bottom) at column col
function getRidgeHeight(col, totalRows, offset, freq, amp) {
  const wave1 = Math.sin((col + offset) * freq) * amp;
  const wave2 = Math.sin((col + offset) * freq * 2.3 + 1.4) * (amp * 0.45);
  const jagged = Math.abs(((col + offset) % 14) - 7) * 0.35;
  return Math.max(2, Math.floor(totalRows * 0.16 + wave1 + wave2 + jagged));
}

export default function PixelLandscape({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef?.current || canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let animationId = 0;
    let isDark = document.documentElement.classList.contains('dark');

    // Trail map stores hover energy [0..1] per cell key "c,r"
    const hoverEnergy = new Map();
    const pointer = { x: -9999, y: -9999, active: false };

    const clouds = [
      { x: 0.12, y: 0.14, speed: 0.008, pattern: CLOUD_PATTERNS[0] },
      { x: 0.46, y: 0.22, speed: 0.0055, pattern: CLOUD_PATTERNS[1] },
      { x: 0.78, y: 0.12, speed: 0.007, pattern: CLOUD_PATTERNS[2] },
    ];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL_SIZE);
      rows = Math.ceil(height / CELL_SIZE);
    };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;

      // Inject hover energy into nearby grid cells
      const centerCol = Math.floor(pointer.x / CELL_SIZE);
      const centerRow = Math.floor(pointer.y / CELL_SIZE);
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

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Drift clouds smoothly
      for (const cloud of clouds) {
        cloud.x += cloud.speed * dt;
        if (cloud.x > 1.15) cloud.x = -0.2;
      }

      // Build quick lookup for cloud cells
      const cloudCells = new Set();
      for (const cloud of clouds) {
        const startCol = Math.floor(cloud.x * cols);
        const startRow = Math.floor(cloud.y * rows);
        cloud.pattern.forEach((rowStr, rIdx) => {
          for (let cIdx = 0; cIdx < rowStr.length; cIdx++) {
            if (rowStr[cIdx] === '1') {
              const cc = startCol + cIdx;
              const rr = startRow + rIdx;
              if (cc >= 0 && cc < cols && rr >= 0 && rr < rows) {
                cloudCells.add(`${cc},${rr}`);
              }
            }
          }
        });
      }

      // Decay hover trail energy
      for (const [key, val] of hoverEnergy.entries()) {
        const next = val * 0.92;
        if (next < 0.02) {
          hoverEnergy.delete(key);
        } else {
          hoverEnergy.set(key, next);
        }
      }

      const pixelSize = CELL_SIZE - PIXEL_GAP;

      for (let c = 0; c < cols; c++) {
        const backPeak = getRidgeHeight(c, rows, 11, 0.09, rows * 0.14);
        const frontPeak = getRidgeHeight(c, rows, 47, 0.13, rows * 0.1);
        const backStartRow = rows - backPeak;
        const frontStartRow = rows - frontPeak;

        for (let r = 0; r < rows; r++) {
          const key = `${c},${r}`;
          const energy = hoverEnergy.get(key) || 0;
          const isFrontMountain = r >= frontStartRow;
          const isBackMountain = !isFrontMountain && r >= backStartRow;
          const isCloud = cloudCells.has(key);
          const isStar = !isFrontMountain && !isBackMountain && !isCloud && r < rows * 0.55 && hash2d(c, r) > 0.988;

          if (!isFrontMountain && !isBackMountain && !isCloud && !isStar && energy === 0) {
            continue;
          }

          const x = c * CELL_SIZE;
          const y = r * CELL_SIZE;

          if (energy > 0.02) {
            // Interactive hover illumination
            if (isFrontMountain || isBackMountain || isCloud) {
              ctx.fillStyle =
                energy > 0.45
                  ? `rgba(16, 185, 129, ${Math.min(0.95, 0.35 + energy * 0.6)})`
                  : isDark
                    ? `rgba(237, 237, 237, ${0.18 + energy * 0.55})`
                    : `rgba(23, 23, 23, ${0.18 + energy * 0.45})`;
            } else {
              // Subtle sky pixel grid trail
              ctx.fillStyle = `rgba(16, 185, 129, ${energy * (isDark ? 0.28 : 0.22)})`;
            }
            ctx.fillRect(x, y, pixelSize, pixelSize);
            continue;
          }

          if (isFrontMountain) {
            const isRidgeCap = r === frontStartRow;
            ctx.fillStyle = isDark
              ? isRidgeCap
                ? 'rgba(237, 237, 237, 0.16)'
                : 'rgba(255, 255, 255, 0.07)'
              : isRidgeCap
                ? 'rgba(23, 23, 23, 0.16)'
                : 'rgba(23, 23, 23, 0.06)';
            ctx.fillRect(x, y, pixelSize, pixelSize);
          } else if (isBackMountain) {
            const isRidgeCap = r === backStartRow;
            ctx.fillStyle = isDark
              ? isRidgeCap
                ? 'rgba(237, 237, 237, 0.09)'
                : 'rgba(255, 255, 255, 0.035)'
              : isRidgeCap
                ? 'rgba(23, 23, 23, 0.09)'
                : 'rgba(23, 23, 23, 0.03)';
            ctx.fillRect(x, y, pixelSize, pixelSize);
          } else if (isCloud) {
            ctx.fillStyle = isDark
              ? 'rgba(237, 237, 237, 0.09)'
              : 'rgba(23, 23, 23, 0.08)';
            ctx.fillRect(x, y, pixelSize, pixelSize);
          } else if (isStar) {
            const twinkle = 0.06 + 0.06 * Math.sin(now * 0.002 + c * 3 + r);
            ctx.fillStyle = isDark
              ? `rgba(237, 237, 237, ${twinkle})`
              : `rgba(23, 23, 23, ${twinkle})`;
            ctx.fillRect(x, y, pixelSize, pixelSize);
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none"
    />
  );
}
