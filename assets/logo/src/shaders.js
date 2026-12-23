// GLSL. The leaf, the wood behind it, the twig, and the lens.
const NOISE = `
float hash(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y*3.7); }
vec2 hash2(vec2 p){ return vec2(hash(p),hash(p+57.31)); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=w*noise(p); p=p*2.03+vec2(17.1,9.2); w*=.5; } return a; }
vec3 film(vec3 x){ x=max(x,0.); x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.),vec3(1./2.2)); }
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
`;
const HEAD = `#version 300 es
precision highp float; precision highp int;
`;
// the wood behind: far out of focus, so everything is soft discs of light
export const WOOD = HEAD + `in vec2 u; out vec4 o; uniform vec2 view; uniform float time, drop, dusk, mist; uniform vec3 page;` + NOISE + `
vec3 hue(float h){ vec3 a=mix(vec3(.62,.14,.05),vec3(.80,.16,.05),dusk), b=mix(vec3(.80,.40,.16),vec3(1.,.42,.10),dusk), c=mix(vec3(.93,.80,.60),vec3(1.,.62,.24),dusk), d=mix(vec3(.48,.33,.15),vec3(.34,.13,.04),dusk);
  return h<.35?mix(a,b,h/.35):h<.7?mix(b,c,(h-.35)/.35):mix(d,a,(h-.7)/.3); }
void main(){
  vec2 p=u*view/240.; float s=drop/240.;                       // p: -1..1 over the short side
  vec2 sun=mix(vec2(-.75,-1.15),vec2(.95,-.62),dusk)-vec2(0,s*.10);
  float up=clamp(.5-.33*(p.y+s*.22),0.,1.);
  vec3 lo=mix(vec3(.30,.135,.050),vec3(.040,.014,.008),dusk), hi=mix(vec3(1.05,.72,.40),vec3(.34,.105,.032),dusk);
  vec3 c=mix(lo,hi,smoothstep(0.,1.,up));
  // masses of foliage, light and dark
  float m=fbm(p*1.1+vec2(3.,s*.22)); c*=mix(vec3(1.),mix(vec3(.60,.27,.12),vec3(.35,.15,.08),dusk),smoothstep(.40,.72,m));
  c+=hue(.30+.3*fbm(p*2.+vec2(9.,s*.22)))*mix(.42,.20,dusk)*smoothstep(.44,.78,fbm(p*1.7+vec2(20.,s*.22+4.)));
  // trunks
  for(int i=0;i<5;i++){ float f=float(i),x=-1.75+f*.84+.3*sin(f*5.1)+.05*(p.y+s*.2)*sin(f*3.), w=.05+.055*hash(vec2(f,3.));
    c*=1.-mix(.50,.74,dusk)*smoothstep(w+.09,w-.05,abs(p.x-x)); }
  c+=mix(vec3(1.,.82,.55)*.55,vec3(1.,.36,.085)*1.25,dusk)*exp(-dot(p-sun,p-sun)*mix(.8,1.6,dusk));
  // discs of light, four depths
  for(int L=0;L<4;L++){ float l=float(L),g=2.1+l*1.15; vec2 q=p*g+vec2(l*7.3,s*(.30-.03*l)*g+l*3.1), id=floor(q);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 k=id+vec2(x,y),r=hash2(k+l*31.); float h=hash(k*1.7+l*11.);
      float d=length(q-k-r), R=.30+.42*hash(k+5.7), on=pow(hash(k+91.3+l),6.);
      on*=.72+.28*sin(time*(.5+h)+h*40.);
      float disc=smoothstep(R,R-.17,d)*(.74+.26*smoothstep(R*.45,R,d));
      float lit=.25+1.2*exp(-dot((k+r)/g-p*0.-sun-vec2(l*7.3,s*(.30-.03*l)*g+l*3.1)/g,(k+r)/g-sun-vec2(l*7.3,s*(.30-.03*l)*g+l*3.1)/g)*.75);
      c+=hue(h)*disc*on*lit*mix(.62,1.05,dusk); } }
  // haze, and the page it turns into
  c=mix(c,mix(vec3(1.08,.80,.50),vec3(.20,.065,.026),dusk),mix(.22,.10,dusk)+.26*up*(1.-dusk));
  c*=1.-.20*dot(p,p)*mix(.5,1.,dusk)*.35;
  vec3 g=film(c*mix(.80,.84,dusk));
  g*=mix(vec3(1.06,.988,.955),vec3(1.),dusk);
  float v=clamp(mist*1.5-.5*fbm(p*1.4+vec2(time*.10,s*.2)),0.,1.); v=v*v*(3.-2.*v); v=mist>=1.?1.:v;
  o=vec4(mix(g,page,v),1.); }`;
