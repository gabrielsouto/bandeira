import * as THREE from 'three';
import { bakeTextures } from './textures.js';

// Peças comuns a todos os materiais do modo realista. O jogo usa cerca de 4,4 unidades por metro.
export const METER=4.4;
export const BEAMS=8;
export const MAT={asphalt:0,paving:1,plaster:2,brick:3,metal:4,soil:5};

export const U={
  uLevel:{value:1},uTime:{value:0},uPbr:{value:0},uDusk:{value:0},uWet:{value:0},uNight:{value:0},uRain:{value:0},
  uTexA:{value:null},uTexB:{value:null},uLamps:{value:null},uWorld:{value:new THREE.Vector2(1,1)},
  uFogColor:{value:new THREE.Color()},uFogDensity:{value:0},uFogFall:{value:.01},
  uBeamP:{value:Array.from({length:BEAMS},()=>new THREE.Vector4())},
  uBeamD:{value:Array.from({length:BEAMS},()=>new THREE.Vector4(1,0,0,.9))},
  uBeamC:{value:Array.from({length:BEAMS},()=>new THREE.Vector3())}
};
let baking=null;
export async function prepareTextures(renderer,ready){
  if(U.uTexA.value)return;
  const [a,b]=await(baking??=bakeTextures(renderer,ready));U.uTexA.value=a;U.uTexB.value=b;
}

export const PARS=`
  uniform float uLevel,uTime,uPbr,uDusk,uWet,uNight,uRain,uFogDensity,uFogFall;
  uniform vec3 uFogColor; uniform vec2 uWorld;
  uniform highp sampler2DArray uTexA,uTexB; uniform sampler2D uLamps;
  uniform vec4 uBeamP[${BEAMS}],uBeamD[${BEAMS}]; uniform vec3 uBeamC[${BEAMS}];
  varying vec3 vWP,vWN;
  float hash1(float n){return fract(sin(n*12.9898)*43758.5453);}
  float hash2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec4 cloud(vec2 p){return texture(uTexA,vec3(p,6.));}
  // Neblina com altura, na cor do céu perto do horizonte.
  float fogAt(vec3 p){
    vec3 v=p-cameraPosition;float d=length(v),k=uFogFall,dy=v.y*k;
    float h=exp(-max(cameraPosition.y,0.)*k)*(abs(dy)<.001?1.:(1.-exp(-dy))/dy);
    return 1.-exp(-uFogDensity*h*d);
  }
  // Postes, letreiros e vitrines ficam somados num mapa visto de cima.
  vec3 lampsAt(vec3 p,vec3 n){
    vec3 e=texture2D(uLamps,(p.xz+n.xz*9.)/uWorld).rgb;
    return e*(p.y<24.?1.:exp((24.-p.y)/15.))*(.72+.28*n.y);
  }
  vec3 beamsAt(vec3 p,vec3 n){
    vec3 sum=vec3(0.);
    for(int i=0;i<${BEAMS};i++){
      if(uBeamP[i].w<=0.)continue;
      vec3 v=p-uBeamP[i].xyz;float d=length(v)+.01;v/=d;
      float c=smoothstep(uBeamD[i].w,mix(uBeamD[i].w,1.,.55),dot(v,uBeamD[i].xyz));
      float reach=uBeamP[i].w;
      sum+=uBeamC[i]*c*(.3+.7*max(dot(n,-v),0.))/(1.+d*d/(reach*reach))*smoothstep(1.5,5.,d);
    }
    return sum;
  }
  vec3 axisT(vec3 n){return abs(n.y)>.7?vec3(1.,0.,0.):normalize(vec3(n.z,0.,-n.x));}
  vec2 planar(vec3 p,vec3 n){return abs(n.y)>.7?p.xz:vec2(dot(p,axisT(n)),p.y);}
  // Os quatro mapas de um material vêm da mesma altura: cor, relevo, rugosidade e oclusão.
  void surface(float layer,vec2 uv,vec3 n,float bump,out vec3 col,out vec3 nn,out float rough,out float ao){
    vec4 a=texture(uTexA,vec3(uv,layer)),b=texture(uTexB,vec3(uv,layer));
    col=a.rgb*a.rgb;rough=b.b;ao=b.a;
    vec2 d=(b.rg*2.-1.)*bump;
    vec3 t=axisT(n),s=abs(n.y)>.7?vec3(0.,0.,1.):vec3(0.,1.,0.);
    nn=normalize(n-t*d.x-s*d.y);
  }
`;
const VERTEX=`
  vec4 wp_=vec4(transformed,1.);vec3 wn_=objectNormal;
  #ifdef USE_INSTANCING
    mat3 im_=mat3(instanceMatrix);wp_=instanceMatrix*wp_;
    wn_=im_*(wn_/vec3(dot(im_[0],im_[0]),dot(im_[1],im_[1]),dot(im_[2],im_[2])));
  #endif
  vWP=(modelMatrix*wp_).xyz;vWN=normalize(mat3(modelMatrix)*wn_);
`;
let shadows=null;
export function useShadows(csm){shadows=csm;}

