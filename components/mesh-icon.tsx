"use client";

import { useEffect, useRef } from "react";

// The camera looks toward the origin from z = 3.2 in model space.
export const meshScale = (depth: number) => 70 / (1 - depth / 3.2);

export function MeshIcon({ shape, pitch, label }: { label?: string; pitch?: number; shape: "trefoil" | "globe" | "orbit" | "drop" | number[][][] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const { sin, cos, PI } = Math;
    // Sample meridians and cross sections once, then rotate the points in 3D.
    const point = (u: number, v: number) => {
      const a = 2*PI*u;
      const b = PI*v;
      const radius = shape === "orbit" ? .67 + .26*cos(2*b)
        : shape === "drop" ? .62*sin(b)*(1 - .55*cos(b)) : .86*sin(b);
      const y = shape === "orbit" ? .26*sin(2*b) + .18*sin(3*a) : -.88*cos(b);
      return [radius*cos(a), y, radius*sin(a)];
    };
    const custom = Array.isArray(shape);
    // Wind a tube twice around the axis and three times through the torus.
    const knot = (a: number, b: number) => {
      const r = .59 + .27*cos(3*a) + .13*cos(b);
      return [r*cos(2*a), r*sin(2*a), .34*sin(3*a) + .13*sin(b)];
    };
    const lines = shape === "trefoil" ? Array.from({length: 60}, (_, i) =>
      i < 12 ? Array.from({length: 145}, (_, j) => knot(j*PI/72, i*PI/6))
        : Array.from({length: 13}, (_, j) => knot((i-12)*PI/24, j*PI/6)))
      : custom ? shape.map(line => line.map(point => point.map(n => n / 1000))) : Array.from({length: 25}, (_, i) =>
      Array.from({length: 49}, (_, j) => i < 14 ? point(i/14, j/48) : point(j/48, (i-13)/12)));
    let yaw = 0, lift = 0;
    const paint = (angle: number) => {
      const tilt = (pitch ?? (custom || shape === "orbit" ? .68 : .18)) + .24*sin(angle) + lift;
      const c = cos(angle), s = sin(angle), ct = cos(tilt), st = sin(tilt);
      ctx.clearRect(0, 0, 160, 160);
      const layers = Array.from({length: 6}, () => new Path2D());
      for (const line of lines) {
        let px = 0, py = 0, previous = -1;
        for (const [x,y,z] of line) {
          const depth = x*s + z*c;
          const cameraZ = y*st + depth*ct;
          const scale = meshScale(cameraZ);
          const u = 80 + scale*(x*c - z*s), v = 80 + scale*(y*ct - depth*st);
          const layer = Math.max(0, Math.min(5, Math.floor(3 + cameraZ*3)));
          if (layer !== previous) layers[layer].moveTo(previous < 0 ? u : px, previous < 0 ? v : py);
          layers[layer].lineTo(u, v);
          previous = layer;
          px = u;
          py = v;
        }
      }
      // Keep the back wires dim. A curved highlight moves over the front
      // as the model turns, like a softbox reflected in glass.
      const light = ctx.createRadialGradient(55 + 17*s, 41 + 13*st, 2, 80, 80, 94);
      light.addColorStop(0, "#ffffff");
      light.addColorStop(.24, "#dcffdb");
      light.addColorStop(.54, ink);
      light.addColorStop(.84, "#68bf8b");
      light.addColorStop(1, "#effff4");
      ctx.lineCap = "round";
      layers.forEach((path, i) => {
        ctx.strokeStyle = i < 3 ? ink : light;
        ctx.globalAlpha = .14 + .86 * (i / 5) ** 1.5;
        ctx.lineWidth = (custom || shape === "trefoil" ? .85 : 1.55) * (.7 + .1*i);
        ctx.stroke(path);
      });
      ctx.globalAlpha = 1;
    };
    ctx.setTransform(canvas.width / 160, 0, 0, canvas.height / 160, 0, 0);
    const ink = getComputedStyle(canvas).color;
    let visible = false, hovering = false, dragged = false;
    let frame = 0, last = 0, lastMove = 0, x = 0, y = 0;
    let pointer: number | null = null;
    let vx = 0, vy = 0, scrollAngle = 0, target = 0;
    const draw = () => paint(yaw + (shape === "trefoil" ? .25*sin(scrollAngle) : .5 + scrollAngle));
    const tick = (now: number) => {
      frame = 0;
      if (!visible || motion.matches || pointer !== null) return;
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      const drag = Math.exp(-3.2 * dt);
      const cruise = hovering ? .94 : 0;
      vx = cruise + (vx - cruise) * drag;
      vy *= drag;
      yaw += vx * dt;
      lift += vy * dt;
      scrollAngle += (target - scrollAngle) * (1 - Math.exp(-7 * dt));
      draw();
      if (hovering || Math.abs(vx) + Math.abs(vy) + Math.abs(target - scrollAngle) > .003)
        frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame || !visible || motion.matches || pointer !== null) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      target = motion.matches ? 0 : 2.6 * (1 - canvas.getBoundingClientRect().top / innerHeight);
      start();
    };
    const events = new AbortController();
    const options = { signal: events.signal };
    canvas.addEventListener("pointerenter", e => {
      hovering = e.pointerType === "mouse";
      start();
    }, options);
    canvas.addEventListener("pointerleave", () => { hovering = false; }, options);
    if (label) {
      canvas.addEventListener("pointerdown", e => {
        if (!e.isPrimary || e.button !== 0) return;
        pointer = e.pointerId;
        canvas.setPointerCapture(pointer);
        x = e.clientX;
        y = e.clientY;
        vx = vy = 0;
        lastMove = e.timeStamp;
        dragged = false;
      }, options);
      canvas.addEventListener("pointermove", e => {
        if (pointer !== e.pointerId) return;
        const dx = e.clientX - x, dy = e.clientY - y;
        if (!dragged && Math.hypot(dx, dy) < 3) return;
        dragged = true;
        const scale = PI / Math.max(100, canvas.clientWidth);
        const dt = Math.max(8, e.timeStamp - lastMove) / 1000;
        const speed = (delta: number) => Math.max(-9, Math.min(9, delta * scale / dt));
        vx = .35 * vx + .65 * speed(-dx);
        vy = .35 * vy + .65 * speed(dy);
        yaw -= dx * scale;
        lift += dy * scale;
        x = e.clientX;
        y = e.clientY;
        lastMove = e.timeStamp;
        draw();
      }, options);
      canvas.addEventListener("lostpointercapture", e => {
        if (pointer !== e.pointerId) return;
        pointer = null;
        if (e.timeStamp - lastMove > 90 || motion.matches) vx = vy = 0;
        start();
      }, options);
      canvas.addEventListener("click", e => {
        if (dragged && e.detail) return;
        if (motion.matches) { yaw += .8; draw(); }
        else { vx = 4; start(); }
      }, options);
      canvas.addEventListener("keydown", e => {
        switch (e.key) {
          case "Enter": case " ": case "ArrowRight": yaw += .5; break;
          case "ArrowLeft": yaw -= .5; break;
          case "ArrowUp": lift -= .3; break;
          case "ArrowDown": lift += .3; break;
          case "Home": yaw = lift = vx = vy = 0; break;
          default: return;
        }
        e.preventDefault();
        draw();
      }, options);
    }
    const sync = () => {
      window.removeEventListener("scroll", update);
      vx = vy = 0;
      if (!visible) return;
      update();
      scrollAngle = target;
      draw();
      if (!motion.matches) window.addEventListener("scroll", update, { passive: true });
    };
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observe.observe(canvas);
    motion.addEventListener("change", sync);
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
      observe.disconnect();
      motion.removeEventListener("change", sync);
      window.removeEventListener("scroll", update);
    };
  }, [shape, pitch, label]);
  return <canvas className="mesh-icon" ref={ref} width={400} height={400} aria-hidden={label ? undefined : true}
    role={label ? "button" : undefined} tabIndex={label ? 0 : undefined}
    aria-label={label ? `Rotate ${label}. Drag or use arrow keys. Home resets.` : undefined} />;
}
