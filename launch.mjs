import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('./dist/',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.glb':'model/gltf-binary','.ogg':'audio/ogg','.txt':'text/plain'};
const serve=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file=resolve(root,'.'+(path==='/'?'/index.html':path));
    if(!file.startsWith(resolve(root)+sep)) throw Error();
    const data=await readFile(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});res.end(data);
  }catch{res.writeHead(404);res.end('Not found');}
});
function open(){
  const url='http://127.0.0.1:53187/';
  console.log(`雾港残灯  ${url}  ·  关闭此窗口可停止本地服务`);
  if(process.platform==='win32'&&!process.argv.includes('--no-open')) spawn('explorer.exe',[url],{stdio:'ignore',detached:true}).unref();
}
serve.on('error',async err=>{
  if(err.code!=='EADDRINUSE')throw err;
  const r=await fetch('http://127.0.0.1:53187/',{signal:AbortSignal.timeout(2000)});
  if((await r.text()).includes('雾港残灯'))open();else throw err;
});
serve.listen(53187,'127.0.0.1',open);
