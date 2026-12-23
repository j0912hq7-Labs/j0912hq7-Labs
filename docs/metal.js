/* metal.js: one pool of liquid metal in screen space. WebGL2, no libraries, the home page's own copy.
   Pass 1 (half size): every drop, bridge, letter and frame is a distance with a surface normal; they are joined smoothly, the way mercury joins.
   Pass 2 (full size): edges, reflections from a lit studio (matcap), films behind, the floor, and drops that bend what is behind them.
   Barbs and threads are worked out again at full size in pass 2, each with its own normal, so a tip stays a point; pass 1 only remembers which two are nearest.
   Black metal is a second skin: a signed distance says where it ends, so its edge is as sharp as any other.
   Every drop, bridge and barb travels in one small float texture, so there is no limit from uniforms.
   Units are CSS pixels, y down. Same input, same picture: nothing in here keeps state. */
(() => {
'use strict';
const ND = 48, NL = 64, NX = 220, NR = 4, DW = 256, DH = 9;
const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const DEC = `#version 300 es
precision highp float;precision highp sampler2D;uniform sampler2D t;uniform vec2 rg;out vec4 o;
vec3 at(ivec2 p,int k){ivec2 s=textureSize(t,0);p=clamp(p,ivec2(0),ivec2(s.x-1,s.y/2-1));return texelFetch(t,p+ivec2(0,k*s.y/2),0).rgb*255.;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 a=at(p,0),b=at(p,1);float nx=0.,ny=0.,w=0.;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){float k=(i==0?2.:1.)*(j==0?2.:1.);nx+=k*at(p+ivec2(i,j),0).b;ny+=k*at(p+ivec2(i,j),1).b;w+=k;}
o=vec4((a.r*256.+a.g)/65535.*2.*rg.x-rg.x,(nx/w-128.)/127.,(ny/w-128.)/127.,(b.r*256.+b.g)/65535.*rg.y);}`;
const SHARED = `
uniform sampler2D dat;uniform float tm;
vec4 T(int i,int r){return texelFetch(dat,ivec2(i,r),0);}
/* a barb or a thread: a round bar with a hollow waist, bent, with its own normal. e is the distance, m the normal, k how far its root runs into what it grows from */
void barb(vec2 p,int i,out float e,out vec2 m,out float k,out float ink){
 vec4 a=T(i,5),b=T(i,6),c=T(i,7),f=T(i,8);vec2 ax=a.zw;float L=max(length(ax),1e-3);vec2 u=ax/L,z=p-a.xy;bool th=f.y>.5;
 float h=clamp(dot(z,u)/L,0.,1.),w=th?4.*h*(1.-h):h*h;h=clamp(dot(z-c.xy*w,u)/L,0.,1.);w=th?4.*h*(1.-h):h*h;h=clamp(dot(z-c.xy*w,u)/L,0.,1.);w=th?4.*h*(1.-h):h*h;
 vec2 v=z-ax*h-c.xy*w;float l=length(v),g=1.-h,g3=g*g*g,h4=h*h*h*h,rm=max(b.y,tm),ra=max(b.x-rm,0.),rb=max(b.z-rm,0.);
 float r=rm+ra*(b.w*g+(1.-b.w)*g3*g)+rb*h4*h,s=clamp((5.*rb*h4-ra*(b.w+4.*(1.-b.w)*g3))/L,-1.6,1.6);
 s*=min(1.,L/(b.x*1.5+.01));e=(l-r)/sqrt(1.+s*s*.5);m=(v/max(l,1e-3)*clamp(l/r,0.,1.)-u*s)/sqrt(1.+s*s);
 vec2 up=vec2(-u.y,u.x);up*=dot(up,vec2(-.62,-.78))<0.?-1.:1.;m=mix(up*.93-u*s*.2,m,ss(1.2,4.6,r/tm));
 if(f.w>0.){vec2 y=p-a.xy-ax-(th?vec2(0):c.xy);float ly=length(y),eb=ly-f.w,kk=f.w*1.1,hh=max(kk-abs(e-eb),0.)/kk,ww=eb<e?1.-.5*hh:.5*hh;e=min(e,eb)-hh*hh*kk*.25;m=mix(m,y/max(ly,1e-3)*clamp(ly/f.w,0.,1.),ww);}
 float gk=1.-h*L/max(L,c.w*1.6),k3=gk*gk*gk;k=th?max(c.w*k3*k3,b.z*.25*h4*h4):c.w*k3*gk;ink=c.z;}
/* a barb that points at the reader: a hollow cone standing on the surface, seen from above. Its slope is added to the slope under it */
void bump(vec2 p,int i,float d,inout vec2 n){vec4 a=T(i,5),b=T(i,6);vec2 z=p-a.xy,Q=a.zw;float R=b.x,A=dot(Q,Q)-R*R,B=R*R-dot(z,Q),C=dot(z,z)-R*R;if(C>0.||A>-1e-3)return;
 float s=clamp((sqrt(max(B*B-A*C,0.))-B)/A,0.,1.);vec2 e=z-Q*s;float l=max(length(e),1e-3);e/=l;float g=2.*b.y*s/max(R-dot(e,Q),R*.2)*ss(0.,-R*.3,d)*ss(0.,1.6,l);vec2 t=n/sqrt(max(1.-dot(n,n),.05))+e*g;n=t/sqrt(1.+dot(t,t));}
`;
const FIELD = `#version 300 es
precision highp float;precision highp sampler2D;
float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec2 ss(vec2 a,vec2 b,vec2 x){vec2 t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
uniform vec2 V;uniform float q,K,Kg;uniform int nd,nl,nx,soft;uniform float pf;${SHARED}uniform sampler2D shp;uniform vec4 G,Gb;uniform vec4 Gm;uniform float Gg,Gg2;
uniform int nr;uniform vec4 Ra[${NR}],Rb[${NR}],Rc[${NR}],Rd[${NR}];
layout(location=0) out vec4 o;layout(location=1) out vec4 o1;
float d;vec2 n;float c,ik=16.,iv=16.;
void add(float e,vec2 m,float g,float k){k=max(k,.01);float h=max(k-abs(d-e),0.)/k,w=e<d?1.-.5*h:.5*h;d=min(d,e)-h*h*k*.25;n=mix(n,m,w);c=mix(c,g,w);ik=mix(ik,iv,w);}
float cutmax(float a,float b,float k,out float w){float h=max(k-abs(a-b),0.)/k;w=b>a?1.-.5*h:.5*h;return max(a,b)+h*h*k*.25;}
void main(){vec2 p=vec2(gl_FragCoord.x,V.y*q-gl_FragCoord.y)/q;d=1e4;n=vec2(0);c=0.;
 float e1=9.,e2=9.,eb=1e3,ct=1e3;int i1=-1,i2=-1,ib=-1;vec2 cv=vec2(0);                                                // which barbs are near, and how far the black has crept out of their roots
 for(int i=0;i<nx;i++){vec4 a=T(i,5),f=T(i,8),b=T(i,6);vec2 z=p-a.xy;float lz=length(z);
  if(f.x>0.&&.56*lz<f.x+40.){float o=float(i)*1.7,an=atan(z.y,z.x),e=length(z*vec2(1.12,z.y>0.?.70:1.16))*(1.+.13*sin(an*3.+o)+.07*sin(an*5.-o*2.))-f.x,h=max(24.-abs(ct-e),0.)/24.,w=e<ct?1.-.5*h:.5*h;ct=min(ct,e)-h*h*6.;cv=mix(cv,z/max(lz,1e-3),w);}
  if(f.y>2.5)continue;if(f.y>1.5){float e=lz/b.x;if(e<1.&&e<eb){eb=e;ib=i;}continue;}
  vec4 y=T(i,7);if(lz>length(a.zw)+b.x+length(y.xy)+f.w+max(34.,y.w))continue;float e,k,s;vec2 m;barb(p,i,e,m,k,s);
  if(soft>0){iv=s;add(e,m,-.3,max(k,3.));}else{e/=max(k,5.);if(e<e1){e2=e1;i2=i1;e1=e;i1=i;}else if(e<e2){e2=e;i2=i;}}}
 if(G.z>0.){                                                  // letters: Gb is their box in film pixels, Gm = growth front, melt, thinning, time
  float s=G.z/2560.;vec2 f=(p-G.xy)/s;float melt=Gm.y;
  float w1=sin(f.x*.0123+1.7)*.5+.5,w2=sin(f.x*.0291+4.1)*.5+.5,a=melt*(.10+.34*w1*w2);
  f.y-=Gg2*Gg2*70.;f.y=Gb.y+(f.y-Gb.y)/(1.+a);f.x+=melt*7.*sin(f.y*.021+f.x*.006);
  vec2 u=clamp(f,Gb.xy+2.,Gb.zw-2.);float away=length(f-u);vec2 sz=Gb.zw-Gb.xy;vec4 t=texture(shp,(u-Gb.xy)/sz);
  float yy=(f.y-Gb.y)/sz.y,bd=sin(t.w*.031+1.1);float cutn=Gm.z*(.25+.75*ss(0.,420.,t.w))-2.*melt*bd,e=t.x+away+cutn,bul=(5.+Gm.z*.5)*exp(-(t.w-Gm.x+26.)*(t.w-Gm.x+26.)/900.)*step(Gm.x,1500.);vec2 m=t.yz*(1.+max(t.x,0.)/31.)/max(1.-(cutn-bul)/31.,.2);m*=min(1.,1./max(length(m),1e-3));if(away>0.)m=normalize(f-u);
  vec2 ex=vec2(4.,0.)/sz;vec2 uv=(u-Gb.xy)/sz;vec2 gt=vec2(texture(shp,uv+ex.xy).w-texture(shp,uv-ex.xy).w,texture(shp,uv+vec2(0.,4./sz.y)).w-texture(shp,uv-vec2(0.,4./sz.y)).w);
  float fr=t.w-Gm.x;e-=bul;float w;vec2 fn=gt/(length(gt)+1e-4)*clamp(1.+fr/34.,0.,1.);
  if(Gm.x<1500.){e=cutmax(e,fr,30.,w);m=mix(m,fn,w);}
  float skin=ss(3.,-9.,ct),lip=(ct+4.)/3.4;m+=cv*.62*exp(-lip*lip);m*=min(1.,.999/max(length(m),1e-3));iv=clamp(ct,-16.,16.);
  add(e*s-(2.6*min(1.,s*2.)+pf)*skin,m,-max(Gg,.3),max(.01,soft>0?14.*skin:0.));}
 float over=1e3;for(int j=0;j<nr;j++){vec4 R=Ra[j],Rm=Rb[j];float Rg=Rc[j].x;vec2 Rt=Rc[j].yz;                                                // the frame: a round bar bent into a rounded rectangle, growing from the middle of its lower side
  vec2 x=p-R.xy;float cr=Rm.x,tb=Rm.y;vec2 a=abs(x),b=R.zw-cr,k=a-b;
  float e=length(max(k,0.))+min(max(k.x,k.y),0.)-cr;vec2 g=(k.x>0.&&k.y>0.)?k/max(length(k),1e-3):(k.x>k.y?vec2(1,0):vec2(0,1));g*=sign(x);
  float arc=cr*1.5708,s;if(k.x>0.&&k.y>0.){float t=atan(k.y,k.x);s=x.y>0.?b.x+cr*(1.5708-t):b.x+arc+2.*b.y+cr*t;}
  else if(k.x>k.y)s=b.x+arc+b.y-x.y;else s=x.y>0.?a.x:b.x*2.+2.*arc+2.*b.y-a.x;
  float al=b.x*2.+2.*arc+2.*b.y,rw=1e3,sg=0.,nz=5.*sin(s*.047+1.)+3.5*sin(s*.113+e*.21)+e*.8*sin(s*.031+2.);if(Rd[j].x>Rd[j].y){float du=sign(x.x)*s-(b.x+arc*1.5+2.*b.y);sg=du>-al&&du<0.||du>al?1.:-1.;du=abs(du);du=min(du,2.*al-du);float ha=du-Rd[j].x*al,ta=Rd[j].y*al-du;rw=max(ha,ta)+nz;sg*=ha>ta?1.:-1.;}
  float cn=ct+nz*.55,sk=max(ss(4.,-10.,rw),ss(3.,-9.,cn)*.6),lq=(cn+4.)/3.4;iv=min(16.-32.*Rc[j].w,clamp(min(cn,rw),-16.,16.));
  float fr=s-Rm.z-sign(x.x)*Rm.w*ss(0.,120.,s),wob=(1.+sk*(.16+.13*sin(s*.021+.7)+.09*sin(s*.053))+.34*exp(-(rw+14.)*(rw+14.)/240.))*(1.+.75*Rt.y*exp(-(fr+tb*2.6)*(fr+tb*2.6)/(tb*tb*7.)))*(1.-.34*Rt.y*ss(tb*26.,tb*4.,-fr))*(1.+.13*x.y/R.w),hl=2.*(b.x+b.y+arc),en=ss(0.,60.,s)*ss(0.,60.,hl-s),pa=s*.0173+1.+sign(x.x)*.9,pb=s*.041+Rt.x*.35;vec2 ga=abs(g),along=vec2(sign(x.x)*(x.y>0.?ga.y:-ga.y),-ga.x);wob*=1.+en*(.06*sin(pa)+.035*sin(pb));float tw=tb*wob,cp=Rm.z<hl+tb*3.?max(fr+tw,0.):0.,q0=max(length(vec2(e,cp)),1e-3),dd=q0-tw;vec2 m=(g*e+along*cp)/q0*clamp(1.+dd/tw,0.,1.)-along*en*(1.-min(cp,1.))*(.11*cos(pa)+.10*cos(pb));
  m+=cv*.4*exp(-lq*lq)-along*sg*.45*exp(-(rw+4.)*(rw+4.)/14.);m*=min(1.,.999/max(length(m),1e-3));add(dd,m,-max(Rg,.3),min(K,tb*2.));if(rw<900.)over=max(rw,dd*1.6-3.);}
 ik=min(ik,clamp(over,-16.,16.));
 for(int i=0;i<nl;i++){vec4 A=T(i,2),B=T(i,3);iv=16.-32.*T(i,4).x;vec2 pa=p-A.xy,ba=A.zw-A.xy;float bl=max(length(ba),1e-3),h=clamp(dot(pa,ba)/(bl*bl),0.,1.),g=1.-h,mid=B.y-.5*(B.x+B.z),r=mix(B.x,B.z,h*h*(3.-2.*h))+mid*16.*g*g*h*h;float rb=max(B.z,.01);vec2 vb=p-A.zw;float lb=length(vb),eb=lb-rb;if(r<.15&&(rb<.3||eb>30.))continue;float sl=clamp((6.*g*h*(B.z-B.x)+mid*32.*g*h*(g-h))/bl,-3.,3.);vec2 v=pa-ba*h;float l=length(v);sl*=ss(0.,1.,bl/(max(B.x,B.z)*1.2+1.))*exp(-max(l-r,0.)/(r+6.));float ee=r<.15?1e3:(l-r)/sqrt(1.+sl*sl*.5);vec2 nn=(v/max(l,1e-3)*clamp(l/max(r,.15),0.,1.)-ba/bl*sl)/sqrt(1.+sl*sl),nb=vb/max(lb,1e-3)*clamp(lb/rb,0.,1.);float kk=rb*.45+.01,hh=max(kk-abs(ee-eb),0.)/kk,ww=eb<ee?1.-.5*hh:.5*hh;ee=min(ee,eb)-hh*hh*kk*.12;nn=mix(nn,nb,ww);add(ee,nn,B.w,min(K,max(r,rb*.6)*1.5)*(B.w<-.305?.15:1.));if(B.w>0.){float w=clamp(.5-(l-r)*.5,0.,1.)*ss(0.,.5,B.w);d=mix(d,l-r,w);n=mix(n,v/max(l,1e-3)*clamp(l/r,0.,1.),w);c=mix(c,B.w,w);}}
 for(int i=0;i<nd;i++){vec4 A=T(i,0),Y=T(i,1);if(A.z<.2)continue;vec2 e=Y.xy,v=(p-A.xy)/e;float l=length(v),z=clamp(1.-l*l/(A.z*A.z),0.,1.);vec2 g=v/e;float gl=length(g);iv=16.;vec2 dn=g/sqrt(gl*gl+z*A.z*A.z);
  if(Y.z>=1.)iv=-16.;else if(Y.z>0.){float x=v.x/A.z,f=1.25-2.5*Y.z+.15*sin(x*5.1+Y.w)+.08*sin(x*11.7+Y.w*2.3);iv=clamp((f-v.y/A.z)*A.z,-16.,16.);float lp=(iv+4.)/3.4;dn.y-=.5*exp(-lp*lp);dn*=min(1.,.999/max(length(dn),1e-3));}   // the black slides down the drop and leaves it bright
  iv=min(iv,clamp(ct,-16.,16.));add((l-A.z)*l/max(gl,1e-3),dn,A.w,min(K,A.z*1.1));}
 o=vec4(d,n,c);o1=vec4(clamp(ik/32.+.5,0.,1.),float(i1+1)/255.,float(i2+1)/255.,float(ib+1)/255.);}`;
const SHOW = `#version 300 es
precision highp float;precision highp sampler2D;
float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec2 ss(vec2 a,vec2 b,vec2 x){vec2 t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
uniform vec2 V;uniform float q,T0;${SHARED}uniform sampler2D fld,mat,f0,f1,mdr,ikt,ink;uniform vec4 S0,S1,C0,C1;uniform vec2 A;uniform vec4 clip;uniform vec4 pol;
uniform vec3 flo;uniform int mq;uniform vec4 rip[8];uniform float lens,heat,glow;uniform vec4 mir;uniform vec3 hot;uniform vec4 coc;
out vec4 o;
vec4 F(vec2 p){return texture(fld,vec2(p.x/V.x,1.-p.y/V.y));}
vec3 film(sampler2D t,vec4 r,vec2 p,bool soft){vec2 u=(p-r.xy)/r.zw;vec2 e=soft?ss(vec2(0.),vec2(.06,.05),u)*ss(vec2(0.),vec2(.06,.05),1.-u):step(vec2(0.),u)*step(u,vec2(1.));return texture(t,clamp(u,0.,1.)).rgb*e.x*e.y;}
float box(vec2 p,vec4 C,float r){vec2 k=abs(p-C.xy-C.zw*.5)-C.zw*.5+r;return length(max(k,0.))+min(max(k.x,k.y),0.)-r;}
vec3 cut(sampler2D t,vec3 c,vec4 S,vec4 C,float r,float a,vec2 p){float e=clamp(.5-box(p,C,r)*q,0.,1.);if(e<=0.)return c;vec2 u=(p-C.xy)/C.zw;float open=ss(0.,.35,a*1.5-distance(u,vec2(.5,1.))*.75);return mix(c,film(t,S,p,false),e*open);}
/* coc: how much, the line it starts from, how soft that line is */
float cocoa(vec2 p){return coc.x<=0.?0.:coc.x*ss(coc.y-coc.z,coc.y+coc.z,p.x+V.x*.012*sin(p.y*.011+T0*.5));}
vec3 ground(vec2 p){if(coc.x<=0.)return vec3(0);vec2 z=(p-vec2(V.x*(coc.w>.5?.60:.5),V.y*(coc.w>.5?.44:.32)))/V.y;float k=coc.x*ss(coc.y-coc.z*4.,coc.y+coc.z*4.,p.x);
 return k*(vec3(.106,.067,.043)+vec3(.120,.066,.036)*exp(-dot(z*vec2(.95,1.35),z*vec2(.95,1.35))*1.9)+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/200.);}
vec3 gold(vec3 c){float l=dot(c,vec3(.30,.50,.20));vec3 g=l<.42?mix(vec3(.075,.034,.016),vec3(.66,.42,.21),l/.42):mix(vec3(.66,.42,.21),vec3(1.,.92,.75),min(1.,(l-.42)/.55));return g+max(l-1.,0.)*.4;}
vec3 choc(vec3 c,vec2 n){float l=dot(c,vec3(.30,.50,.20)),d=clamp(.42-n.y*.62-n.x*.26,0.,1.);return vec3(.30,.145,.075)*(.16+.92*d*d)+vec3(1.,.80,.58)*l*1.15;}
vec3 scene(vec2 p){vec3 c=ground(p);if(A.x>0.){if(clip.y>.5){float w=p.y-flo.x;c+=film(f0,S0,p,true)*A.x*(flo.y<=0.?1.:w>0.?.6*exp(-w/flo.z):1.-.4*ss(-8.,0.,w));}else c=cut(f0,c,S0,C0,clip.x,A.x,p);}
 if(A.y>0.){if(clip.w>.5)c+=film(f1,S1,p,true)*A.y;else c=cut(f1,c,S1,C1,clip.z,A.y,p);}return c;}
/* a still pool under a long soft light. Seen from low down: far away it is a mirror of the light, close by it is dark. Rings travel on it. */
vec3 lake(vec2 p,out vec2 off){float t=(p.y-pol.x)/(V.y*.62),z=1./(max(t,0.)+.085),x=(p.x-V.x*.5)/V.y*z;vec2 n=vec2(.010*sin(x*1.7+T0*.31)+.006*sin(x*3.1-z*1.3-T0*.23),.012*sin(z*1.9-T0*.35+x*.6)+.006*sin(z*3.7+T0*.27));float far=ss(11.8,6.,z);n*=far;
 for(int i=0;i<8;i++){if(rip[i].w<=0.)continue;float ti=(rip[i].y-pol.x)/(V.y*.62),zi=1./(max(ti,0.)+.085),xi=(rip[i].x-V.x*.5)/V.y*zi;vec2 e=vec2(x-xi,(z-zi)*.8);float l=length(e),a=rip[i].z,g=a*1.25,w=cos((l-g)*13.)*exp(-abs(l-g)*3.2)*exp(-a*1.15)*rip[i].w*ss(0.,.12,a)*far;n+=e/max(l,.02)*w*.20;}
 off=vec2(n.x*300.,n.y*160.)*(.25+t);float el=.055+.62*t+n.y*1.7,az=(p.x/V.x-.5)*1.15+n.x*2.6;
 float s1=ss(.085,.13,el)*ss(.46,.15,el)*(.35+.65*ss(.30,.12,el))*ss(.66,.10,abs(az+.05)),s2=ss(.055,.02,abs(abs(az)-.66))*ss(.02,.2,el)*ss(.75,.45,el),s3=ss(.46,.50,el)*ss(.60,.55,el)*ss(.34,.10,abs(az-.12)),wa=(az-.36)/.10,wb=(el-.445)/.022,w=exp(-wa*wa-wb*wb);
 vec3 c=vec3(.014,.016,.020)+vec3(.80,.86,.95)*(s1*.62+s2*.30+s3*.10)+vec3(1.,.44,.16)*w*.55+vec3(.5,.56,.66)*exp(-max(el,0.)*26.)*.42;return c*(.30+.70*exp(-t*1.35));}
vec3 metal(vec2 n,vec2 p,float rnd){float l=length(n);if(l>.999)n*=.999/l;l=min(l,.999);
 vec2 m=n+vec2(.26,.20)*(p/V-.5)*(1.-l*l)+.030*(1.-l*l)*vec2(sin(p.y*.027+p.x*.008+T0*.5),cos(p.x*.023-p.y*.011-T0*.4));
 m*=min(1.,.985/max(length(m),1e-3));vec3 c=mix(texture(mat,.5+m*.485).rgb,texture(mdr,.5+m*.485).rgb,rnd);if(mir.x>0.){bool own=mir.w<3.;vec2 u=own?(p-S1.xy)/S1.zw:.5+mir.yz*n*(1.+.25*l*l);vec3 s=textureLod(f1,clamp(u,.04,.96),mir.w).rgb;float w=mir.x*(own?ss(1.02,.965,length((u-vec2(.5,.5045))/mir.yz)):ss(.96,.35,l));c=mix(c,own?s/1.12+c*c*.30*(1.-mir.x):s*1.25+c*c*.55,w);}float rim=pow(l,7.);float dn=ss(.05,.95,m.y);c*=1.-.34*dn;c+=vec3(.55,.60,.68)*rim*.35*(1.-.8*dn);return c*1.12;}
/* black metal: almost no light of its own, a cold narrow edge, one small window, a grain of orange */
vec3 goo(vec2 n,vec2 p){float l=length(n);n*=min(1.,.999/max(l,1e-3));l=min(l,.999);vec2 m=n+vec2(.20,.14)*(p/V-.5)*(1.-l*l)+.022*(1.-l*l)*vec2(sin(p.y*.031+T0*.6),cos(p.x*.027-T0*.5));m*=min(1.,.985/max(length(m),1e-3));return texture(ink,.5+m*.485).rgb;}
void join(inout vec4 f,inout float ik,float e,vec2 m,float k,float s){k=max(k,.01);float h=max(k-abs(f.x-e),0.)/k,w=e<f.x?1.-.5*h:.5*h;f.x=min(f.x,e)-h*h*k*.25;f.yz=mix(f.yz,m,w);ik=mix(ik,s,w);}
vec4 look(vec2 p,float px){float lift=0.;vec2 uv=vec2(p.x/V.x,1.-p.y/V.y);vec4 f=texture(fld,uv);float ik=(texture(ikt,uv).r-.5)*32.;ivec2 ts=textureSize(ikt,0);ivec3 id=ivec3(texelFetch(ikt,clamp(ivec2(uv*vec2(ts)),ivec2(0),ts-1),0).gba*255.+.5)-1;
 if(id.x>=0){float e,k,s;vec2 m;barb(p,id.x,e,m,k,s);join(f,ik,e,m,k,s);if(id.y>=0){barb(p,id.y,e,m,k,s);join(f,ik,e,m,k,s);}}if(id.z>=0&&f.x<0.){vec2 n=f.yz;bump(p,id.z,f.x,n);lift=ss(.04,.45,length(n-f.yz))*ss(24.,40.,T(id.z,6).x*(V.x<820.?2.2:1.));f.yz=n;}
 float bk=clamp(.5-ik*px*.8,0.,1.),a=clamp(.5-f.x*px,0.,1.)*max(ss(-1.,-.45,f.w),bk);vec3 c=vec3(0);if(a>0.){if(bk<1.)c=metal(f.yz,p,ss(-.28,-.03,f.w))*(1.-.6*exp(-max(ik,0.)*.24)*step(ik,15.));float kc=cocoa(p);if(kc>0.)c=mix(c,gold(c),kc);
  if(f.w>.02){float k=ss(.05,.95,f.w),l=dot(f.yz,f.yz);vec2 b=f.yz*lens*(.42+.30*l);vec3 s=vec3(scene(p-b*.965).r,scene(p-b).g,scene(p-b*1.035).b)*1.06;float e=ss(.55,1.,l);c=mix(c,s*(1.-.55*e)+c*(.035+.80*e),k);}
  if(bk>0.){float l=length(f.yz);vec3 g=goo(f.yz*min(1.,mix(1.-clamp(-f.x/62.,0.,.6),1.,lift)/max(l,1e-3)),p);if(kc>0.)g=mix(g,choc(g,f.yz),kc);c=mix(c,g,bk);}}
 return vec4(c,a);}
void main(){vec2 p=vec2(gl_FragCoord.x,V.y*q-gl_FragCoord.y)/q;vec3 c=scene(p);
 vec4 f=F(p);float gl=max(exp(-max(f.x,0.)/glow)-.05,0.)*.10*ss(-1.,-.2,f.w)*ss(-8.,8.,(texture(ikt,vec2(p.x/V.x,1.-p.y/V.y)).r-.5)*32.);c+=mix(vec3(.80,.87,1.),vec3(1.,.70,.38),cocoa(p))*gl*(1.-A.y*step(box(p,C1,clip.z),0.)*(1.-clip.w))*(1.-A.x*step(box(p,C0,clip.x),0.)*(1.-clip.y));
 vec2 po=vec2(0);if(pol.w>0.&&p.y>pol.x-2.){vec3 l=lake(p,po);float t=(p.y-pol.x)/(V.y*.62),z=1./(max(t,0.)+.085),d=length(vec2((p.x-pol.y)/V.y*z,(z-3.2)*.5)),in_=ss(pol.z,pol.z*.93-.02,d)*ss(-1.,1.,p.y-pol.x);l+=vec3(.8,.87,1.)*exp(-abs(d-pol.z*.96)*26.)*.5*ss(9.,3.,pol.z);c=mix(c,l,in_*pol.w);}
 if(flo.y>0.&&p.y>flo.x-30.){float dep=p.y-flo.x,wv=0.;vec2 off=vec2(0);
  for(int i=0;i<8;i++){if(rip[i].w<=0.||pol.w>0.)continue;vec2 e=(p-vec2(rip[i].x,flo.x))*vec2(1.,3.4);float l=length(e),g=rip[i].z*260.,w=sin((l-g)*.11)*exp(-abs(l-g)*.026)*exp(-rip[i].z*2.3)*rip[i].w*ss(0.,.10,rip[i].z);wv+=w;off+=e/max(l,1.)*w*9.;}
  off+=po;if(dep>0.&&dep<flo.z*6.){vec2 r=vec2(p.x+off.x+(1.2+dep*.035)*sin(dep*.075+T0*.9)+dep*.03*sin(p.x*.011-T0*.6),flo.x-dep*1.04-off.y);
   float b=.30+dep*.020;vec4 a=vec4(0);for(int i=-mq;i<=mq;i++){vec4 s=look(r+vec2(float(i)*dep*.02,float(i)*b*2.),1./(1.+b*1.2));vec2 z=r+vec2(float(i)*dep*.02,float(i)*b*2.);if(A.y>0.&&clip.w<.5&&s.a<1.){float w=clamp(.5-box(z,C1,clip.z),0.,1.)*A.y*(1.-s.a);s.rgb=s.rgb*s.a+film(f1,S1,z,false)*w*.8;s.a+=w;s.rgb/=max(s.a,1e-3);}if(A.x>0.&&clip.y<.5&&s.a<1.){float w=clamp(.5-box(z,C0,clip.x),0.,1.)*A.x*(1.-s.a);s.rgb=s.rgb*s.a+film(f0,S0,z,false)*w*.8;s.a+=w;s.rgb/=max(s.a,1e-3);}a+=vec4(s.rgb*s.a,s.a);}a/=float(2*mq+1);float k=flo.y*exp(-dep/flo.z);c=mix(c,a.rgb*.62,a.a*k*.95);}
  float edge=ss(-14.,3.,dep);c+=vec3(.78,.86,1.)*edge*flo.y*(max(wv,0.)*max(wv,0.)*.55+max(wv,0.)*.05);}
 vec4 m=look(p,q);c=mix(c,m.rgb,m.a);
 if(heat>0.){float h=heat*exp(-distance(p,hot.xy)/hot.z);c+=vec3(1.,.40,.13)*h*(m.a*.55*dot(m.rgb,vec3(.33))+.05);}
 o=vec4(c,1);}`;

window.Metal = (canvas) => {
  const gl = canvas.getContext('webgl2', {alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance'}); if (!gl) return null;
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const ext = gl.getExtension('KHR_parallel_shader_compile'), par = (t, f) => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f === gl.NEAREST ? f : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const prog = (fs) => { const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, VS), b = sh(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); return {p, a, b, u: {}}; };
  const P = {dec: prog(DEC), field: prog(FIELD), show: prog(SHOW)}; let state = 0;
  const U = (P, n) => (n in P.u ? P.u[n] : (P.u[n] = gl.getUniformLocation(P.p, n)));
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); par(t, gl.LINEAR); return t; };
  gl.bindVertexArray(gl.createVertexArray()); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  const films = [], ink = tex(), dat = gl.createTexture(), ikt = gl.createTexture(), fd = gl.createFramebuffer(), D = new Float32Array(DW * DH * 4), slot = (i) => films[i] || (films[i] = {t: tex(), stale: true, mip: false}), mat = tex(), mdr = tex(), fld = gl.createTexture(), fb = gl.createFramebuffer(), shp = gl.createTexture(); let raw = null, rg = null, box = [0, 0, 1, 1], hasShape = false, W = 1, H = 1, q = 1, fw = 1, fh = 1, fq = .5;
  const api = {
    failed: false, ND, NL, NX, NR, gl, soft: false,
    ready() {
      if (state) return state > 0; if (gl.isContextLost()) return false;
      if (ext && !Object.values(P).every((x) => gl.getProgramParameter(x.p, ext.COMPLETION_STATUS_KHR))) return false;
      for (const x of Object.values(P)) if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) { console.warn('metal.js', gl.getShaderInfoLog(x.b) || gl.getProgramInfoLog(x.p)); state = -1; api.failed = true; return false; }
      state = 1; return true;
    },
    size(w, h, k) { if (w === W && h === H && k === q && canvas.width === Math.round(w * k)) return; W = w; H = h; q = k; canvas.width = Math.round(w * k); canvas.height = Math.round(h * k); fq = Math.max(.3, k * .5); fw = Math.round(w * fq); fh = Math.round(h * fq); gl.bindTexture(gl.TEXTURE_2D, fld); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, fw, fh, 0, gl.RGBA, gl.HALF_FLOAT, null); par(fld, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fld, 0); gl.bindTexture(gl.TEXTURE_2D, ikt); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, fw, fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); par(ikt, gl.LINEAR); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, ikt, 0); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); gl.bindTexture(gl.TEXTURE_2D, dat); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, DW, DH, 0, gl.RGBA, gl.FLOAT, null); par(dat, gl.NEAREST); if (!gl.isContextLost() && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) api.failed = true; },
    matcap(im, i) { gl.bindTexture(gl.TEXTURE_2D, [mat, mdr, ink][i || 0]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); par(0, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); },
    shape(im, m) { raw = im; rg = [m.d, m.T]; box = m.box; },
    film(i, el) { try { const s = slot(i); gl.bindTexture(gl.TEXTURE_2D, s.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, el); s.stale = true; return true; } catch (_) { return false; } },
    render(s) {
      if (raw) {                                                          // the packed letters are unpacked once, on the GPU
        const t = tex(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, raw); par(t, gl.NEAREST); const w = raw.naturalWidth || raw.width, h = (raw.naturalHeight || raw.height) / 2;
        gl.bindTexture(gl.TEXTURE_2D, shp); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); par(shp, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, fd); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, shp, 0);
        gl.viewport(0, 0, w, h); gl.useProgram(P.dec.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U(P.dec, 't'), 0); gl.uniform2f(U(P.dec, 'rg'), rg[0], rg[1]); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.deleteTexture(t); raw = null; hasShape = true;
      }
      if (s.barbs.length / 16 > NX || s.links.length / 8 > NL || s.drops.length / 4 > ND) { if (!P.full) console.warn('metal.js: more pieces than fit', s.barbs.length / 16, s.links.length / 8, s.drops.length / 4); P.full = true; } const f = P.field, nd = Math.min(ND, s.drops.length / 4), nl = Math.min(NL, s.links.length / 8), nx = Math.min(NX, s.barbs.length / 16);
      for (let i = 0; i < nd; i++) for (let j = 0; j < 4; j++) { D[i * 4 + j] = s.drops[i * 4 + j]; D[(DW + i) * 4 + j] = s.shape[i * 4 + j]; }
      for (let i = 0; i < nl; i++) { for (let j = 0; j < 4; j++) { D[(DW * 2 + i) * 4 + j] = s.links[i * 8 + j]; D[(DW * 3 + i) * 4 + j] = s.links[i * 8 + 4 + j]; } D[(DW * 4 + i) * 4] = s.tint[i]; }
      for (let i = 0; i < nx; i++) for (let r = 0; r < 4; r++) for (let j = 0; j < 4; j++) D[(DW * (5 + r) + i) * 4 + j] = s.barbs[i * 16 + r * 4 + j];
      gl.bindTexture(gl.TEXTURE_2D, dat); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, DW, DH, gl.RGBA, gl.FLOAT, D);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, fw, fh); gl.useProgram(f.p); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, dat); gl.uniform1i(U(f, 'dat'), 7); gl.uniform1i(U(f, 'nx'), nx); gl.uniform1i(U(f, 'soft'), s.soft ? 1 : 0); gl.uniform1f(U(f, 'pf'), s.puff || 0); gl.uniform1f(U(f, 'tm'), .55 / q); gl.uniform1f(U(f, 'Kg'), W < 820 ? .5 : 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shp); gl.uniform1i(U(f, 'shp'), 0);
      gl.uniform2f(U(f, 'V'), W, fh / fq); gl.uniform1f(U(f, 'q'), fq); gl.uniform1f(U(f, 'K'), s.k || 40); gl.uniform1i(U(f, 'nd'), nd); gl.uniform1i(U(f, 'nl'), nl);
      const g = hasShape && s.glyph; gl.uniform4f(U(f, 'G'), g ? g.x : 0, g ? g.y : 0, g ? g.w : 0, 0); if (g) { gl.uniform4fv(U(f, 'Gb'), box); gl.uniform4f(U(f, 'Gm'), g.front, g.melt || 0, g.thin || 0, s.t); gl.uniform1f(U(f, 'Gg'), g.ghost || 0); gl.uniform1f(U(f, 'Gg2'), g.fall || 0); }
      const rs = (s.rings || []).slice(0, NR); gl.uniform1i(U(f, 'nr'), rs.length); if (rs.length) { gl.uniform4fv(U(f, 'Ra'), new Float32Array(rs.flatMap((r) => [r.x, r.y, r.hw, r.hh]))); gl.uniform4fv(U(f, 'Rb'), new Float32Array(rs.flatMap((r) => [r.corner, r.tube, r.front ?? 1e5, r.lag || 0]))); gl.uniform4fv(U(f, 'Rc'), new Float32Array(rs.flatMap((r) => [r.ghost || 0, s.t, r.young || 0, r.ink || 0]))); gl.uniform4fv(U(f, 'Rd'), new Float32Array(rs.flatMap((r) => [...(r.wave || [0, 0]), 0, 0]))); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const c = P.show; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(c.p);
      const none = [0, 0, 1, 1], A = s.a, B = s.b, ta = slot(A ? A.i : B ? B.i : 0), tb = slot(B ? B.i : A ? A.i : 0);
      [['fld', fld], ['mat', mat], ['f0', ta.t], ['f1', tb.t], ['mdr', mdr], ['ikt', ikt], ['ink', ink], ['dat', dat]].forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U(c, n), i); });
      gl.activeTexture(gl.TEXTURE3); if (s.mirror > 0) { if (tb.stale || !tb.mip) gl.generateMipmap(gl.TEXTURE_2D); if (!tb.mip) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); tb.mip = true; tb.stale = false; } else if (tb.mip) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); tb.mip = false; }
      gl.uniform2f(U(c, 'V'), W, canvas.height / q); gl.uniform1f(U(c, 'q'), q); gl.uniform1f(U(c, 'T0'), s.t); gl.uniform1i(U(c, 'mq'), W < 820 ? 0 : 1); gl.uniform1f(U(c, 'tm'), .55 / q); gl.uniform4fv(U(c, 'S0'), A ? A.rect : none); gl.uniform4fv(U(c, 'S1'), B ? B.rect : none); gl.uniform4fv(U(c, 'C0'), A && A.clip || none); gl.uniform4fv(U(c, 'C1'), B && B.clip || none); gl.uniform2f(U(c, 'A'), A ? A.alpha : 0, B ? B.alpha : 0);
      gl.uniform4f(U(c, 'clip'), A ? A.corner || 0 : 0, A && A.clip ? 0 : 1, B ? B.corner || 0 : 0, B && B.clip ? 0 : 1); gl.uniform4fv(U(c, 'pol'), s.pool || [0, 0, 0, 0]); gl.uniform3f(U(c, 'flo'), s.floor ? s.floor.y : 0, s.floor ? s.floor.k : 0, s.floor ? s.floor.fade : 1);
      const R4 = new Float32Array(32); (s.ripples || []).slice(-8).forEach((x, i) => { R4[i * 4] = x.x; R4[i * 4 + 1] = x.y || 0; R4[i * 4 + 2] = x.age; R4[i * 4 + 3] = x.amp; }); gl.uniform4fv(U(c, 'rip'), R4); gl.uniform1f(U(c, 'lens'), s.lens || 0); gl.uniform1f(U(c, 'glow'), s.glow || 14); gl.uniform4f(U(c, 'mir'), s.mirror || 0, ...(s.look || [.50, .52, 3.6])); gl.uniform4f(U(c, 'coc'), ...(s.coc || [0, 0, 1, 0])); gl.uniform1f(U(c, 'heat'), s.heat ? s.heat[3] : 0); gl.uniform3f(U(c, 'hot'), s.heat ? s.heat[0] : 0, s.heat ? s.heat[1] : 0, s.heat ? s.heat[2] : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
  return api;
};
})();
