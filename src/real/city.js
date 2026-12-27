import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { replacedBuildings } from '../landmarks.js';
import { pbr, realize, U, MAT } from './materials.js';
import { Parts, CELL, SIGN_COLORS, PLACE_SIGN, signRect, random } from './parts.js';

export const FLOOR=13,SHOP=17;
const BAY=13;
const hash=(a,b=0,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};

// Prédios das duas cidades no mesmo formato: anel de pontos para fora, altura e um sorteio fixo.
function outlines(city){
  const list=[];
  if(city.geo){
    const skip=replacedBuildings(city.geo),px=([x,z])=>[(x-city.originX)*city.geoScale,(z-city.originZ)*city.geoScale];
    city.geo.buildings.forEach((b,i)=>{
      if(b.points.length>2)list.push({rings:[b.points,...(b.holes||[])].map(r=>r.map(px)),h:b.height*city.geoScale,seed:i+1,replaced:skip.has(i)});
    });
  }else{
    for(const b of city.buildings)list.push(block(b,SHOP+FLOOR*(1+(b.color*7+b.style*5+b.x0*3+b.y0)%8)+4,b.x0*131+b.y0));
    const home=city.places.find(p=>p.kind==='casa');
    if(home){
      const a=home.tile(0,1),b=home.tile(2,2);
      list.push(block({x0:Math.min(a.x,b.x),x1:Math.max(a.x,b.x),y0:Math.min(a.y,b.y),y1:Math.max(a.y,b.y)},SHOP+5,77));
    }
  }
  return list;
}
function block(b,h,seed){
  const x=b.x0*16,z=b.y0*16,X=(b.x1+1)*16,Z=(b.y1+1)*16;
  return {rings:[[[x,z],[X,z],[X,Z],[x,Z]]],h,seed};
}
const area=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-u*z;},0);
function insideRing(x,z,r){
  let hit=false;
  for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit;}
  return hit;
}

export class Buildings{
  constructor(city){
    this.city=city;this.list=outlines(city);this.bins=new Map();
    for(const b of this.list){
      const xs=b.rings[0].map(p=>p[0]),zs=b.rings[0].map(p=>p[1]);
      b.box=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)];
      for(let i=Math.floor(b.box[0]/CELL);i<=Math.floor(b.box[2]/CELL);i++)for(let j=Math.floor(b.box[1]/CELL);j<=Math.floor(b.box[3]/CELL);j++){
        const k=i+','+j;if(!this.bins.has(k))this.bins.set(k,[]);this.bins.get(k).push(b);
      }
      const r=k=>hash(b.seed,k),style=Math.floor(r(1)*4);
      b.style=style;b.layer=[MAT.plaster,MAT.brick,MAT.plaster,MAT.brick][style];
      if(r(9)<.25)b.layer=MAT.plaster;
      b.ww=[.46,.40,.74,.52][style];b.wh=[.56,.6,.5,.52][style];
      b.tint=new THREE.Color(b.layer===MAT.brick?['#fff','#ffd9c6','#d9d2cc'][Math.floor(r(2)*3)]:['#e8d9bf','#cfd6d2','#d8b79f','#b9c4cb','#c9c1ae','#a9b5a6','#e3c79b','#b58f80'][Math.floor(r(2)*8)]);
      b.flat=new THREE.Color(['#b4533c','#c9995c','#4f7d86','#7c8894','#9a4a40','#c7b08a','#5b7a68','#8c6b7d'][Math.floor(r(3)*8)]);
    }
  }
  at(x,z){
    let best=null;
    for(const b of this.bins.get(Math.floor(x/CELL)+','+Math.floor(z/CELL))||[])
      if((!best||b.h>best.h)&&x>=b.box[0]&&x<=b.box[2]&&z>=b.box[1]&&z<=b.box[3]&&insideRing(x,z,b.rings[0])&&!b.rings.slice(1).some(r=>insideRing(x,z,r)))best=b;
    return best;
  }
  walls(b){
    if(b.walls)return b.walls;
    b.walls=[];
    b.rings.forEach((ring,k)=>{
      // sentido que deixa a normal (dz,-dx) para fora; nos pátios, para dentro do vão
      const flip=(area(ring)>0)!==(k===0);
      for(let i=0;i<ring.length;i++){
        let a=ring[i],c=ring[(i+1)%ring.length];if(flip)[a,c]=[c,a];
        const L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.2)continue;
        const t=[(c[0]-a[0])/L,(c[1]-a[1])/L],bays=Math.max(1,Math.round(L/BAY));
        b.walls.push({b,a,c,L,t,n:[t[1],-t[0]],bays,bw:L/bays,seed:Math.floor(hash(b.seed,k*97+i)*1e6)});
      }
    });
    return b.walls;
  }
  // frente comercial de cada vão do térreo: 0 porta de aço, 1 vitrine acesa, 2 portaria, 3 parede
  shop(w,i){
    if(w.L<9||w.b.h<SHOP)return 3;
    const r=hash(w.seed,i,7);return r<.34?0:r<.72?1:r<.86?2:3;
  }
  free(w,i,reach=6){
    const s=(i+.5)*w.bw,b=this.at(w.a[0]+w.t[0]*s+w.n[0]*reach,w.a[1]+w.t[1]*s+w.n[1]*reach);
    return b?b.h:0;
  }
}

