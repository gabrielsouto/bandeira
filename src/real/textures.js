import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Texturas PBR geradas na placa de vídeo, sem emenda. Tudo de um material sai da mesma função de altura,
// então juntas e rachaduras coincidem na cor, no relevo, na rugosidade e na oclusão.
export const TEXTURE_METERS=[3,2.4,4,2.1,2,3,1];
const SIZE=512,LAYERS=7;
const GLSL=`
  precision highp float;varying vec2 vUv;uniform int layer;uniform int map;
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
    if(layer==0){vec2 c=cells(p,96.);return vec2(.5+.22*(1.-c.x)*h1(floor(p*96.),96.)+.22*fbm(p,16.)-.5*crack(p,3.),c.x);}
    if(layer==1){vec2 g=p*6.,f=abs(fract(g)-.5);float e=smoothstep(.5,.455,max(f.x,f.y)),id=h1(floor(g),6.);
      return vec2(e*(.62+.12*id+.14*fbm(p,24.)-.25*crack(p,4.)),id);}
    if(layer==2)return vec2(.55+.25*fbm(p,12.)+.12*vn(p*150.,150.)-.35*crack(p,2.)-.3*smoothstep(.1,.04,cells(p,22.).x),fbm(p+.5,6.));
    if(layer==3){float row=floor(p.y*24.);vec2 g=vec2(p.x*10.+.5*mod(row,2.),p.y*24.);vec2 f=abs(fract(g)-.5);
      float e=smoothstep(.5,.465,f.x)*smoothstep(.5,.41,f.y),id=h1(vec2(mod(floor(g.x),10.),row),240.);
      return vec2(e*(.6+.15*id+.22*fbm(p,30.))+(1.-e)*.12*fbm(p,60.),id*e+(1.-e)*2.);}
    if(layer==4){float s=smoothstep(.62,.7,vn(p*vec2(6.,120.),120.))*smoothstep(.5,.6,fbm(p+.1,5.));
      return vec2(.6-.12*s-.3*smoothstep(.6,.72,fbm(p,7.)),fbm(p,7.));}
    return vec2(.35+.4*fbm(p,10.)+.25*vn(p*vec2(120.,60.),120.),fbm(p+.3,5.));
  }
  void main(){
    if(layer==6){gl_FragColor=vec4(fbm(vUv,4.),fbm(vUv+.31,9.),fbm(vUv+.57,17.),vn(vUv*128.,128.));return;}
    vec2 s=shape(vUv);float h=s.x,id=s.y;vec3 col=vec3(.5);float rough=.8;
    if(layer==0){col=mix(vec3(.045,.046,.05),vec3(.105,.103,.1),h)*mix(.8,1.2,fbm(vUv+.6,5.));rough=.92-.12*h;}
    if(layer==1){col=mix(vec3(.10,.095,.085),vec3(.30,.285,.26)*(.78+.4*id),smoothstep(.15,.5,h));rough=.86;}
    if(layer==2){col=vec3(.50,.49,.47)*(.62+.6*h)*(.85+.25*id);rough=.88;}
    if(layer==3){col=id>1.5?vec3(.30,.28,.25):mix(vec3(.17,.085,.062),vec3(.31,.175,.125),id)*(.65+.55*h);rough=.9;}
    if(layer==4){float r=smoothstep(.6,.72,id);col=mix(vec3(.62),vec3(.19,.085,.04),r);rough=mix(.38,.9,r)+.15*(.6-h);}
    if(layer==5){col=mix(vec3(.085,.080,.045),vec3(.065,.105,.034),smoothstep(.35,.55,id))*(.5+h);rough=.95;}
    if(map==0){gl_FragColor=vec4(sqrt(col),h);return;}
    float e=1./${SIZE}.;
    float dx=shape(vUv+vec2(e,0.)).x-shape(vUv-vec2(e,0.)).x,dy=shape(vUv+vec2(0.,e)).x-shape(vUv-vec2(0.,e)).x;
    float around=0.;for(int i=0;i<8;i++){float a=float(i)*.785;around+=shape(vUv+vec2(cos(a),sin(a))*e*5.).x;}
    float ao=clamp(1.-1.6*max(around/8.-h,0.),.25,1.);
    gl_FragColor=vec4(clamp(vec2(dx,dy)*1.6,-1.,1.)*.5+.5,rough,ao);
  }`;
export function bakeTextures(renderer){
  const material=new THREE.ShaderMaterial({uniforms:{layer:{value:0},map:{value:0}},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:GLSL});
  const quad=new FullScreenQuad(material),before=renderer.getRenderTarget(),out=[];
  for(const map of [0,1]){
    const target=new THREE.WebGLArrayRenderTarget(SIZE,SIZE,LAYERS,{depthBuffer:false,generateMipmaps:true,
      minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,
      anisotropy:Math.min(8,renderer.capabilities.getMaxAnisotropy())});
    material.uniforms.map.value=map;
    for(let i=0;i<LAYERS;i++){material.uniforms.layer.value=i;renderer.setRenderTarget(target,i);quad.render(renderer);}
    out.push(target.texture);
  }
  renderer.setRenderTarget(before);quad.dispose();material.dispose();
  return out;
}
