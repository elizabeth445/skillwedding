// Original analytic drapery. Top pleats follow the rail, lower folds trail the pull.
// The same field can be stretched across a moving wardrobe mask.
const fragment = `
precision highp float;
uniform vec2 size;
uniform vec3 tint;
uniform float t;
uniform bool sweep;
float grain(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 float y=1.-uv.y;
 float side=step(.5,uv.x);
 float delay=.17*y+.045*side;
 float pull=smoothstep(0.,.77,t-delay);
 float sway=sin(9.*t-3.*y)*y*pull*(1.-pull);
 float x=min(uv.x,1.-uv.x);
 float seam=.5-pull*.543+.016*sway;
 float edge=seam-x;
 float u=x/max(.065,seam)+side*1.85;
 if(sweep){
   float center=-.64+2.28*t+.05*sin(y*5.+t*6.);
   edge=.53-abs(uv.x-center);
   u=(uv.x-center)*.85;
 }
 if(edge<0.)discard;
 float f=39.*u+1.4*sin(11.*u+y*.82)+.52*sin(21.*u-y*1.6)+.65*y*y*sin(16.*u)+3.*sway;
 float shape=sin(f)+.26*sin(f*2.+1.3)+.12*sin(f*3.+2.);
 float ridge=pow(clamp(.48+.46*shape,0.,1.),2.);
 float nap=grain(gl_FragCoord.xy);
 float l=.31+.65*ridge+.16*cos(f-.52)+.11*sin(18.*u+y);
 l*=.72+.33*sin(y*3.1+.16)+.06*sin(f*2.);
 l*=.62+.38*smoothstep(0.,.018,edge);
 vec3 col=tint*max(.15,l)+vec3(.19,.112,.104)*pow(max(0.,cos(f-1.07)),12.)*(.5+.5*sin(u*25.+y*3.));
 col+=(nap-.5)*(.035+.10*ridge);
 gl_FragColor=vec4(col,1.);
}`;
export function velvet(canvas, sweep = false) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(
    gl.VERTEX_SHADER,
    'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',
  );
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const loc = (k) => gl.getUniformLocation(program, k);
  gl.uniform1i(loc('sweep'), +sweep);
  let time = 0,
    color = '#921533';
  function render(progress = time, hex = color) {
    time = progress;
    color = hex;
    gl.uniform3fv(
      loc('tint'),
      hex
        .slice(1)
        .match(/../g)
        .map((v) => parseInt(v, 16) / 255),
    );
    gl.uniform1f(loc('t'), progress);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const resize = () => {
    const d = Math.min(
      devicePixelRatio,
      2,
      4096 / Math.max(1, canvas.clientWidth),
    );
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * d));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * d));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(loc('size'), canvas.width, canvas.height);
    render();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    render,
    destroy() {
      observer.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
export function motion(ms, frame, done = () => {}) {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const start = performance.now();
  let id;
  function loop(now) {
    const p = media.matches ? 1 : Math.min(1, Math.max(0, (now - start) / ms));
    frame(p);
    if (p === 1) done();
    else id = requestAnimationFrame(loop);
  }
  loop(start);
  return () => cancelAnimationFrame(id);
}
export function wardrobe(canvas, buttons, change) {
  const cloth = velvet(canvas, true);
  let cancel = () => {};
  buttons.forEach((button, i) => {
    button.onclick = () => {
      cancel();
      buttons.forEach((b) =>
        b.setAttribute('aria-pressed', String(b === button)),
      );
      let applied = false;
      cancel = motion(cloth ? 820 : 1, (t) => {
        cloth?.render(t, button.dataset.color);
        if (t >= 0.5 && !applied) {
          change(i);
          applied = true;
        }
      });
    };
  });
  buttons[0].setAttribute('aria-pressed', 'true');
  change(0);
  return () => {
    cancel();
    cloth?.destroy();
    buttons.forEach((b) => (b.onclick = null));
  };
}
export function circleDate(canvas, color) {
  canvas.width = 240;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  return motion(920, (t) => {
    ctx.clearRect(0, 0, 240, 200);
    for (let i = 0; i < 200 * t; i++) {
      ctx.beginPath();
      ctx.lineWidth = 2 + 4 * Math.pow(Math.sin(i * 0.018), 2);
      for (const j of [i, i + 1]) {
        const a = j * 0.035 - 1.1;
        ctx.lineTo(
          120 + (91 + j * 0.05) * Math.cos(a),
          100 + 74 * Math.sin(a) - 17 * Math.cos(a) + j * 0.032,
        );
      }
      ctx.stroke();
    }
  });
}
export function foldReply(node) {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    return node.animate(
      [
        { transform: 'perspective(950px) rotateX(-78deg)', opacity: 0 },
        {
          transform: 'perspective(950px) rotateX(5deg)',
          opacity: 1,
          offset: 0.77,
        },
        { transform: 'none' },
      ],
      { duration: 600, easing: 'ease-out' },
    );
}