// Postes: [x, z, ângulo do braço]. O braço vai para o lado da rua.
export function lampSites(city,lamps,fixtures,buildings){
  if(fixtures){
    const list=fixtures.map(([x,z,a])=>[(x-city.originX)*city.geoScale,(z-city.originZ)*city.geoScale,-a+Math.PI]);
    // o mapa só traz os postes das esquinas principais; de noite, as outras ruas também precisam de luz
    const free=(x,z)=>city.tileAtPx(x,z)!==1&&!buildings.at(x,z)&&!list.some(p=>Math.hypot(p[0]-x,p[1]-z)<62);
    let side=1;
    for(const e of city.realGraph.edges){
      if(!e.road.oneway&&e.from.id>=e.to.id)continue;
      for(let s=34;s<e.length-10;s+=96,side=-side)for(const k of [side,-side]){
        const at=city.realGraph.pointAt(e,s),half=e.road.width/2+4.4;
        // na mão dupla, a aresta corre no meio da faixa da direita
        const off=half*k-(e.road.oneway?0:e.road.width/4),x=at.x-Math.sin(at.a)*off,z=at.y+Math.cos(at.a)*off;
        if(!free(x,z))continue;
        list.push([x,z,-at.a+(k>0?Math.PI:0)]);break;
      }
    }
    return list;
  }
  const rows=new Set(city.ys.map(y=>y*16-3)),list=lamps.filter(l=>l.r<=46).map(l=>[l.x,l.y,rows.has(l.y)?0:Math.PI/2]);
  // e na cidade original cada cruzamento ganha um segundo poste, na esquina oposta
  for(let i=0;i<city.NX;i++)for(let j=0;j<city.NY;j++){
    const x=(city.xs[i]+city.wx[i])*16+3,z=(city.ys[j]+city.wy[j])*16+3;
    if(city.tileAtPx(x,z)===2)list.push([x,z,Math.PI]);
  }
  return list;
}

const WALL_BODY=`
  float s=vWall.x,bw=vWall.y,top=vWall.z,seed=floor(vLook.w*997.+.5)/97.,y=vWP.y;
  vec3 T=axisT(N),V=normalize(vWP-cameraPosition);
  float inward=max(-dot(V,N),.12);
  vec2 slide=vec2(dot(V,T),V.y)/inward;
  float bay=floor(s/bw),ds=fract(s/bw)*bw,fl=floor((y-${SHOP}.)/${FLOOR}.),dy=y-${SHOP}.-fl*${FLOOR}.;
  bool shop=y<${SHOP}.;
  vec2 mid=vec2(bw*.5,${FLOOR}.*.5),half_=vec2(bw*vLook.y,${FLOOR}.*vLook.z)*.5,q=vec2(ds,dy);
  float id=hash2(vec2(bay+seed*61.,fl+seed*17.)),kind=3.;
  bool has=(fl+1.)*${FLOOR}.+${SHOP}.<top-1.;
  if(shop){
    fl=-1.;q=vec2(ds,y);int k=int(floor(vShop+.5)+bay);
    kind=floor(texelFetch(uShops,ivec2(k%1024,k/1024),0).r*255.+.5);
    half_=kind==2.?vec2(2.6,5.4):vec2(bw*.44,5.9);mid=vec2(bw*.5,kind==2.?5.4:6.4);has=kind<2.5;
  }
  if(bw<6.)has=false;
  float px=length(fwidth(vWP));
  vec2 e=half_-abs(q-mid);
  float open=has?clamp(min(e.x,e.y)/max(px,.05)+.5,0.,1.):0.;
  // a janela fica recuada: a lateral do vão aparece quando se olha de lado
  float deep=shop?2.2:1.5;vec2 p=q-mid+slide*deep*smoothstep(3.,.8,px);
  vec2 g=half_-abs(p);float pane=clamp(min(g.x,g.y)/max(px,.05)+.5,0.,1.)*open;
  float side_=open*(1.-pane);
  vec3 col=mix(vFlat,vFlat*.92,step(.5,fract(s*.02)));float rough=.85;vec3 nn=N;
  if(uPbr>0.){
    vec2 uv=vec2(s,y)/4.4;float layer=shop&&top>40.&&fract(seed)>.4?${MAT.plaster}.:vLook.x;
    vec3 a,b;float r,ao;surface(layer,uv/(layer==${MAT.brick}.?2.1:4.),N,layer==${MAT.brick}.?.9:.55,a,nn,r,ao);
    col=a*vTint;rough=r;cavity=ao;
    float big=cloud(vec2(s,y)*.0045+seed).r,mid_=cloud(vec2(s,y)*.021+seed*3.).g;
    col*=mix(.55,1.12,smoothstep(.3,.7,big))*mix(.78,1.1,mid_);
    // escorrido embaixo das janelas e sujeira perto do chão
    float drip=cloud(vec2(s*.05,y*.0035)+seed).b;
    float under=has&&!shop?smoothstep(0.,-3.5,q.y-mid.y+half_.y)*step(abs(q.x-mid.x),half_.x+.5):0.;
    col*=1.-.45*smoothstep(.5,.72,drip)-.22*under*drip;
    col*=mix(.45,1.,smoothstep(0.,6.+7.*mid_,y));
    col=mix(col,col*vec3(.8,.5,.34),smoothstep(.66,.8,drip)*smoothstep(top-20.,top,y)*.7);
    rough*=mix(1.,.75,uWet*smoothstep(12.,0.,y));
  }else if(shop)col*=.8;
  col=mix(col,col*.42,side_);
  vec3 glass=vec3(.05,.065,.07);
  if(pane>0.){
    bool steel=shop&&kind<.5;
    if(steel){
      float rib=sin(q.y*9.);vec3 c=vec3(.33,.35,.36)*(.8+.5*id);float r=.5,ao;vec3 a=vec3(1.),n2=N;
      if(uPbr>0.){surface(${MAT.metal}.,vec2(s,y)/8.8,N,.3,a,n2,r,ao);c*=a*1.7;c*=mix(.35,1.,smoothstep(0.,4.,y));
        // pichação
        float tag=smoothstep(.035,.0,abs(cloud(vec2(s,y)*.03+id).g-.5))*step(.55,id)*smoothstep(10.,7.,y);c=mix(c,vec3(.03,.04,.06),tag*.8);}
      col=mix(col,c*(.75+.25*rib),pane);nn=normalize(mix(nn,normalize(N+vec3(0.,.35*cos(q.y*9.)*smoothstep(.5,.1,px),0.)),pane));rough=mix(rough,r,pane);
    }else{
      // dentro da sala: caixa com fundo, teto e paredes
      vec3 room=vec3(half_*vec2(1.12,1.05),shop?16.:11.);
      vec3 d=vec3(slide,1.),o=vec3(clamp(p,-half_,half_),0.);
      vec3 far_=(sign(d)*room-o)/(abs(d)+1e-4)*sign(d)*sign(d);far_=abs((sign(d)*vec3(room.xy,room.z)-o)/(d+sign(d)*1e-4));
      float t=min(min(far_.x,far_.y),far_.z);vec3 at=o+d*t;
      float back=step(far_.z,min(far_.x,far_.y)+.001),ceil_=step(far_.y,min(far_.x,far_.z))*step(0.,d.y);
      float shade=mix(.42,.85,back)*(1.-at.z/room.z*.35)+ceil_*.5;
      vec3 things=vec3(1.);
      if(shop){float along=back>.5?at.x:at.z;float shelf=step(.16,fract(at.y*.7))*step(.14,fract(along*1.3));float hue=hash2(floor(vec2(along*1.3+bay*9.+back*31.,at.y*.7)));
        vec3 good=hue<.25?vec3(.8,.32,.18):hue<.6?vec3(.85,.72,.55):hue<.8?vec3(.38,.42,.36):vec3(.9,.6,.25);
        things=ceil_>.5||at.y<-half_.y*.95?vec3(.7,.6,.5):mix(vec3(.28,.2,.14),mix(vec3(.5,.38,.26),good,.6)*(.15+.6*hash1(hue*77.)),shelf)*mix(.7,1.,back);}
      else things=mix(vec3(1.),vec3(.35,.28,.24),back*step(at.y,-half_.y*.1)*step(.3,fract(at.x*.21+id*7.)));
      float curtain=shop?0.:step(half_.x*(1.-.55*hash1(id*91.)),abs(p.x))*.8;
      float blind=shop?0.:step(half_.y*(1.-1.4*hash1(id*37.)*step(.5,id)),p.y);
      vec3 lamp=id>.93?vec3(.5,.85,1.):mix(vec3(1.,.63,.30),vec3(1.,.78,.5),hash1(id*17.));
      float lit=shop?1.:step(.54,hash1(id*53.));
      float power=shop?mix(uDusk*.5,1.9,uNight):mix(uDusk*step(.8,hash1(id*53.))*.55,1.5*lit*(.35+.9*hash1(id*71.)),uNight);
      vec3 inside=lamp*things*shade*power;inside=mix(inside,lamp*power*.42,max(curtain,blind));
      glow=inside*pane*smoothstep(9.,2.,px)+lamp*power*.3*pane*smoothstep(2.,9.,px);
      vec3 cloth=mix(glass,vec3(.35,.32,.28)*.4,max(curtain,blind)*.7);
      col=mix(col,uPbr>0.?cloth:vec3(.10,.17,.20),pane);
      nn=normalize(mix(nn,normalize(N+(vec3(hash1(id*3.),hash1(id*5.),hash1(id*7.))-.5)*.035),pane));
      rough=mix(rough,.09,pane);metalnessFactor=mix(metalnessFactor,.35,pane);cavity=mix(cavity,1.,pane);
    }
  }
  if(y>top-2.4)col*=.82;
  diffuseColor.rgb=col;roughnessFactor=rough;N=nn;
`;

