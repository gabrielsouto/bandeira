import * as THREE from 'three';
import { U } from './materials.js';

// O céu também ilumina: ele é desenhado num cubo pequeno e vira o mapa de ambiente dos materiais.
const SKY=`
  uniform float uDusk,uNight,uRain,uTime,uStreet,uPbr;uniform vec3 uSunDir,uFogColor;varying vec3 vDir;
  uniform highp sampler2DArray uTexA;
  float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){
    vec3 d=normalize(vDir);float up=max(d.y,0.),west=pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSunDir.x,0.,uSunDir.z))),0.),2.5);
    vec3 day=mix(vec3(.78,.81,.82),vec3(.27,.42,.60),smoothstep(0.,.45,up));
    vec3 dusk=mix(mix(vec3(.17,.20,.30),vec3(.95,.42,.16),west*.9),vec3(.055,.10,.22),smoothstep(0.,.42,up));
    dusk+=vec3(.9,.28,.10)*west*exp(-up*11.)*.5;
    vec3 night=mix(vec3(.075,.058,.050),vec3(.010,.015,.028),smoothstep(0.,.5,up));
    vec2 q=d.xz/(up+.12);float n=texture(uTexA,vec3(q*.045+uTime*.0006,6.)).r*.65+texture(uTexA,vec3(q*.11-uTime*.0009,6.)).g*.35;
    // com chuva o céu fecha
    float clouds=smoothstep(.42-.42*uRain,.72-.30*uRain,n)*smoothstep(.02,.2,up);
    day=mix(day,vec3(.50,.54,.57),uRain*.85);dusk=mix(dusk,vec3(dot(dusk,vec3(.33))),uRain*.6);
    day=mix(day,mix(vec3(.83,.86,.88),vec3(.36,.39,.42)*(.7+.6*n),uRain),clouds*.75);
    dusk=mix(dusk,mix(vec3(.10,.11,.17),vec3(.85,.36,.20),west*.8)*(.6+.6*n),clouds*.8);
    night=mix(night,vec3(.050,.042,.042),clouds*.8);
    vec3 c=mix(mix(day,dusk,uDusk),night,uNight);
    // a exposição do dia sobe com os materiais; o céu visível desconta isso para não estourar
    if(uStreet<.5)c*=mix(1.,mix(.52,1.,max(uNight,uDusk)),uPbr);
    c=mix(c,uFogColor,exp(-up*16.)*.85);
    if(d.y<0.)c=mix(c,uFogColor*.5,smoothstep(0.,-.2,d.y));
    if(uStreet>0.){
      // para os reflexos nas latarias: paredes e luzes de uma rua em volta
      float a=atan(d.z,d.x),wall=.42+.22*sin(a*3.)+.12*sin(a*11.);
      if(d.y<wall&&d.y>-.05){
        vec2 g=vec2(a*17.,d.y*24.),f=fract(g);float on=step(.68,h2(floor(g)))*step(.25,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8);
        c=mix(c*.35,vec3(.05,.052,.06),.6*(1.-uNight*.7))+vec3(1.,.62,.3)*on*(uNight*1.6+uDusk*(1.-uNight)*.25);
        if(d.y<.10&&uNight>0.)c+=vec3(1.,.6,.3)*step(.45,h2(floor(vec2(a*9.,3.))))*1.4*smoothstep(.10,.05,abs(d.y-.05));
      }
      float lamp=smoothstep(.985,.995,cos((fract(a*2.2)-.5)*1.2))*smoothstep(.035,.012,abs(d.y-.33-.05*sin(a*5.)));
      c+=vec3(1.,.62,.28)*lamp*13.*uNight;
      if(d.y<-.02)c=mix(vec3(.10),vec3(.03,.026,.022),uNight)*(1.-uDusk*.5);
    }
    gl_FragColor=vec4(c,0.);
  }`;
export function createSky(renderer,scene){
  const uniforms={uDusk:U.uDusk,uNight:U.uNight,uRain:U.uRain,uPbr:U.uPbr,uTime:U.uTime,uFogColor:U.uFogColor,uTexA:U.uTexA,uSunDir:{value:new THREE.Vector3(-1,.25,-.45).normalize()},uStreet:{value:0}};
  const make=street=>new THREE.Mesh(new THREE.SphereGeometry(street?50:4200,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{...uniforms,uStreet:{value:street}},
    vertexShader:'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:SKY}));
  const dome=make(0);dome.frustumCulled=false;dome.renderOrder=-10;scene.add(dome);
  const inner=new THREE.Scene();inner.add(make(1));
  const pmrem=new THREE.PMREMGenerator(renderer);let key='',map=null;
  return {dome,sunDirection:uniforms.uSunDir.value,
    // refeito só quando a hora ou o tempo mudam o bastante para se notar
    environment(state){
      if(state!==key||!map){const old=map;map=pmrem.fromScene(inner,0,.1,100);key=state;old?.dispose();}
      return map.texture;
    }};
}
