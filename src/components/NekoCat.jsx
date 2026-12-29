import { useEffect, useRef } from "react";

const SPRITE_SIZE = 32;
const STOP_DISTANCE = 28;
const BASE_SPEED = 115; // px per second
const MAX_SPEED = 240; // px per second when far from cursor
const FRAME_MS = 135;
const IDLE_FRAME_MS = 220;

const SPRITE_NAMES = [
  "awake",
  "down1",
  "down2",
  "downleft1",
  "downleft2",
  "downright1",
  "downright2",
  "left1",
  "left2",
  "right1",
  "right2",
  "scratch1",
  "scratch2",
  "sleep1",
  "sleep2",
  "up1",
  "up2",
  "upleft1",
  "upleft2",
  "upright1",
  "upright2",
  "wash1",
  "yawn1",
  "yawn2",
];

const DIRECTION_MAP = [
  "right",
  "downright",
  "down",
  "downleft",
  "left",
  "upleft",
  "up",
  "upright",
];

const getDirectionSprite = (dx, dy) => {
  const angle = Math.atan2(dy, dx);
  const octant = Math.round((8 * angle) / (2 * Math.PI) + 8) % 8;
  return DIRECTION_MAP[octant];
};

export const NekoCat = () => {
  const imgRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const img = imgRef.current;
    if (!img) return;

    const state = {
      x: window.innerWidth - 56,
      y: window.innerHeight - 56,
      vx: 0,
      vy: 0,
      targetX: window.innerWidth - 56,
      targetY: window.innerHeight - 56,
      lastScrollY: window.scrollY,
      idleTicks: 0,
      frame: 0,
      awakeTicks: 0,
      sleeping: true,
      currentSprite: "sleep1",
      spriteElapsed: 0,
    };

    // Preload all sprites so direction/state switches never flicker
    SPRITE_NAMES.forEach((name) => {
      const preload = new Image();
      preload.src = `/neko/${name}.png`;
    });

    const setSprite = (name) => {
      if (state.currentSprite === name) return;
      state.currentSprite = name;
      img.src = `/neko/${name}.png`;
    };

    const updatePosition = () => {
      const tx = state.x - SPRITE_SIZE / 2;
      const ty = state.y - SPRITE_SIZE / 2;
      img.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    updatePosition();

    const handleMouseMove = (e) => {
      state.targetX = Math.min(
        window.innerWidth - 20,
        Math.max(20, e.clientX + 18)
      );
      state.targetY = Math.min(
        window.innerHeight - 20,
        Math.max(20, e.clientY + 18)
      );
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - state.lastScrollY;
      state.lastScrollY = currentScrollY;
      state.y = Math.max(
        -SPRITE_SIZE,
        Math.min(window.innerHeight + SPRITE_SIZE, state.y - deltaY)
      );
      updatePosition();
    };

    const handleResize = () => {
      state.targetX = Math.min(window.innerWidth - 20, state.targetX);
      state.targetY = Math.min(window.innerHeight - 20, state.targetY);
    };

    let rafId = 0;
    let lastTime = performance.now();

    const stepSpriteIdle = () => {
      state.frame = (state.frame + 1) % 2;
      state.idleTicks += 1;

      if (state.idleTicks < 6) {
        setSprite(state.idleTicks % 2 === 0 ? "wash1" : "awake");
      } else if (state.idleTicks < 14) {
        setSprite(`scratch${state.frame + 1}`);
      } else if (state.idleTicks < 20) {
        setSprite(`yawn${state.frame + 1}`);
      } else {
        state.sleeping = true;
        setSprite(`sleep${state.frame + 1}`);
      }
    };

    const tick = (now) => {
      const dtMs = Math.min(now - lastTime, 50);
      const dt = dtMs / 1000;
      lastTime = now;

      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      const distance = Math.hypot(dx, dy);

      if (distance > STOP_DISTANCE) {
        state.idleTicks = 0;

        if (state.sleeping) {
          state.sleeping = false;
          state.awakeTicks = 2;
          state.spriteElapsed = 0;
          setSprite("awake");
        } else if (state.awakeTicks > 0) {
          state.spriteElapsed += dtMs;
          if (state.spriteElapsed >= FRAME_MS) {
            state.spriteElapsed -= FRAME_MS;
            state.awakeTicks -= 1;
          }
          setSprite("awake");
        } else {
          state.spriteElapsed += dtMs;
          if (state.spriteElapsed >= FRAME_MS) {
            state.spriteElapsed -= FRAME_MS;
            state.frame = (state.frame + 1) % 2;
          }

          const dir = getDirectionSprite(dx, dy);
          setSprite(`${dir}${state.frame + 1}`);

          // Smooth speed: scale gently with distance and ease down near STOP_DISTANCE
          const remaining = distance - STOP_DISTANCE;
          const desiredSpeed = Math.min(
            MAX_SPEED,
            Math.max(40, Math.min(BASE_SPEED, remaining * 4.5) + Math.max(0, remaining - 140) * 0.35)
          );
          const targetVx = (dx / distance) * desiredSpeed;
          const targetVy = (dy / distance) * desiredSpeed;

          // Exponential velocity smoothing for fluid turns and starts
          const blend = 1 - Math.exp(-14 * dt);
          state.vx += (targetVx - state.vx) * blend;
          state.vy += (targetVy - state.vy) * blend;

          state.x += state.vx * dt;
          state.y += state.vy * dt;
          updatePosition();
        }
      } else {
        // Gently damp any residual velocity to zero when reaching target
        if (Math.hypot(state.vx, state.vy) > 1) {
          const damp = Math.exp(-18 * dt);
          state.vx *= damp;
          state.vy *= damp;
          state.x += state.vx * dt;
          state.y += state.vy * dt;
          updatePosition();
        } else {
          state.vx = 0;
          state.vy = 0;
        }

        const cadence = state.sleeping || state.idleTicks >= 6 ? IDLE_FRAME_MS : FRAME_MS;
        state.spriteElapsed += dtMs;
        if (state.spriteElapsed >= cadence) {
          state.spriteElapsed -= cadence;
          stepSpriteIdle();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <img
      ref={imgRef}
      src="/neko/sleep1.png"
      alt=""
      aria-hidden="true"
      width={SPRITE_SIZE}
      height={SPRITE_SIZE}
      className="fixed top-0 left-0 z-40 pointer-events-none select-none"
      style={{ imageRendering: "pixelated", willChange: "transform" }}
    />
  );
};