export const QUAD = `#version 300 es
out vec2 u; void main(){ vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2); u=vec2(q.x*2.-1.,1.-q.y*2.); gl_Position=vec4(q*2.-1.,0,1); }`;

const PLACE = `uniform vec2 view; uniform mat3 turn; uniform vec3 pos; uniform float size;
vec4 lens(vec3 q){ float w=(1300.-q.z)/1300.; return vec4(q.x/view.x,-q.y/view.y,-q.z/3000.*w,w); }`;
export const LEAF_V = `#version 300 es
precision highp float; layout(location=0) in vec2 g; out vec2 P; out vec3 N,Q; ` + PLACE + `
uniform vec4 bend; uniform float seed,time,shade;                // bend: fold, curl, ripple, flutter
float rib(float y){ float a=min(abs(y)/212.,1.),t=a; for(int i=0;i<4;i++){ float f=(3.*(1.-t)*(1.-t)*t*40.+3.*(1.-t)*t*t*120.+t*t*t*212.)/212.-a; t-=f*.8; } return -sign(y)*(3.*(1.-t)*(1.-t)*t*52.+3.*(1.-t)*t*t*86.); }
vec3 shape(vec2 p){ float s=p.x-rib(p.y),v=p.y/212.,e=smoothstep(10.,120.,abs(s));
  float z=bend.x*(sqrt(s*s+240.)-15.)+bend.y*v*v*62.+bend.y*.35*v*s*.45;
  z+=bend.z*e*13.*sin(p.y*.043+seed*3.+sign(s)*1.3)+bend.z*(1.+v)*4.*sin(p.y*.02+p.x*.035+seed);
  z+=bend.w*(e*9.*sin(p.y*.03-time*7.+seed)+(1.+v)*(1.+v)*5.*sin(time*4.3+seed*2.));
  return vec3(p.x-bend.x*s*.12*abs(bend.x),p.y*(1.-.05*bend.y*bend.y*v*v),z); }
void main(){ P=g; vec3 a=shape(g),b=shape(g+vec2(2,0))-a,c=shape(g+vec2(0,2))-a; N=turn*normalize(cross(b,c)); Q=turn*a*size+pos;
  vec3 q=Q; if(shade>0.) q=vec3(Q.xy+max(Q.z,0.)*vec2(.18,.30)+vec2(2.,4.)*shade,0.); gl_Position=lens(q); }`;
