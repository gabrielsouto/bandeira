import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { U, BEAMS } from './materials.js';

export const BLUR_CARS=8;
const HALF=THREE.HalfFloatType,BLOOM=6;
const VERT='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const DEPTH=`uniform highp sampler2D tDepth;uniform mat4 uInvProj,uInvView;
  float raw(vec2 uv){return textureLod(tDepth,uv,0.).x;}
  vec3 viewAt(vec2 uv,float z){vec4 p=uInvProj*vec4(vec3(uv,z)*2.-1.,1.);return p.xyz/p.w;}
  vec3 viewPos(vec2 uv){return viewAt(uv,raw(uv));}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
const pass=(fragmentShader,uniforms)=>new THREE.ShaderMaterial({vertexShader:VERT,fragmentShader:'varying vec2 vUv;\n'+fragmentShader,uniforms,depthTest:false,depthWrite:false});

export function createPipeline(renderer){
  const quad=new FullScreenQuad(),V=(x=0,y=0)=>new THREE.Vector2(x,y);
  const target=(opt={})=>new THREE.WebGLRenderTarget(4,4,{type:HALF,depthBuffer:false,...opt});
  const main=target({depthBuffer:true,samples:4});main.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);
  const mirror=target({depthBuffer:true,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
  const aoA=target({type:THREE.UnsignedByteType}),aoB=aoA.clone(),fogA=target(),fogB=target(),lit=target(),moved=target();
  const down=Array.from({length:BLOOM},()=>target()),up=Array.from({length:BLOOM-1},()=>target());
  const shared={tDepth:{value:main.depthTexture},uInvProj:{value:new THREE.Matrix4()},uInvView:{value:new THREE.Matrix4()},uFrame:{value:0},uHalf:{value:V()}};

  // ---------- oclusão (GTAO), com a normal tirada da profundidade ----------
  const gtao=pass(DEPTH+`uniform mat4 uProj;uniform vec2 uHalf;uniform float uFrame;
    vec3 normalAt(vec2 uv,vec3 p){
      vec2 e=1./uHalf;vec3 l=viewPos(uv-vec2(e.x,0.)),r=viewPos(uv+vec2(e.x,0.)),b=viewPos(uv-vec2(0.,e.y)),t=viewPos(uv+vec2(0.,e.y));
      vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,dy=abs(b.z-p.z)<abs(t.z-p.z)?p-b:t-p;return normalize(cross(dx,dy));}
    float arc(float h,float n){return .25*(-cos(2.*h-n)+cos(n)+2.*h*sin(n));}
    float around(vec3 p,vec3 n,float radius,int steps,float spin,float jitter){
      vec3 v=normalize(-p);float px=min(radius*uProj[1][1]*.5*uHalf.y/-p.z,uHalf.y*.18),sum=0.;if(px<1.2)return 1.;
      for(int s=0;s<2;s++){
        float a=(float(s)+spin)*1.5708;vec2 w=vec2(cos(a),sin(a));vec3 dir=vec3(w,0.);
        vec3 ortho=dir-dot(dir,v)*v,axis=normalize(cross(dir,v)),pn=n-axis*dot(n,axis);float len=length(pn)+1e-4;
        float cn=clamp(dot(pn,v)/len,-1.,1.),g=sign(dot(ortho,pn))*acos(cn);
        for(int side=0;side<2;side++){
          float sg=side==0?-1.:1.,low=cos(g+sg*1.5708),best=low;
          for(int k=0;k<steps;k++){
            float t=(float(k)+jitter)/float(steps);t=t*t+1.2/px;vec2 uv=vUv+sg*w*t*px/uHalf;
            if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))break;
            vec3 q=viewPos(uv)-p;float d=length(q);best=max(best,mix(low,dot(q/d,v),clamp(2.-2.*d/radius,0.,1.)));
          }
          float h=g+clamp(sg*acos(clamp(best,-1.,1.))-g,-1.5708,1.5708);sum+=len*arc(h,g);
        }
      }
      return clamp(sum*.5,0.,1.);
    }
    void main(){
      float z=raw(vUv);if(z>=1.){gl_FragColor=vec4(1.);return;}
      vec3 p=viewAt(vUv,z),n=normalAt(vUv,p);p+=n*.02*max(1.,-p.z*.01);
      float spin=ign(gl_FragCoord.xy+uFrame*5.588),jitter=ign(gl_FragCoord.yx+17.+uFrame*3.1);
      // dois tamanhos: cantos e vão embaixo das coisas (1 m), frestas (15 cm)
      float wide=around(p,n,6.5,5,spin,jitter),fine=around(p,n,.75,2,jitter,spin);
      float ao=pow(wide,1.55)*mix(1.,fine,.75);gl_FragColor=vec4(mix(ao,1.,smoothstep(420.,800.,-p.z)));
    }`,{...shared,uProj:{value:new THREE.Matrix4()}});
  // desfoque que respeita as bordas
  const soften=pass(DEPTH+`uniform sampler2D tMap;uniform vec2 uStep;
    void main(){float z=-viewPos(vUv).z;vec4 sum=vec4(0.);float total=0.;
      for(int i=-3;i<=3;i++){vec2 uv=vUv+uStep*float(i);float w=exp(-float(i*i)*.16)*exp(-abs(-viewPos(uv).z-z)/(z*.02+.25));sum+=textureLod(tMap,uv,0.)*w;total+=w;}
      gl_FragColor=sum/total;}`,{...shared,tMap:{value:null},uStep:{value:V()}});

  // ---------- luz visível no ar ----------
  const air=pass(DEPTH+`uniform sampler2D uLamps;uniform highp sampler2DArray uTexA;uniform vec2 uWorld;uniform vec3 uEye;uniform float uTime,uFrame;
    uniform vec4 uBeamP[${BEAMS}],uBeamD[${BEAMS}];uniform vec3 uBeamC[${BEAMS}];
    void main(){
      float z=raw(vUv);vec3 end=(uInvView*vec4(viewAt(vUv,min(z,.99999)),1.)).xyz,ray=end-uEye;float far_=min(length(ray),560.);ray=normalize(ray);
      float j=ign(gl_FragCoord.xy+uFrame*5.588);vec3 sum=vec3(0.);float before=0.;
      const int N=28;
      for(int i=0;i<N;i++){
        float t=(float(i)+j)/float(N);t=far_*t*mix(.35,1.,t);float dt=t-before;before=t;vec3 p=uEye+ray*t;
        if(p.y<0.||p.y>95.)continue;
        float mist=exp(-p.y/34.)*(.35+1.3*textureLod(uTexA,vec3(p.xz*.0042+vec2(uTime*.006,uTime*.003)+p.y*.004,6.),0.).r);
        vec4 e=textureLod(uLamps,p.xz/uWorld,0.);
        float drop=(26.4-p.y)/26.4;vec3 c=e.rgb*.055*smoothstep(1.35,.4,p.y/26.4);
        if(drop>0.){float r=1.6+19.*drop;c+=vec3(1.,.60,.27)*pow(e.a+1e-9,90./(r*r))*(1.5/(1.+6.*drop));}
        for(int b=0;b<5;b++){if(b==1||uBeamP[b].w<=0.)continue;
          vec3 v=p-uBeamP[b].xyz;float d=length(v)+.01;float k=smoothstep(uBeamD[b].w+.02,1.,dot(v/d,uBeamD[b].xyz));c+=uBeamC[b]*k*k*.038/(1.+d*d/1700.)*smoothstep(1.,7.,d);}
        sum+=c*mist*dt*.0165;
      }
      gl_FragColor=vec4(sum,1.);
    }`,{...shared,uLamps:U.uLamps,uTexA:U.uTexA,uWorld:U.uWorld,uTime:U.uTime,uBeamP:U.uBeamP,uBeamD:U.uBeamD,uBeamC:U.uBeamC,uEye:{value:new THREE.Vector3()}});

  // o alfa da cena diz quanto da luz vem do céu; a oclusão não toca no resto
  const join=pass(`uniform sampler2D tScene,tAo,tAir;uniform float uAo,uAir;
    void main(){vec4 c=texture2D(tScene,vUv);float ao=texture2D(tAo,vUv).r;vec3 k=c.rgb*mix(1.,ao,clamp(c.a,0.,1.)*uAo);
      gl_FragColor=vec4(min(k+texture2D(tAir,vUv).rgb*uAir,vec3(60.)),1.);}`,{tScene:{value:main.texture},tAo:{value:aoA.texture},tAir:{value:fogA.texture},uAo:{value:0},uAir:{value:0}});

  // ---------- borrão de movimento ----------
  const blur=pass(DEPTH+`uniform sampler2D tScene;uniform mat4 uBefore,uNow;uniform vec4 uCars[${BLUR_CARS}];uniform vec2 uMove[${BLUR_CARS}];uniform vec4 uHero;uniform float uFrame;
    void main(){
      vec4 base=texture2D(tScene,vUv);float z=raw(vUv);vec3 w=(uInvView*vec4(viewPos(vUv),1.)).xyz;
      if(z>=1.||distance(w,uHero.xyz)<uHero.w){gl_FragColor=base;return;}
      vec3 old=w;for(int i=0;i<${BLUR_CARS};i++)if(uCars[i].w>0.&&w.y>.7&&w.y<13.&&distance(w.xz,uCars[i].xz)<uCars[i].w){old.xz-=uMove[i];break;}
      vec4 a=uBefore*vec4(old,1.),b=uNow*vec4(w,1.);vec2 v=(b.xy/b.w-a.xy/a.w)*.5*.24;
      v*=1.-smoothstep(500.,900.,distance(w,uHero.xyz));float l=length(v);if(l<.0006){gl_FragColor=base;return;}
      v*=min(1.,.035/l);vec3 sum=vec3(0.);float n=0.,j=ign(gl_FragCoord.xy+uFrame*5.588);
      for(int i=0;i<12;i++){vec2 uv=clamp(vUv+v*((float(i)+j)/12.-.5),.001,.999);
        vec3 q=(uInvView*vec4(viewPos(uv),1.)).xyz;float k=distance(q,uHero.xyz)<uHero.w?0.:1.;sum+=textureLod(tScene,uv,0.).rgb*k;n+=k;}
      gl_FragColor=vec4(n>0.?sum/n:base.rgb,1.);
    }`,{...shared,tScene:{value:lit.texture},uBefore:{value:new THREE.Matrix4()},uNow:{value:new THREE.Matrix4()},uHero:{value:new THREE.Vector4()},
    uCars:{value:Array.from({length:BLUR_CARS},()=>new THREE.Vector4())},uMove:{value:Array.from({length:BLUR_CARS},()=>V())}});

  // ---------- brilho ----------
  const shrink=pass(`uniform sampler2D tMap;uniform vec2 uTexel;uniform float uFirst;
    vec3 s(vec2 o){vec3 c=min(textureLod(tMap,vUv+o*uTexel,0.).rgb,vec3(24.));if(uFirst>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-.95,0.)/max(l,.001);c/=1.+l*.05;}return c;}
    void main(){gl_FragColor=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625,1.);}`,
    {tMap:{value:null},uTexel:{value:V()},uFirst:{value:0}});
  const grow=pass(`uniform sampler2D tMap,tBase;uniform vec2 uTexel;uniform float uKeep;
    void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=textureLod(tMap,vUv+vec2(x,y)*uTexel,0.).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.;
      gl_FragColor=vec4(texture2D(tBase,vUv).rgb+c*uKeep,1.);}`,{tMap:{value:null},tBase:{value:null},uTexel:{value:V()},uKeep:{value:.85}});

  // ---------- acabamento: o único lugar em que a luz vira cor de tela ----------
  const finish=pass(`uniform sampler2D tMap,tBloom;uniform float uBloom,uExposure,uFilm,uSoft,uFrame,uDark;uniform vec2 uSize;
    vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);
      return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec3 shot(vec2 uv){return texture2D(tMap,uv).rgb+texture2D(tBloom,uv).rgb*uBloom;}
    void main(){
      vec2 d=vUv-.5;float r2=dot(d,d);vec3 c=shot(vUv);
      if(uFilm>0.){vec2 off=d*smoothstep(.18,.5,r2)*.0075;c.r=shot(vUv+off).r;c.b=shot(vUv-off).b;}
      c*=uExposure;
      if(uFilm>0.){
        c*=1.-smoothstep(.12,.62,r2)*mix(.22,.5,uDark);
        c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,1.02);
        // sombras para o azul-petróleo, luzes para o âmbar; cores fortes (o carro) quase não mudam
        float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),keep=1.-smoothstep(.25,.6,sat);
        c+=keep*mix(.35,1.,uDark)*(vec3(-.014,.012,.016)*(1.-smoothstep(0.,.35,l))*smoothstep(0.,.05,l)+vec3(.040,.012,-.040)*smoothstep(.25,.8,l));
        c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.22);
      }else if(uSoft>0.)c=mix(c,.7+.3*(1.-exp(-(c-.7)/.3)),step(.7,c));
      c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
      float g=h(gl_FragCoord.xy+fract(uFrame*.6180339)*917.)-.5;c+=g*(uFilm>0.?.024*(1.-.5*dot(c,vec3(.333))):1./255.);
      gl_FragColor=vec4(c,1.);
    }`,{tMap:{value:null},tBloom:{value:up[0].texture},uBloom:{value:0},uExposure:{value:1},uFilm:{value:0},uSoft:{value:0},uDark:{value:1},uFrame:shared.uFrame,uSize:{value:V()}});
  const show=pass('uniform sampler2D tMap;void main(){float a=texture2D(tMap,vUv).r;gl_FragColor=vec4(vec3(pow(a,1./2.2)),1.);}',{tMap:{value:aoA.texture}});

  const now=new THREE.Matrix4(),size=V();let w=0,h=0,first=true;
  function draw(material,to){quad.material=material;renderer.setRenderTarget(to);quad.render(renderer);}
  return {main,mirror,cars:blur.uniforms.uCars.value,moves:blur.uniforms.uMove.value,hero:blur.uniforms.uHero.value,
    resize(width,height,samples=4){
      width=Math.max(16,Math.round(width));height=Math.max(16,Math.round(height));if(width===w&&height===h)return;
      w=width;h=height;main.samples=samples;const hw=Math.ceil(w/2),hh=Math.ceil(h/2);
      for(const t of [main,lit,moved])t.setSize(w,h);for(const t of [mirror,aoA,aoB,fogA,fogB])t.setSize(hw,hh);
      down.forEach((t,i)=>t.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));up.forEach((t,i)=>t.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));
      shared.uHalf.value.set(hw,hh);
    },
    cut(){first=true;},
    // programas de que cada nível precisa, para preparar antes de usar
    needs(level){return [finish,...(level>=4?[gtao,soften,join]:[]),...(level>=6?[shrink,grow]:[]),...(level>=7?[air]:[]),...(level>=8?[blur]:[])];},
    render(camera,level,look,onlyAo=false){
      shared.uFrame.value=(shared.uFrame.value+1)%64;shared.uInvProj.value.copy(camera.projectionMatrixInverse);shared.uInvView.value.copy(camera.matrixWorld);
      const ao=level>=4,mist=level>=7&&look.night>.02,motion=level>=8,bloom=level>=6;
      const smooth=(a,b,k)=>{for(const [from,to,x,y] of [[a,b,k/a.width,0],[b,a,0,k/a.height]]){soften.uniforms.tMap.value=from.texture;soften.uniforms.uStep.value.set(x,y);draw(soften,to);}};
      if(ao){gtao.uniforms.uProj.value.copy(camera.projectionMatrix);draw(gtao,aoA);smooth(aoA,aoB,1);}
      if(onlyAo&&ao){draw(show,null);return;}
      if(mist){air.uniforms.uEye.value.copy(camera.position);draw(air,fogA);smooth(fogA,fogB,1.5);}
      let image=main;
      if(ao||mist){join.uniforms.uAo.value=ao?1:0;join.uniforms.uAir.value=mist?look.night:0;draw(join,lit);image=lit;}
      now.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      if(motion&&!first){blur.uniforms.tScene.value=image.texture;blur.uniforms.uNow.value.copy(now);draw(blur,moved);image=moved;}
      blur.uniforms.uBefore.value.copy(now);first=false;
      if(bloom){
        let from=image;
        down.forEach((t,i)=>{shrink.uniforms.tMap.value=from.texture;shrink.uniforms.uTexel.value.set(1/from.width,1/from.height);shrink.uniforms.uFirst.value=i?0:1;draw(shrink,t);from=t;});
        for(let i=BLOOM-2;i>=0;i--){grow.uniforms.tMap.value=from.texture;grow.uniforms.tBase.value=down[i].texture;grow.uniforms.uTexel.value.set(1/from.width,1/from.height);draw(grow,up[i]);from=up[i];}
      }
      finish.uniforms.tMap.value=image.texture;finish.uniforms.uBloom.value=bloom?look.bloom:0;finish.uniforms.uExposure.value=look.exposure;
      finish.uniforms.uDark.value=look.night;finish.uniforms.uFilm.value=level>=9?1:0;finish.uniforms.uSoft.value=level>=3?1:0;
      draw(finish,null);
    }};
}
