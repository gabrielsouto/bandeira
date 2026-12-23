import http from 'node:http';
import {readFile} from 'node:fs/promises';
const types={html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',json:'application/json'};
const allowed=/^\/(?:index\.html|ajuda\.html|style\.css|game\.bundle\.js|js\/[\w-]+\.js|data\/[\w-]+\.(?:json|webp))$/;
const port=Number(process.env.PORT||4170);
http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  const name=path==='/'?'/index.html':path;
  if(!allowed.test(name)){res.writeHead(404).end();return;}
  try{
    const data=await readFile(new URL('.'+name,import.meta.url));
    res.writeHead(200,{'Content-Type':types[name.split('.').pop()],'Cache-Control':'no-cache'}).end(data);
  }catch{res.writeHead(404).end();}
}).listen(port,'127.0.0.1',()=>console.log('Bandeira em http://127.0.0.1:'+port));
