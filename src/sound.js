import {clamp,dist} from './map.js'
// All music and foley are synthesised locally; no third-party audio or network calls.
export class Sound {
  constructor(settings){this.settings=settings;this.nextBeat=0;this.index=0;this.foot=0;this.beat=0;this.ratchet=0}
  unlock(){
    if(!this.ctx){
      const c=this.ctx=new AudioContext(),out=this.out=c.createGain(),comp=c.createDynamicsCompressor()
      out.connect(comp);comp.connect(c.destination)
      this.music=c.createGain();this.music.connect(out)
      const delay=c.createDelay(1.5),fb=c.createGain(),low=c.createBiquadFilter();delay.delayTime.value=.438;fb.gain.value=.37;low.frequency.value=1600
      this.music.connect(delay);delay.connect(low);low.connect(fb);fb.connect(delay);fb.connect(out)
      this.noise=c.createBuffer(1,c.sampleRate*5,c.sampleRate);const data=this.noise.getChannelData(0)
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
      for(const [freq,level,rate,range] of [[420,.066,.12,140],[178,.125,.19,92],[4800,.012,.053,1300]]){
        const air=c.createBufferSource(),band=c.createBiquadFilter(),gain=c.createGain(),lfo=c.createOscillator(),amount=c.createGain()
        band.type='bandpass';band.frequency.value=freq;band.Q.value=.64;air.buffer=this.noise;air.loop=true;air.playbackRate.value=.77+Math.random()*.22
        gain.gain.value=level;lfo.frequency.value=rate;amount.gain.value=range;lfo.connect(amount);amount.connect(band.frequency)
        air.connect(band);band.connect(gain);gain.connect(this.music);lfo.start();air.start()
      }
      this.sync()
    }
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})
  }
  sync(){
    if(!this.ctx)return
    this.out.gain.setTargetAtTime(this.settings.mute?0:this.settings.volume*.009,this.ctx.currentTime,.025)
    this.music.gain.setTargetAtTime(this.settings.music*.009,this.ctx.currentTime,.05)
  }
  note(f,d,v,type='sine',delay=0,end=f,music=false,attack=.009){
    if(!this.ctx||!v)return
    const c=this.ctx,t=c.currentTime+delay,osc=c.createOscillator(),amp=c.createGain()
    osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+d)
    amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(v,t+attack);amp.gain.exponentialRampToValueAtTime(.0001,t+d)
    osc.connect(amp);amp.connect(music?this.music:this.out);osc.start(t);osc.stop(t+d+.02)
  }
  hiss(f,d,v,end=f){
    if(!this.ctx||!v)return
    const c=this.ctx,t=c.currentTime,s=c.createBufferSource(),filter=c.createBiquadFilter(),amp=c.createGain()
    s.buffer=this.noise;filter.type='bandpass';filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(end,t+d)
    filter.Q.value=1.5;amp.gain.setValueAtTime(v,t);amp.gain.exponentialRampToValueAtTime(.0001,t+d)
    s.connect(filter);filter.connect(amp);amp.connect(this.out);s.start(t,Math.random()*2);s.stop(t+d)
  }
  bell(f,v=.16){for(const [r,d,a] of [[1,2.5,1],[2.01,1.9,.43],[3.03,1.75,.12],[4.27,1.26,.08],[5.39,.5,.05]])this.note(f*r,d,v*a)}
  select(ok=false){if(ok){this.bell(293.66,.081);this.hiss(1400,.18,.12)}else{this.note(573,.14,.045,'sine',0,432);this.hiss(3800,.075,.07)}}
  event(e,viewer){
    const k=e.x===undefined?1:clamp(1-dist(viewer,e)/22,.06,1)
    switch(e.type){
      case 'lit':this.bell(392);this.note(587,2,.08,'sine',.22);break
      case 'gate':case 'escape':case 'save':this.bell(440);this.note(659,2,.12,'sine',.17);break
      case 'pulse':case 'tide':this.note(84,2.9,.25,'triangle',0,62);this.hiss(340,1.92,.32,1800);break
      case 'lost':case 'bind':case 'seal':this.bell(110,.23);this.note(131,3,.125,'triangle',.1,82);break
      case 'hit':case 'down':case 'stun':this.hiss(1200,.56,k*.75,148);this.note(126,.83,k*.48,'triangle',0,32);break
      case 'vault':case 'wood':case 'pick':this.hiss(820,.28,k*.54,122);this.note(141,.44,.28*k,'triangle',0,64);break
      case 'swing':this.hiss(760,.5,k*.47,4500);this.note(203,.3,k*.14,'sine',0,51);break
      case 'item':this.bell(660,.091);break
      case 'over':this.bell(147);this.note(220,3,.24,'sine',.46);break
    }
  }
  tick(g,p){
    if(!this.ctx)return
    const t=this.ctx.currentTime
    const tension=g?(p.id===4?clamp(1-Math.min(18,...g.people.filter(q=>q.state==='free'&&q.hidden===-1).map(q=>dist(q,p)))/18,0,1):clamp(1-dist(g.hunter,p)/21,0,1)):0
    if(t>=this.nextBeat){
      const i=this.index++%32,f=[73.42,55,65.41,49][i>>3]
      this.nextBeat=t+(g?1.06-.52*tension:.87)
      if(i%4===0){this.note(f,6,.105,'triangle',0,f*.998,true,1.1);this.note(f*1.5,5,.07,'sine',.05,f*1.503,true,.9)}
      const m=[4,0,6,5.99,0,8,0,3,4,0,6,0,7.13,6,0,0,3,4,0,6,0,4,3,0,6,0,8,7.13,6,0,0,0][i]
      if(m&&!g){this.note(f*m,3,.081,'sine',0,f*m,true,.038);this.note(f*m*2.01,1.9,.026,'triangle',.016,f*m*2,true)}
      if(tension>.24){this.note(f*2,.42,.1*tension,'triangle',0,f*2,true);this.note(f*3,.4,.07*tension,'triangle',.23,f*2,true)}
    }
    if(!g)return
    if(tension>.05&&t>this.beat){this.beat=t+1.07-.58*tension;this.note(82,.24,tension*.32,'sine',0,39);this.note(69,.26,tension*.22,'sine',.156,48)}
    if(p.speed>.3&&t>this.foot){this.foot=t+clamp(1.44/p.speed,.24,.62);this.hiss(570,.18,p.crouch?.04:.125,165);this.note(93,.2,.08,'sine',0,55)}
    if(p.task?.key==='lamp'&&t>this.ratchet){this.ratchet=t+.46;this.hiss(2900,.14,.1);this.note(590,.17,.04,'triangle',0,440);this.note(430,.16,.03,'triangle',.083)}
  }
}