export const LEAF_F = HEAD + `in vec2 P; in vec3 N,Q; out vec4 o;
uniform sampler2D ma,mb; uniform float seed,time,dusk,shade,still,frost,open,far,glow,tone; uniform vec3 cLine,cLeaf;` + NOISE + `
void main(){
  vec2 uv=P/512.+.5; vec4 a=texture(ma,uv),b=texture(mb,uv); float px=max(length(vec2(dFdx(P.x),dFdy(P.x)))+length(vec2(dFdx(P.y),dFdy(P.y))),.02)*.62;
  float rag=still>=1.?0.:(1.-still)*(1.6*noise(P*.16+seed*9.)+1.1*noise(P*.45+seed)-1.2);
  float d=a.r+rag, side=a.g, mid=max(abs(side),b.a-1.), real=smoothstep(-px,px,d);
  bool front=dot(N,vec3(0.,0.,1300.)-Q)>0.;
  // ---- the real leaf ----
  vec2 w=P+3.*vec2(noise(P*.06+seed),noise(P*.06+9.+seed));
  float midw=mix(1.5,3.3,smoothstep(-212.,212.,-P.y)); 
  float vm=smoothstep(midw+1.1,midw-.6,mid), vs=smoothstep(2.1,.2,a.b)*smoothstep(1.05,.6,b.b);
  // the fine net between the veins
  vec2 c=w*.105; vec2 ic=floor(c); float f1=9.,f2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 k=ic+vec2(x,y); float q=length(k+hash2(k)-c); if(q<f1){f2=f1;f1=q;}else f2=min(f2,q); }
  vec2 c3=w*.27; ic=floor(c3); float g1=9.,g2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 k=ic+vec2(x,y); float q=length(k+hash2(k+7.)-c3); if(q<g1){g2=g1;g1=q;}else g2=min(g2,q); }
  float net=smoothstep(.13,.0,f2-f1)*smoothstep(2.2,.8,px), fine=smoothstep(.20,.0,g2-g1)*smoothstep(1.1,.35,px);
  // height, for the light: tissue swells between the veins
  float puff=smoothstep(0.,15.,a.b)*smoothstep(0.,15.,mid);
  float H=puff*2.6-net*.28-smoothstep(5.5,0.,a.b)*1.3*smoothstep(1.05,.6,b.b)-smoothstep(7.,0.,mid)*2.4+.5*fbm(P*.25+seed)*smoothstep(1.6,.6,px);
  if(!front) H=-H;
  vec3 n=normalize(front?N:-N);
  vec3 sx=dFdx(Q),sy=dFdy(Q),r1=cross(sy,n),r2=cross(n,sx); float det=dot(sx,r1); vec3 gr=sign(det)*(dFdx(H)*r1+dFdy(H)*r2);
  n=normalize(abs(det)*n-gr*mix(.55,.0,far)*smoothstep(.12,.6,abs(dot(n,normalize(vec3(0.,0.,1300.)-Q)))));
  // colour: no two patches alike
  float big=fbm(P*.013+seed*5.), md=fbm(P*.045+seed*2.), sm=fbm(P*.22+seed);
  vec3 deep=vec3(.30,.020,.016), red=vec3(.56,.050,.022), hot=vec3(.80,.155,.030), gold=vec3(.86,.42,.075);
  vec3 al=mix(deep,red,smoothstep(.22,.55,big)); al=mix(al,hot,smoothstep(.42,.80,md)*.62);
  al=mix(al,gold,.42*smoothstep(34.,0.,mid)*smoothstep(.30,.7,md)+glow*.38*smoothstep(.46,.80,big));
  al=mix(al,deep*.55,.55*smoothstep(15.,0.,a.r+7.*sm-3.));                       // edges dry first
  float spot=smoothstep(2.4,1.,px)*smoothstep(.80,.85,noise(P*.075+seed*4.)*.68+noise(P*.23+seed)*.32); al=mix(al,vec3(.085,.030,.016),spot*.85);
  al*=.86+.28*sm; al=mix(al,al*.66,net*.34+fine*.13);
  vec3 vc=mix(vec3(.70,.26,.10),vec3(.80,.47,.22),front?.45:.9); al=mix(al,vc,vm*.85+vs*.42*(1.-vm));
  if(!front) al=mix(al,vec3(dot(al,vec3(.33)))*vec3(1.6,1.05,.85)+.03,.45);        // paler underneath
  // light
  vec3 V=normalize(vec3(0.,0.,1300.)-Q), L=normalize(mix(vec3(-.55,-.62,.56),vec3(.52,-.42,-.74),dusk)); 
  vec3 sunc=mix(vec3(1.25,1.12,.94),vec3(3.6,1.75,.62),dusk), skyc=mix(vec3(.86,.80,.72),vec3(.30,.150,.095),dusk), gnd=mix(vec3(.40,.27,.18),vec3(.12,.045,.022),dusk);
  float dap=mix(1.,.45+.85*smoothstep(.30,.62,fbm(Q.xy*.0065+vec2(time*.10,seed+time*.05))),glow*.8);
  float nl=dot(n,L); vec3 amb=mix(gnd,skyc,.5-.5*n.y);
  vec3 col=al*(amb*(.62+.38*max(n.z,0.))+sunc*max(nl,0.)*dap*.80);
  // light through the leaf
  vec3 thin=pow(al,vec3(.72))*vec3(1.25,.62,.42); thin*=1.-.50*net-.22*fine; thin*=mix(1.,.45,vs)*mix(1.,.32,vm)*(1.-.55*spot);
  col+=thin*sunc*max(-nl,0.)*dap*mix(.55,.62,dusk);
  vec3 h=normalize(L+V); float fr=pow(1.-max(dot(n,V),0.),4.);
  col+=sunc*.16*pow(max(dot(n,h),0.),26.)*dap*(.6+.6*sm)+amb*fr*.42;
  // frost sits on edges and veins
  if(frost>0.){ float gr=mix(.5,noise(P*.55)*.55+noise(P*1.15)*.45,smoothstep(1.6,.5,px)); float on=smoothstep(11.,0.,a.r+6.*noise(P*.2))*1.05+.55*vs+.60*vm+.26*net+.12*fine+.08*smoothstep(.42,.70,fbm(P*.06+3.));
    on*=smoothstep(.28,.60,gr); on=clamp(on*frost,0.,1.); vec3 ice=vec3(.92,.90,.87)*(amb*.95+sunc*max(nl*.6+.35,0.)*.55); ice+=sunc*1.6*step(.93,hash(floor(P*.9)))*smoothstep(1.2,.5,px)*pow(max(dot(n,h),0.),6.); col=mix(col,ice,on*.80); }
  vec3 surf=film(col*tone);
  if(far>0.){ o=vec4(surf,1.)*real; return; }
  // ---- turning into the mark ----
  float k=still, R=10.5;
  float take=k*1.0, calm=smoothstep(.10,.75,k);
  float fil=smoothstep(-px,px,b.r+R*smoothstep(.25,1.,k)+rag);                      // the half that stays red
  float half_=smoothstep(-px,px,b.r);
  // the other half withers: tissue first, then its veins
  float wn=.55*fbm(P*.05+4.)+.45*noise(P*.30)+.0028*a.r; float eat=smoothstep(wn-.05,wn+.05,smoothstep(.02,.62,k)*1.25);
  float bones=max(vs,net*.75)*(1.-smoothstep(.45,.80,k+.25*noise(P*.08)));
  float other=real*(1.-half_)*max(1.-eat,bones);
  float left=mix(real*half_,fil,smoothstep(.0,.35,k));
  vec3 lc=mix(surf,cLeaf,calm);
  float lw=mix(midw,R,smoothstep(.05,.92,k)), rw=R*smoothstep(.18,.95,k);
  float ln=max(smoothstep(px,-px,mid-lw)*smoothstep(-R-px,px-R,a.r),smoothstep(px,-px,a.a-rw)*step(.05,rw));
  ln=max(ln,smoothstep(px,-px,b.g-rw*(1.-open)+open*3.)*step(.05,rw*(1.-open)));
  ln*=smoothstep(.0,.22,k);
  float A=max(left,other); vec3 C=mix(surf,lc,left>other?1.:0.);
  C=mix(C,mix(mix(surf,cLine,.4),cLine,smoothstep(.05,.7,k)),ln); A=max(A,ln);
  if(shade>0.){ o=vec4(A); return; }
  if(A<.004) discard; o=vec4(C,1.)*A; }`;
