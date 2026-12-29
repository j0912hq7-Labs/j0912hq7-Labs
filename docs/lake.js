/* One lake of living metal, a name standing in it, and five lit windows at its shore. WebGL2, no libraries.
   height  the lake as one texture: long swell, ripples, the letters of the name, the wet line at the foot of a window
   spikes  every spike is a spring; they are added to that texture one by one, so they can stand anywhere
   metal   the texture ray-marched; it mirrors the studio, itself, and the moving pictures in the windows
   lens    one plane in focus
   out     tone, glow, grain */
(() => {
'use strict';
const GAP = 2.05, HW = .80, HH = .45, CARD = .43, FILMS = 5, N = FILMS + 1, TAU = Math.PI * 2, half = (i) => i < FILMS ? HW : CARD;
const windowSamplers = Array.from({length: N}, (_, i) => 'uW' + i);
const windowUnits = Object.fromEntries(windowSamplers.map((name, i) => [name, i + 1]));
const VS = `#version 300 es
in vec2 a; out vec2 v; void main(){ v=a*.5+.5; gl_Position=vec4(a,0,1); }`;
const COMMON = `
#define PI 3.14159265
#define TAU 6.2831853
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h11(i),h11(i+1.),f); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
`;
const SWELL = `
uniform float uFlow; uniform vec4 uPh;
vec3 swell(vec2 p){ vec2 a=vec2(2.3,1.7),b=vec2(-1.7,3.6),c=vec2(4.4,-2.9),d=vec2(7.3,5.9); float A=dot(p,a)+uPh.x,B=dot(p,b)-uPh.y+1.1*sin(p.x*1.3+uPh.w),C=dot(p,c)+uPh.z,D=dot(p,d)-uPh.x+1.7*sin(p.y*2.1-uPh.y);
  return uFlow*vec3(sin(A)+.8*sin(B)+.42*sin(C)+.13*sin(D), a*cos(A)+.8*(b+vec2(1.43*cos(p.x*1.3+uPh.w),0.))*cos(B)+.42*c*cos(C)+.13*(d+vec2(0.,3.57*cos(p.y*2.1-uPh.y)))*cos(D)); }
`;
const HEIGHT = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 v; out vec4 o;                                               // height, slope x, slope z, heat
${COMMON}${SWELL}
uniform vec4 uDom,uNm,uHit[6]; uniform float uRise[${N}],uT,uName,uNameH,uCore,uThin; uniform sampler2D uS;
float ripple(vec2 p){ float w=0.; for(int i=0;i<6;i++){ float age=uT-uHit[i].z; if(uHit[i].w>0.&&age>0.&&age<4.){ float d=length(p-uHit[i].xy), q=d-age*.62; w+=uHit[i].w*exp(-age*1.25)*exp(-q*q*46.)*cos(q*40.)*(1.-exp(-age*14.)); } } return w; }
void main(){
  vec2 e=v*2.-1., p=uDom.xy+e*uDom.zw; float edge=smoothstep(1.,.86,abs(e.x))*smoothstep(1.,.86,abs(e.y)); float h=0.,heat=0.; vec2 g=vec2(0);
  { float q=.004, w=ripple(p); h+=w; g+=vec2(ripple(p+vec2(q,0))-w,ripple(p+vec2(0,q))-w)/q; }
  if(uName>.001){ vec2 u=(p-uNm.xy)/uNm.zw; if(all(greaterThan(u,vec2(.004)))&&all(lessThan(u,vec2(.996)))){ vec2 q=1.4/vec2(textureSize(uS,0)); float d=texture(uS,u).r-uThin;
    vec2 dg=vec2(texture(uS,u+vec2(q.x,0)).r-texture(uS,u-vec2(q.x,0)).r,texture(uS,u+vec2(0,q.y)).r-texture(uS,u-vec2(0,q.y)).r)/(2.*q*uNm.zw);
    float m=uCore*.55, x=clamp((d+m)/(uCore+m),0.,1.1), k=2.6; float A=uNameH*uName; h+=A*pow(x,k); g+=A*k*pow(x,k-1.)/(uCore+m)*dg; } }
  for(int i=0;i<${N};i++){ float r=uRise[i]; if(r<.02) continue; float hw=i<${FILMS}?${HW.toFixed(3)}:${CARD.toFixed(3)}, X=abs(p.x-float(i)*${GAP.toFixed(3)}), s=smoothstep(hw+.05,hw-.03,X)*smoothstep(0.,.2,r)*(1.+1.6*(1.-r)*r*4.), w=.030; float z=abs(p.y), k=.024*s*exp(-z/w); h+=k; g.y+=-k/w*sign(p.y); }
  vec3 w=swell(p); o=vec4(h*edge+w.x,g*edge+w.yz,heat);
}`;
const SPIKE_V = `#version 300 es
in vec2 a; in vec4 b; in vec4 c; out vec2 q; flat out vec4 k; flat out float R; uniform vec4 uDom;
void main(){ R=b.z; k=vec4(b.w,c.xyz); float s=R+length(c.xy); q=a*s; vec2 p=(b.xy+q-uDom.xy)/uDom.zw; gl_Position=vec4(p,0,1); }`;
const SPIKE_F = `#version 300 es
precision highp float; in vec2 q; flat in vec4 k; flat in float R; out vec4 o; uniform float uSharp;
void main(){ vec2 p=q; float f0=1.-length(p)/R; if(f0<=0.) discard; p-=k.yz*f0*f0; float d=sqrt(dot(p,p)+.00005), f=1.-d/R; if(f<=0.) discard; float a=k.x;
  float ex=1.75+uSharp*clamp(a,0.,.42), sh=pow(f,ex), br=f*f*(3.-2.*f), pt=.86*smoothstep(.015,.13,a);
  o=vec4(a*mix(br,sh,pt), -a*mix(6.*f*(1.-f),ex*pow(f,ex-1.),pt)/R*p/d, k.w*smoothstep(.35,.95,sh)); }`;

const METAL = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 v; layout(location=0) out vec4 oC; layout(location=1) out float oD;
${COMMON}${SWELL}
uniform vec2 uRes,uSh; uniform vec3 uRo,uAng; uniform vec4 uDom,uNear; uniform float uRise[${N}],uLit[${N}],uFilm[${N}],uTop,uLow,uT,uRough,uRimlight,uKey,uWarm,uDay,uHeat,uClear; uniform vec3 uWall; uniform vec3 uLamp; uniform vec4 uFade; uniform sampler2D uH,${windowSamplers.join(',')}; uniform float uPW[${N}];
const float GAP=${GAP.toFixed(3)}; vec2 HS=vec2(${HW.toFixed(3)},${HH.toFixed(3)}); void pick(int i){ HS=i<${FILMS}?vec2(${HW.toFixed(3)},${HH.toFixed(3)}):vec2(${CARD.toFixed(3)}); }
float gS=0.,gH=1.;
float box(vec2 q,vec2 c,vec2 h,float s){ vec2 k=h/(h+gS*.6), d=smoothstep(h+s+gS,max(h-gS*.6,0.),abs(q-c)); return d.x*d.y*k.x*k.y; }
vec3 env(vec3 d){
  float az=atan(d.x,-d.z), el=asin(clamp(d.y,-1.,1.)); vec2 q=vec2(az*cos(min(abs(el),1.35)),el); vec3 c; float back=PI-abs(az), L=0.;
  L+=exp(-pow((el-.86)/(.30+gS),2.)-pow((back+.10*sign(az))/(.95+gS),2.))*(.62+.38*sin(az*.5+.9))*.95;       // the big soft one, behind and above the viewer
  L+=box(vec2(back,el),vec2(.42*sign(az)+.30,1.06),vec2(.62,.018),.03)*1.5;
  L+=box(q,vec2(-1.60,.40),vec2(.030,.60),.045)*2.4; L+=exp(-pow((az*cos(el)-1.62)/(.22+gS),2.)-pow((el-.42)/(.42+gS),2.))*.62; L+=box(q,vec2(1.86,.40),vec2(.016,.52),.02)*1.3;
  { float nr=smoothstep(.42,1.2,uRimlight); L+=exp(-pow((el-mix(.05,.12,nr))/(mix(.13,.05,nr)+gS),2.))*uRimlight*(.55+.45*cos(az-2.2)); }       // low light along the horizon; for the name only a thin line of it, so the letters keep a dark heart
  if(uDay<.5) c=vec3(.0035,.0042,.006)+vec3(.010,.012,.017)*smoothstep(.2,1.3,el)+vec3(.93,.97,1.06)*L*uKey;
  else { float e=.09+gS*.8, w=smoothstep(uWall.x+e,uWall.x-e,abs(az)*cos(el))*smoothstep(uWall.z+e,uWall.z-e,el)*smoothstep(uWall.y-e,uWall.y+e,el);         // a white wall straight ahead, black cloth everywhere else
    c=mix(vec3(.011,.012,.016)+vec3(.030,.034,.042)*smoothstep(-.2,1.4,el),vec3(3.1),clamp(w+1.-exp(-L*.95),0.,1.)); }
  c+=vec3(1.,.30,.06)*exp(-pow((az*cos(el)+2.30)/(.16+gS),2.)-pow((el-.40)/(.46+gS),2.))*2.0*uWarm*gH;
  return c;
}
vec3 lift(vec3 y){ y=min(y,.93); vec3 a=2.51-2.43*y, b=.03-.59*y; return (-b+sqrt(b*b+.56*a*y))/(2.*a); }      // undo the tone curve, so a picture arrives as it was
float foot_(int i){ return (uRise[i]-1.)*${(HH * 2 + .06).toFixed(3)}; }
vec3 pane(int i,vec2 c,float l){ vec2 u=vec2(c.x,-c.y)/HS*.5+.5; vec3 t=${windowSamplers.map((name, i) => (i < N - 1 ? `i==${i}?` : '') + `textureLod(${name},u,l).rgb`).join(':')}; return lift(pow(t,vec3(2.2))); }
// the farther a ray travels to a window, the softer the picture
vec4 windows(vec3 P,vec3 R,float rough){
  if(R.z>-1e-3||P.z<.0) return vec4(0); float t=-P.z/R.z; vec2 q=P.xy+R.xy*t; float fi=clamp(floor(q.x/GAP+.5),0.,${FILMS}.); int i=int(fi); if(uRise[i]<.02) return vec4(0); pick(i);
  vec2 c=vec2(q.x-fi*GAP,q.y-foot_(i)-HS.y); float s=.004+rough*(.10+t*.55); vec2 e=smoothstep(HS+s,HS-s,abs(c)), k=HS/(HS+s*.7); float m=e.x*e.y*(uDay<.5?k.x*k.y:1.-pow(clamp(t*.60,0.,1.),3.2)); if(m<.001) return vec4(0);
  float lod=log2(1.+s*uPW[i]*.42); return vec4(pane(i,clamp(c,-HS+.004,HS-.004),lod)*uLit[i]*(1.-.72*uFilm[i])*m,m); }
// the light a window spills on everything close to it
vec3 spill(vec3 P,vec3 n){ vec3 c=vec3(0); for(int i=0;i<${N};i++){ if(uRise[i]<.02||uLit[i]<.01||abs(P.x-float(i)*GAP)>2.2) continue; pick(i); vec3 o=vec3(float(i)*GAP,foot_(i)+HS.y,.02)-P; o.x=sign(o.x)*max(abs(o.x)-HS.x*.7,0.); float d2=dot(o,o); vec3 l=o/sqrt(d2+1e-4); c+=pane(i,vec2(clamp(P.x-float(i)*GAP,-HS.x*.8,HS.x*.8),-.1),5.5)*uLit[i]*(1.-uFilm[i])*uRise[i]*pow(max(0.,dot(n,l)*.55+.45),2.)*exp(-d2*2.6); } return c; }
vec4 at(vec2 p){ vec2 q=(p-uDom.xy)/uDom.zw; if(max(abs(q.x),abs(q.y))>.999) return vec4(swell(p),0.); return textureLod(uH,q*.5+.5,0.); }
vec3 slope(vec4 k){ return normalize(vec3(-k.y,1.,-k.z)); }
vec3 far_(vec3 P,vec3 R){ vec4 w=windows(P,R,gS); return env(R)*(1.-w.a)+w.rgb; }
vec3 look(vec3 P,vec3 n,vec3 R){
  vec3 q=P+n*.008; float t=q.y>uTop&&R.y<0.?(uTop-q.y)/R.y:0.;
  for(int i=0;i<26;i++){ vec3 s=q+R*t; if((s.y>uTop&&R.y>=0.)||t>1.3||(s.z<0.&&q.z>0.)) break; vec4 k=at(s.xz); float d=s.y-k.x;
    if(d<0.){ vec3 m=slope(k), R2=reflect(R,m); R2.y=abs(R2.y); gS=max(gS*2.,.14); return far_(s,R2)*(.52+.40*pow(1.-max(0.,dot(m,-R)),4.))*smoothstep(-.02,.06,s.y+.01)+vec3(1.,.27,.055)*k.w*k.w*1.4*uHeat; }
    t+=max(.009,d*.5); }
  return far_(P,R);
}
void main(){
  float mn=min(uRes.x,uRes.y); vec2 s=(v*2.-1.)*uRes/mn-uSh; float cp=cos(uAng.x),sp=sin(uAng.x),cy=cos(uAng.y),sy=sin(uAng.y);
  vec3 F=vec3(sy*cp,-sp,-cy*cp), Rt=vec3(cy,0.,sy), Up=cross(Rt,F), rd=normalize(F+(Rt*s.x+Up*s.y)/uAng.z), ro=uRo; float pix=2./(mn*uAng.z);
  oC=vec4(0); oD=99.; float tl=1e5; vec3 P=vec3(0),N=vec3(0,1,0); vec4 K=vec4(0);
  if(rd.y<-1e-4){                                                    // the lake
    float t0=max((uTop-ro.y)/rd.y,0.), t1=(uLow-ro.y)/rd.y; vec2 lo=uDom.xy-uDom.zw,hi=uDom.xy+uDom.zw, i=1./(abs(rd.xz)+1e-6)*sign(rd.xz+1e-9), a=(lo-ro.xz)*i,b=(hi-ro.xz)*i, mi=min(a,b),ma=max(a,b); float ta=max(max(mi.x,mi.y),t0), tb=min(min(ma.x,ma.y),t1), tp=-ro.y/rd.y; bool hit=false;
    if(tb>ta){ float t=ta,pt=ta,lz=length(rd.xz); for(int n=0;n<140;n++){ vec3 p=ro+rd*t; float y=p.y-at(p.xz).x; if(y<0.){ hit=true; break; } pt=t; t+=clamp(y/(-rd.y+(2.1+22.*max(p.y-.02,0.))*lz),.0016+.00022*float(n),.09); if(t>tb) break; }
      if(hit&&t>ta){ float x=pt,z=t; for(int n=0;n<6;n++){ float m=.5*(x+z); vec3 p=ro+rd*m; if(p.y<at(p.xz).x) z=m; else x=m; } t=z; } if(hit) tl=t; }
    if(!hit) tl=tp;
    P=ro+rd*tl; K=at(P.xz); N=slope(K);
  }
  // a window stands in front of the shore, or it does not
  if(rd.z<-1e-4&&ro.z>0.){ float t=-ro.z/rd.z; if(t<tl){ vec2 q=ro.xy+rd.xy*t; float fi=clamp(floor(q.x/GAP+.5),0.,${FILMS}.); int i=int(fi); pick(i); if(uRise[i]>.02&&q.y>-.05){ vec2 c=vec2(q.x-fi*GAP,q.y-foot_(i)-HS.y); float px=t*pix, r=.022; vec2 d2=abs(c)-HS+r; float d=length(max(d2,0.))+min(max(d2.x,d2.y),0.)-r, m=smoothstep(px*.8,-px*.8,d);
      if(m>.001){ float lod=max(0.,log2(px*uPW[i]/(2.*HS.x))-.4); vec3 col=pane(i,c,lod)*uLit[i]; float in_=-d, bz=.0085; col*=smoothstep(bz-px*.5,bz+px*.7,in_); col+=vec3(.55,.60,.68)*(uDay<.5?.9*uKey:.5)*smoothstep(px*1.8,0.,abs(in_-px*.9))*(.07+.45*pow(clamp(c.y/HS.y*.5+.5,0.,1.),3.));
        float film=uFilm[i]; if(film>.001){                            // metal still running off the picture
          float y=c.y/HS.y*.5+.5, x=c.x*7.5+fi*7., g1=n1(x)*.62+n1(x*2.9+3.)*.38, top=mix(-.45,1.30,film)+(.5-g1)*.62*smoothstep(0.,.25,film)*smoothstep(1.,.75,film), th=top-y;
          if(th>-.02){ float ed=exp(-max(th,0.)*13.), q=.05; float s0=n1(x*1.9+uT*.05)+.5*n1(x*4.3-1.), s1=n1((x+q)*1.9+uT*.05)+.5*n1((x+q)*4.3-1.); vec2 nn=vec2((s0-s1)/q*.17+.16*sin(c.y*5.+x*.7+uT*.6)+(n1(x-.06)-n1(x+.06))*4.2*ed,-.46-.9*ed+.16*sin(c.y*7.-uT*.8+x));
            vec3 fn=normalize(vec3(nn,1.)), RR=reflect(rd,fn); gS=.07; vec3 mc=env(RR)*1.05; mc+=vec3(.75,.82,.95)*pow(ed,3.)*.55*uKey; col=mix(col,mc,smoothstep(-.004,.005,th)); } }
        oC=vec4(col*m,m); oD=t; if(m>.995) return; } } } }
  if(tl>1e4) return;
  float ndv=max(0.,dot(N,-rd)), ft=tl*pix/max(.22,-rd.y);
  { vec2 q=P.xz-uLamp.xy; gH=.04+1.15*exp(-dot(q,q)/(uLamp.z*uLamp.z)); }
  { vec2 aw=normalize(P.xz-ro.xz+1e-5)*ft*.75, sd=normalize(vec2(-aw.y,aw.x))*tl*pix*.75; vec3 na=slope(at(P.xz+aw)), nb=slope(at(P.xz+sd)); gS=clamp((length(na-N)+length(nb-N))*.9-.02,0.,.5)+uRough; }
  vec3 R=reflect(rd,N), c=look(P,N,R); float fr=pow(1.-ndv,5.); c*=mix(vec3(.84,.86,.90),vec3(1.),fr);
  vec2 dq=(P.xz-uDom.xy)/uDom.zw*.5+.5; float cav=clamp(.62+(K.x-textureLod(uH,dq,4.6).x)*7.,.22,1.); if(max(abs(dq.x-.5),abs(dq.y-.5))<.5) c*=uDay<.5?cav:mix(1.,cav,.42); else if(uDay<.5) c*=.62;
  c+=spill(P,N)*.55*(1.-uDay*.6);
  c+=(vec3(1.,.27,.055)*K.w*K.w*2.7+vec3(1.,.72,.38)*pow(K.w,5.)*2.2)*uHeat;
  float a=smoothstep(uFade.x,uFade.y,P.z)*smoothstep(uFade.z,uFade.w,-P.z)*smoothstep(uNear.y,uNear.x,abs(P.x-uNear.z));
  vec4 o=vec4(c*a,a); if(uClear>.5&&uDay<.5) o.a*=mix(clamp(max(c.r,max(c.g,c.b))*1.9,0.,1.),1.,smoothstep(.05,.20,length(K.yz)));      // still water lets the page through
  oC=oC+o*(1.-oC.a); if(oD>50.) oD=tl;
}`;

const LENS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uC,uD; uniform vec2 uTex; uniform float uFocus,uDof;
float coc(float z){ return z>50.?0.:clamp((1.-uFocus/z)*uDof,-1.,1.)*uTex.y*.030; }
void main(){
  float z=textureLod(uD,v,0.).r, c0=coc(z), R=abs(c0); vec2 px=1./uTex;
  { float m=R; for(int i=0;i<16;i++){ float a=float(i)*.785+.4; vec2 q=v+px*vec2(cos(a),sin(a))*uTex.y*(i<8?.010:.023); float zq=textureLod(uD,q,0.).r, cq=coc(zq); cq=zq>50.?0.:-cq; if(cq>(i<8?.008:.020)*uTex.y||i<8) m=max(m,cq); } R=max(R,m*.92); }
  vec4 s=textureLod(uC,v,0.); float w=1.; if(R<.7){ o=s; return; }
  float lod=clamp(log2(R*.30),0.,3.);
  for(int i=0;i<34;i++){ float r=sqrt((float(i)+.5)/34.)*R, a=float(i)*2.39996; vec2 q=v+px*r*vec2(cos(a),sin(a)); float zz=textureLod(uD,q,0.).r, c=abs(coc(zz)); if(zz>50.) c=R;
    float k=smoothstep(r-1.,r+1.,zz>z+.02?min(c,max(abs(c0),.01)):c); vec4 t=textureLod(uC,q,lod); k*=1.+dot(t.rgb,vec3(.33))*.5; s+=t*k; w+=k; }
  o=s/w;
}`;
const OUT = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uC; uniform vec2 uTex; uniform float uGain,uBloom,uGrain,uT,uFadeAll,uDay;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 tone(vec3 c){ c*=uGain; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2)); }
vec4 PM(vec2 u){ vec4 c=textureLod(uC,u,0.); if(c.a<.002) return vec4(0); return vec4(tone(c.rgb/c.a)*c.a,c.a); }
float key(vec4 c){ return dot(c.rgb,vec3(.3,.59,.11))+c.a*.22; }
vec4 clean(vec2 u){
  vec2 e=.75/uTex; vec4 m=PM(u),a=PM(u-e),b=PM(u+vec2(e.x,-e.y)),c=PM(u+vec2(-e.x,e.y)),d=PM(u+e); float A=key(a),B=key(b),G=key(c),D=key(d),M=key(m),lo=min(M,min(min(A,B),min(G,D))),hi=max(M,max(max(A,B),max(G,D)));
  if(hi-lo<max(.05,hi*.12)) return m; vec2 k=vec2(G+D-A-B,A+G-B-D); k*=1./(min(abs(k.x),abs(k.y))+max((A+B+G+D)*.03,.008)); k=clamp(k,-7.,7.)/uTex;
  vec4 p=.5*(PM(u-k*.1667)+PM(u+k*.1667)), q=p*.5+.25*(PM(u-k*.5)+PM(u+k*.5)); float Q=key(q); return Q<lo||Q>hi?p:q;
}
void main(){
  vec4 c=clean(v);
  if(uBloom>.001){ vec3 b=vec3(0); for(int i=3;i<8;i++){ vec4 z=textureLod(uC,v,float(i)); b+=max(min(z.rgb,vec3(4.))-.42,0.); } b*=.085*uBloom; b=b/(1.+max(b.r,max(b.g,b.b))*.7); if(uDay<.5){ c.rgb+=b*(1.-c.rgb*.7); c.a=max(c.a,min(1.,max(b.r,max(b.g,b.b))*.9)); } }
  if(uDay>.5) c.rgb=min(c.rgb*1.022,vec3(c.a)); c.rgb+=(h21(gl_FragCoord.xy+fract(uT*7.)*133.)-.5)*uGrain*c.a; o=clamp(c,0.,1.)*uFadeAll;
}`;

// distance from the edge of the letters, in world units, positive inside
function letters(lines, font, world, res) {
  const [w, h] = [Math.round(world[0] * res), Math.round(world[1] * res)], c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', {willReadFrequently: true}); x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
  if (!(w > 8 && h > 8)) return {w: 1, h: 1, s: new Float32Array([-1]), pts: [], core: .07};
  let px = 100; x.font = `400 ${px}px ${font}`; x.letterSpacing = -.02 * px + 'px'; const ms = lines.map((s) => x.measureText(s)), wide = Math.max(...ms.map((m) => m.actualBoundingBoxLeft + m.actualBoundingBoxRight)), n = lines.length, pad = .16 * res;
  px *= Math.min((w - 2 * pad) / wide, (h - 2 * pad) / (100 * (.98 + (n - 1) * .96))); x.font = `400 ${px}px ${font}`; x.letterSpacing = -.02 * px + 'px';
  lines.forEach((s, i) => { const m = x.measureText(s); x.fillText(s, n > 1 ? pad + m.actualBoundingBoxLeft : w / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, h / 2 + px * (.265 + (i - (n - 1) / 2) * .96)); });
  const d = x.getImageData(0, 0, w, h).data, INF = 1e12, N = w * h, A = new Float32Array(N), qx = new Float32Array(N), qy = new Float32Array(N), D = new Float64Array(N).fill(INF), near = new Int32Array(N).fill(-1); for (let i = 0; i < N; i++) A[i] = d[i * 4 + 3] / 255;
  // where the outline really passes inside every edge pixel: slanted strokes stay smooth in the reflections
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i, a = A[k]; if (a <= 0 || a >= 1 && A[k - 1] > 0 && A[k + 1] > 0 && A[k - w] > 0 && A[k + w] > 0) continue;
    let u = 2 * (A[k + 1] - A[k - 1]) + A[k - w + 1] - A[k - w - 1] + A[k + w + 1] - A[k + w - 1], v = 2 * (A[k + w] - A[k - w]) + A[k + w - 1] - A[k - w - 1] + A[k + w + 1] - A[k - w + 1]; const l = Math.hypot(u, v); if (!(l > 0)) continue; u /= l; v /= l;
    const p = Math.max(Math.abs(u), Math.abs(v)), r = Math.min(Math.abs(u), Math.abs(v)), t = .5 * r / p, e = a < t ? .5 * (p + r) - Math.sqrt(2 * p * r * a) : a < 1 - t ? (.5 - a) * p : Math.sqrt(2 * p * r * (1 - a)) - .5 * (p + r); qx[k] = i + u * e; qy[k] = j + v * e; D[k] = 0; near[k] = k; }
  const m = Math.max(w, h), f = new Float64Array(m), F = new Int32Array(m), V = new Int32Array(m), Z = new Float64Array(m + 1);
  const run = (at, st, len) => { for (let i = 0; i < len; i++) { f[i] = D[at + i * st]; F[i] = near[at + i * st]; } let k = 0; V[0] = 0; Z[0] = -INF; Z[1] = INF; for (let i = 1; i < len; i++) { let s; do { const r = V[k]; s = (f[i] - f[r] + i * i - r * r) / (i - r) / 2; } while (s <= Z[k] && --k > -1); k++; V[k] = i; Z[k] = s; Z[k + 1] = INF; } for (let i = 0, k = 0; i < len; i++) { while (Z[k + 1] < i) k++; const r = V[k]; D[at + i * st] = f[r] + (i - r) * (i - r); near[at + i * st] = F[r]; } };
  for (let i = 0; i < w; i++) run(i, w, h); for (let j = 0; j < h; j++) run(j * w, 1, w);
  const s = new Float32Array(N); for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) { const e = near[k]; let b = INF; if (e >= 0) for (let y = -w; y <= w; y += w) for (let n = e + y - 1; n < e + y + 2; n++) if (near[n] === n) { const u = i - qx[n], v = j - qy[n], q = u * u + v * v; if (q < b) b = q; } s[k] = (A[k] >= .5 ? 1 : -1) * Math.sqrt(b) / res; }
  // spikes stand along the middle of every stroke
  let core = 0; for (let i = 0; i < N; i++) if (s[i] > core) core = s[i]; const cand = []; for (let i = 0; i < N; i++) if (s[i] > core * .60) cand.push(i); cand.sort((a, b) => s[b] - s[a]); const pts = [], step = core * .7, cell = new Map(), key = (a, b) => a * 4096 + b;
  for (const i of cand) { const X = (i % w) / res, Y = Math.floor(i / w) / res, a = Math.floor(X / step), b = Math.floor(Y / step); let ok = true; for (let u = -1; u < 2 && ok; u++) for (let v = -1; v < 2 && ok; v++) for (const p of cell.get(key(a + u, b + v)) || []) if ((p[0] - X) ** 2 + (p[1] - Y) ** 2 < step * step) { ok = false; break; } if (!ok) continue; const p = [X, Y, s[i]]; pts.push(p); const k = key(a, b); cell.has(k) ? cell.get(k).push(p) : cell.set(k, [p]); }
  const blur = (st, len, n) => { const t = new Float32Array(len); for (let r = 0; r < n; r++) { const at = st === 1 ? r * w : r; for (let i = 0; i < len; i++) t[i] = s[at + i * st]; for (let i = 0; i < len; i++) { const g = (k) => t[Math.min(len - 1, Math.max(0, i + k))]; s[at + i * st] = .38 * g(0) + .24 * (g(1) + g(-1)) + .07 * (g(2) + g(-2)); } } }; for (let k = 0; k < 2; k++) { blur(1, w, h); blur(w, h, w); }
  return {w, h, s, pts, core};
}

