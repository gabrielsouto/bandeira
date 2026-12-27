// Ritmo do modo realista: decide resolução e nível pelo tempo real entre quadros.
// Começa leve. Só sobe quando sobra folga, e desce depressa quando falta.
const LOW=.6;
export function createPace(clock=()=>performance.now()){
  let scale=LOW,limit=1,fps=60,last=0,frames=0,slow=0,quick=0,heavy=0,stuck=0,calm=0,skip=true,order=null,fixed=false,on=false;
  function rest(){frames=slow=quick=heavy=stuck=calm=0;limit=1;order=null;skip=true;}
  if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{skip=true;});
  return {
    get scale(){return fixed?1:scale;},get fps(){return fps;},
    // já rodou tempo bastante neste nível para confiar nele
    get steady(){return calm>=2;},
    rest,run(value){if(on!==value){on=value;rest();}},fix(){fixed=true;},
    take(){const o=order;order=null;return o;},
    tick(){
      const now=clock(),gap=(now-last)/1000;last=now;
      if(skip||!(gap>0)){skip=false;return fps;}
      // um quadro muito longo também conta: é justamente o sinal de aparelho sobrecarregado
      const dt=Math.min(gap,2);fps+=(1/dt-fps)*Math.min(1,dt*2.5);
      if(!on||fixed)return fps;
      frames++;
      // dois quadros seguidos muito longos já bastam: esperar mais é deixar a tela travada
      if(dt>.3){heavy+=dt;if(++stuck>=2&&heavy>=.9){heavy=stuck=0;scale=LOW;order='socorro';}return fps;}
      heavy=stuck=0;if(frames<4)return fps;
      calm=dt<.15?calm+dt:0;slow=fps<30?slow+dt:0;quick=fps>45?quick+dt:0;
      if(slow>1.2){
        slow=quick=0;
        if(scale>LOW){limit=scale*.95;scale=Math.max(LOW,scale*(fps<20?.7:.85));}else order='descer';
      }else if(quick>2){
        quick=0;
        // primeiro os efeitos, depois a nitidez
        order='subir';
      }
      return fps;
    },
    // chamado quando já não há nível para subir
    sharpen(){const next=Math.min(1,scale*1.15);if(next<=limit)scale=next;}
  };
}