// Piso comum às duas cidades: a cor do mapa diz o que é rua, calçada, terra ou água; o detalhe vem das texturas.
const GROUND_BODY=`
  vec3 q3;float yard=0.,paint=0.,road=0.,pave=0.,green=0.,sand=0.,water=0.;
  vec2 w=vWP.xz,uv=w/uWorld;vec2 m=w/4.4;
  bool in_=all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)));
  #ifdef MARKING
    vec3 a=vColor.rgb;road=1.;paint=1.;float near=0.;
  #else
    vec3 a=in_?texture2D(uAtlas,vec2(uv.x,1.-uv.y)).rgb:uOutside;
    #ifdef ROOF
      a=textureLod(uAtlas,vec2(uv.x,1.-uv.y),0.).rgb;
    #endif
    q3=sqrt(a);float lum=dot(q3,vec3(.3333)),span=max(q3.r,max(q3.g,q3.b))-min(q3.r,min(q3.g,q3.b));
    float near=smoothstep(.36,.47,dot(sqrt(textureLod(uAtlas,vec2(uv.x,1.-uv.y),3.6).rgb),vec3(.3333)));
    road=1.-smoothstep(.36,.44,lum);
    if(uTyped>0.&&in_){float t=texelFetch(uTiles,ivec2(w/16.),0).r*255.;
      if(abs(t-1.)<.5){paint=smoothstep(.40,.58,lum);road=1.;}
      if(abs(t-6.)<.5){yard=1.;road=0.;}} // pátio de posto, oficina ou lava jato
    water=(1.-road)*(1.-yard)*smoothstep(.10,.18,q3.b-q3.r);
    green=(1.-road)*(1.-yard)*(1.-water)*smoothstep(-.005,.012,q3.g-q3.r);
    sand=(1.-road)*(1.-yard)*(1.-water)*(1.-green)*smoothstep(.31,.36,q3.r-q3.b);
    pave=(1.-road)*(1.-yard)*(1.-water)*(1.-green)*(1.-sand)*smoothstep(.03,.06,q3.r-q3.b)*smoothstep(.55,.66,lum);
    #ifdef ROOF
      paint=0.;road=0.;pave=0.;green=0.;sand=0.;water=0.;near=0.;
    #endif
  #endif
  float other=max(0.,1.-road-pave-green-sand-water);
  vec3 col=a;float rough=.85,wetness=0.;
  if(uPbr>0.){
    vec3 c,n,sumN=vec3(0.);float r,o;col=vec3(0.);rough=0.;cavity=0.;
    #define ADD(k,layer,size,gain,bump) if(k>.003){surface(float(layer),m/size,N,bump,c,n,r,o);col+=c*(gain)*k;sumN+=n*k;rough+=r*k;cavity+=o*k;}
    float spot=cloud(m/47.).r,mott=cloud(m/13.).g,patch_=smoothstep(.56,.575,cloud(floor(m/vec2(3.7,5.3))/31.).a);
    ADD(road,0,3.,mix(.72,1.2,spot)*mix(.8,1.15,mott)*mix(1.,.62,patch_),.55)
    ADD(pave,1,2.4,mix(.6,1.08,spot)*mix(.8,1.1,mott),.8)
    ADD(sand,2,4.,vec3(1.0,.80,.54)*mix(.8,1.1,mott),.7)
    #ifndef MARKING
      float bare=uTyped>0.?0.:smoothstep(.42,.55,cloud(m/29.+.4).r);
      ADD(green*(1.-bare),5,3.,vec3(1.),.9)
      ADD(green*bare,2,4.,vec3(.42,.41,.38),.6)
      ADD(other,2,4.,(a*1.1+.03),.4)
    #endif
    if(water>.003){col+=vec3(.012,.035,.045)*water;sumN+=N*water;rough+=.06*water;cavity+=water;}
    N=normalize(sumN+N*.001);
    float wear=smoothstep(.30,.62,cloud(m/5.).b+.25*cloud(m*1.7).a);
    col=mix(col,a*.62*mix(.75,1.,mott),paint*mix(.35,.95,wear));
    // óleo no meio da faixa e tampas
    col*=1.-.35*road*smoothstep(.6,.75,cloud(m/6.+.7).g);
    col*=mix(1.,.55,near*road*(1.-paint)*mott);
  }
  float puddle=0.;
  if(uWet>0.&&uPbr>0.){
    float n0=cloud(m/21.).g*.62+cloud(m/6.5+.3).r*.38;
    #ifdef ROOF
      float flat_=0.;
    #else
      float flat_=road+pave*.7+other*.6;
    #endif
    // a poça cresce e encolhe com a água no chão
    float dry=(1.-uWet)*.2;puddle=smoothstep(.475+dry,.555+dry,n0+near*road*.085-pave*.05)*flat_*smoothstep(0.,.15,uWet);
    float damp=(flat_*.9+green*.4)*uWet;
    col*=mix(1.,.42,max(damp,puddle)*(1.-water));
    rough=mix(rough,.34,damp);rough=mix(rough,.05,puddle);
    N=normalize(mix(N,vec3(0.,1.,0.),puddle*.96));
    wetness=max(damp*.55,puddle);
  }
  if(water>0.){
    vec2 k=w*.045;float t=uTime*.35;
    vec2 d=vec2(cloud(k*.21+t*.021).r-cloud(k*.21-t*.017+.4).r,cloud(k*.19+.6-t*.02).r-cloud(k*.23+.1+t*.018).r)+.35*vec2(cloud(k+t*.06).g-.5,cloud(k-t*.05+.5).g-.5);
    N=normalize(mix(N,normalize(vec3(d.x*.42,1.,d.y*.42)),water));wetness=max(wetness,water);
  }
  if(uRain>0.&&wetness>.3){
    // gotas: anéis que abrem e somem em células fixas
    vec2 push_=vec2(0.);
    for(int i=0;i<2;i++){
      vec2 cell=w*(i==0?.36:.55)+float(i)*7.3,id=floor(cell),f=fract(cell)-.5;
      float h=hash2(id+float(i)*31.),t=fract(uTime*(1.1+.7*h)+h*9.);vec2 c=(vec2(hash2(id+3.),hash2(id+8.))-.5)*.4;
      float d=length(f-c),ring=sin((d-t*.42)*46.)*smoothstep(.09,0.,abs(d-t*.42))*(1.-t);
      push_+=normalize(f-c+1e-4)*ring;
    }
    float close=smoothstep(170.,30.,distance(vWP,cameraPosition));
    N=normalize(N+vec3(push_.x,0.,push_.y)*.3*close*uRain*max(puddle,.25+water*.5));
  }
  #ifndef ROOF
  #ifndef MARKING
    vec2 loc=(w-uRegion.xy)/uRegion.zw;
    if(all(greaterThan(loc,vec2(0.)))&&all(lessThan(loc,vec2(1.)))){
      vec4 over=texture2D(uSurface,vec2(loc.x,1.-loc.y));
      vec2 fade=smoothstep(vec2(0.),vec2(.04),loc)*smoothstep(vec2(1.),vec2(.96),loc);
      float k=over.a*fade.x*fade.y;vec3 ink=over.rgb;
      col=mix(col,ink*.55,k);glow+=ink*k*mix(.0,.34,max(uNight,uDusk*.4));rough=mix(rough,.5,k);
    }
  #endif
  #endif
  diffuseColor.rgb=col;roughnessFactor=rough;
`;
const GROUND_FINAL=`
  #ifndef ROOF
  if(uMirror>0.&&wetness>.02){
    vec3 V=normalize(cameraPosition-vWP);float nv=max(dot(vec3(0.,1.,0.),V),.02);
    vec4 r4=uMirrorMatrix*vec4(vWP.x,0.,vWP.z,1.);vec2 ruv=r4.xy/r4.w;
    float spread=smoothstep(.05,.5,roughnessFactor),far_=distance(vWP,cameraPosition);
    ruv+=N.xz*vec2(.07,.13)*(1.-.4*spread);
    vec3 sum=vec3(0.);float total=0.;
    // no chão só úmido, o reflexo borra e estica na direção de quem olha
    for(int i=0;i<8;i++){
      float k=(float(i)-1.5)*spread*.04;float weight=exp(-float(i)*.22);
      vec3 tap=textureLod(uMirrorMap,clamp(ruv+vec2(0.,k),.002,.998),spread*3.4+.3*water).rgb;
      sum+=min(tap,vec3(9.))*weight;total+=weight;
    }
    float fresnel=.02+.98*pow(1.-nv,5.);
    float strength=clamp(mix(fresnel*.95+.075,fresnel*.98+.09,1.-spread),0.,.9)*wetness;
    vec3 seen=sum/total;
    outgoingLight=(outgoingLight-reflectedLight.indirectSpecular*wetness)*(1.-strength*.6)+seen*strength;
  }
  #endif
`;

