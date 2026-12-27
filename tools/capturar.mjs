// Congela o jogo num momento escolhido e salva a imagem em um ou mais níveis do modo realista.
// Precisa do jogo aberto (npm start) e do Playwright. Exemplo:
//   node tools/capturar.mjs --cidade original --x 600 --y 900 --a 0 --niveis 0,9 --saida capturas
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';

const args={cidade:'original',camera:'real',niveis:'0,1,2,3,4,5,6,7,8,9',saida:'capturas',quadros:4,largura:1280,altura:720,
  hora:12,chuva:0,semente:7,modalidade:'taxi',velocidade:0,url:'http://127.0.0.1:4170/',nome:'',painel:1,x:'',y:'',a:''};
for(let i=2;i<process.argv.length;i+=2){
  const key=process.argv[i].replace(/^--/,'');
  if(!(key in args)||process.argv[i+1]===undefined){console.error('Opções: '+Object.keys(args).map(k=>'--'+k).join(' '));process.exit(1);}
  args[key]=process.argv[i+1];
}
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const page=await browser.newPage({viewport:{width:+args.largura,height:+args.altura}});
page.on('pageerror',e=>console.error('ERRO',e.message));
page.on('console',m=>{if(['error'].includes(m.type()))console.error(m.type(),m.text().slice(0,1500));});
// Relógio e sorteio fixos: o mesmo momento sai sempre igual, e só anda quando o script manda.
await page.addInitScript(seed=>{
  let now=0,queue=[],s=seed>>>0;
  window.sortear=()=>{s=seed>>>0;};
  Math.random=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
  performance.now=()=>now;
  window.requestAnimationFrame=f=>queue.push(f);
  window.avancar=(n,ms=1000/60)=>{while(n--){now+=ms;const run=queue;queue=[];for(const f of run)f(now);}};
},+args.semente);
await page.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
await page.goto(`${args.url}?cidade=${args.cidade}&camera=${args.camera}&hora=${args.hora}&chuva=${args.chuva}`);
await page.waitForFunction(()=>!document.getElementById('startbtn').disabled,null,{timeout:120000,polling:100});
mkdirSync(args.saida,{recursive:true});
await page.evaluate(({job,x,y,a,v,painel})=>{
  // render() fica desligado enquanto a partida anda até o momento da foto
  const draw=window.render;window.render=()=>{};const finish=stage.finish;stage.finish=()=>{};
  setCamera(camera);sortear();traffic.cars.length=0;Object.assign(traffic,new Traffic(city,46),{onHonk:traffic.onHonk,capFn:traffic.capFn,stopFn:traffic.stopFn});Object.assign(peds,new Peds(city,70));
  pickVehicle(job);startGame();avancar(30);
  if(x!=='')player.x=+x;if(y!=='')player.y=+y;if(a!=='')player.a=+a;
  player.vx=Math.cos(player.a)*v;player.vy=Math.sin(player.a)*v;player.speed=+v;
  cam.x=player.x;cam.y=player.y;
  stage.finish=finish;window.render=draw;document.getElementById('toasts').hidden=true;
  if(!+painel)document.getElementById('hud').hidden=true,document.getElementById('hud').style.display='none';
  mode='foto';
},{job:args.modalidade,x:args.x,y:args.y,a:args.a,v:+args.velocidade,painel:args.painel});
for(const level of String(args.niveis).split(',')){
  const start=Date.now();
  await page.evaluate(level=>{if(stage.setLevel){stage.sharp?.();setLevel(level,false);}},+level);
  // os efeitos são preparados aos poucos, fora do relógio do jogo
  await page.waitForFunction(()=>{stage.sharp?.();return !stage.busy;},null,{timeout:120000,polling:100});
  const info=await page.evaluate(({level,n})=>{
    sortear();time=100;
    const {x,y}=player;while(n--){time+=1/60;player.x=x-player.vx*n/60;player.y=y-player.vy*n/60;avancar(1);}
    player.x=x;player.y=y;
    document.getElementById('nivelfps').textContent='';// o relógio aqui é simulado
    return stage.stats?.()||null;
  },{level,n:+args.quadros});
  const file=`${args.saida}/${args.nome||args.cidade}-${level}.png`;
  await page.screenshot({path:file});
  console.log(file,((Date.now()-start)/1000).toFixed(1)+' s',info?JSON.stringify(info):'');
}
await browser.close();
