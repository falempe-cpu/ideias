import * as T from 'three';import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function criarPos(r){
  let cena,a,bloom,alto=true;
  const lente=new T.ShaderMaterial({vertexShader:vs,depthTest:false,depthWrite:false,uniforms:{c:{value:null},d:{value:null},px:{value:new T.Vector2()},near:{value:1},far:{value:60},foco:{value:15},faixa:{value:4},abert:{value:0},vel:{value:new T.Vector2()},pos:{value:new T.Vector2()},raio:{value:.2},asp:{value:1}},fragmentShader:`
  varying vec2 v;uniform sampler2D c,d;uniform vec2 px,vel,pos;uniform float near,far,foco,faixa,abert,raio,asp;
  float dist(vec2 u){float z=texture2D(d,u).x;return near*far/(far-z*(far-near));}
  float coc(vec2 u){return clamp((abs(dist(u)-foco)-faixa)/(faixa*1.6),0.,1.)*abert;}
  void main(){vec3 s=texture2D(c,v).rgb;float w=1.;
    if(abert>.01){float k=coc(v);float r=0.;for(int i=1;i<28;i++){float f=float(i);r=sqrt(f/28.)*abert;float g=f*2.39996;vec2 o=vec2(cos(g),sin(g))*r;vec2 u=v+o*px;float kk=max(k*.98,0.);float ks=coc(u);float p=smoothstep(r-1.,r+1.,min(max(kk,0.),max(ks,kk*.4)));s+=min(texture2D(c,u).rgb,vec3(6.))*p;w+=p;}}
    s/=w;
    float m=length(vel);if(m>.002){vec2 q=(v-pos)*vec2(asp,1.);float mk=1.-smoothstep(raio*.75,raio*1.25,length(q));if(mk>0.){vec3 b=vec3(0.);for(int i=0;i<11;i++)b+=texture2D(c,v+vel*(float(i)/10.-.5)).rgb;s=mix(s,b/11.,mk);}}
    gl_FragColor=vec4(s,1.);}`});
  const fim=new T.ShaderMaterial({vertexShader:vs,depthTest:false,depthWrite:false,uniforms:{c:{value:null},sol:{value:new T.Vector2(.1,.98)},flare:{value:.3},asp:{value:1},t:{value:0},fx:{value:1}},fragmentShader:`
  varying vec2 v;uniform sampler2D c;uniform vec2 sol;uniform float flare,asp,t,fx;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float disco(vec2 p,float r,float b){return 1.-smoothstep(r-b,r+b,length(p));}
  void main(){vec3 s=texture2D(c,v).rgb;vec2 p=(v-.5)*vec2(asp,1.),l=(sol-.5)*vec2(asp,1.);
    if(flare>.001){vec3 f=vec3(1.,.72,.42)*.5*exp(-length(p-l)*3.2);f+=vec3(1.,.8,.55)*.16*exp(-abs(p.y-l.y)*46.)*exp(-abs(p.x-l.x)*1.8);
      f+=vec3(.9,.5,.25)*.05*disco(p+l*.32,.05,.012);f+=vec3(.35,.6,.8)*.035*disco(p+l*.62,.1,.02);f+=vec3(.95,.65,.4)*.03*disco(p-l*.35,.028,.008);s+=f*flare;}
    s=aces(s*.92);float y=dot(s,vec3(.2126,.7152,.0722));
    s=mix(vec3(y),s,1.08);s+=mix(vec3(-.008,.004,.016),vec3(.02,.008,-.016),smoothstep(.1,.8,y));s=mix(s,s*s*(3.-2.*s),.22);
    s*=1.-.3*fx*smoothstep(.45,1.15,length((v-.5)*vec2(1.25,1.15))*1.35);
    s=mix(12.92*s,1.055*pow(max(s,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,s));
    s+=(fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.018*fx;gl_FragColor=vec4(s,1.);}`});
  const q=new FullScreenQuad();
  return{lente:lente.uniforms,fim:fim.uniforms,get alto(){return alto},
    tamanho(w,h,al){alto=al;cena?.dispose();cena?.depthTexture?.dispose();a?.dispose();cena=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:al?4:2});cena.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);a=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType});
      if(!bloom)bloom=new UnrealBloomPass(new T.Vector2(w/2,h/2),.26,.55,1.15);bloom.setSize(w/2,h/2);lente.uniforms.px.value.set(1/w,1/h);lente.uniforms.asp.value=fim.uniforms.asp.value=w/h},
    render(s,cam){r.setRenderTarget(cena);r.clear();r.render(s,cam);let sai=cena;lente.uniforms.near.value=cam.near;lente.uniforms.far.value=cam.far;
      if(alto){lente.uniforms.c.value=cena.texture;lente.uniforms.d.value=cena.depthTexture;q.material=lente;r.setRenderTarget(a);q.render(r);sai=a}
      bloom.render(r,null,sai,0,false);fim.uniforms.c.value=sai.texture;q.material=fim;r.setRenderTarget(null);q.render(r)}}
}
