import { useEffect, useRef } from "react";

const SPRITE_SIZE = 32;
const STOP_DISTANCE = 28;
const STEP_SPEED = 11;
const FRAME_MS = 120;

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
      targetX: window.innerWidth - 56,
      targetY: window.innerHeight - 56,
      lastScrollY: window.scrollY,
      idleTicks: 0,
      frame: 0,
      awakeTicks: 0,
      sleeping: true,
      currentSprite: "sleep1",
    };

    const setSprite = (name) => {
      if (state.currentSprite === name) return;
      state.currentSprite = name;
      img.src = `/neko/${name}.png`;
    };

    const updatePosition = () => {
      img.style.transform = `translate3d(${Math.round(state.x - SPRITE_SIZE / 2)}px, ${Math.round(state.y - SPRITE_SIZE / 2)}px, 0)`;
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

    const tick = () => {
      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      const distance = Math.hypot(dx, dy);

      state.frame = (state.frame + 1) % 2;

      if (distance > STOP_DISTANCE) {
        state.idleTicks = 0;

        if (state.sleeping) {
          state.sleeping = false;
          state.awakeTicks = 2;
          setSprite("awake");
          return;
        }

        if (state.awakeTicks > 0) {
          state.awakeTicks -= 1;
          setSprite("awake");
          return;
        }

        const dir = getDirectionSprite(dx, dy);
        setSprite(`${dir}${state.frame + 1}`);

        state.x += (dx / distance) * STEP_SPEED;
        state.y += (dy / distance) * STEP_SPEED;
        updatePosition();
        return;
      }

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

    const intervalId = setInterval(tick, FRAME_MS);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      clearInterval(intervalId);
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
      style={{ imageRendering: "pixelated" }}
    />
  );
};
