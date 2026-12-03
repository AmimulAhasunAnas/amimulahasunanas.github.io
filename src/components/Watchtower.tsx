import { useEffect, useRef, useState } from "react";

/* Watchtower — a Hairline figure (lucasmarkes/hairline, MIT).
   A tapered watchtower over a field of host blocks. The pointer sweeps the
   field; hosts near it rise on springs and the nearest takes the bright
   stroke, the detected host. At rest the lantern carries the bright mark.
   Geometry follows the Hairline kernel: 2:1 isometric camera, rounded
   solids drawn as silhouette + crease, hit test on the ground plane. */

type Pt = [number, number];
type Sample = { u: number; v: number; nu: number; nv: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const r2 = (n: number) => Math.round(n * 100) / 100;

function Cam(azDeg: number, k: number, S: number) {
  const az = (azDeg * Math.PI) / 180;
  return { az, k, S, ox: 0, oy: 0 };
}
type Camera = ReturnType<typeof Cam>;

function projRaw(C: Camera, x: number, y: number, z: number): Pt {
  const ca = Math.cos(C.az), sa = Math.sin(C.az);
  const u = x * ca - y * sa;
  const v = x * sa + y * ca;
  return [C.ox + u * C.S, C.oy + (v * C.k - z) * C.S];
}

function fit(C: Camera, points: [number, number, number][], cx: number, cy: number) {
  const ps = points.map(([x, y, z]) => projRaw(C, x, y, z));
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
  C.ox += cx - (Math.min(...xs) + Math.max(...xs)) / 2;
  C.oy += cy - (Math.min(...ys) + Math.max(...ys)) / 2;
}

function unproj(C: Camera, sx: number, sy: number, z: number): Pt {
  const ca = Math.cos(C.az), sa = Math.sin(C.az);
  const u = (sx - C.ox) / C.S;
  const v = ((sy - C.oy) / C.S + z) / C.k;
  return [u * ca + v * sa, -u * sa + v * ca];
}

function rrect(u0: number, v0: number, u1: number, v1: number, r: number, n: number): Sample[] {
  const rr = Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2);
  const corners: [number, number, number][] = [
    [u1 - rr, v0 + rr, -Math.PI / 2],
    [u1 - rr, v1 - rr, 0],
    [u0 + rr, v1 - rr, Math.PI / 2],
    [u0 + rr, v0 + rr, Math.PI],
  ];
  const out: Sample[] = [];
  for (const [cx, cy, a0] of corners) {
    for (let i = 0; i <= n; i++) {
      const a = a0 + (i / n) * (Math.PI / 2);
      out.push({ u: cx + rr * Math.cos(a), v: cy + rr * Math.sin(a), nu: Math.cos(a), nv: Math.sin(a) });
    }
  }
  return out;
}

function rings(x0: number, y0: number, x1: number, y1: number, r: number, b: number): [Sample[], Sample[]] {
  return [rrect(x0, y0, x1, y1, r, 4), rrect(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.5, r - b), 4)];
}

function ringAt(C: Camera, ring: Sample[], z: number): Pt[] {
  return ring.map((s) => projRaw(C, s.u, s.v, z));
}

function frontOf(C: Camera, ring: Sample[]): Sample[] {
  const ca = Math.cos(C.az), sa = Math.sin(C.az);
  return ring.filter((s) => s.nu * sa + s.nv * ca > 0.02);
}

