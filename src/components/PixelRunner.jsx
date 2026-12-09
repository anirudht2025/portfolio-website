import { useEffect, useRef, useState, useCallback } from 'react';

// Crisp pixel-art T-Rex (14x15 grid)
const DINO_HEAD_AND_BODY = [
  '.......111111.',
  '......11011111',
  '......11111111',
  '......11111...',
  '......1111111.',
  '1....11111....',
  '1...11111111..',
  '11.111111..1..',
  '111111111.....',
  '.11111111.....',
  '..111111......',
  '...1111.......',
];

const DINO_LEGS_A = [
  '...11..11.....',
  '...1...11.....',
  '...11.........',
];

const DINO_LEGS_B = [
  '...11..11.....',
  '...11...1.....',
  '........11....',
];

const DINO_LEGS_JUMP = [
  '...11..11.....',
  '...11..11.....',
  '..............',
];

// Flying Pterodactyl (16x10 grid, 2 wing-flap frames)
const PTERO_WING_UP = [
  '......11........',
  '.....1111.......',
  '....111111......',
  '..11111111......',
  '11111111111111..',
  '...1111111111111',
  '.......11111....',
  '........11......',
];

const PTERO_WING_DOWN = [
  '........11......',
  '.......1111.....',
  '..111111111111..',
  '1111111111111111',
  '.......111111...',
  '......11111.....',
  '.....1111.......',
  '....11..........',
];

function drawPixelSprite(ctx, pattern, x, y, pixelSize, mainColor, eyeColor) {
  for (let r = 0; r < pattern.length; r++) {
    const row = pattern[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === '.') continue;
      ctx.fillStyle = ch === '0' ? eyeColor : mainColor;
      ctx.fillRect(x + c * pixelSize, y + r * pixelSize, pixelSize, pixelSize);
    }
  }
}

function drawCactus(ctx, x, groundY, variant, mainColor, highlightColor) {
  const p = 3;
  if (variant === 'double') {
    // Tall cactus + side cactus
    ctx.fillStyle = mainColor;
    // Left tall stem
    ctx.fillRect(x + p * 2, groundY - p * 13, p * 2, p * 13);
    ctx.fillRect(x, groundY - p * 9, p * 2, p * 4);
    ctx.fillRect(x, groundY - p * 6, p * 3, p * 2);
    ctx.fillRect(x + p * 4, groundY - p * 10, p * 2, p * 4);
    ctx.fillRect(x + p * 3, groundY - p * 7, p * 3, p * 2);
    // Right smaller stem
    ctx.fillRect(x + p * 8, groundY - p * 10, p * 2, p * 10);
    ctx.fillRect(x + p * 6, groundY - p * 7, p * 2, p * 3);
    ctx.fillRect(x + p * 6, groundY - p * 5, p * 3, p);
    ctx.fillRect(x + p * 10, groundY - p * 8, p * 2, p * 3);
    ctx.fillRect(x + p * 9, groundY - p * 6, p * 3, p);
    // Cap highlight
    ctx.fillStyle = highlightColor;
    ctx.fillRect(x + p * 2, groundY - p * 13, p * 2, p);
    ctx.fillRect(x + p * 8, groundY - p * 10, p * 2, p);
  } else if (variant === 'tall') {
    ctx.fillStyle = mainColor;
    ctx.fillRect(x + p * 2, groundY - p * 14, p * 2, p * 14);
    ctx.fillRect(x, groundY - p * 10, p * 2, p * 4);
    ctx.fillRect(x, groundY - p * 7, p * 3, p * 2);
    ctx.fillRect(x + p * 4, groundY - p * 11, p * 2, p * 5);
    ctx.fillRect(x + p * 3, groundY - p * 7, p * 3, p * 2);
    ctx.fillStyle = highlightColor;
    ctx.fillRect(x + p * 2, groundY - p * 14, p * 2, p);
  } else {
    // Small single cactus
    ctx.fillStyle = mainColor;
    ctx.fillRect(x + p * 2, groundY - p * 10, p * 2, p * 10);
    ctx.fillRect(x, groundY - p * 7, p * 2, p * 3);
    ctx.fillRect(x, groundY - p * 5, p * 3, p);
    ctx.fillRect(x + p * 4, groundY - p * 8, p * 2, p * 3);
    ctx.fillRect(x + p * 3, groundY - p * 6, p * 3, p);
    ctx.fillStyle = highlightColor;
    ctx.fillRect(x + p * 2, groundY - p * 10, p * 2, p);
  }
}

