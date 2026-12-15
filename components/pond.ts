// The pond is an orthographic height field. Each instance emits one strip of
// the grid. Its height and slope come from the same damped wave packet.
const shared = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time;
const float period = 3.2;
const float fall = .85;
const vec2 center = vec2(.50, .61);
`;

const vertex = shared + `
uniform vec3 impacts[5];
out vec2 slope;
out vec2 uv;
out vec2 breeze;
out float sun;

vec3 wave(vec2 offset, float age) {
  if (age < 0. || age > 2.8) return vec3(0.);
  float r = length(offset);
  float d = r - .62 * age;
  float amp = .018 * exp(-1.65 * age - 42. * d * d) * smoothstep(0., .10, age);
  float phase = 62. * d;
  float derivative = amp * (62. * cos(phase) - 84. * d * sin(phase));
  return vec3(amp * sin(phase), derivative * offset / max(r, .012));
}

void main() {
  uv = vec2(gl_VertexID / 2, gl_InstanceID + gl_VertexID % 2) / 180.;
  // The treetops move most. Anchor the bank and let the same canopy
  // sway in the reflection. Interpolate light across the existing grid.
  float gust = sin(time * .84 - uv.x * 8.) + .42 * sin(time * 1.6 - uv.x * 17.);
  float flutter = sin(time * 2.2 + uv.x * 68. + uv.y * 24.);
  breeze = vec2(.008 * gust + .002 * flutter, .003 * flutter);
  float shaft = (uv.x - .77) / (.38 + uv.y) + .028 * gust;
  float bands = .5 + .3 * sin(shaft * 44. + time * .32) + .2 * sin(shaft * 93. - time * .47);
  float dapples = .5 + .5 * sin(uv.y * 77. + flutter) * sin(uv.x * 81. + gust);
  sun = exp(-9. * (shaft + .22) * (shaft + .22)) * (.09 + .22 * bands * dapples)
      * (1. - smoothstep(.02, .59, uv.y));
  vec2 scale = vec2(size.x / size.y, 2.6);
  float age = mod(time - fall, period);
  vec3 water = wave((uv - center) * scale, age);
  for(int i = 0; i < 5; i++)
    water += .65 * wave((uv - impacts[i].xy) * scale, time - impacts[i].z);
  float wake = smoothstep(.31, .46, uv.y);
  slope = wake * (water.yz + vec2(.022 * sin(uv.x*36.+uv.y*74.+time),
    .031 * cos(uv.y*103.+time*1.6+sin(uv.x*26.+time))));
  vec2 projected = uv - vec2(0., wake * water.x);
  gl_Position = vec4(projected * vec2(2.,-2.) + vec2(-1.,1.), 0., 1.);
}`;

const fragment = shared + `
uniform sampler2D forest;
in vec2 uv;
in vec2 breeze;
in float sun;
in vec2 slope;
out vec4 color;

vec3 sky(vec2 p) {
  p += breeze * (1. - smoothstep(.02, .24, p.y));
  return texture(forest, clamp(p, vec2(.002), vec2(.998,.308))).rgb;
}

void main() {
  vec3 surface = uv.y < .31 ? sky(uv) : texture(forest,uv).rgb;
  if (uv.y > .31) {
    vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
    vec3 viewDir = normalize(vec3(0., .26 + .22*uv.y, 1.));
    vec3 ray = reflect(-viewDir, n);
    float fresnel = .05 + .95 * pow(1. - clamp(dot(viewDir,n),0.,1.), 5.);
    vec2 reflected = vec2(uv.x + ray.x * .42, .31 - (uv.y-.31)*.43 - (ray.y-viewDir.y)*.27);
    vec3 light = sky(reflected) + vec3(.16,.28,.32) * max(0.,ray.y);
    vec3 deep = vec3(.01,.105,.108) * (1.2 - uv.y*.55);
    vec3 water = mix(deep, light, .42 + .58*fresnel);
    float glint = pow(max(0.,dot(ray, normalize(vec3(.12,.66,-.76)))),70.);
    water += vec3(1.,.97,.78) * glint;
    surface = mix(surface, water, smoothstep(.31,.385,uv.y));
  }

  surface += (1. - surface) * vec3(1.,.78,.40) * sun;

  // Ray/sphere intersection for the falling bead and the smaller rebound.
  float t = mod(time,period) / fall;
  float bounce = (t-1.) * 2.3;
  float altitude = t < 1. ? .63*(1.-t*t) : .44*bounce*(1.-bounce);
  float radius = t < 1. ? .039 : .019;
  vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 v = (pixel - center * size) / size.y + vec2(0.,altitude);
  v /= radius;
  float r2 = dot(v,v);
  if (r2 < 1. && bounce < 1.) {
    vec3 n = vec3(v, sqrt(1.-r2));
    vec3 bead = sky(vec2(.5,.14) - v*vec2(.48,.15)) + vec3(.06,.19,.20);
    bead += vec3(.65,.90,1.) * pow(1.-n.z, 1.5);
    bead += pow(max(0.,dot(n,normalize(vec3(.42,-.58,.69)))),30.);
    surface = mix(surface,bead,1.-smoothstep(.90,1.,r2));
  }
  color = vec4(surface,1.);
}`;

export function createPond(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  const size = gl.getUniformLocation(program, "size");
  const time = gl.getUniformLocation(program, "time");
  const impacts = gl.getUniformLocation(program, "impacts[0]");
  const waves = new Float32Array(15).fill(-10);
  let slot = 0;
  let frame = 0;
  let clock = 0;
  let last = 0;
  let lastImpact = -1;
  function ripple(x: number, y: number) {
    waves.set([x, Math.max(.4, y), clock], slot);
    slot = (slot + 3) % waves.length;
    lastImpact = clock;
  }
  function point(event: PointerEvent) {
    if (event.type === "pointermove" && (!event.buttons || clock - lastImpact < .12)) return;
    const box = canvas.getBoundingClientRect();
    ripple((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  }
  function keyboard(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) ripple(.5, .61);
    }
  }
  canvas.addEventListener("pointerdown", point);
  canvas.addEventListener("pointermove", point);
  canvas.addEventListener("keydown", keyboard);
  const resize = new ResizeObserver(([{ contentRect: box }]) => {
    const scale = Math.min(devicePixelRatio, 1.5, 1080 / Math.max(box.width, box.height));
    canvas.width = Math.round(box.width * scale);
    canvas.height = Math.round(box.height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
  });
  resize.observe(canvas);
  const render = (now: number) => {
    frame = requestAnimationFrame(render);
    if (now - last < 32) return;
    clock += Math.min(.06, (now - last) / 1000);
    last = now;
    gl.uniform1f(time, clock);
    gl.uniform3fv(impacts, waves);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 362, 180);
    if (!canvas.style.opacity) canvas.style.opacity = "1";
  };
  return {
    run(active: boolean) {
      cancelAnimationFrame(frame);
      if (active) frame = requestAnimationFrame(render);
      else canvas.style.opacity = "";
      canvas.tabIndex = active ? 0 : -1;
      canvas.toggleAttribute("data-active", active);
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointerdown", point);
      canvas.removeEventListener("pointermove", point);
      canvas.removeEventListener("keydown", keyboard);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
