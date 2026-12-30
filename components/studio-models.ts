type Point = [number, number, number];
type Story = "water" | "knowledge" | "orders" | "warranty";
const mint = "#b6ffda", gold = "#ffda85", deep = "#104543", jade = "#279988";
const { cos, sin, PI } = Math;

export function drawModel(ctx: CanvasRenderingContext2D, story: Story, p: number, yaw: number) {
  const step = (start: number, end: number) => {
    const t = Math.min(1, Math.max(0, (p-start)/(end-start)));
    return t*t*(3-2*t);
  };
  const a = step(0,1), b = step(1,2), c = step(2,3);
  const turn = yaw + .42 - .21*a + .35*b - .22*c;
  const pitch = story === "knowledge" ? .87 : story === "orders" ? .5 : .28;
  const faces: { depth: number; points: Point[]; color: string; glow: boolean }[] = [];
  let extent = 1;
  // Y points down, positive Z faces the viewer. Sort intersecting assemblies
  // in separate layers so surface details cannot fall behind their own panel.
  function face(vertices: Point[], color: string, layer = 0, glow = false) {
    let depth = 0;
    const points = vertices.map(([x,y,z]): Point => {
      const d = z*cos(turn) + x*sin(turn);
      const X = x*cos(turn) - z*sin(turn), Y = y*cos(pitch) + d*sin(pitch);
      depth += d*cos(pitch) - y*sin(pitch);
      extent = Math.max(extent, Math.abs(X), Math.abs(Y));
      return [X,Y,d];
    });
    faces.push({ points, color, depth: layer*1000 + depth/points.length, glow });
  }
  function box(x:number,y:number,z:number,w:number,h:number,d:number, color:string, layer=0) {
    const l = x-w/2, r = x+w/2, t = y-h/2, u = y+h/2, f = z+d/2, back = z-d/2;
    const side = sin(turn)>0 ? r : l, end = cos(turn)>0 ? f : back;
    face([[l,t,end],[r,t,end],[r,u,end],[l,u,end]],color,layer);
    face([[side,t,f],[side,t,back],[side,u,back],[side,u,f]],deep,layer);
    face([[l,t,f],[l,t,back],[r,t,back],[r,t,f]],story==="knowledge" ? color : mint,layer);
  }

  if (story === "water") {
    const open = a-c, focus = b-c;
    const slate = "#1b2634", capTop = "#b9cce0", pleatTop = "#d4e6fa", iceGlow = "#cde8ff";
    function drum(y:number, h:number, radius:number, layer:number, pleats=0, glass=false) {
      const n = pleats ? 80 : 48;
      const rim = (i:number, offset:number): Point => {
        const t = i*2*PI/n, r = radius - (i%2)*pleats;
        return [r*sin(t),y+offset,r*cos(t)];
      };
      const top: Point[] = [];
      for(let i=0;i<n;i++) {
        const angle = (i+.5)*2*PI/n-turn;
        const spec = Math.pow(Math.max(0, cos(angle+.55)), 8);
        const rimGlint = Math.pow(Math.max(0, cos(angle-1.15)), 12);
        const light = 34+20*cos(angle+.6)+28*spec+12*rimGlint+(pleats && i%2 ? -22 : 0);
        const color = glass
          ? `rgba(195,228,255,${(0.08+0.24*spec+0.12*rimGlint).toFixed(3)})`
          : pleats
            ? `hsl(${211-8*focus} ${38+22*focus-16*spec}% ${Math.min(92, light+8+4*focus)}%)`
            : `hsl(214 ${16-10*spec}% ${Math.min(94, light+5)}%)`;
        if(cos(angle)>0 || pleats) face([rim(i,-h/2),rim(i+1,-h/2),rim(i+1,h/2),rim(i,h/2)],color,layer);
        top.push(rim(i,-h/2));
      }
      if(!glass) face(top,pleats ? pleatTop : capTop, layer+1);
    }
    drum(175+90*open,47,139,0);
    drum(144+87*open,16,125,2);
    drum(0,278,94+21*focus,4,21);
    drum(-141,22,101,6);
    drum(-156,15,54,8);
    drum(-163,6,35,10);
    drum(0,284,133,12,0,true);
    drum(-174-77*open,48,145,14);
    // Alignment marks make rotation visible on the cylindrical cap.
    for (let i=0; i<8; i++) {
      const angle = i*PI/4;
      if (cos(angle-turn) <= 0) continue;
      const mark = (offset:number, height:number): Point =>
        [146*sin(angle+offset), -174-77*open+height, 146*cos(angle+offset)];
      face([mark(-.055,-10),mark(.055,-10),mark(0,10)], i%2 ? slate : gold, 15);
    }
    drum(-202-77*open,10,137,16);
    drum(-224-77*open,35,64,18);
    drum(-245-77*open,9,45,20);
    face(Array.from({length:48},(_,i):Point=>[32*sin(i*PI/24),-250-77*open,32*cos(i*PI/24)]),slate,22);
    for(const sign of [-1,1]) {
      const y = sign*(143+64*open);
      const ring = Array.from({length:64},(_,i):Point=>[144*sin(i*PI/32),y,144*cos(i*PI/32)]);
      face(ring,c>.6 ? iceGlow : gold,22,true);
    }
  } else if (story === "knowledge") {
    for(let i=0;i<4;i++) {
      const y = (1.5-i)*(33+54*a-23*c), x = (i-1.5)*28*a, layer=i*4;
      box(x,y,0,370,19,438,i===3 ? "#9ee5cd" : jade,layer);
      const line = (z:number,w:number,h:number,color:string, lift=0) => {
        const l=x-143, t=y-11-lift;
        face([[l,t,z],[l+w,t,z],[l+w,t,z+h],[l,t,z+h]],color,layer+1+(lift ? (color===gold ? 1 : 2) : 0));
      };
      line(-172,156,25,deep);
      for(let j=0;j<9;j++) line(-101+j*30,j%3===2 ? 196 : 285,9,deep);
      if(i===3 && b>0) {
        line(-50,289*b,59,gold,2+112*c);
        line(-39,247*b,9,deep,4+112*c);
        line(-13,184*b,9,deep,4+112*c);
      }
    }
  } else if (story === "orders") {
    const size = 144;
    box(0,207,0,288,9,288,deep,-3);
    for(let i=0;i<4;i++) {
      const angle=i*PI/2;
      const point = (x:number,y:number,z:number):Point=>[x*cos(angle)+z*sin(angle),y,z*cos(angle)-x*sin(angle)];
      const front = cos(angle-turn)>0;
      const wall = (y:number) => [point(-size,y,size),point(size,y,size)];
      face([...wall(0),...wall(210).reverse()],front ? i%2 ? "#16786e" : jade : deep,front ? 5 : -2);
      if(front && i%2===0) {
        const label = (x:number,y:number,w:number,h:number,color:string,depth:number) =>
          face([point(x,y,145),point(x+w,y,145),point(x+w,y+h,145),point(x,y+h,145)],color,depth);
        label(-111,59,136,90,mint,7);
        label(-97,72,83,8,deep,8);
        for(let k=0;k<18;k++) label(-97+k*6,95,2+(k*7)%4,39,deep,8);
        label(74,61,16,53,gold,7);
        face([point(61,64,145),point(82,37,145),point(103,64,145)],gold,8);
      }
      const fold = -.77 + (PI/2+.77)*step(i%2 ? 2 : 2.3,i%2 ? 2.65 : 3);
      const tip = (x:number)=>point(x,-144*cos(fold)-(i%2 ? 0 : 3),size-144*sin(fold));
      face([...wall(0),tip(size),tip(-size)],i%2 ? "#69bf9d" : "#8edbb3",front || fold>0 ? 6 : -1);
    }
    for(let i=0;i<3;i++) {
      const x=(i-1)*(118-36*a), y=-153-55*(1-a)*(i%2)+244*step(1+i*.12,1.76+i*.12);
      box(x,y,0,72,157,102,i===1 ? "#e8bb6e" : "#63d3bb",1);
    }
    if(c>.7) {
      const w=144*step(2.7,3);
      face([[-22,-5,-w],[22,-5,-w],[22,-5,w],[-22,-5,w]],gold,8);
    }
  } else {
    const front=cos(turn)>0 ? 1 : -1;
    box(0,0,0,364,525,16,"#a2e6c9");
    const paper = (x:number,y:number,w:number,h:number,color:string,z=10) => {
      face([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],color,front*z);
    };
    paper(-137,-210,171,27,deep);
    for(let i=0;i<6;i++) {
      const y=-136+i*40;
      if(i===3 && b>0) paper(-148,y-11,296*b,34,gold,9);
      paper(-137,y,i%2 ? 127 : 168,11,deep);
      paper(81,y,56,11,deep);
    }
    for(let i=0;i<40;i++) paper(-135+i*5,166,1+(i*7)%4,49,deep);
    const scan = -238+478*a+46*b;
    box(0,scan,24,432,29,34,jade,front*26);
    paper(-190,scan-4,380,8,gold,42);
    if(c>0) {
      const badge = Array.from({length:48},(_,i):Point=>[82+95*c*cos(i*PI/24),98+95*c*sin(i*PI/24),54]);
      face(badge,deep,front*54);
      const tick:Point[]=[[-56,0,55],[-40,-16,55],[-12,13,55],[43,-45,55],[60,-29,55],[-12,46,55]];
      face(tick.map(([x,y,z])=>[82+x*c,98+y*c,z]),mint,front*55);
    }
  }
  ctx.save();
  ctx.resetTransform();
  ctx.clearRect(0,0,800,800);
  const scale = Math.min(1.22,350/extent);
  ctx.translate(400,400);
  ctx.scale(scale,scale);
  ctx.lineJoin="round";
  for(const {points,color,glow} of faces.sort((l,r)=>l.depth-r.depth)) {
    ctx.beginPath();
    for(const [x,y] of points) ctx.lineTo(x,y);
    ctx.closePath();
    if(!glow) {ctx.fillStyle=color;ctx.fill();}
    ctx.strokeStyle=glow ? color : "#baffdf4d";
    ctx.lineWidth=glow ? 3 : 1;
    ctx.shadowBlur=glow || color===gold ? 8 : 0;
    ctx.shadowColor=color;
    ctx.stroke();
  }
  ctx.restore();
}