export const TWIG_V = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 t; out vec3 N; out vec2 T; ` + PLACE + `
void main(){ N=n; T=t; gl_Position=lens(p*size+pos); }`;
export const TWIG_F = HEAD + `in vec3 N; in vec2 T; out vec4 o; uniform float dusk,frost,tone;` + NOISE + `
void main(){ vec3 n=normalize(N); float stem=step(2.,T.y), v=T.y-2.*stem; vec2 q=vec2(T.x*.05,v*7.);
  float g=fbm(q*vec2(1.,2.)), kn=fbm(vec2(T.x*.35,v*3.));
  vec3 al=mix(mix(vec3(.13,.080,.055),vec3(.32,.22,.155),g)*(.55+.8*kn),vec3(.50,.13,.050)*(.7+.5*g),stem);
  n=normalize(n+.5*vec3(kn-.5,g-.5,0.)); vec3 L=normalize(mix(vec3(-.55,-.62,.56),vec3(.52,-.42,-.74),dusk));
  vec3 sunc=mix(vec3(1.25,1.12,.94),vec3(3.6,1.75,.62),dusk), skyc=mix(vec3(.86,.80,.72),vec3(.30,.150,.095),dusk);
  vec3 c=al*(skyc*(.6-.4*n.y)+sunc*max(dot(n,L),0.))+sunc*.10*pow(1.-abs(n.z),3.)*max(dot(n,L)+.3,0.);
  c=mix(c,vec3(.90,.88,.85)*skyc*1.2,frost*.8*smoothstep(.0,.8,-n.y)*smoothstep(.35,.6,noise(vec2(T.x*.8,v*30.))));
  o=vec4(film(c*tone),1.); }`;
// lens blur: a disc of samples on a golden spiral
export const BLUR = HEAD + `in vec2 u; out vec4 o; uniform sampler2D s; uniform vec2 rad; uniform vec4 ink; void main(){ vec2 q=vec2(u.x,-u.y)*.5+.5; vec4 a=vec4(0);
  for(int i=0;i<56;i++){ float f=(float(i)+.5)/56.,t=float(i)*2.39996; a+=texture(s,q+sqrt(f)*vec2(cos(t),sin(t))*rad); } a/=56.;
  o=ink.a>0.?vec4(ink.rgb,1.)*a.a*ink.a:a*(-ink.a); }`;
export const COPY = HEAD + `in vec2 u; out vec4 o; uniform sampler2D s; void main(){ o=vec4(texture(s,vec2(u.x,-u.y)*.5+.5).rgb,1.); }`;
export const GRAIN = HEAD + `in vec2 u; out vec4 o; uniform float time,amount; uniform vec2 view;` + NOISE + `void main(){ float g=hash(gl_FragCoord.xy+floor(time*24.)*17.3)-.5; float v=dot(u,u)*.16*amount*8.; o=vec4(vec3(max(g,0.))*amount,clamp(abs(g)*amount+v,0.,1.)); }`;