export function createCity(scene,city,atlas,surface,lamps,fixtures,mirror){
  const root=new THREE.Group();scene.add(root);
  let buildings=new Buildings(city);
  const sites=lampSites(city,lamps,fixtures,buildings);
  U.uWorld.value.set(atlas.width,atlas.height);

  // ---------- chão ----------
  const map=(canvas,smooth)=>{const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=smooth;
    t.minFilter=smooth?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.anisotropy=smooth?8:1;return t;};
  const tiles=new THREE.DataTexture(new Uint8Array(city.tiles),city.W,city.H,THREE.RedFormat);tiles.needsUpdate=true;tiles.unpackAlignment=1;
  const ground={uAtlas:{value:map(atlas,true)},uSurface:{value:map(surface,false)},uRegion:{value:new THREE.Vector4(0,0,1,1)},uTiles:{value:tiles},
    uTyped:{value:city.geo?0:1},uOutside:{value:new THREE.Color(city.geo?'#3a4037':'#58aaa6')},...mirror};
  const pars=`uniform sampler2D uAtlas,uSurface,uTiles,uMirrorMap;uniform vec4 uRegion;uniform float uTyped,uMirror;uniform vec3 uOutside;uniform mat4 uMirrorMatrix;`;
  const floor=(name,define,params={})=>pbr(name,params,{uniforms:ground,pars:define+pars,body:GROUND_BODY,final:GROUND_FINAL,ambient:'.85'});
  const ground_=floor('chao','');
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(13000,13000).rotateX(-Math.PI/2),ground_);
  plane.position.set(atlas.width/2,0,atlas.height/2);plane.receiveShadow=true;plane.userData.floor=true;root.add(plane);
  const marking=floor('faixa','#define MARKING\n',{vertexColors:true,side:THREE.DoubleSide});
  const roofMaterial=floor('telhado','#define ROOF\n',{side:THREE.DoubleSide});

  // Na cidade original a calçada ganha altura e meio-fio; a da Tijuca já vem do mapa.
  if(!city.geo){
    const top=[],curb=[],Y=.55,isWalk=(i,j)=>{const t=city.get(i,j);return t!==1&&t!==4;};
    for(let j=2;j<city.H-2;j++)for(let i=2;i<city.W-2;i++){
      if(city.get(i,j)!==2)continue;
      const x=i*16,z=j*16;top.push(x,Y,z,x,Y,z+16,x+16,Y,z+16,x,Y,z,x+16,Y,z+16,x+16,Y,z);
      for(const [di,dj,a,b] of [[0,-1,[x+16,z],[x,z]],[0,1,[x,z+16],[x+16,z+16]],[-1,0,[x,z],[x,z+16]],[1,0,[x+16,z+16],[x+16,z]]])
        if(!isWalk(i+di,j+dj))curb.push(a[0],0,a[1],b[0],0,b[1],b[0],Y,b[1],a[0],0,a[1],b[0],Y,b[1],a[0],Y,a[1]);
    }
    const make=(list,material)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(list,3));g.computeVertexNormals();
      const m=new THREE.Mesh(g,material);m.receiveShadow=true;m.userData.floor=true;root.add(m);};
    make(top,ground_);
    make(curb,pbr('meio-fio',{side:THREE.DoubleSide},{body:`diffuseColor.rgb=vec3(.42,.40,.36);if(uPbr>0.){vec3 c,n;float r,a;surface(${MAT.plaster}.,planar(vWP,N)/9.,N,.6,c,n,r,a);N=n;diffuseColor.rgb=c*.62*mix(.6,1.1,cloud(vWP.xz*.02).g)*(1.-.35*uWet);roughnessFactor=mix(r,.4,uWet);}`}));
  }

  // ---------- prédios ----------
  const shops=new Uint8Array(1024*64);let shopCount=1;
  const shopMap=new THREE.DataTexture(shops,1024,64,THREE.RedFormat);
  const wallMaterial=pbr('parede',{},{uniforms:{uShops:{value:shopMap}},
    vertexPars:'attribute vec4 wall,look;attribute vec3 tint,flatTint;attribute float shop;varying vec4 vWall,vLook;varying vec3 vTint,vFlat;varying float vShop;',
    vertex:'vWall=wall;vLook=look;vTint=tint;vFlat=flatTint;vShop=shop;',
    pars:'uniform sampler2D uShops;varying vec4 vWall,vLook;varying vec3 vTint,vFlat;varying float vShop;',
    body:WALL_BODY,ambient:'mix(.5,1.,smoothstep(0.,80.,vWP.y))'});
  let meshes=[];
  function raise(){
    for(const m of meshes){root.remove(m);m.geometry.dispose();}meshes=[];shopCount=1;
    // blocos de 512 unidades, para a placa de vídeo descartar o que está fora da tela
    const groups=new Map();
    for(const b of buildings.list){
      if(b.replaced)continue;
      const key=Math.floor(b.box[0]/512)+','+Math.floor(b.box[1]/512);
      if(!groups.has(key))groups.set(key,{position:[],normal:[],wall:[],look:[],tint:[],flatTint:[],shop:[],roof:[]});
      const g=groups.get(key),seed=hash(b.seed,5);
      for(const w of buildings.walls(b)){
        const id=shopCount;
        for(let i=0;i<w.bays;i++)shops[shopCount++]=buildings.free(w,i)>12?3:buildings.shop(w,i);
        const quad=[[w.a,0,0],[w.c,b.h,w.L],[w.c,0,w.L],[w.a,0,0],[w.a,b.h,0],[w.c,b.h,w.L]];
        for(const [[x,z],y,s] of quad){
          g.position.push(x,y,z);g.normal.push(w.n[0],0,w.n[1]);g.wall.push(s,w.bw,b.h,w.L);g.look.push(b.layer,b.ww,b.wh,seed);
          g.tint.push(b.tint.r,b.tint.g,b.tint.b);g.flatTint.push(b.flat.r,b.flat.g,b.flat.b);g.shop.push(id);
        }
      }
      const v2=r=>r.map(([x,z])=>new THREE.Vector2(x,z)),all=b.rings.flat();
      for(const tri of THREE.ShapeUtils.triangulateShape(v2(b.rings[0]),b.rings.slice(1).map(v2)))for(const k of tri)g.roof.push(all[k][0],b.h-1.2,all[k][1]);
    }
    if(shopCount>shops.length)throw Error('vitrines demais');
    shopMap.needsUpdate=true;
    for(const g of groups.values()){
      const wall=new THREE.BufferGeometry(),roof=new THREE.BufferGeometry();
      for(const [k,n] of [['position',3],['normal',3],['wall',4],['look',4],['tint',3],['flatTint',3],['shop',1]])wall.setAttribute(k,new THREE.Float32BufferAttribute(g[k],n));
      roof.setAttribute('position',new THREE.Float32BufferAttribute(g.roof,3));
      roof.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(g.roof.length).map((_,i)=>i%3===1?1:0),3));
      const a=new THREE.Mesh(wall,wallMaterial),c=new THREE.Mesh(roof,roofMaterial);
      a.castShadow=c.castShadow=a.receiveShadow=c.receiveShadow=true;c.userData.floor=true;root.add(a,c);meshes.push(a,c);
    }
  }

  // ---------- peças ----------
  const pose=new THREE.Object3D(),basis=new THREE.Matrix4(),X=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(),size=new THREE.Vector3();
  const C=c=>new THREE.Color(c),FRAMES=['#d8d6cf','#3b3f44','#6b4a33','#8b9296'].map(C),STEEL=C('#5b6166'),DARK=C('#2b2f33'),WHITE=C('#fff');
  const AWN=['#a33a2b','#2f5d4a','#c79a3a','#31506e'].map(C);
  const treeSites=[];
  if(city.geo){for(const [x,z] of city.geo.trees){const p=city.project(x,z);treeSites.push([p.x,p.y]);}}
  else for(let j=0;j<city.H;j++)for(let i=0;i<city.W;i++)if(city.get(i,j)===5&&!city.onCoast(i,j))treeSites.push([i*16+8,j*16+8]);
  const wires=[];
  sites.forEach((a,i)=>{
    const near=sites.map((b,j)=>[Math.hypot(a[0]-b[0],a[1]-b[1]),j]).filter(([d,j])=>j>i&&d>20&&d<270&&(city.geo||a[0]===sites[j][0]||a[1]===sites[j][1])).sort((p,q)=>p[0]-q[0]).slice(0,2);
    for(const [d,j] of near){
      const b=sites[j];let clear=true;
      for(let t=.1;t<1&&clear;t+=.1)clear=!buildings.at(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);
      if(clear)wires.push([a,b,d]);
    }
  });
  const inCell=(x,z,i,j)=>Math.floor(x/CELL)===i&&Math.floor(z/CELL)===j;
  function fill(ci,cj,add){
    const free=(type,x,y,z,ry,sx,sy,sz,color,slot)=>{pose.position.set(x,y,z);pose.rotation.set(0,ry,0);pose.scale.set(sx,sy,sz);pose.updateMatrix();add(type,pose.matrix.clone(),color,slot);};
    for(const [x,z,a] of sites){if(!inCell(x,z,ci,cj))continue;free('poste',x,0,z,a,1,1,1,STEEL);free('lampada',x,0,z,a,1,1,1,WHITE);if(hash(x,z)<.5)free('lixeira',x+(a?0:3),.4,z+(a?3:0),a,1,1,1,C('#c96a28'));}
    for(const [a,b,d] of wires)if(inCell(a[0],a[1],ci,cj))for(let k=0;k<3;k++){
      const out=(k-1)*2.4,ux=Math.cos(a[2])*out,uz=-Math.sin(a[2])*out;
      free('fio',a[0]+ux,34.9,a[1]+uz,-Math.atan2(b[1]-a[1],b[0]-a[0]),d,d*(1+k*.12),d,DARK);
    }
    for(const [x,z] of treeSites){
      if(!inCell(x,z,ci,cj)||(!city.geo&&city.get(Math.floor(x/16),Math.floor(z/16))!==5))continue;
      const r=hash(x,z,3),h=22+r*13,turn=r*50;
      free('tronco',x,0,z,turn,1+r*.5,h*.62,1+r*.5,C('#8d7a66'));
      free('folhas',x,h*.78,z,turn,h*.40,h*.36,h*.40,C(['#ffffff','#dfeccf','#fff2cf'][Math.floor(r*3)]));
      free('folhas',x+Math.cos(turn)*h*.2,h*.62,z+Math.sin(turn)*h*.2,turn+2,h*.27,h*.24,h*.27,WHITE);
    }
    for(const p of city.places){
      const kind=PLACE_SIGN[p.kind];if(kind===undefined||!inCell(p.cx,p.cy,ci,cj))continue;
      // totem no fundo do pátio, fora da passagem
      const px=city.geo?p.cx:p.side==='left'||p.side==='right'?p.cx:(p.x0+.4)*16,pz=city.geo?p.cy:p.side==='left'||p.side==='right'?(p.y0+.4)*16:p.cy;
      const at=city.geo?away(px,pz):[px,pz];
      for(const turn of [0,Math.PI/2])free('placa',at[0],turn?21.4:27.6,at[1],turn,22,5.5,1.6,WHITE,signRect(kind,false));
      free('cano',at[0],0,at[1],0,1.6,19,1.6,STEEL);
    }
    const seen=new Set();
    for(const b of buildings.bins.get(ci+','+cj)||[]){
      if(b.replaced||seen.has(b))continue;seen.add(b);
      const cx=(b.box[0]+b.box[2])/2,cz=(b.box[1]+b.box[3])/2;
      if(inCell(cx,cz,ci,cj)&&buildings.at(cx,cz)===b&&b.h>SHOP+8&&Math.min(b.box[2]-b.box[0],b.box[3]-b.box[1])>36){
        // a caixa-d'água fica no canto: o meio pode ser um heliponto
        const x=b.box[0]+8,z=b.box[1]+8;
        if(buildings.at(x-5,z-5)===b||!city.geo){free('caixa',x,b.h-.4,z,0,1,1,1,C(hash(b.seed,20)<.6?'#2f66a8':'#b9b2a4'));free('apoio',x,b.h-1,z,0,1,1,1,C('#a9a298'));free('antena',x+9,b.h-1,z,b.seed,1,1,1,STEEL);}
      }
      for(const w of buildings.walls(b)){
        const mx=(w.a[0]+w.c[0])/2,mz=(w.a[1]+w.c[1])/2;
        if(!inCell(mx,mz,ci,cj))continue;
        X.set(w.t[0],0,w.t[1]);Z.set(w.n[0],0,w.n[1]);X.crossVectors(Y,Z);basis.makeBasis(X,Y,Z);
        const put=(type,s,y,sx,sy,sz,color,out=0,slot,turn=0)=>{
          const m=basis.clone();if(turn)m.multiply(new THREE.Matrix4().makeRotationY(turn));
          m.scale(size.set(sx,sy,sz));m.setPosition(w.a[0]+w.t[0]*s+w.n[0]*out,y,w.a[1]+w.t[1]*s+w.n[1]*out);add(type,m,color,slot);
        };
        const rnd=random(w.seed),frame=FRAMES[b.seed%4],trim=b.layer===MAT.brick?C('#cfc6b4'):b.tint;
        const cover=[];for(let i=0;i<w.bays;i++)cover.push(buildings.free(w,i));
        const open=cover.some(h=>h<b.h-6);if(!open)continue;
        const lowest=Math.min(...cover);
        put('friso',w.L/2,b.h-.6,w.L+1.2,2,1.3,trim,-.1);
        if(lowest<SHOP){put('friso',w.L/2,SHOP-.4,w.L+.5,1.1,1.1,trim,-.1);put('friso',w.L/2,.9,w.L,1.8,.4,C('#6d6a64'));}
        const floors=Math.floor((b.h-1-SHOP)/FLOOR);
        if(b.style===2)for(let f=1;f<=floors;f++)if(lowest<SHOP+f*FLOOR)put('friso',w.L/2,SHOP+f*FLOOR-.4,w.L+.2,.8,.55,trim);
        if(w.L>20&&rnd()<.7)put('cano',1.6,0,1,b.h-2,1,C(rnd()<.5?'#8b8f90':'#7a4d38'),.25);
        if(w.bw<6)continue;
        for(let i=0;i<w.bays;i++){
          const s=(i+.5)*w.bw;
          for(let f=0;f<floors;f++){
            const y=SHOP+(f+.5)*FLOOR,r=rnd(),r2=rnd();if(cover[i]>y-FLOOR*.5)continue;
            const wh=b.wh*FLOOR,ww=b.ww*w.bw;
            put('janela',s,y,ww,wh,1,frame);
            if(b.style===3&&r<.8&&w.bw>9)put('varanda',s,y-wh*.5+1.9,w.bw*.86,4,4.6,C('#77706a'),.05);
            else if(r2<.2)put('ar',s+(r2<.1?1:-1)*ww*.12,y-wh*.5-1.6,1,1,1,C('#cfcdc6'));
          }
          if(cover[i]>12)continue;
          const kind=buildings.shop(w,i),r=hash(w.seed,i,11);
          if(kind===1&&r<.45)put('toldo',s,13.4,w.bw*.9,4,6,AWN[Math.floor(r*8.8)%4]);
          if(kind<2&&r>.25)put('placa',s,14.7,Math.min(w.bw*.94,13.5),3.3,1,WHITE,kind===1&&r<.45?.7:.8,signRect(Math.floor(hash(w.seed,i,12)*16),false));
          if(b.h>SHOP+FLOOR*2&&hash(w.seed,i,13)<.17){
            const tall=Math.min(24,b.h-SHOP-6);
            put('placa',i*w.bw+.8,SHOP+3+tall/2,tall*.165,tall,.9,WHITE,2.8,signRect(Math.floor(hash(w.seed,i,14)*16),true),Math.PI/2);
          }
        }
      }
    }
  }
  function away(x,z){for(let r=8;r<60;r+=6)for(let a=0;a<6.28;a+=.52){const u=x+r*Math.cos(a),v=z+r*Math.sin(a);if(!buildings.at(u,v)&&city.tileAtPx(u,v)!==1)return [u,v];}return [x,z];}
  const parts=new Parts(root,fill);

  // ---------- silhueta ao longe ----------
  const farBoxes=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(0,.5,0),pbr('silhueta',{},{body:`
    diffuseColor.rgb=vec3(.16,.17,.19);
    if(abs(N.y)<.5){vec2 g=planar(vWP,N)/vec2(15.,14.),c=fract(g)-.5;float on=step(.74,hash2(floor(g)))*step(max(abs(c.x)*1.5,abs(c.y)*1.7),.5);
      glow=mix(vec3(1.,.62,.3),vec3(.8,.9,1.),step(.93,hash2(floor(g)+5.)))*on*(uNight*1.3+uDusk*(1.-uNight)*.35);}`}),420);
  const rnd=random(2026);
  for(let i=0;i<420;i++){
    const a=rnd()*Math.PI*2,rx=atlas.width/2+500+rnd()*900,rz=atlas.height/2+500+rnd()*900,h=70+rnd()*rnd()*330;
    pose.position.set(atlas.width/2+rx*Math.cos(a)*1.15,0,atlas.height/2+rz*Math.sin(a)*1.15);pose.rotation.set(0,rnd()*.4,0);pose.scale.set(50+rnd()*70,h,50+rnd()*70);pose.updateMatrix();farBoxes.setMatrixAt(i,pose.matrix);
  }
  farBoxes.frustumCulled=false;root.add(farBoxes);
  const ridge=[];
  for(let i=0;i<=180;i++){const a=i*Math.PI/90,h=230+190*Math.sin(a*3+1)+130*Math.sin(a*7)+60*Math.sin(a*17+2);ridge.push([Math.cos(a),Math.max(90,h),Math.sin(a)]);}
  const hill=[];
  for(let i=0;i<180;i++){const R=Math.max(atlas.width,atlas.height)*.5+2100,p=ridge[i],q=ridge[i+1];
    for(const [v,y] of [[p,0],[q,0],[q,q[1]],[p,0],[q,q[1]],[p,p[1]]])hill.push(atlas.width/2+v[0]*(R+y*1.4),y,atlas.height/2+v[2]*(R+y*1.4));}
  const hills=new THREE.BufferGeometry();hills.setAttribute('position',new THREE.Float32BufferAttribute(hill,3));hills.computeVertexNormals();
  const mountains=new THREE.Mesh(hills,pbr('morro',{side:THREE.DoubleSide},{body:'diffuseColor.rgb=vec3(.03,.05,.03)*mix(.6,1.3,cloud(vWP.xy*.002).g);'}));mountains.frustumCulled=false;root.add(mountains);

  // ---------- mapa de luz ----------
  const light=new THREE.WebGLRenderTarget(Math.min(2048,Math.ceil(atlas.width/2)),Math.min(2048,Math.ceil(atlas.height/2)),{type:THREE.HalfFloatType,depthBuffer:false,generateMipmaps:false});
  U.uLamps.value=light.texture;
  const lampHeads=sites.map(([x,z,a])=>[x+Math.sin(a)*10,z+Math.cos(a)*10]);
  function bakeLamps(renderer){
    const list=[];
    for(const [x,z] of lampHeads)list.push([x,z,130,1.0,.63,.34,1]);
    for(const b of buildings.list)if(!b.replaced)for(const w of buildings.walls(b))for(let i=0;i<w.bays;i++){
      if(buildings.shop(w,i)!==1||w.bw<6||buildings.free(w,i)>12)continue;
      const s=(i+.5)*w.bw;list.push([w.a[0]+w.t[0]*s+w.n[0]*7,w.a[1]+w.t[1]*s+w.n[1]*7,34,.62,.40,.19,0]);
      if(hash(w.seed,i,15)<.3){const c=C(SIGN_COLORS[Math.floor(hash(w.seed,i,12)*4)]);list.push([w.a[0]+w.t[0]*s+w.n[0]*14,w.a[1]+w.t[1]*s+w.n[1]*14,48,c.r*.3,c.g*.3,c.b*.3,0]);}
    }
    for(const p of city.places)if(PLACE_SIGN[p.kind]!==undefined)list.push([p.cx,p.cy,110,.75,.72,.62,0]);
    const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3));
    g.setAttribute('spot',new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(l=>l.slice(0,3))),3));
    g.setAttribute('ink',new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(l=>l.slice(3))),4));g.instanceCount=list.length;
    const m=new THREE.ShaderMaterial({uniforms:{uWorld:U.uWorld},depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor,side:THREE.DoubleSide,
      vertexShader:'attribute vec3 spot;attribute vec4 ink;uniform vec2 uWorld;varying vec2 p;varying vec4 c;varying float r;void main(){p=position.xy;c=ink;r=spot.z;gl_Position=vec4((spot.xy+position.xy*spot.z)/uWorld*2.-1.,0.,1.);}',
      // luz de um poste no chão: cai com a distância até a lâmpada, não até o pé do poste
      fragmentShader:'varying vec2 p;varying vec4 c;varying float r;void main(){float d=length(p)*r,h=r*.24;float e=pow(h*h/(d*d+h*h),1.5)*smoothstep(1.,.6,length(p));gl_FragColor=vec4(c.rgb*e,c.a*exp(-d*d/90.));}'});
    const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;const s=new THREE.Scene();s.add(mesh);
    const before=renderer.getRenderTarget(),color=renderer.getClearColor(new THREE.Color()),alpha=renderer.getClearAlpha();
    renderer.setClearColor(0,0);renderer.setRenderTarget(light);renderer.clear();renderer.render(s,new THREE.Camera());renderer.setRenderTarget(before);renderer.setClearColor(color,alpha);
    g.dispose();m.dispose();
  }

  raise();
  let homes=city.places.length,dirty=true;
  return {root,parts,marking,ground:ground_,uniforms:ground,lampHeads,
    sync(renderer,x,z,ox,oz){
      if(homes!==city.places.length){homes=city.places.length;buildings=new Buildings(city);raise();parts.forget();ground.uAtlas.value.needsUpdate=true;tiles.image.data.set(city.tiles);tiles.needsUpdate=true;dirty=true;}
      if(dirty){bakeLamps(renderer);dirty=false;}
      const t=ground.uSurface.value;
      if(t.userData.w!==surface.width||t.userData.h!==surface.height){t.dispose();t.userData={w:surface.width,h:surface.height};}
      t.needsUpdate=true;ground.uRegion.value.set(ox,oz,surface.width,surface.height);
      parts.update(x,z);
    },
    posts:(x,z)=>sites.filter(p=>Math.abs(p[0]-x)<24&&Math.abs(p[1]-z)<24),
    height:(x,z)=>buildings.at(x,z)?.h??0,
    // A câmera chega mais perto em vez de atravessar um prédio.
    clearSight(x,z,eye){
      const dx=eye.x-x,dz=eye.z-z;
      for(let t=.06;t<=1.06;t+=.04){
        const b=buildings.at(x+dx*t,z+dz*t);
        if(b&&b.h>eye.y-2){const safe=Math.max(.12,t-.12);eye.x=x+dx*safe;eye.z=z+dz*safe;return;}
      }
    }};
}
export { realize };