export default function PixelRunner() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const gameRef = useRef({
    status: 'idle', // 'idle' | 'running' | 'gameover'
    score: 0,
    speed: 320,
    playerY: 0,
    playerVy: 0,
    obstacles: [],
    pebbles: [],
    spawnTimer: 0.85,
    hitType: '',
    animTick: 0,
  });

  const [uiState, setUiState] = useState({
    status: 'idle',
    score: 0,
    hitType: '',
  });
  const [bestScore, setBestScore] = useState(() => {
    const saved = Number(localStorage.getItem('pixel_runner_best') || 0);
    return Number.isFinite(saved) ? saved : 0;
  });

  const startOrJump = useCallback(() => {
    const g = gameRef.current;

    if (g.status === 'idle' || g.status === 'gameover') {
      g.status = 'running';
      g.score = 0;
      g.speed = 320;
      g.playerY = 0;
      g.playerVy = 0;
      g.obstacles = [];
      g.spawnTimer = 0.7;
      g.hitType = '';
      setUiState({ status: 'running', score: 0, hitType: '' });
      return;
    }

    if (g.status === 'running' && g.playerY === 0) {
      g.playerVy = 590;
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.code === 'Space' || e.code === 'ArrowUp') {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (inView) {
          e.preventDefault();
          startOrJump();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [startOrJump]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    const height = 260;
    let animationId = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const initPebbles = (w) => {
      const list = [];
      for (let i = 0; i < 28; i++) {
        list.push({
          x: Math.random() * w,
          yOffset: 6 + Math.random() * 14,
          len: 2 + Math.floor(Math.random() * 5),
        });
      }
      gameRef.current.pebbles = list;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (gameRef.current.pebbles.length === 0) {
        initPebbles(width);
      }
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

    let lastTime = performance.now();
    let scoreSyncTimer = 0;

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const g = gameRef.current;
      const groundY = height - 40;
      const p = 3;
      const dinoX = 56;
      const dinoW = 14 * p; // 42
      const dinoH = 15 * p; // 45

      if (g.status === 'running') {
        if (g.playerY > 0 || g.playerVy !== 0) {
          g.playerY += g.playerVy * dt;
          g.playerVy -= 1580 * dt;
          if (g.playerY <= 0) {
            g.playerY = 0;
            g.playerVy = 0;
          }
        }

        g.animTick += dt * 10;
        g.speed = Math.min(620, g.speed + dt * 10);
        g.score += dt * 16;

        // Scroll ground pebbles
        for (const peb of g.pebbles) {
          peb.x -= g.speed * dt;
          if (peb.x < -10) {
            peb.x = width + Math.random() * 40;
            peb.yOffset = 6 + Math.random() * 14;
          }
        }

        scoreSyncTimer += dt;
        if (scoreSyncTimer >= 0.08) {
          scoreSyncTimer = 0;
          setUiState((prev) => ({ ...prev, score: Math.floor(g.score) }));
        }

        // Spawn cactus or flying dinosaur
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          const canSpawnPtero = g.score > 90 && Math.random() < 0.32;

          if (canSpawnPtero) {
            // Flying pterodactyl at jumpable height
            const flyHeight = Math.random() < 0.55 ? 34 : 58;
            g.obstacles.push({
              kind: 'ptero',
              x: width + 24,
              yOffset: flyHeight,
              w: 16 * p,
              h: 8 * p,
              label: 'Flying Dino',
            });
          } else {
            const variants = ['small', 'tall', 'double'];
            const variant = variants[Math.floor(Math.random() * variants.length)];
            const w = variant === 'double' ? 12 * p : 6 * p;
            const h = variant === 'tall' ? 14 * p : variant === 'double' ? 13 * p : 10 * p;
            g.obstacles.push({
              kind: 'cactus',
              variant,
              x: width + 24,
              yOffset: 0,
              w,
              h,
              label: 'Cactus',
            });
          }

          const minGap = Math.max(0.62, 1.3 - (g.speed - 320) / 550);
          g.spawnTimer = minGap + Math.random() * 0.65;
        }

        // Move & collide
        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const obs = g.obstacles[i];
          obs.x -= g.speed * dt * (obs.kind === 'ptero' ? 1.08 : 1);

          // Forgiving hitbox
          const dLeft = dinoX + 8;
          const dRight = dinoX + dinoW - 10;
          const dBottom = groundY - g.playerY;
          const dTop = dBottom - dinoH + 8;

          const oLeft = obs.x + 4;
          const oRight = obs.x + obs.w - 4;
          const oBottom = groundY - obs.yOffset;
          const oTop = oBottom - obs.h + 4;

          if (dRight > oLeft && dLeft < oRight && dBottom > oTop && dTop < oBottom) {
            g.status = 'gameover';
            g.hitType = obs.label;
            const finalScore = Math.floor(g.score);
            setBestScore((prevBest) => {
              const nextBest = Math.max(prevBest, finalScore);
              localStorage.setItem('pixel_runner_best', String(nextBest));
              return nextBest;
            });
            setUiState({
              status: 'gameover',
              score: finalScore,
              hitType: obs.label,
            });
          }

          if (obs.x + obs.w < -60) {
            g.obstacles.splice(i, 1);
          }
        }
      }

      // Draw frame
      ctx.clearRect(0, 0, width, height);

      // Ground horizon line & pebbles
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, groundY, width, 2);

      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)';
      for (const peb of g.pebbles) {
        ctx.fillRect(peb.x, groundY + peb.yOffset, peb.len * 2, 2);
      }

      // Draw obstacles
      const cactusColor = '#10B981';
      const highlightColor = isDark ? '#EDEDED' : '#171717';
      const pteroColor = isDark ? '#EDEDED' : '#171717';
      const flapFrame = Math.floor(g.animTick * 0.7) % 2 === 0;

      for (const obs of g.obstacles) {
        if (obs.kind === 'ptero') {
          const pteroY = groundY - obs.yOffset - obs.h;
          drawPixelSprite(
            ctx,
            flapFrame ? PTERO_WING_UP : PTERO_WING_DOWN,
            obs.x,
            pteroY,
            p,
            pteroColor,
            '#10B981'
          );
        } else {
          drawCactus(ctx, obs.x, groundY, obs.variant, cactusColor, highlightColor);
        }
      }

      // Draw T-Rex Dino
      const dinoColor =
        g.status === 'gameover' ? '#F59E0B' : isDark ? '#EDEDED' : '#171717';
      const eyeColor = isDark ? '#0A0A0A' : '#FAFAFA';
      const dinoTopY = groundY - g.playerY - dinoH;

      drawPixelSprite(
        ctx,
        DINO_HEAD_AND_BODY,
        dinoX,
        dinoTopY,
        p,
        dinoColor,
        eyeColor
      );

      const legPattern =
        g.playerY > 2
          ? DINO_LEGS_JUMP
          : Math.floor(g.animTick) % 2 === 0
            ? DINO_LEGS_A
            : DINO_LEGS_B;

      drawPixelSprite(
        ctx,
        legPattern,
        dinoX,
        dinoTopY + DINO_HEAD_AND_BODY.length * p,
        p,
        dinoColor,
        eyeColor
      );

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="game"
      className="scroll-mt-8 py-16 sm:py-24 border-b border-[var(--border)] theme-transition"
    >
      <div className="w-full px-3 sm:px-5 lg:px-6">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2">
              Dino Runner
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              Press <kbd className="px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-xs font-mono">Space</kbd> or tap/click to jump over cactuses and flying dinosaurs.
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs">
            <div className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)]">
              <span className="text-[var(--text-secondary)] mr-2">SCORE</span>
              <span className="text-[var(--text-primary)] font-semibold">
                {String(uiState.score).padStart(4, '0')}
              </span>
            </div>
            <div className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)]">
              <span className="text-emerald-500 mr-2">BEST</span>
              <span className="text-[var(--text-primary)] font-semibold">
                {String(bestScore).padStart(4, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width Game Canvas Card */}
        <div
          ref={containerRef}
          onClick={startOrJump}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') startOrJump();
          }}
          aria-label="Dino Runner Mini Game"
          className="relative w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden cursor-pointer select-none hover:border-emerald-500/40 transition-colors"
        >
          <canvas ref={canvasRef} className="block w-full h-[260px]" />

          {/* Idle / Game Over Overlay */}
          {uiState.status !== 'running' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--canvas)]/60 backdrop-blur-[1px] px-4 text-center">
              {uiState.status === 'idle' ? (
                <>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">
                    Ready to run?
                  </p>
                  <p className="text-xs font-mono text-[var(--text-secondary)]">
                    Click anywhere or press Space to start
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">
                    Hit a {uiState.hitType}!
                  </p>
                  <p className="text-xs font-mono text-emerald-500 mb-3">
                    Score: {uiState.score} · Best: {bestScore}
                  </p>
                  <span className="btn-vercel-primary !py-1.5 !px-3.5 !text-xs">
                    Play Again (Space)
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
