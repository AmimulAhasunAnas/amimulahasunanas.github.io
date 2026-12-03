import { useEffect, useRef } from "react";

/* Vesper-style particle form: points on a slowly turning torus that
   answers the pointer. Palette stays on-system: white, grey, one red
   signal. Canvas 2D, pauses offscreen, static frame for reduced motion. */

type P = { u: number; v: number; r: number; shade: number };

const COUNT = 1700;

function buildPoints(): P[] {
  const pts: P[] = [];
  for (let i = 0; i < COUNT; i++) {
    pts.push({
      u: Math.random() * Math.PI * 2,
      v: Math.random() * Math.PI * 2,
      r: 0.92 + Math.random() * 0.16,
      shade: Math.random(),
    });
  }
  return pts;
}

export default function ParticleForm() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = buildPoints();
    let raf = 0;
    let running = true;
    let t = 0;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };
    resize();
    window.addEventListener("resize", resize);

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.34;
      const r = R * 0.5;
      const rotY = t * 0.22 + px * 0.6;
      const rotX = 0.55 + py * 0.4 + Math.sin(t * 0.3) * 0.08;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = pts.map((p) => {
        const wobble = 1 + 0.13 * Math.sin(p.u * 3 + t * 1.4) * Math.cos(p.v * 2 - t);
        const rr = r * p.r * wobble;
        let x = (R + rr * Math.cos(p.v)) * Math.cos(p.u);
        let y = (R + rr * Math.cos(p.v)) * Math.sin(p.u);
        let z = rr * Math.sin(p.v);
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        x = x1;
        y = y1;
        z = z2;
        const scale = 320 / (320 + z);
        return { sx: cx + x * scale, sy: cy + y * scale, z, shade: p.shade };
      });
      projected.sort((a, b) => b.z - a.z);

      const dprScale = Math.max(1, w / 460);
      for (const q of projected) {
        const depth = (q.z + R * 1.6) / (R * 3.2);
        const alpha = 0.3 + depth * 0.7;
        const size = (1.1 + depth * 2.1) * dprScale;
        let rgb = "150, 150, 160";
        if (q.shade > 0.9) rgb = "229, 75, 75";
        else if (q.shade > 0.5) rgb = "249, 249, 249";
        /* soft halo pass, then the bright core */
        ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.16})`;
        ctx.beginPath();
        ctx.arc(q.sx, q.sy, size * 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(q.sx, q.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) return;
      t += 0.016;
      px += (tx - px) * 0.04;
      py += (ty - py) * 0.04;
      draw();
      raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      draw();
    } else {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !running) {
              running = true;
              raf = requestAnimationFrame(loop);
            } else if (!entry.isIntersecting) {
              running = false;
              cancelAnimationFrame(raf);
            }
          });
        },
        { threshold: 0.05 },
      );
      obs.observe(canvas);
      raf = requestAnimationFrame(loop);
      return () => {
        running = false;
        cancelAnimationFrame(raf);
        obs.disconnect();
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointer);
      };
    }
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="vesper-canvas"
      role="img"
      aria-label="Particle form reacting to the pointer"
    />
  );
}
