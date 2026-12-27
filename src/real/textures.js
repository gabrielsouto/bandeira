import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Texturas PBR geradas na placa de vídeo, sem emenda. Tudo de um material sai da mesma função de altura,
// então juntas e rachaduras coincidem na cor, no relevo, na rugosidade e na oclusão.
export const TEXTURE_METERS=[3,2.4,4,2.1,2,3,1];
const SIZE=512,LAYERS=7;
const GLSL=`
  precision highp float;varying vec2 vUv;
  float h1(vec2 p,float P){p=mod(p,P);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float vn(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h1(i,P),h1(i+vec2(1,0),P),f.x),mix(h1(i+vec2(0,1),P),h1(i+1.,P),f.x),f.y);}
  float fbm(vec2 p,float P){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p*P,P);a*=.5;P*=2.;p+=.0;}return s/.97;}
  vec2 cells(vec2 p,float P){vec2 i=floor(p*P),f=fract(p*P);float a=9.,b=9.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(h1(i+g,P),h1(i+g+57.,P));
      float d=length(g+o-f);if(d<a){b=a;a=d;}else b=min(b,d);}return vec2(a,b);}
  float crack(vec2 p,float P){vec2 q=p+.05*vec2(fbm(p,8.),fbm(p+.37,8.));vec2 c=cells(q,P);
    return (1.-smoothstep(.0,.045,c.y-c.x))*smoothstep(.45,.62,fbm(p+.2,4.));}
  // devolve altura e uma variação por peça (tijolo, pedra, placa)
  vec2 shape(vec2 p){
    #if LAYER==0
    vec2 c=cells(p,96.);return vec2(.5+.22*(1.-c.x)*h1(floor(p*96.),96.)+.22*fbm(p,16.)-.5*crack(p,3.),c.x);
    #elif LAYER==1
    vec2 g=p*6.,f=abs(fract(g)-.5);float e=smoothstep(.5,.455,max(f.x,f.y)),id=h1(floor(g),6.);
      return vec2(e*(.62+.12*id+.14*fbm(p,24.)-.25*crack(p,4.)),id);
    #elif LAYER==2
    return vec2(.55+.25*fbm(p,12.)+.12*vn(p*150.,150.)-.35*crack(p,2.)-.3*smoothstep(.1,.04,cells(p,22.).x),fbm(p+.5,6.));
    #elif LAYER==3
    float row=floor(p.y*24.);vec2 g=vec2(p.x*10.+.5*mod(row,2.),p.y*24.);vec2 f=abs(fract(g)-.5);
      float e=smoothstep(.5,.465,f.x)*smoothstep(.5,.41,f.y),id=h1(vec2(mod(floor(g.x),10.),row),240.);
      return vec2(e*(.6+.15*id+.22*fbm(p,30.))+(1.-e)*.12*fbm(p,60.),id*e+(1.-e)*2.);
    #elif LAYER==4
    float s=smoothstep(.62,.7,vn(p*vec2(6.,120.),120.))*smoothstep(.5,.6,fbm(p+.1,5.));
      return vec2(.6-.12*s-.3*smoothstep(.6,.72,fbm(p,7.)),fbm(p,7.));
    #else
    return vec2(.35+.4*fbm(p,10.)+.25*vn(p*vec2(120.,60.),120.),fbm(p+.3,5.));
    #endif
  }
`;
// Primeiro sai a altura de cada material; cor e relevo só leem esse resultado.
const NOISE='void main(){gl_FragColor=vec4(fbm(vUv,4.),fbm(vUv+.31,9.),fbm(vUv+.57,17.),vn(vUv*128.,128.));}';
const HEIGHT='void main(){gl_FragColor=vec4(shape(vUv),0.,1.);}';
const COLOR=`uniform sampler2D tShape;uniform int layer;
  void main(){
    vec2 s=texture2D(tShape,vUv).rg;float h=s.x,id=s.y;vec3 col;
    if(layer==0)col=mix(vec3(.045,.046,.05),vec3(.105,.103,.1),h)*mix(.8,1.2,fbm(vUv+.6,5.));
    else if(layer==1)col=mix(vec3(.10,.095,.085),vec3(.30,.285,.26)*(.78+.4*id),smoothstep(.15,.5,h));
    else if(layer==2)col=vec3(.50,.49,.47)*(.62+.6*h)*(.85+.25*id);
    else if(layer==3)col=id>1.5?vec3(.30,.28,.25):mix(vec3(.17,.085,.062),vec3(.31,.175,.125),id)*(.65+.55*h);
    else if(layer==4)col=mix(vec3(.62),vec3(.19,.085,.04),smoothstep(.6,.72,id));
    else col=mix(vec3(.085,.080,.045),vec3(.065,.105,.034),smoothstep(.35,.55,id))*(.5+h);
    gl_FragColor=vec4(sqrt(col),h);
  }`;