function hull(points: Pt[]): Pt[] {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Pt[] = [], upper: Pt[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop(); upper.pop();
  return lower.concat(upper);
}

const poly = (pts: Pt[]) => "M" + pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L") + "Z";
const open = (pts: Pt[]) => "M" + pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L");

function prism(C: Camera, ring: Sample[], inner: Sample[], z0: number, z1: number) {
  return {
    sil: poly(hull(ringAt(C, ring, z0).concat(ringAt(C, ring, z1)))),
    crease: open(ringAt(C, frontOf(C, inner), z1)),
  };
}

function tapered(C: Camera, foot: Sample[], top: Sample[], inner: Sample[], z0: number, z1: number) {
  return {
    sil: poly(hull(ringAt(C, foot, z0).concat(ringAt(C, top, z1)))),
    crease: open(ringAt(C, frontOf(C, inner), z1)),
  };
}

type Spring = { x: number; v: number; t: number };
const spring = (x: number): Spring => ({ x, v: 0, t: x });
function stepS(sp: Spring, dt: number): boolean {
  const k = 100, c = 18, m = 1;
  const f = -k * (sp.x - sp.t) - c * sp.v;
  sp.v += (f / m) * dt;
  sp.x += sp.v * dt;
  if (Math.abs(sp.x - sp.t) < 0.04 && Math.abs(sp.v) < 0.04) { sp.x = sp.t; sp.v = 0; return false; }
  return true;
}

const falloff = (u: number) =>
  u <= 0 ? 1 : u <= 0.417 ? 1 - (u / 0.417) * 0.6875 : u <= 1 ? 0.3125 - ((u - 0.417) / 0.583) * 0.2185 : 0.094;

const N = 5, CELL = 23, FOOT = 16, EXT = N * CELL, PB = 5, HMAX = 46, RADIUS = 2.2 * CELL;

export default function Watchtower() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [readout, setReadout] = useState("rest");

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      parent.appendChild(el);
      return el;
    };
    const solid = (parent: Element) => {
      const g = mk("g", parent);
      const sil = mk("path", g); sil.setAttribute("class", "sil");
      const cr = mk("path", g); cr.setAttribute("class", "cr");
      return { g, sil, cr };
    };
    const put = (s: { sil: Element; cr: Element }, paths: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", paths.sil);
      s.cr.setAttribute("d", paths.crease);
    };

    const C = Cam(45, 0.5, 1.62);
    fit(C, [[-6, -6, -PB], [EXT + 6, EXT + 6, -PB], [EXT + 6, -6, -PB], [-6, EXT + 6, -PB], [14, 14, 74]], 200, 166);

    const g = mk("g", svg);
    const [pr, pi] = rings(-6, -6, EXT + 6, EXT + 6, 9, 2.2);
    put(solid(g), prism(C, pr, pi, -PB, 0));

    // Tower at the far corner: tapered shaft, gallery plate, lantern.
    const foot = rrect(1, 1, 27, 27, 3, 6), top = rrect(6, 6, 22, 22, 2.4, 6), topIn = rrect(7.2, 7.2, 20.8, 20.8, 1.6, 6);
    put(solid(g), tapered(C, foot, top, topIn, 0, 56));
    const [gr, gi] = rings(2, 2, 26, 26, 2.6, 1.4);
    put(solid(g), prism(C, gr, gi, 56, 59));
    const [lr, li] = rings(8.5, 8.5, 19.5, 19.5, 1.8, 1.1);
    const lantern = solid(g);
    put(lantern, prism(C, lr, li, 59, 71));
    lantern.sil.classList.add("hi");

    type Host = { i: number; j: number; cx: number; cy: number; h0: number; ring: Sample[]; inner: Sample[]; sp: Spring; el: ReturnType<typeof solid>; drawn: number };
    const hosts: Host[] = [];
    for (let s = 0; s <= 2 * (N - 1); s++) for (let i = 0; i < N; i++) {
      const j = s - i;
      if (j < 0 || j >= N || (i < 2 && j < 2)) continue;
      const u = i / (N - 1), v = j / (N - 1);
      const h0 = 7 + 17 * Math.exp(-((u - 0.85) ** 2 + (v - 0.2) ** 2) / 0.09) + 10 * Math.exp(-((u - 0.3) ** 2 + (v - 0.85) ** 2) / 0.06) + ((i * 7 + j * 3) % 5);
      const x0 = i * CELL + (CELL - FOOT) / 2, y0 = j * CELL + (CELL - FOOT) / 2;
      const [ring, inner] = rings(x0, y0, x0 + FOOT, y0 + FOOT, 2.4, 0.9);
      hosts.push({ i, j, cx: (i + 0.5) * CELL, cy: (j + 0.5) * CELL, h0, ring, inner, sp: spring(h0), el: solid(g), drawn: NaN });
    }

    const drawHost = (h: Host) => {
      const v = Math.max(0.6, h.sp.x);
      if (v === h.drawn) return;
      h.drawn = v;
      put(h.el, prism(C, h.ring, h.inner, 0, v));
    };
    hosts.forEach(drawHost);

    let raf = 0, last = performance.now(), over: Pt | null = null, running = false;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      let moving = false;
      for (const h of hosts) { if (stepS(h.sp, dt)) moving = true; drawHost(h); }
      if (moving) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const wake = () => {
      if (reduced) { hosts.forEach((h) => { h.sp.x = h.sp.t; h.sp.v = 0; drawHost(h); }); return; }
      if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); }
    };

    const retarget = () => {
      let chosen: Host | null = null, best = Infinity;
      for (const h of hosts) {
        if (!over) { h.sp.t = h.h0; continue; }
        const d = Math.hypot(h.cx - over[0], h.cy - over[1]);
        h.sp.t = clamp(h.h0 + HMAX * falloff(d / RADIUS), h.h0, HMAX);
        if (d < best) { best = d; chosen = h; }
      }
      for (const h of hosts) h.el.sil.classList.toggle("hi", h === chosen);
      lantern.sil.classList.toggle("hi", !chosen);
      setReadout(chosen ? `host ${chosen.i}·${chosen.j}` : "rest");
      wake();
    };

    const toViewBox = (e: PointerEvent): Pt => {
      const rect = svg.getBoundingClientRect();
      return [((e.clientX - rect.left) / rect.width) * 400, ((e.clientY - rect.top) / rect.height) * 320];
    };
    const onMove = (e: PointerEvent) => { const p = toViewBox(e); over = unproj(C, p[0], p[1], 0); retarget(); };
    const onLeave = () => { over = null; retarget(); };
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
      svg.replaceChildren();
    };
  }, []);

  return (
    <figure className="mt-2">
      <svg
        ref={svgRef}
        className="wt block w-full"
        viewBox="0 0 400 320"
        role="img"
        aria-label="A watchtower over a field of hosts. Moving the pointer raises nearby hosts and marks the nearest one."
      />
      <figcaption className="mt-1 flex items-baseline justify-between font-mono text-xs text-fg-3">
        <span>watchtower</span>
        <span aria-live="polite">{readout}</span>
      </figcaption>
    </figure>
  );
}
