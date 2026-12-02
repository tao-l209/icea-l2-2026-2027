
(() => {
  'use strict';

  const particles = [];
  let previous = null;
  let lastTime = performance.now();

  const random = (min, max) => Math.random() * (max - min) + min;

  // Crée un canvas indépendant pour que le moteur ne puisse pas effacer la fumée.
  const game = document.getElementById('game');
  const mainCanvas = document.getElementById('c');
  const ui = document.getElementById('ui');

  if (!game || !mainCanvas || !ui) {
    console.error('[Fumée] Canvas du jeu introuvable.');
    return;
  }

  const smokeCanvas = document.createElement('canvas');
  smokeCanvas.width = mainCanvas.width;
  smokeCanvas.height = mainCanvas.height;

  Object.assign(smokeCanvas.style, {
    position: 'absolute',
    left: '0',
    top: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '1'
  });

  game.insertBefore(smokeCanvas, ui);

  const ctx = smokeCanvas.getContext('2d');

  function emit(x, y, dx, dy) {
    const speed = Math.hypot(dx, dy);

    if (speed < 0.1) return;

    // Direction opposée au déplacement du joueur.
    const backX = -dx / speed;
    const backY = -dy / speed;

    const count = Math.min(5, Math.max(2, Math.ceil(speed / 2)));

    for (let i = 0; i < count; i++) {
      const spread = random(-0.65, 0.65);
      const angle = Math.atan2(backY, backX) + spread;

      const velocity = random(13, 30);

      particles.push({
        x: x + random(-2, 2),
        y: y + random(-2, 2),
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        radius: random(2, 4),
        life: random(0.45, 0.85),
        maxLife: 0.85,
        growth: random(5, 10)
      });
    }
  }

  function draw(dt) {
    ctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.radius += p.growth * dt;
      p.life -= dt;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      const alpha = (p.life / p.maxLife) * 0.28;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#aaa0c5';
      ctx.shadowColor = '#b7a9df';
      ctx.shadowBlur = 9;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const engine = window.vm;
    const scene = engine && engine.current;
    const player = scene && scene.player;
    const renderer = engine && engine.renderer;

    if (!player || !renderer) {
      previous = null;
      particles.length = 0;
      ctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
      requestAnimationFrame(loop);
      return;
    }

    // Position actuelle du joueur dans le monde.
    const worldX = player.x;
    const worldY = player.y;

    const screen = renderer.project(
      player.x,
      player.y,
      player.z || 0
    );

    if (previous) {
      const dx = worldX - previous.x;
      const dy = worldY - previous.y;

      const distance = Math.hypot(dx, dy);

      if (distance > 0.01) {
        // Convertit le déplacement du monde en direction écran.
        const ahead = renderer.project(
          player.x + dx,
          player.y + dy,
          player.z || 0
        );

        const screenDX = ahead.x - screen.x;
        const screenDY = ahead.y - screen.y;

        emit(screen.x, screen.y + 5, screenDX, screenDY);
      }
    }

    previous = {
      x: worldX,
      y: worldY
    };

    draw(dt);

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  console.log('[Fumée] Effet de fumée activé.');
})();
