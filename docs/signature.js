/* The polished j only renders while a pointer is interacting with it. */
(() => {
'use strict';
const canvas = document.querySelector('.studio-art canvas');
const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const vertex = `#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
}`;
const fragment = `#version 300 es
precision highp float;
out vec4 color;
uniform vec2 tilt;
uniform float ripple;
const vec3 amber=vec3(1.,.69,.39);
const vec3 ice=vec3(.28,.32,.54);
const vec3 gold=vec3(1.,.58,.26);
const vec3 base=vec3(.002,.003,.005);
const float floorLevel=-1.09;
float sat(float value){return clamp(value,0.,1.);}
float sqr(float value){return value*value;}
float band(float value,float center,float width){return exp(-sqr((value-center)/width));}
mat2 spin(float angle){float co=cos(angle),si=sin(angle);return mat2(co,si,-si,co);}
float rounded(vec2 distances,float radius){
  vec2 delta=distances+radius;
  return min(max(delta.x,delta.y),0.)+length(max(vec2(0),delta))-radius;
}
vec3 local(vec3 pos){
  pos.xz=spin(-.39+tilt.x*.45)*pos.xz;
  pos.yz=spin(.135-tilt.y*.22)*pos.yz;
  pos.xy=spin(.17)*pos.xy;
  return pos;
}
float relief(vec3 pos){
 return .015*cos(tilt.x+5.*pos.z+6.*pos.x+2.*sin(pos.y*5.)+.7)+.014*sin(6.*pos.z-4.*pos.x+1.7*sin(pos.y*4.)+1.);
}
float hook(vec3 pos){
  float d=relief(pos);
  pos.y+=.19;
  float width=.228;
  float arc=abs(length(pos.xy)-.504)-width;
  float side=pos.y<0.?arc:abs(abs(pos.x)-.504)-width;
  float top=pos.y-(pos.x>0.?.896:.16);
  float outline=rounded(vec2(side,top),.163);
  return rounded(vec2(outline,abs(pos.z)-.272+.48*sqr(side+width)),.171)+d;
}
vec2 map(vec3 pos){
  vec3 obj=local(pos);
  vec3 dotPos=obj-vec3(.504,1.041,.0);
  dotPos.yz=spin(-.14)*dotPos.yz;
  float point=rounded(vec2(rounded(abs(dotPos.xy)-vec2(.218,.176),.14),abs(dotPos.z)-.22),.136);
  return vec2(min(hook(obj),point+relief(obj)*.72),1.);
}
vec3 normal(vec3 pos){
  const vec2 dir=vec2(.00048,-.00048);
  return normalize(dir.xyy*map(pos+dir.xyy).x+dir.yyx*map(pos+dir.yyx).x+dir.yxy*map(pos+dir.yxy).x+dir.xxx*map(pos+dir.xxx).x);
}
vec3 light(vec3 ray){
  float longitude=atan(ray.x,ray.z);
  float elevation=asin(clamp(ray.y,-1.,1.));
  float fold=elevation+.21*sin(3.*longitude+.4)+.06*sin(longitude*5.);
  vec3 result=vec3(.005,.009,.016);
  result+=vec3(.65,.72,.81)*(.66*band(fold,.62,.25)+.10*band(fold,-.55,.32));
  result+=vec3(1.0,1.05,1.1)*(.95*band(fold,.96,.13)+.6*band(fold,.40,.045)+.35*band(fold,.35,.31));
  result+=vec3(.74,.85,1.0)*(.74*band(fold,-.53,.13)+.32*band(fold,-.89,.08));
  result+=vec3(1.1)*band(longitude,-.66,.33)*band(fold,-.23,.6);
  result+=vec3(.9,1.,1.1)*band(longitude,-1.92,.09)*band(elevation,0.,1.8);
  result+=vec3(1.)*band(longitude,1.7,.063)*band(elevation,.38,.9);
  result+=amber*(band(abs(longitude),2.48,.37)*band(elevation,-.3,.37)+.56*band(fold,-.94,.06));
  result+=ice*.72*band(abs(longitude),2.37,.45)*band(elevation,-.45,.7);
  result+=gold*.32*band(longitude,.72,.21)*band(elevation,.13,.42);
  result*=1.-.94*band(fold,.138,.088);
  return result;
}
vec3 finishColor(vec3 hit,vec3 rd){
  vec3 norm=normal(hit);
  vec3 ref=reflect(rd,norm);
  float facing=sat(-dot(rd,norm));
  float fresnel=pow(1.-facing,3.);
  vec3 metal=light(ref)*.89;
  metal+=vec3(.06,.075,.088)*(.5+.5*sin(3.*hit.y+3.*hit.z));
  metal+=vec3(.68,.44,.23)*band(ref.y,-.28,.045)*.88;
  return metal+fresnel*.16;
}
vec2 trace(vec3 origin,vec3 rd,float maxDistance){
  float distanceAlong=0.;
  for(int step=0;step<108;step++){
    vec2 samplePoint=map(origin+rd*distanceAlong);
    if(samplePoint.x<.0006)return vec2(distanceAlong,samplePoint.y);
    distanceAlong+=samplePoint.x*.8;
    if(distanceAlong>maxDistance)break;
  }
  return vec2(maxDistance,-1.);
}
vec3 render(vec2 uv){
  vec3 eye=vec3(0.,.42,6.6);
  vec3 rd=normalize(vec3(uv*1.49,-6.70));
  float floorT=rd.y<0.?(floorLevel-eye.y)/rd.y:1e3;
  vec2 hit=trace(eye,rd,min(floorT,10.));
  if(hit.y>0.)return finishColor(eye+rd*hit.x,rd);
  vec3 backdrop=base+.035*vec3(.38,.43,.63)*exp(-2.6*length(uv));
  if(floorT<16.){
    vec3 fp=eye+rd*floorT;
    float r=length(fp.xz);
    float wave= r + .012*sin(4.*fp.x+fp.z)+.011*cos(fp.x+fp.z*2.5);
    float slope=(sin(27.*wave-ripple*2.)*.20+sin(10.*wave-ripple)*.21+sin(51.*wave)*.045)*exp(-r*.58);
    vec3 refl=reflect(rd,normalize(vec3(fp.x*slope,1.,fp.z*slope)));
    vec2 beam=trace(fp,refl,5.);
    float falloff=exp(-.42*r*r);
    vec3 pool=light(refl)*.145*falloff;
    if(beam.y>0.)pool+=finishColor(fp+refl*beam.x,refl)*.57*falloff;
    pool+=vec3(.47,.52,.61)*(.3*band(wave,1.25,.022)+.23*band(wave,1.48,.009)+.16*band(wave,1.82,.007));
    pool+=amber*.11*band(wave,1.24,.009);
    backdrop+=pool;
  }
  return backdrop;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-vec2(400.,275.))/275.;
  uv.y-=.263;
  color=vec4(clamp(render(uv),vec3(0.),vec3(1.)),1.);
}`;

function renderer() {
  const gl = canvas.getContext('webgl2', { alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const tilt = gl.getUniformLocation(program, 'tilt');
  const ripple = gl.getUniformLocation(program, 'ripple');
  return (x, y, time) => {
    gl.uniform2f(tilt, x, y);
    gl.uniform1f(ripple, time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

let draw, frame = 0, last = 0, start = 0;
let x = 0, y = 0, targetX = 0, targetY = 0, hovered = false;
function reset() {
  cancelAnimationFrame(frame);
  canvas.classList.remove('lit');
  frame = x = y = targetX = targetY = last = start = 0;
  hovered = false;
}
function tick(now) {
  if (now - last < 1000 / 34) {
    frame = requestAnimationFrame(tick);
    return;
  }
  start ||= now;
  last = now;
  x += (targetX - x) * .23;
  y += (targetY - y) * .23;
  draw(x, y, (now - start) * .002);
  canvas.classList.add('lit');
  if (Math.abs(x - targetX) + Math.abs(y - targetY) > .002) frame = requestAnimationFrame(tick);
  else if (!hovered) reset();
  else frame = 0;
}
canvas.addEventListener('pointermove', event => {
  if (!allowed.matches || event.pointerType !== 'mouse' || document.documentElement.classList.contains('paused')) return;
  if (draw === undefined) {
    try { draw = renderer(); } catch { draw = null; }
  }
  if (!draw) return;
  const rect = canvas.getBoundingClientRect();
  targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
  targetY = (event.clientY - rect.top) / rect.height * 2 - 1;
  hovered = true;
  if (!frame) frame = requestAnimationFrame(tick);
});
canvas.addEventListener('pointerleave', () => {
  if (!hovered) return;
  hovered = false;
  targetX = targetY = 0;
  if (!frame) frame = requestAnimationFrame(tick);
});
canvas.addEventListener('webglcontextlost', () => { draw = null; reset(); });
allowed.addEventListener('change', reset);
document.addEventListener('visibilitychange', reset);
})();
