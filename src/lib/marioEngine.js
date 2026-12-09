/* Motor del nivel bonus estilo Mario.
   Es JavaScript puro sobre <canvas>: React solo lo crea/destruye y recibe callbacks para el HUD. */
import { playSound } from './audio';
import { josephSprites, spriteScaleAdjust } from './photos';

const WORLD_WIDTH = 2800;
const GRAVITY = 1850;
const JUMP_VEL = -740;
const SPEED = 360;
const START_TIME = 24.0;
const START_LIVES = 3;

const DEFAULT_PALETTE = { skin: '#d6a17c', hair: '#181818', shirt: '#ea580c', pants: '#1e293b' };

/* ---------- Dibujo de personajes ---------- */
function drawStudentSprite(ctx, x, y, w, h, palette, photoImg, time, isMoving, isGrounded, facing, isEnemy = false) {
  ctx.save();

  const stride = isMoving && isGrounded ? Math.sin(time * 15) : 0;
  const bounce = isMoving && isGrounded ? Math.abs(Math.cos(time * 15)) * -4 : !isGrounded ? -3 : 0;

  ctx.translate(x + w / 2, y + h + bounce);
  ctx.scale(facing, 1);

  const legSwing = isGrounded ? stride * 10 : 7;
  ctx.fillStyle = palette.pants || '#1e293b';
  ctx.fillRect(-16 + legSwing, -24, 12, 22);
  ctx.fillRect(4 - legSwing, -24, 12, 22);

  ctx.fillStyle = isEnemy ? '#ef4444' : '#f8fafc';
  ctx.fillRect(-19 + legSwing, -8, 16, 8);
  ctx.fillRect(3 - legSwing, -8, 16, 8);

  ctx.fillStyle = palette.shirt || '#2563eb';
  ctx.beginPath();
  ctx.roundRect(-21, -52, 42, 30, 8);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#0f172a';
  ctx.stroke();

  const headRadius = 22;
  const headY = -72;

  if (photoImg) {
    ctx.drawImage(photoImg, -headRadius, headY - headRadius, headRadius * 2, headRadius * 2);
  } else {
    ctx.fillStyle = palette.skin || '#d6a17c';
    ctx.fillRect(-headRadius, headY - headRadius, headRadius * 2, headRadius * 2);
    ctx.fillStyle = palette.hair || '#181818';
    ctx.beginPath();
    ctx.arc(0, headY - 8, headRadius, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(4, headY - 3, 5, 5);
  }

  ctx.restore();
}

export class MarioEngine {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ runner: {palette:object}, runnerImg: any,
   *           onTime:(t:number)=>void, onStamps:(n:number)=>void,
   *           onLives:(n:number)=>void,
   *           onFinish:(r:{reason:string, collected:number, lives:number})=>void }} opts
   */
  constructor(canvas, opts) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.opts = opts;

    this.active = false;
    this.rafId = null;
    this.intervalId = null;

    this.timeLeft = START_TIME;
    this.collected = 0;
    this.lives = START_LIVES;
    this.animClock = 0;
    this.groundY = 520;
    this.cameraX = 0;

    this.keys = { left: false, right: false, jump: false };
    this.player = { x: 110, y: 300, w: 68, h: 108, vx: 0, vy: 0, grounded: false, facing: 1, invulnTimer: 0 };

    this.platforms = [];
    this.blocks = [];
    this.coins = [];
    this.enemies = [];
    this.goal = null;
    this.popups = [];

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);
    this._onResize = this._onResize.bind(this);
  }

  /* ---------- Ciclo de vida ---------- */
  start() {
    this.resize();

    const p = this.player;
    p.x = 110;
    p.y = this.groundY - p.h;
    p.vx = 0;
    p.vy = 0;
    p.grounded = true;
    p.facing = 1;
    p.invulnTimer = 0;
    this.cameraX = 0;
    this.keys.left = this.keys.right = this.keys.jump = false;

    this.timeLeft = START_TIME;
    this.collected = 0;
    this.lives = START_LIVES;
    this.animClock = 0;
    this.active = true;

    this.opts.onTime(this.timeLeft);
    this.opts.onStamps(this.collected);
    this.opts.onLives(this.lives);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('resize', this._onResize);

    this.intervalId = setInterval(() => {
      if (!this.active) return;
      this.timeLeft = Math.max(0, this.timeLeft - 0.1);
      this.opts.onTime(this.timeLeft);
      if (this.timeLeft <= 0) this.finish('tiempo');
    }, 100);

    let lastTs = performance.now();
    const step = (now) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      this.update(dt);
      if (this.active) this.draw();
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  stop() {
    this.active = false;
    cancelAnimationFrame(this.rafId);
    clearInterval(this.intervalId);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('resize', this._onResize);
  }

  finish(reason = 'salir') {
    if (!this.active) return;
    this.stop();
    this.opts.onFinish({ reason, collected: this.collected, lives: this.lives });
  }

  /* ---------- Controles ---------- */
  setKey(name, pressed) {
    this.keys[name] = pressed;
  }

  _onKeyDown(e) {
    if (!this.active) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      this.keys.left = true;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      this.keys.right = true;
    } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      this.keys.jump = true;
    }
  }

  _onKeyUp(e) {
    if (!this.active) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      this.keys.left = false;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      this.keys.right = false;
    } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      this.keys.jump = false;
    }
  }

  _onResize() {
    if (this.active) this.resize();
  }

  /* ---------- Tamaño y nivel ---------- */
  resize() {
    const canvas = this.canvas;
    if (!canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(640, Math.floor(rect.width));
    canvas.height = Math.max(360, Math.floor(rect.height));

    const prevGround = this.groundY;
    this.groundY = Math.max(280, canvas.height - 84);
    const deltaGround = this.groundY - prevGround;

    const p = this.player;
    if (p.grounded) {
      p.y = this.groundY - p.h;
    } else if (deltaGround !== 0) {
      p.y = Math.min(this.groundY - p.h, p.y + deltaGround);
    }

    this.buildLevel();
  }

  buildLevel() {
    const g = this.groundY;
    this.platforms = [
      { x: 280, y: g - 95, w: 190, h: 22, type: 'bench' },
      { x: 700, y: g - 120, w: 210, h: 22, type: 'bench' },
      { x: 1120, y: g - 105, w: 185, h: 22, type: 'bench' },
      { x: 1350, y: g - 195, w: 195, h: 22, type: 'shelf' },
      { x: 1790, y: g - 115, w: 220, h: 22, type: 'bench' },
      { x: 2200, y: g - 150, w: 200, h: 22, type: 'shelf' },
    ];

    this.blocks = [
      { x: 335, y: g - 205, w: 42, h: 42, kind: 'question', used: false, bump: 0 },
      { x: 377, y: g - 205, w: 42, h: 42, kind: 'brick', used: false, bump: 0 },
      { x: 775, y: g - 230, w: 42, h: 42, kind: 'question', used: false, bump: 0 },
      { x: 1190, y: g - 215, w: 42, h: 42, kind: 'question', used: false, bump: 0 },
      { x: 1425, y: g - 305, w: 42, h: 42, kind: 'question', used: false, bump: 0 },
      { x: 1875, y: g - 225, w: 42, h: 42, kind: 'question', used: false, bump: 0 },
      { x: 2275, y: g - 260, w: 42, h: 42, kind: 'question', used: false, bump: 0 },
    ];

    this.coins = [
      [220, 38], [330, 135], [410, 135], [575, 38], [755, 160], [845, 160], [1010, 38],
      [1405, 235], [1490, 235], [1650, 38], [1895, 155], [2090, 38], [2295, 190], [2480, 38],
    ].map(([x, dy]) => ({ x, y: g - dy, r: 16, collected: false }));

    this.enemies = [
      { x: 480, y: g - 62, w: 54, h: 62, vx: -95, minX: 410, maxX: 660, alive: true, tag: 'EXCUSA', palette: { skin: '#c88e6b', hair: '#1c1c1c', shirt: '#dc2626' } },
      { x: 920, y: g - 62, w: 54, h: 62, vx: -115, minX: 830, maxX: 1090, alive: true, tag: 'MENTIRA', palette: { skin: '#d9a37e', hair: '#231f1e', shirt: '#b91c1c' } },
      { x: 1390, y: g - 195 - 62, w: 54, h: 62, vx: -80, minX: 1355, maxX: 1490, alive: true, tag: 'TINTA', palette: { skin: '#d29b76', hair: '#1f1d1b', shirt: '#991b1b' } },
      { x: 1620, y: g - 62, w: 54, h: 62, vx: -125, minX: 1540, maxX: 1760, alive: true, tag: 'TARDE', palette: { skin: '#dfb08c', hair: '#181818', shirt: '#dc2626' } },
      { x: 2040, y: g - 62, w: 54, h: 62, vx: -130, minX: 1960, maxX: 2180, alive: true, tag: 'HOJAS', palette: { skin: '#cfa07c', hair: '#211d1a', shirt: '#b91c1c' } },
    ];

    this.goal = { x: WORLD_WIDTH - 170, y: g - 128, w: 76, h: 128 };
    this.popups = [];
  }

  popup(x, y, text, color = '#fde047') {
    this.popups.push({ x, y, text, color, life: 0.9 });
  }

  addStamps(n) {
    this.collected += n;
    this.opts.onStamps(this.collected);
  }

  /* ---------- Física y reglas ---------- */
  update(dt) {
    const p = this.player;
    const keys = this.keys;
    this.animClock += dt;
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);

    if (keys.left && !keys.right) {
      p.vx = -SPEED;
      p.facing = -1;
    } else if (keys.right && !keys.left) {
      p.vx = SPEED;
      p.facing = 1;
    } else {
      p.vx *= Math.pow(0.0005, dt);
      if (Math.abs(p.vx) < 8) p.vx = 0;
    }

    if (keys.jump && p.grounded) {
      p.vy = JUMP_VEL;
      p.grounded = false;
      playSound('jump');
    }

    const prevBottom = p.y + p.h;
    const prevTop = p.y;

    p.vy += GRAVITY * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    if (p.x < 14) p.x = 14;
    if (p.x + p.w > WORLD_WIDTH - 14) p.x = WORLD_WIDTH - 14 - p.w;

    p.grounded = false;

    if (p.vy >= 0) {
      this.platforms.forEach((plat) => {
        const withinX = p.x + p.w - 10 > plat.x && p.x + 10 < plat.x + plat.w;
        const newBottom = p.y + p.h;
        if (withinX && prevBottom <= plat.y + 12 && newBottom >= plat.y) {
          p.y = plat.y - p.h;
          p.vy = 0;
          p.grounded = true;
        }
      });
    }

    this.blocks.forEach((blk) => {
      if (blk.bump > 0) blk.bump = Math.max(0, blk.bump - dt * 200);
      const blkTop = blk.y - blk.bump;
      const blkBottom = blkTop + blk.h;
      const overlapX = p.x + p.w - 8 > blk.x && p.x + 8 < blk.x + blk.w;

      if (overlapX && p.vy < 0 && prevTop >= blkBottom - 10 && p.y <= blkBottom) {
        p.y = blkBottom;
        p.vy = 75;
        blk.bump = 10;

        if (blk.kind === 'question' && !blk.used) {
          blk.used = true;
          this.addStamps(2);
          playSound('coin');
          this.popup(blk.x + blk.w / 2, blkTop - 12, '+2 SELLOS', '#fde047');
        } else if (blk.kind === 'brick' && !blk.used) {
          blk.used = true;
          this.addStamps(1);
          playSound('bump');
          this.popup(blk.x + blk.w / 2, blkTop - 12, '+1 SELLO', '#86efac');
        } else {
          playSound('bump');
        }
      } else if (p.vy >= 0) {
        const newBottom = p.y + p.h;
        if (overlapX && prevBottom <= blkTop + 12 && newBottom >= blkTop) {
          p.y = blkTop - p.h;
          p.vy = 0;
          p.grounded = true;
        }
      }
    });

    if (p.y + p.h >= this.groundY) {
      p.y = this.groundY - p.h;
      p.vy = 0;
      p.grounded = true;
    }

    const pxCenter = p.x + p.w / 2;
    const pyCenter = p.y + p.h / 2;
    this.coins.forEach((c) => {
      if (c.collected) return;
      if (Math.hypot(pxCenter - c.x, pyCenter - c.y) < c.r + 34) {
        c.collected = true;
        this.addStamps(1);
        playSound('coin');
        this.popup(c.x, c.y - 14, '+1', '#fde047');
      }
    });

    for (const en of this.enemies) {
      if (!en.alive) continue;
      en.x += en.vx * dt;
      if (en.x <= en.minX) {
        en.x = en.minX;
        en.vx = Math.abs(en.vx);
      } else if (en.x + en.w >= en.maxX) {
        en.x = en.maxX - en.w;
        en.vx = -Math.abs(en.vx);
      }

      const overlapX = p.x + p.w - 10 > en.x && p.x + 10 < en.x + en.w;
      const overlapY = p.y + p.h > en.y + 6 && p.y + 10 < en.y + en.h;

      if (overlapX && overlapY) {
        if (p.vy > 0 && prevBottom <= en.y + 24) {
          en.alive = false;
          p.vy = -510;
          this.addStamps(1);
          playSound('stomp');
          this.popup(en.x + en.w / 2, en.y - 10, '¡PISADA! +1', '#86efac');
        } else if (p.invulnTimer <= 0) {
          this.lives--;
          p.invulnTimer = 1.25;
          this.opts.onLives(Math.max(0, this.lives));
          playSound('error');
          this.popup(p.x + p.w / 2, p.y - 12, '¡GOLPE!', '#fca5a5');
          if (this.lives <= 0) {
            this.finish('sin_vidas');
            return;
          }
        }
      }
    }

    this.popups.forEach((pp) => {
      pp.y -= 42 * dt;
      pp.life -= dt;
    });
    this.popups = this.popups.filter((pp) => pp.life > 0);

    const targetCam = p.x - this.canvas.width * 0.32;
    this.cameraX = Math.max(0, Math.min(WORLD_WIDTH - this.canvas.width, targetCam));

    const goal = this.goal;
    if (p.x + p.w >= goal.x && p.x <= goal.x + goal.w && p.y + p.h >= goal.y) {
      this.addStamps(3);
      playSound('success');
      this.finish('meta');
    }
  }

  /* ---------- Dibujo ---------- */
  getActivePose(isMoving, isGrounded, time) {
    const s = josephSprites;
    if (!isGrounded && s.sa) return { img: s.sa, key: 'sa' };
    if (isMoving) {
      const stepFrame = Math.floor(time * 10) % 2;
      if (stepFrame === 0 && s.iz) return { img: s.iz, key: 'iz' };
      if (stepFrame === 1 && s.de) return { img: s.de, key: 'de' };
    }
    const fallback = s.quieto || s.iz || s.de || s.sa || this.opts.runnerImg;
    return { img: fallback, key: 'quieto' };
  }

  drawPlayer(ctx) {
    const p = this.player;
    const isMoving = Math.abs(p.vx) > 15;
    const pose = this.getActivePose(isMoving, p.grounded, this.animClock);

    if (pose.img) {
      const natW = pose.img.naturalWidth || pose.img.width || 100;
      const natH = pose.img.naturalHeight || pose.img.height || 100;
      const aspectRatio = natW / natH;

      const baseHeight = 108;
      const scaleFactor = spriteScaleAdjust[pose.key] || 1.0;
      const drawH = baseHeight;
      const drawW = baseHeight * aspectRatio * scaleFactor;

      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h);
      ctx.scale(p.facing, 1);
      ctx.drawImage(pose.img, -drawW / 2, -drawH, drawW, drawH);
      ctx.restore();
      return;
    }

    const palette = this.opts.runner?.spritePalette || DEFAULT_PALETTE;
    drawStudentSprite(ctx, p.x, p.y, p.w, p.h, palette, this.opts.runnerImg, this.animClock, isMoving, p.grounded, p.facing, false);
  }

  draw() {
    const canvas = this.canvas;
    const ctx = this.ctx;
    const g = this.groundY;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, g);
    skyGrad.addColorStop(0, '#0284c7');
    skyGrad.addColorStop(1, '#bae6fd');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvas.width, g);

    ctx.save();
    ctx.translate(-this.cameraX, 0);

    for (let cx = 180; cx < WORLD_WIDTH; cx += 460) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(cx, 85, 26, 0, Math.PI * 2);
      ctx.arc(cx + 30, 85, 32, 0, Math.PI * 2);
      ctx.arc(cx + 60, 85, 25, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, g, WORLD_WIDTH, canvas.height - g);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, g, WORLD_WIDTH, 14);

    for (let gx = 0; gx < WORLD_WIDTH; gx += 56) {
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.strokeRect(gx, g + 14, 56, 36);
    }

    this.platforms.forEach((plat) => {
      ctx.fillStyle = plat.type === 'shelf' ? '#92400e' : '#b45309';
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 8);
      ctx.fill();
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(plat.x + 5, plat.y, plat.w - 10, 5);
    });

    this.blocks.forEach((blk) => {
      const by = blk.y - blk.bump;
      if (blk.kind === 'question') {
        ctx.fillStyle = blk.used ? '#64748b' : '#f59e0b';
        ctx.fillRect(blk.x, by, blk.w, blk.h);
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 3;
        ctx.strokeRect(blk.x, by, blk.w, blk.h);

        ctx.fillStyle = blk.used ? '#cbd5e1' : '#ffffff';
        ctx.font = 'bold 22px "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(blk.used ? '•' : '?', blk.x + blk.w / 2, by + blk.h / 2 + 1);
      } else {
        ctx.fillStyle = blk.used ? '#78716c' : '#c2410c';
        ctx.fillRect(blk.x, by, blk.w, blk.h);
        ctx.strokeStyle = '#431407';
        ctx.lineWidth = 3;
        ctx.strokeRect(blk.x, by, blk.w, blk.h);
      }
    });

    this.coins.forEach((c) => {
      if (c.collected) return;
      const bob = Math.sin(this.animClock * 6 + c.x * 0.02) * 5;
      ctx.save();
      ctx.translate(c.x, c.y + bob);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, 0, c.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#92400e';
      ctx.stroke();
      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 14px "Courier Prime", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', 0, 1);
      ctx.restore();
    });

    this.enemies.forEach((en) => {
      if (!en.alive) return;
      const dir = en.vx >= 0 ? 1 : -1;
      drawStudentSprite(ctx, en.x, en.y, en.w, en.h, en.palette, null, this.animClock, true, true, dir, true);

      ctx.fillStyle = '#fee2e2';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(en.tag, en.x + en.w / 2, en.y - 8);
    });

    const goal = this.goal;
    ctx.save();
    ctx.fillStyle = '#6b1d2f';
    ctx.fillRect(goal.x, goal.y + 42, goal.w, goal.h - 42);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.strokeRect(goal.x, goal.y + 42, goal.w, goal.h - 42);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(goal.x + 10, goal.y - 34, 6, goal.h + 34);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(goal.x + 16, goal.y - 32);
    ctx.lineTo(goal.x + 68, goal.y - 16);
    ctx.lineTo(goal.x + 16, goal.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('META 58', goal.x + goal.w / 2, goal.y + 72);
    ctx.restore();

    if (this.player.invulnTimer <= 0 || Math.floor(this.animClock * 16) % 2 === 0) {
      this.drawPlayer(ctx);
    }

    this.popups.forEach((pp) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pp.life / 0.9);
      ctx.fillStyle = pp.color;
      ctx.font = 'bold 16px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pp.text, pp.x, pp.y);
      ctx.restore();
    });

    ctx.restore();
  }
}