/* Material PBR do modo realista. `body` roda depois das normais e pode mudar
   diffuseColor, roughnessFactor, metalnessFactor, N (normal no mundo) e glow (luz própria).
   `final` roda com a cor pronta, antes da neblina. */
export function pbr(name,params={},{uniforms={},vertexPars='',vertex='',pars='',body='',final='',ambient='1.'}={}){
  const material=new THREE.MeshStandardMaterial({roughness:.8,metalness:0,...params});
  const own=shader=>{
    Object.assign(shader.uniforms,U,uniforms);
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;\n'+vertexPars)
      .replace('#include <fog_vertex>','#include <fog_vertex>\n'+VERTEX+vertex);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\n'+PARS+pars)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec3 N=normalize(inverseTransformDirection(normal,viewMatrix));
        vec3 glow=vec3(0.);float cavity=1.;
        ${body}
        normal=normalize((viewMatrix*vec4(N,0.)).xyz);nonPerturbedNormal=normal;
        totalEmissiveRadiance+=glow;`)
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        float open_=cavity*(${ambient});
        reflectedLight.indirectDiffuse*=open_;reflectedLight.indirectSpecular*=open_;
        if(uNight>0.)reflectedLight.directDiffuse+=(lampsAt(vWP,N)+beamsAt(vWP,N))*material.diffuseColor*uNight;`)
      .replace('#include <opaque_fragment>',`
        ${final}
        const vec3 LUM=vec3(.2126,.7152,.0722);
        float sky_=dot(reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular,LUM)/max(dot(outgoingLight,LUM),1e-4);
        float fog_=fogAt(vWP);
        outgoingLight=mix(outgoingLight,uFogColor,fog_);
        #ifdef OPAQUE
          // o alfa guarda quanto da luz vem do céu: a oclusão só escurece essa parte
          diffuseColor.a=clamp(sky_,0.,1.)*(1.-fog_);
        #endif
        gl_FragColor=vec4(outgoingLight,diffuseColor.a);`);
  };
  if(shadows)shadows.setupMaterial(material);
  const cascades=material.onBeforeCompile;
  material.onBeforeCompile=(shader,renderer)=>{cascades.call(material,shader,renderer);own(shader);};
  material.customProgramCacheKey=()=>'real:'+name;
  return material;
}

// Versão realista de um material que já existia no jogo (pessoas, marcos, animais, palmeiras).
const converted=new Map();
export function realize(old,{glow=0,rough=.75}={}){
  const key=old.uuid+glow;
  if(converted.has(key))return converted.get(key);
  const basic=glow>0;
  const m=pbr('legado'+(basic?'-luz':''),{color:old.color?.clone()??'#fff',map:old.map||null,vertexColors:old.vertexColors,flatShading:!!old.flatShading&&!basic,
    side:old.side,transparent:old.transparent,opacity:old.opacity,depthWrite:old.depthWrite,roughness:rough},{
    uniforms:{uGlow:{value:glow}},pars:'uniform float uGlow;',
    body:basic?'glow=diffuseColor.rgb*mix(.35,uGlow,uNight);diffuseColor.rgb*=.1;'
      :`if(uPbr>0.){float g=cloud(vWP.xz*.05+vWP.y*.07).r;diffuseColor.rgb*=.5*mix(.72,1.12,g);roughnessFactor=mix(roughnessFactor,.45,uWet*.6);}`});
  // cor viva: o jogo troca a cor de alguns materiais a cada quadro
  if(old.color)m.color=old.color;
  converted.set(key,m);return m;
}
