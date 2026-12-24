export function weather(canvas){
  const ctx=canvas.getContext('2d'),r=Math.random
  const sparks=Array.from({length:86},()=>({x:r(),y:r(),a:r()*6,v:r(),k:r()}))
  const drops=Array.from({length:260},()=>({x:r(),y:r(),v:r()}))
  const sprite=document.createElement('canvas');sprite.width=sprite.height=40
  const c=sprite.getContext('2d'),g=c.createRadialGradient(20,20,0,20,20,20)
  g.addColorStop(0,'#fff5bd');g.addColorStop(.13,'#ffb452');g.addColorStop(.32,'#ff732b80');g.addColorStop(1,'#ff571100');c.fillStyle=g;c.fillRect(0,0,40,40)
  let old=0
  return time=>{
    if(time-old<.032)return
    old=time
    const w=innerWidth,h=innerHeight
    if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
    ctx.clearRect(0,0,w,h);ctx.globalAlpha=1;ctx.strokeStyle='#bcdae526';ctx.lineWidth=.56;ctx.beginPath()
    for(const p of drops){const x=((p.x+2-(time*(.02+p.v*.06))%1)%1)*w,y=((p.y+time*(.08+p.v*.24))%1)*h;ctx.moveTo(x,y);ctx.lineTo(x-7*p.v,y+16*p.v)}ctx.stroke()
    for(const p of sparks){
      const t=(p.y+time*(.021+p.v*.045))%1,x=p.x*w+Math.sin(t*8+p.a)*18+t*85,y=(1.14-t)*h,s=3+13*p.k*p.k
      ctx.globalAlpha=Math.max(0,Math.sin(Math.PI*t))*(.52+.42*Math.sin(t*13+p.a));ctx.drawImage(sprite,x,y,s,s)
    }
  }
}
