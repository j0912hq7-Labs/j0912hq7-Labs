/* Five films on one sheet of glass. WebGL2, no libraries.
   sheet  draws one film, seen as itself or as type, dots, pencil, x-ray, dither, contour or scan lines, with a lens and a sweep between looks
   bits   takes a film apart into squares and lands them as the next one: burst, vortex, terrain, groove, floor */
(() => {
'use strict';
const NOISE = `
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return n2(p)*.55+n2(p*2.03+7.1)*.28+n2(p*4.1+3.7)*.17; }
float lum(vec3 c){ return dot(c,vec3(.30,.59,.11)); }
`;
const QVS = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0,1); }`;

const SHEET = `#version 300 es
precision highp float; precision highp int; out vec4 o;
uniform sampler2D uTex,uGlyph; uniform vec2 uRes; uniform vec4 uRect,uLens,uEdge,uBox; uniform int uFrom,uTo,uIn,uRaw; uniform float uSweep,uAlpha,uT,uCell,uDpr,uSwirl,uGlyphN,uGain; uniform vec4 uHit[4];
${NOISE}
const vec3 HOT=vec3(1.,.478,.2);
float edge(vec2 u){ if(uRaw==1) return 1.; vec2 a=smoothstep(vec2(0.),vec2(uEdge.x,uEdge.y),u)*smoothstep(vec2(0.,uEdge.w),vec2(uEdge.x,uEdge.w+uEdge.z),1.-u); return a.x*a.y; }
vec2 bend(vec2 p){                                                       // p in pixels, y down: the swirl and the ripples, once per pixel
  vec2 d=p-uRect.xy;
  if(uSwirl!=0.){ float r=length(d)/uRect.w; float k=uSwirl*exp(-r*2.2); float c=cos(k*4.),s=sin(k*4.); d=mat2(c,-s,s,c)*d*(1.+uSwirl*.25); }
  for(int i=0;i<4;i++){ vec4 h=uHit[i]; if(h.w<=0.) continue; vec2 q=p-h.xy; float r=length(q)/uDpr, a=uT-h.z, w=r-a*420.; d+=normalize(q+.001)*sin(w*.055)*exp(-w*w*.00022)*exp(-a*2.2)*h.w*uDpr; }
  return d+uRect.xy; }
