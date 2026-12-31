"use client";

import { useEffect, useRef, useState } from "react";

import { drawModel } from "./studio-models";

const examples = {
  water: { title: "Which filter fits?", model: "filter cartridge", steps: [
    ["Model", "Read the model number from the customer’s photo."],
    ["Parts", "Find the cartridge listed for that housing."],
    ["Match", "Check the part number against the service manual."],
    ["Review", "Show the technician the matching part and its source."],
  ] },
  knowledge: { title: "Which guide applies?", model: "manuals", steps: [
    ["Ask", "A customer asks how to reset the filter light."],
    ["Search", "Narrow the manuals to the customer’s model."],
    ["Source", "Find the passage that explains the reset sequence."],
    ["Reply", "Put the passage beside the draft so a rep can check it."],
  ] },
  orders: { title: "Can this order ship?", model: "shipping carton", steps: [
    ["Order", "Read the part numbers and quantities on the order."],
    ["Stock", "Compare each line with available stock."],
    ["Reserve", "Reserve matching items. Flag shortages for a planner."],
    ["Ship", "Send the confirmed pick list to the warehouse."],
  ] },
  warranty: { title: "Is it still covered?", model: "receipt", steps: [
    ["Claim", "Bring the customer’s receipt into the case."],
    ["Read", "Extract the purchase date and product model."],
    ["Terms", "Compare the receipt with the applicable warranty clause."],
    ["Review", "A rep checks the evidence and decides how to reply."],
  ] },
};
type Story = keyof typeof examples;
const brand = [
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

export function StudioSequence({story: fixedStory, gallery = false}: {story?: Story; gallery?: boolean}) {
  const [choice, choose] = useState<Story>("water");
  const story = gallery ? choice : fixedStory;
  const example = story && examples[story];
  const stages = example ? example.steps : brand;
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [manual, select] = useState(0);
  useEffect(() => {
    // A streamed page can mount after the browser attempts fragment navigation.
    if (!story || location.hash !== "#walkthrough") return;
    const frame = requestAnimationFrame(() => {
      if (location.hash === "#walkthrough" && scrollY === 0)
        root.current?.scrollIntoView({behavior: "instant"});
    });
    return () => cancelAnimationFrame(frame);
  }, [story]);
  useEffect(() => {
    const section = root.current!;
    const canvas = section.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const points = story ? [] : geometry();
    const panel = section.firstElementChild as HTMLElement;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let yaw = 0, autoYaw = 0, dragX = 0, dragging = false;
    let lastScrollY = window.scrollY, lastTime = performance.now();
    let frame = 0, previous = -1;
    let visible = true;
    const paint = (now = performance.now()) => {
      frame = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const rect = section.getBoundingClientRect();
      visible = rect.bottom > 0 && rect.top < innerHeight;
      if (!visible) return;
      const scrollDelta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      if (!reduceMotion && !dragging) {
        const boost = Math.min(3.5, scrollDelta * 0.015);
        autoYaw += dt * (0.38 + boost);
      }
      const travel = section.offsetHeight-panel.offsetHeight;
      const p = travel > 1 ? clamp(-rect.top/travel)*3 : manual;
      const changed = p !== previous;
      previous = p;
      if (changed) {
        setActive(Math.round(p));
        panel.style.setProperty("--progress", String(p/3));
      }
      if (story) {
        drawModel(ctx, story, p, yaw + autoYaw);
      } else {
        const k = Math.min(2, Math.floor(p)), t = p-k;
        const angle = p*2*Math.PI + autoYaw, cos = Math.cos(angle), sin = Math.sin(angle);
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
          ctx.strokeStyle = `hsla(${196+p*28},92%,${62+i*4}%,${.16+i*.11})`;
          ctx.stroke(path);
        });
        ctx.restore();
      }
      if (!reduceMotion && visible) frame = requestAnimationFrame(paint);
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const events = new AbortController();
    if (story) {
      const rotate = (angle: number) => {
        yaw = angle;
        canvas.setAttribute("aria-valuenow", String((Math.round((yaw + autoYaw)*180/Math.PI)%360+360)%360));
        previous = -1;
        update();
      };
      const options = {signal: events.signal};
      canvas.addEventListener("pointerdown", e => {
        if (!e.isPrimary || e.button !== 0) return;
        dragging = true;
        dragX = e.clientX;
        canvas.setPointerCapture(e.pointerId);
      }, options);
      canvas.addEventListener("pointerup", () => { dragging = false; }, options);
      canvas.addEventListener("pointercancel", () => { dragging = false; }, options);
      canvas.addEventListener("pointermove", e => {
        if (!canvas.hasPointerCapture(e.pointerId)) return;
        rotate(yaw + (e.clientX-dragX)*Math.PI/canvas.clientWidth);
        dragX = e.clientX;
      }, options);
      canvas.addEventListener("keydown", e => {
        if (e.key === "Home") rotate(0);
        else if (e.key === "End") rotate(359*Math.PI/180);
        else if (e.key === "ArrowRight" || e.key === "ArrowUp") rotate(yaw+.25);
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") rotate(yaw-.25);
        else return;
        e.preventDefault();
      }, options);
    }
    const resize = new ResizeObserver(update);
    resize.observe(section);
    window.addEventListener("scroll", update, {passive:true});
    update();
    return () => {
      events.abort();
      resize.disconnect();
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [manual, story]);

  return <section ref={root} id={story && "walkthrough"} className="studio-sequence" data-story={story} aria-label={example?.title ?? "How Teregon works"}>
    <div className="studio-stage">
      {example ? <div className="model-view">
        <canvas width="800" height="800" tabIndex={0} role="slider" aria-valuemin={0} aria-valuemax={359} aria-valuenow={0}
          aria-label={`Rotate ${example.model}`} />
        <span>Drag to rotate · Scroll to explore</span>
      </div> : <canvas width="800" height="800" aria-hidden="true" />}
      <div className="studio-caption">
        {gallery ? (
          <select aria-label="Choose a 3D demo" value={choice} onChange={event => choose(event.target.value as Story)}
            className="rounded-full border border-[#38bdf866] bg-[#0a0f18] px-4 py-2 text-sm text-[#7dd3fc] shadow-[0_0_18px_rgba(56,189,248,0.2)] transition-all duration-300 hover:border-[#38bdf8] hover:shadow-[0_0_26px_rgba(56,189,248,0.45)]">
            <option value="water">Filter matching</option>
            <option value="orders">Order fulfillment</option>
            <option value="knowledge">Manual search</option>
            <option value="warranty">Warranty review</option>
          </select>
        ) : <span>{example ? "WORKFLOW EXAMPLE" : "TEREGON"} / 0{active+1} OF 04</span>}
        {example && <h2>{example.title}</h2>}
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