const RELIEF=`precision highp float;varying vec2 vUv;uniform sampler2D tShape;uniform int layer;
  float at(vec2 o){return texture2D(tShape,vUv+o/${SIZE}.).r;}
  void main(){
    vec2 s=texture2D(tShape,vUv).rg;float h=s.x,rough=.95,around=0.;
    if(layer==0)rough=.92-.12*h;else if(layer==1)rough=.86;else if(layer==2)rough=.88;else if(layer==3)rough=.9;
    else if(layer==4)rough=mix(.38,.9,smoothstep(.6,.72,s.y))+.15*(.6-h);
    for(int i=0;i<8;i++){float a=float(i)*.785;around+=at(vec2(cos(a),sin(a))*5.);}
    float ao=clamp(1.-1.6*max(around/8.-h,0.),.25,1.);
    gl_FragColor=vec4(clamp(vec2(at(vec2(1.,0.))-at(vec2(-1.,0.)),at(vec2(0.,1.))-at(vec2(0.,-1.)))*1.6,-1.,1.)*.5+.5,rough,ao);
  }`;
// `ready(mesh)` espera a placa preparar um programa sem parar o jogo.
export async function bakeTextures(renderer,ready){
  const repeat={wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping},shape=new THREE.WebGLRenderTarget(SIZE,SIZE,{type:THREE.HalfFloatType,depthBuffer:false,...repeat});
  const make=(fragmentShader,defines={})=>new THREE.ShaderMaterial({defines,uniforms:{layer:{value:0},tShape:{value:shape.texture}},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader});
  const steps=[make(GLSL+NOISE,{LAYER:6}),make(GLSL+COLOR,{LAYER:6}),make(RELIEF)];
  for(let i=0;i<6;i++)steps.push(make(GLSL+HEIGHT,{LAYER:i}));
  const [noise,color,relief,...heights]=steps;
  for(const m of steps)await ready(m);
  const out=[0,1].map(()=>new THREE.WebGLArrayRenderTarget(SIZE,SIZE,LAYERS,{depthBuffer:false,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,...repeat,
    anisotropy:Math.min(8,renderer.capabilities.getMaxAnisotropy())}));
  const quad=new FullScreenQuad();
  const draw=(material,target,layer)=>{quad.material=material;material.uniforms.layer.value=layer;renderer.setRenderTarget(target,layer);quad.render(renderer);};
  const [a,b]=out;
  for(let i=0;i<LAYERS;i++){
    const before=renderer.getRenderTarget();
    // os mipmaps só precisam sair uma vez, depois da última camada
    a.texture.generateMipmaps=b.texture.generateMipmaps=i===LAYERS-1;
    if(i===6){draw(noise,a,i);draw(noise,b,i);}
    else{quad.material=heights[i];renderer.setRenderTarget(shape);quad.render(renderer);draw(color,a,i);draw(relief,b,i);}
    renderer.setRenderTarget(before);
    await new Promise(done=>setTimeout(done,0));
  }
  quad.dispose();shape.dispose();for(const m of steps)m.dispose();
  return out.map(t=>t.texture);
}