vec3 T(vec2 p){ vec2 u=(p-uRect.xy)/uRect.zw+.5; return textureLod(uTex,vec2(u.x,1.-u.y),0.).rgb*edge(clamp(u,0.,1.)); }
vec3 B(vec2 p,float r){ return (T(p+vec2(r,r))+T(p+vec2(-r,r))+T(p+vec2(r,-r))+T(p-vec2(r,r))+T(p)*2.)/6.; }
vec2 grad(vec2 p,float r){ float a=lum(T(p+vec2(-r,-r))),b=lum(T(p+vec2(0,-r))),c=lum(T(p+vec2(r,-r))),d=lum(T(p+vec2(-r,0))),f=lum(T(p+vec2(r,0))),g=lum(T(p+vec2(-r,r))),h=lum(T(p+vec2(0,r))),i=lum(T(p+vec2(r,r))); return vec2(c+2.*f+i-a-2.*d-g, g+2.*h+i-a-2.*b-c); }
float bayer(vec2 p){ ivec2 q=ivec2(p)&7; int x=q.x^q.y,y=q.y, v=((y&1)<<5)|((x&1)<<4)|((y&2)<<2)|((x&2)<<1)|((y&4)>>1)|((x&4)>>2); return (float(v)+.5)/64.; }
vec3 look(int k,vec2 p){
  if(k==0) return T(p);
  float c=uCell;
  if(k==1){                                                              // type
    vec2 s=vec2(c*.60,c*1.02), id=floor(p/s), m=(id+.5)*s; vec3 t=B(m,c*.22); float l=pow(clamp(lum(t)*1.25,0.,1.),.72);
    if(l<.03) return vec3(0.); float n=floor(l*(uGlyphN-1.)+.5+.35*(h21(id+floor(uT*6.))-.5)); vec2 q=fract(p/s); float g=textureLod(uGlyph,vec2((clamp(n,0.,uGlyphN-1.)+q.x)/uGlyphN,q.y),0.).r;
    return mix(normalize(t+.05)*1.5,vec3(1.),.35)*g*(.35+.75*l); }
  if(k==2){                                                              // dots
    vec2 id=floor(p/(c*.62)), m=(id+.5)*c*.62; vec3 t=B(m,c*.16); float l=clamp(lum(t)*1.2,0.,1.), r=length(p-m)/(c*.31); return t*1.25/max(max(t.r,max(t.g,t.b)),.25)*max(l,.35)*smoothstep(sqrt(l)*1.12,sqrt(l)*1.12-.32,r)*step(.02,l); }
  if(k==3){                                                              // pencil
    float f=floor(uT*7.); vec2 w=vec2(n2(p*.018/uDpr+f*7.),n2(p*.018/uDpr+31.+f*5.))-.5; vec2 q=p+w*5.*uDpr; float e=length(grad(q,1.1*uDpr))*1.15; float l=lum(B(q,2.*uDpr));
    float grain=.55+.45*n2(p*.9/uDpr+f); vec2 r=mat2(.78,-.62,.62,.78)*p/uDpr; float h1=smoothstep(.62,.9,sin(r.x*.92+w.x*9.))*smoothstep(.16,.5,l), h2=smoothstep(.66,.92,sin(r.y*.92+w.y*9.))*smoothstep(.42,.85,l);
    return vec3(.93,.95,.98)*clamp(smoothstep(.10,.75,e)*1.1+h1*.42+h2*.42,0.,1.1)*grain; }
  if(k==4){                                                              // x-ray
    vec2 g=grad(p,1.6*uDpr); float e=length(g), l=lum(B(p,1.5*uDpr)); vec2 u=abs(fract(p/(34.*uDpr))-.5); float grid=smoothstep(.485,.5,max(u.x,u.y))*.10;
    vec3 k2=vec3(.55,.62,.70)*pow(1.-l,2.2)*.20+vec3(.80,.88,.96)*smoothstep(.05,.7,e)*1.15; k2+=HOT*smoothstep(.55,1.,l)*.55; k2+=grid*vec3(.7,.8,.9); return k2*(.9+.1*sin(p.y/uDpr*1.6)); }
  if(k==5){                                                              // dither
    float q=max(2.,floor(c*.17)); vec2 id=floor(p/q); vec3 t=T((id+.5)*q); float l=pow(clamp(lum(t)*1.15,0.,1.),.85); float on=step(bayer(id),l); return on*mix(vec3(.90,.93,.97),HOT,smoothstep(.12,.42,t.r-t.b))*step(.03,l); }
  if(k==6){                                                              // contour
    float l=lum(B(p,3.*uDpr))*9., w=abs(lum(B(p+vec2(uDpr,0),3.*uDpr))*9.-l)+abs(lum(B(p+vec2(0,uDpr),3.*uDpr))*9.-l), f=abs(fract(l+uT*.12)-.5)/max(w,.02), i=smoothstep(1.5*uDpr,.4,f); return mix(vec3(.62,.68,.75),HOT,smoothstep(5.5,8.,l))*i*step(.25,l)+T(p)*.10; }
  if(k==7){                                                              // scan lines
    float j=(h11(floor(p.y/uDpr/3.)+floor(uT*14.)*13.)-.5)*3.*uDpr; vec3 t=vec3(T(p+vec2(j+2.2*uDpr,0)).r,T(p+vec2(j,0)).g,T(p+vec2(j-2.2*uDpr,0)).b); return t*(.42+.9*smoothstep(.2,.9,abs(sin(p.y/uDpr*1.05)))); }
  vec2 id=floor(p/c), m=(id+.5)*c; vec2 q=abs(p-m)/c; return B(m,c*.25)*step(max(q.x,q.y),.47);   // squares
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y); vec3 c; float hot=0.;
  float x=(p.x-uRect.x)/uRect.z+.5, n=(fbm(p*.012/uDpr+vec2(0.,uT*.4))-.5)*.10, s=mix(uBox.x-uBox.z*.5-.14,uBox.x+uBox.z*.5+.14,uSweep), d=x+n+(p.y-uRect.y)/uRect.w*.10-s;
  int k=uTo; if(uSweep<1.&&uFrom!=uTo){ if(d>=0.) k=uFrom; float w=exp(-abs(d)*160.)+.32*exp(-abs(d)*26.); hot+=w*smoothstep(0.,.06,uSweep)*smoothstep(1.,.94,uSweep)*edge(clamp(vec2(x,(p.y-uRect.y)/uRect.w+.5),0.,1.))*(1.-smoothstep(uBox.z*.5-.01,uBox.z*.5+.03,abs(x-uBox.x))); }
  if(uLens.z>1.){ vec2 q=p-uLens.xy; float a=atan(q.y,q.x), r=length(q)*(1.+.035*sin(a*3.+uT*1.3)+.025*sin(a*5.-uT*1.9)), e=uLens.z-r; if(e>0.) k=uIn; hot+=(exp(-abs(e)/(1.3*uDpr))*.95+exp(-abs(e)/(9.*uDpr))*.22)*uLens.w; }
  c=look(k,bend(p))*uGain+HOT*hot; if(uRaw==0) c+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)*.022*step(.004,lum(c));
  o=vec4(max(c,0.)*uAlpha,uAlpha);
}`;

const BVS = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D uA,uB; uniform vec2 uRes; uniform ivec2 uGrid; uniform vec4 uRA,uRB,uEdge; uniform int uMode,uFloor; uniform float uP,uT,uAlpha,uDpr,uGain; uniform vec2 uPtr;
out vec4 vC; flat out float vR;
${NOISE}
float edge(vec2 u){ vec2 a=smoothstep(vec2(0.),vec2(uEdge.x,uEdge.y),u)*smoothstep(vec2(0.,uEdge.w),vec2(uEdge.x,uEdge.w+uEdge.z),1.-u); return a.x*a.y; }
float ez(float x){ x=clamp(x,0.,1.); return x*x*x*(x*(x*6.-15.)+10.); }
void main(){
  ivec2 id=ivec2(gl_VertexID%uGrid.x,gl_VertexID/uGrid.x); vec2 u=(vec2(id)+.5)/vec2(uGrid); float r1=h21(vec2(id)+3.1), r2=h21(vec2(id)*1.7+11.), r3=h21(vec2(id)*.7+29.);
  float S=min(uRes.x,uRes.y); vec2 C=uRes*.5; vec3 a=texture(uA,vec2(u.x,1.-u.y)).rgb*edge(u), b=uFloor==1?vec3(0.):texture(uB,vec2(u.x,1.-u.y)).rgb*edge(u);
  vec2 A=uRA.xy+(u-.5)*uRA.zw, B=uRB.xy+(u-.5)*uRB.zw; float ca=uRA.z/float(uGrid.x), cb=uRB.z/float(uGrid.x);
  float dl=uMode==0?.55*length((A-uRA.xy)/uRA.zw)*1.4+.45*r1 : uMode==1?.7*length((A-uRA.xy)/uRA.zw)*1.4+.3*r1 : uMode==2?.6*u.x+.4*r1*.5 : .75*u.x+.25*r1;
  float p=clamp(uP*1.55-dl*.55,0.,1.), e=ez(p), m=sin(3.14159*p), z=0.; vec2 q=mix(A,B,e); float sz=mix(ca,cb,e);
  if(uFloor==1){                                                         // the last field: a sea of points under the words
    vec2 f=vec2(u.x*2.-1.,u.y); float dz=mix(.35,3.4,f.y), wx=f.x*2.6*dz, h=.16*sin(wx*1.7+uT*.9)+.12*sin(dz*3.1-uT*.7+wx*.6)+.10*sin((wx+dz)*2.7+uT*.5); vec2 g=vec2(wx/dz,(.95-h)/dz)*S*.62; vec2 F=vec2(C.x+g.x*1.1,uRes.y*.55+g.y*.60);
    vec2 w=F-uPtr; float k=exp(-dot(w,w)/(S*S*.012)); F-=normalize(w+.01)*-k*S*.03; q=mix(A,F,e); sz=mix(ca,mix(3.4,1.3,sqrt(f.y))*uDpr*(1.+.9*k),e); b=mix(vec3(.62,.67,.74)*(.35+1.1*smoothstep(-.1,.3,h)),vec3(1.,.478,.2),clamp(k*1.2+step(.992,r2)*.8,0.,1.))*smoothstep(1.,.55,f.y)*smoothstep(0.,.05,f.y)*.8; }
  if(uMode==0){ vec2 d=normalize(A-uRA.xy+(vec2(r1,r2)-.5)*S*.9); float k=m*(.18+1.1*r2*r2); q+=d*k*S*.62+vec2(n2(u*5.+uT*.1)-.5,n2(u*5.+9.)-.5)*S*.35*m; z=(r3-.35)*1.5*m; }
  else if(uMode==1){ vec2 d=q-C; float r=length(d)/S, k=m*(5.2*exp(-r*1.5)+.5*r1); float c=cos(k),s=sin(k); q=C+mat2(c,-s,s,c)*d*(1.-.50*m*(.6+.4*r1)); z=(r2-.5)*.7*m; }
  else if(uMode==2){ float l=lum(mix(a,b,e)), t=1.12*m, y=(q.y-C.y)/S*(1.+.25*m), x=(q.x-C.x)/S; float hh=(l*.42+.05*sin(x*9.+uT*1.5)+.04*sin(y*13.-uT))*m; float Y=y*cos(t)-hh*sin(t), Z=-y*sin(t)-hh*cos(t)*.2; float k=1./(1.+Z*.62+.10*m); q=C+vec2(x*k,Y*k)*S; sz*=k; }
  else if(uMode==3){ float an=(u.x+uT*.012)*6.28318*2.-1.57, R=.16+.60*fract(u.y*.98+floor(u.x*2.)*.5/float(uGrid.y)); vec2 g=C+vec2((uRB.x-C.x)*.8,0.)+vec2(cos(an),sin(an)*.60)*R*S*.72; float k=smoothstep(0.,.42,p)*smoothstep(1.,.62,p); q=mix(q,g,k); z=(r1-.5)*.12*k; }
  float k=1./max(.25,1.-z*.55); q=C+(q-C)*k; sz*=k*mix(1.02,.62,smoothstep(0.,.25,m));
  vec3 c=mix(a,b,ez(clamp(p*1.4-.2,0.,1.))); float l=max(c.r,max(c.g,c.b)); c*=1.+.55*m; c=mix(c,vec3(1.,.478,.2)*l*1.6,m*step(.93,r3)*.9);
  vC=vec4(c*uGain,smoothstep(.012,.09,l)*uAlpha); vR=smoothstep(.1,.5,m); gl_PointSize=vC.a>.003?max(1.,sz):0.; gl_Position=vec4(q.x/uRes.x*2.-1.,1.-q.y/uRes.y*2.,0.,1.); if(vC.a<=.003) gl_Position=vec4(9.);
}`;
const BFS = `#version 300 es
precision highp float; in vec4 vC; flat in float vR; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; float d=mix(max(abs(q.x),abs(q.y)),length(q),vR); float a=vC.a*smoothstep(.505,.46,d); o=vec4(vC.rgb*a,a); }`;

