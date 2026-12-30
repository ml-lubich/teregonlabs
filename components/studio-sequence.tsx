"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  ["Teregon", "One studio, two practices."],
  ["Sources", "Connect manuals, policies and case histories."],
  ["Systems", "Trace each answer back to its source."],
  ["Aqua", "Bring that process to water service."],
];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b-a)*t;

// Each sample keeps its row and longitude through all four assemblies.
function geometry() {
  return Array.from({ length: 60 * 64 }, (_, i) => {
    const row = Math.floor(i/64), bar = Math.floor(row/20);
    const a = i%64 * Math.PI/32, u = (row%20)/19, b = Math.PI*row/59;
    const c = Math.cos(a), s = Math.sin(a), y = .66-u*(.72+.31*bar);
    const radius = .14 + .67*u, globe = .81*Math.sin(b);
    const drop = .65*Math.sin(b)*(1-.51*Math.cos(b));
    return [
      [(bar-1)*.54-.46*y+.126*c, y, .126*s],
      [radius*c, (bar-1)*.55+.24*radius*s, radius*s],
      [globe*c, -.81*Math.cos(b), globe*s],
      [drop*c, -.94*Math.cos(b), drop*s],
    ];
  });
}

export function StudioSequence() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [manual, select] = useState(0);
  useEffect(() => {
    const section = root.current!;
    const canvas = section.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const points = geometry();
    const panel = canvas.parentElement!;
    let frame = 0, previous = -1;
    const paint = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      if (previous >= 0 && (rect.bottom < 0 || rect.top > innerHeight)) return;
      const travel = section.offsetHeight-panel.offsetHeight;
      const p = travel > 1 ? clamp(-rect.top/travel)*3 : manual;
      if (p === previous) return;
      previous = p;
      setActive(Math.round(p));
      panel.style.setProperty("--progress", String(p/3));
      const k = Math.min(2, Math.floor(p)), t = p-k;
      const angle = p*2*Math.PI, cos = Math.cos(angle), sin = Math.sin(angle);
      const zoom = 1 + .16*Math.sin(Math.PI*t)**4;
      const layers = Array.from({length: 8}, () => new Path2D());
      ctx.clearRect(0,0,800,800);
      let lastX = 0, lastY = 0, extent = 0;
      points.forEach((poses,i) => {
        const a = poses[k], b = poses[k+1];
        const f = clamp(t*1.34-.34*(i/points.length));
        const ease = f*f*(3-2*f);
        const x = mix(a[0],b[0],ease), y = mix(a[1],b[1],ease), z = mix(a[2],b[2],ease);
        const depth = x*sin+z*cos;
        const scale = 350*zoom/(1-.16*depth);
        const X = 400+scale*(x*cos-z*sin), Y = 400+scale*y;
        extent = Math.max(extent, Math.abs(X-400), Math.abs(Y-400));
        const path = layers[Math.max(0,Math.min(7,Math.floor(4+depth*4)))];
        if (i%64) { path.moveTo(lastX,lastY); path.lineTo(X,Y); }
        if (i%4===0) path.rect(X-2,Y-2,4,4);
        lastX=X;
        lastY=Y;
      });
      // Fit the whole intermediate pose, including the near side of each ring.
      const fit = Math.min(1, 375 / extent);
      ctx.save();
      ctx.setTransform(fit, 0, 0, fit, 400*(1-fit), 400*(1-fit));
      ctx.lineWidth = 1.7 / fit;
      layers.forEach((path,i) => {
        ctx.strokeStyle = `hsla(${86+p*34},85%,${67+i*3}%,${.16+i*.11})`;
        ctx.stroke(path);
      });
      ctx.restore();
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(update);
    resize.observe(section);
    window.addEventListener("scroll", update, {passive:true});
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [manual]);

  return <section ref={root} className="studio-sequence" aria-label="How Teregon works">
    <div className="studio-stage">
      <canvas width="800" height="800" aria-hidden="true" />
      <div className="studio-caption">
        <span>TEREGON / 0{active+1} OF 04</span>
        <div>{stages.map(([name,copy],i) => <p key={name} aria-hidden={active!==i}>{copy}</p>)}</div>
      </div>
      <div className="studio-steps">
        {stages.map(([name],i) => <button key={name} aria-pressed={i===active} onClick={() => {
          const section = root.current!;
          const travel = section.offsetHeight-section.firstElementChild!.clientHeight;
          if (travel <= 1) select(i);
          else window.scrollTo({top: scrollY+section.getBoundingClientRect().top+travel*i/3,behavior:"smooth"});
        }}>{name}</button>)}
      </div>
    </div>
  </section>;
}