function Lake(canvas, opt = {}) {
  const gl = canvas.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep}); if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
  const nameFormat = gl.getExtension('OES_texture_float_linear') ? gl.R32F : gl.R16F;
  const prog = (vs, fs, at) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); p[t] = h; } for (const i in at) gl.bindAttribLocation(p, +i, at[i]); gl.linkProgram(p); return p; };
  const Q = {0: 'a'}, P = {height: prog(VS, HEIGHT, Q), spike: prog(SPIKE_V, SPIKE_F, {0: 'a', 1: 'b', 2: 'c'}), metal: prog(VS, METAL, Q), lens: prog(VS, LENS, Q), out: prog(VS, OUT, Q)}, U = {}, par = gl.getExtension('KHR_parallel_shader_compile'); let state = 0;
  function ready() {
    if (state) return state > 0; if (par) for (const k in P) if (!gl.getProgramParameter(P[k], par.COMPLETION_STATUS_KHR)) return false;
    for (const k in P) { const p = P[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error('shader', k, gl.getShaderInfoLog(p[gl.VERTEX_SHADER]), gl.getShaderInfoLog(p[gl.FRAGMENT_SHADER]), gl.getProgramInfoLog(p)); state = -1; return false; } const u = U[k] = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = [gl.getUniformLocation(p, a.name), a.type]; } }
    state = 1; return true;
  }
  const quad = gl.createVertexArray(), tri = gl.createBuffer(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const T2 = gl.TEXTURE_2D, L = gl.LINEAR, NN = gl.NEAREST, MM = gl.LINEAR_MIPMAP_LINEAR, HF = gl.HALF_FLOAT;
  const tex = (min, mag, k = T2) => { const t = gl.createTexture(); gl.bindTexture(k, t); gl.texParameteri(k, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(k, gl.TEXTURE_MAG_FILTER, mag); gl.texParameteri(k, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(k, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
  const tH = tex(MM, L), tS = tex(L, L), tC = tex(MM, L), tD = tex(NN, NN), tB = tex(MM, L), tW = windowSamplers.map(() => tex(MM, L)), fh = gl.createFramebuffer(), fb = gl.createFramebuffer(), fl = gl.createFramebuffer(), maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE); let HX = 0, HZ = 0; gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  function checkTarget() { if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('Lake framebuffer is incomplete'); }
  function relief(x, z) { x = Math.min(x, maxT); z = Math.min(z, maxT); if (x === HX && z === HZ) return; HX = x; HZ = z; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(T2, tH); gl.texImage2D(T2, 0, gl.RGBA16F, HX, HZ, 0, gl.RGBA, HF, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fh); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T2, tH, 0); checkTarget(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  relief(...(opt.relief || [2048, 768])); gl.bindTexture(T2, tS); gl.texImage2D(T2, 0, nameFormat, 1, 1, 0, gl.RED, gl.FLOAT, new Float32Array([-1]));
  const pw = new Float32Array(N).fill(2), ph = new Int32Array(N).fill(2), fit = document.createElement('canvas'), fx = fit.getContext('2d'); fit.width = 720; fit.height = 720; const black = new Uint8Array([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255]); for (const t of tW) { gl.bindTexture(T2, t); gl.texImage2D(T2, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, black); gl.generateMipmap(T2); }
  // whole: a small picture on a white card, with this much margin
  function picture(i, src, whole) {
    let w = src.videoWidth || src.naturalWidth || src.width, h = src.videoHeight || src.naturalHeight || src.height;
    if (!w || !h) return;
    if (whole) { fx.imageSmoothingEnabled = false; fx.fillStyle = '#fff'; fx.fillRect(0, 0, 720, 720); fx.drawImage(src, 720 * whole, 720 * whole, 720 * (1 - 2 * whole), 720 * (1 - 2 * whole)); src = fit; w = h = 720; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(T2, tW[i]);
    if (pw[i] === w && ph[i] === h) gl.texSubImage2D(T2, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, src);
    else { gl.texImage2D(T2, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); pw[i] = w; ph[i] = h; }
    gl.generateMipmap(T2);
  }
  let W = 0, H = 0, w = 0, h = 0, dpr = 1;

  // spikes: a loose lattice over the whole shore, and a row of them along the strokes of the name
  const pos = [], NAME = {x: 0, z: 0, w: 1, h: 1, core: .07, n0: 0}; const D = .098; let count = 0, inst = null, a, vel, lx, lz, ht; const va = gl.createVertexArray(), ib = gl.createBuffer();
  { let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647 - .5; for (let j = 0, z = -.42; z < 4.1; j++, z += D * .866) for (let x = -2.9; x < FILMS * GAP + 2.9; x += D) pos.push([x + (j & 1 ? D / 2 : 0) + r() * D * .26, z + r() * D * .26, D * 1.36 * (1 + r() * .22), 0, r() * TAU * 2]); NAME.n0 = pos.length; }
  function alloc() { count = pos.length; a = new Float32Array(count); vel = new Float32Array(count); lx = new Float32Array(count); lz = new Float32Array(count); ht = new Float32Array(count); inst = new Float32Array(count * 8); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, tri2); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, inst.byteLength, gl.DYNAMIC_DRAW); for (const [i, o] of [[1, 0], [2, 16]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, o); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null); }
  const tri2 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri2); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); alloc();
  function name(lines, font, cx, cz, world, res = 380) { const n = letters(lines, font, world, res); gl.bindTexture(T2, tS); gl.texImage2D(T2, 0, nameFormat, n.w, n.h, 0, gl.RED, gl.FLOAT, n.s); Object.assign(NAME, {x: cx - world[0] / 2, z: cz - world[1] / 2, w: world[0], h: world[1], core: n.core}); pos.length = NAME.n0; for (const p of n.pts) pos.push([NAME.x + p[0], NAME.z + p[1], n.core * .95, 1, (p[0] * 7.3 + p[1] * 13.1) % TAU]); alloc(); return n.pts.length; }
  let top = 0, live = 0;
  // o: clock, dom, gain, name (0..1), foot per window, mag [x,z,strength], hits, calm [x0,x1]: where the lake stays flat, loop (seconds)
  function step(dt, o) {
    const sub = Math.max(1, Math.ceil(dt / .0125)), h = dt / sub, C = o.clock, F = (f) => o.loop ? Math.max(1, Math.round(f * o.loop / TAU)) * TAU / o.loop : f, f1 = F(.72), f2 = F(.53), f3 = F(1.35), f4 = F(3.1), f5 = F(2.2), mg = o.mag || [0, 0, 0], hits = o.hits || [], [X0, Z0, HXw, HZw] = o.dom, foot = o.foot || [], kl = 1 - Math.exp(-dt * 8), gain = o.gain ?? .2; top = 0; live = 0;
    for (let i = 0; i < count; i++) {
      const p = pos[i], x = p[0], z = p[1]; if (Math.abs(x - X0) > HXw || Math.abs(z - Z0) > HZw) { a[i] = vel[i] = 0; continue; }
      let tg, R = p[2]; const s = p[4];
      if (p[3]) { const e = .5 + .5 * Math.sin(x * 2.1 - C * f3 + .8 * Math.sin(z * 3 + C * f1)); tg = (o.name ?? 0) * NAME.core / .07 * ((o.nameLow ?? .014) + (o.nameHigh ?? .14) * Math.pow(e, 5) * (.55 + .45 * Math.sin(C * f4 + s))); }
      else {
        const e = .5 + .5 * Math.sin(x * 1.55 + 1.9 * Math.sin(z * 1.35 + C * f2) - C * f1), g = .5 + .5 * Math.sin(z * 2.6 - x * .8 + C * f2 * 1 + 1.4 * Math.sin(x * 1.1 - C * f1)), en = Math.pow(Math.max(0, e * g - .22) / .78, 1.4); tg = gain * en * (.62 + .38 * Math.sin(C * f3 + s)) ;
        const wi = Math.round(x / GAP), k = wi >= 0 && wi < N ? foot[wi] || 0 : 0; if (k > .001 && z > .02) { const q = Math.max(0, Math.abs(x - wi * GAP) - half(wi) + .06), v = .5 + .5 * Math.sin(x * 9.3 + C * f4 + 1.3 * Math.sin(x * 4.1 - C * f3)); tg += k * Math.exp(-q * q * 60) * Math.exp(-Math.pow((z - .13) / .16, 2)) * (.35 + .65 * v * v); }
        if (o.calm) for (const c of o.calm) { const w = Math.min(1, Math.max(0, (x - c[0]) / (c[1] - c[0]))); tg *= 1 - c[2] * (1 - w * w * (3 - 2 * w)); }
        if (o.near) for (const c of o.near) { const w = Math.min(1, Math.max(0, (c[1] - z) / (c[1] - c[0]))); tg *= 1 - c[2] * (1 - w * w * (3 - 2 * w)); }
      }
      const own = !p[3] && o.name > .01 && x > NAME.x && x < NAME.x + NAME.w && z > NAME.z && z < NAME.z + NAME.h ? 1 - o.name : 1, big = p[3] ? NAME.core / .07 : 1; tg *= own;
      let tx = .008 * Math.sin(C * f3 + s * 1.9), tz = .008 * Math.cos(C * f5 + s * 2.3);
      if (mg[2] > .001) { const dx = mg[0] - x, dz = mg[1] - z, d2 = dx * dx + dz * dz, w = Math.exp(-d2 / (o.reach ?? .055)), far = Math.exp(-d2 / .30) * (1 - w); tg = tg * (1 - .55 * far * mg[2]) + mg[2] * own * (p[3] ? (o.name ?? 0) * (o.namePull ?? .17) * big : o.pull ?? .24) * w * w; const k = mg[2] * Math.exp(-d2 / .085) * .55; tx += dx * k; tz += dz * k; }
      for (let n = 0; n < sub; n++) { const up = tg > a[i]; vel[i] += ((tg - a[i]) * (up ? 170 : 60) - vel[i] * (up ? 14 : 12)) * h; a[i] = Math.max(0, a[i] + vel[i] * h); }
      for (const q of hits) { const age = C - q[2]; if (age > 0 && age < 3) { const d = Math.hypot(x - q[0], z - q[1]) - age * .62; vel[i] += q[3] * 190 * Math.exp(-d * d * 80) * Math.exp(-age * 1.3) * dt; } }
      lx[i] += (tx - lx[i]) * kl; lz[i] += (tz - lz[i]) * kl; const hot = mg[2] > .001 && o.glow ? o.glow * Math.exp(-((mg[0] - x) ** 2 + (mg[1] - z) ** 2) / .045) * Math.min(1, a[i] * 6) : 0; ht[i] += (hot - ht[i]) * (1 - Math.exp(-dt * 5));
      if (a[i] < .0012) continue; if (a[i] > top) top = a[i]; const j = live++ * 8; inst[j] = x; inst[j + 1] = z; inst[j + 2] = R; inst[j + 3] = a[i]; inst[j + 4] = lx[i]; inst[j + 5] = lz[i]; inst[j + 6] = ht[i]; inst[j + 7] = 0;
    }
  }
  function size(cw, ch, d, ss) {
    dpr = d; W = Math.max(2, Math.round(cw * d)); H = Math.max(2, Math.round(ch * d)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } const nw = Math.max(2, Math.round(W * ss)), nh = Math.max(2, Math.round(H * ss)); if (nw === w && nh === h) return; w = nw; h = nh; gl.activeTexture(gl.TEXTURE0);
    for (const [t, f, g] of [[tC, gl.RGBA16F, gl.RGBA], [tB, gl.RGBA16F, gl.RGBA], [tD, gl.R16F, gl.RED]]) { gl.bindTexture(T2, t); if (t !== tD) gl.texParameteri(T2, gl.TEXTURE_MAX_LEVEL, Math.min(8, Math.floor(Math.log2(Math.max(w, h))))); gl.texImage2D(T2, 0, f, w, h, 0, g, HF, null); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T2, tC, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, T2, tD, 0); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); checkTarget(); gl.bindFramebuffer(gl.FRAMEBUFFER, fl); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T2, tB, 0); checkTarget(); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  const set = (k, vals) => { const u = U[k]; gl.useProgram(P[k]); for (const n in vals) { const e = u[n]; if (!e) continue; const x = vals[n], l = e[0]; switch (e[1]) { case gl.FLOAT: x.length ? gl.uniform1fv(l, x) : gl.uniform1f(l, x); break; case gl.FLOAT_VEC2: gl.uniform2fv(l, x); break; case gl.FLOAT_VEC3: gl.uniform3fv(l, x); break; case gl.FLOAT_VEC4: gl.uniform4fv(l, x); break; default: gl.uniform1i(l, x); } } };
  const bind = (i, t, k = T2) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(k, t); };
  const base = {t: 0, ro: [0, .5, 2.6], pitch: .14, yaw: 0, f: 1.9, sh: [0, 0], dom: [0, .95, 2, 1.1], name: 0, nameH: .15, thin: .24, rough: .018, horizon: 0, rise: windowSamplers.map((_, i) => +(i < FILMS)), lit: new Array(N).fill(1), film: new Array(N).fill(0), key: 1, warm: .6, lamp: [0, .6, .4], day: 0, wall: [.42, .34, .88], clear: 0, heat: 1, flow: .0035, hits: [], sharp: 8, fade: [-1.2, -.1, -4.4, -3.4], side: [2.4, 3.4, 0], dof: .6, focus: 2.6, gain: 1, bloom: 1, grain: .03, alpha: 1};
  function render(st) {
    if (!ready() || !W) return false; const s = Object.assign({}, base, st), hits = new Float32Array(24); s.hits.slice(-6).forEach((q, i) => hits.set(q, i * 4));
    let hit = 0; for (const q of s.hits) if (s.t > q[2] && s.t - q[2] < 4) hit = Math.max(hit, q[3]);
    gl.disable(gl.BLEND); gl.bindVertexArray(quad); bind(0, tS); bind(1, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fh); gl.viewport(0, 0, HX, HZ);
    set('height', {uDom: s.dom, uNm: [NAME.x, NAME.z, NAME.w, NAME.h], uPh: s.ph || [s.t * .52, s.t * .43, s.t * .61, s.t * .2], uHit: hits, uRise: s.rise, uT: s.t, uFlow: s.flow, uName: s.name, uNameH: s.nameH * NAME.core / .07, uCore: NAME.core * (1 - s.thin), uThin: NAME.core * s.thin, uS: 0}); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (live) { gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst.subarray(0, live * 8)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); set('spike', {uDom: s.dom, uSharp: s.sharp}); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, live); gl.disable(gl.BLEND); gl.bindVertexArray(quad); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); tW.forEach((t, i) => bind(i + 1, t)); bind(0, tH); gl.generateMipmap(T2); gl.viewport(0, 0, w, h);
    set('metal', {uRes: [w, h], uSh: s.sh, uRo: s.ro, uAng: [s.pitch, s.yaw, s.f], uDom: s.dom, uRise: s.rise, uLit: s.lit, uFilm: s.film, uTop: top * 1.12 + s.nameH * NAME.core / .07 * s.name * 1.05 + hit * .9 + s.flow * 2.4 + .034, uLow: -s.flow * 2.4 - hit * .6 - .002, uT: s.t, uRough: s.rough, uRimlight: s.horizon, uKey: s.key, uFlow: s.flow, uPh: s.ph || [s.t * .52, s.t * .43, s.t * .61, s.t * .2], uWarm: s.warm, uLamp: s.lamp, uDay: s.day, uHeat: s.heat, uClear: s.clear, uWall: s.wall, uFade: s.fade, uNear: [s.side[0], s.side[1], s.side[2] ?? 0, 0], uH: 0, ...windowUnits, uPW: pw}); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); bind(1, null); bind(0, tC); gl.generateMipmap(T2); let out = tC;
    if (s.dof > .01) { bind(1, tD); gl.bindFramebuffer(gl.FRAMEBUFFER, fl); set('lens', {uC: 0, uD: 1, uTex: [w, h], uFocus: s.focus, uDof: s.dof}); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); bind(0, tB); gl.generateMipmap(T2); out = tB; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); bind(0, out); set('out', {uC: 0, uTex: [w, h], uGain: s.gain, uBloom: s.bloom, uGrain: s.grain, uT: s.t, uFadeAll: s.alpha, uDay: s.day}); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
  }
  return {gl, canvas, ready, relief, size, lose() { const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }, step, render, picture, name, NAME, base, GAP, HW, HH, CARD, get failed() { return state < 0; }, get live() { return live; }, get inst() { return inst; }, get top() { return top; }};
}
Lake.FILMS = FILMS;
window.Lake = Lake;
})();