const LOOK = {plain: 0, type: 1, dots: 2, pencil: 3, xray: 4, dither: 5, contour: 6, scan: 7, squares: 8}, MODE = {burst: 0, vortex: 1, terrain: 2, groove: 3};

window.Films = (canvas, opt = {}) => {
  const gl = canvas.getContext('webgl2', {alpha: !!opt.alpha, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep});
  if (!gl) return null;
  const par = gl.getExtension('KHR_parallel_shader_compile'); let state = 0;
  const build = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); } gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); return p; };
  const P = {sheet: build(QVS, SHEET), bits: build(BVS, BFS)}, U = {};
  const ready = () => {
    if (state) return state > 0; const ps = Object.values(P); if (par && !ps.every((p) => gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR))) return false;
    for (const k in P) { const p = P[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(k, gl.getProgramInfoLog(p), gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n')); state = -1; return false; } U[k] = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), m = a.name.replace('[0]', ''); U[k][m] = [gl.getUniformLocation(p, a.name), a.type]; } }
    state = 1; return true;
  };
  const quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const none = gl.createVertexArray();
  const mk = (f) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); return t; };
  const tex = [];
  const load = (i, src) => { const t = tex[i] || (tex[i] = mk(gl.LINEAR)); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); } catch (_) { return false; } gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); return true; };
  const RAMP = opt.ramp || ' .:-=+*cs7oj2q9Rh0#', glyph = mk(gl.LINEAR);
  { const c = document.createElement('canvas'), gw = 24, gh = 40; c.width = gw * RAMP.length; c.height = gh; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, gh); x.fillStyle = '#fff'; x.font = '700 33px ui-monospace,Consolas,Menlo,monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...RAMP].forEach((g, i) => x.fillText(g, (i + .5) * gw, gh / 2 + 1)); gl.bindTexture(gl.TEXTURE_2D, glyph); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); }
  let W = 0, H = 0, dpr = 1, grid = [300, 157];
  const size = (w, h, d) => { dpr = d; W = Math.max(2, Math.round(w * d)); H = Math.max(2, Math.round(h * d)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } const n = opt.grid || (W * H < 1.4e6 ? 210 : 320); grid = [n, Math.round(n * 1340 / 2560)]; };
  const set = (k, v) => { gl.useProgram(P[k]); for (const n in v) { const e = U[k][n]; if (!e) continue; const x = v[n], l = e[0]; switch (e[1]) { case gl.FLOAT: gl.uniform1f(l, x); break; case gl.FLOAT_VEC2: gl.uniform2fv(l, x); break; case gl.FLOAT_VEC4: gl.uniform4fv(l, x); break; case gl.INT_VEC2: gl.uniform2iv(l, x); break; default: gl.uniform1i(l, x); } } };
  const bind = (i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t || glyph); }, sc = (r) => r.map((x) => x * dpr);
  // s: {t, sheets:[{tex, rect:[cx,cy,w,h], from, to, sweep, lens:[x,y,r,a], in, alpha, swirl}], bits:{a, b, ra, rb, p, mode, alpha, floor}, cell, hits, ptr, edge, gain, raw}
  const render = (s) => {
    if (!ready() || !W) return false;
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, opt.alpha ? 0 : 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const hit = new Float32Array(16); (s.hits || []).slice(-4).forEach((h, i) => hit.set([h[0] * dpr, h[1] * dpr, h[2], h[3]], i * 4)); const ed = s.edge || [.09, .05, .17, 0];
    for (const q of s.sheets || []) { if (q.alpha <= .002) continue; bind(0, tex[q.tex]); bind(1, glyph); gl.bindVertexArray(quad); set('sheet', {uTex: 0, uGlyph: 1, uRes: [W, H], uRect: sc(q.rect), uLens: q.lens ? [q.lens[0] * dpr, q.lens[1] * dpr, q.lens[2] * dpr, q.lens[3]] : [0, 0, 0, 0], uEdge: ed, uBox: q.box || [.5, .5, 1, 1], uFrom: LOOK[q.from || 'plain'], uTo: LOOK[q.to || 'plain'], uIn: LOOK[q.in || 'xray'], uRaw: s.raw ? 1 : 0, uSweep: q.sweep ?? 1, uAlpha: q.alpha ?? 1, uT: s.t, uCell: (s.cell || 13) * dpr, uDpr: dpr, uSwirl: q.swirl || 0, uGlyphN: RAMP.length, uGain: s.gain || 1, uHit: hit}); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    const b = s.bits; if (b && b.alpha > .002) { bind(0, tex[b.a]); bind(1, tex[b.b]); gl.bindVertexArray(none); const pt = s.ptr || [-1e4, -1e4]; set('bits', {uA: 0, uB: 1, uRes: [W, H], uGrid: grid, uRA: sc(b.ra), uRB: sc(b.rb), uEdge: ed, uMode: MODE[b.mode], uFloor: b.floor ? 1 : 0, uP: b.p, uT: s.t, uAlpha: b.alpha, uDpr: dpr, uGain: s.gain || 1, uPtr: sc(pt)}); gl.drawArrays(gl.POINTS, 0, grid[0] * grid[1]); }
    return true;
  };
  return {gl, canvas, size, load, render, ready, get failed() { return state < 0; }, get grid() { return grid; }};
};
})();
