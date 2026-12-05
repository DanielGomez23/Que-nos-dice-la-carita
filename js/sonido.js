"use strict";
/* =========================================================
   SONIDO (Web Audio, sin archivos externos, volumen suave)
   ========================================================= */
const Sound = {
  ctx:null, sfx:true, music:false, timer:null, step:0,
  ensure(){
    try{
      if(!this.ctx){ const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null; this.ctx=new AC(); }
      if(this.ctx.state==='suspended') this.ctx.resume();
      return this.ctx;
    }catch(e){ return null; }
  },
  tone(freq,start,dur,type,vol){
    const c=this.ctx, o=c.createOscillator(), g=c.createGain();
    o.type=type||'sine'; o.frequency.value=freq;
    g.gain.setValueAtTime(0.0001,start);
    g.gain.exponentialRampToValueAtTime(vol||0.06,start+0.03);
    g.gain.exponentialRampToValueAtTime(0.0001,start+dur);
    o.connect(g); g.connect(c.destination); o.start(start); o.stop(start+dur+0.05);
  },
  play(name){
    if(!this.sfx) return; const c=this.ensure(); if(!c) return; const t=c.currentTime+0.01;
    if(name==='click') this.tone(740,t,.09,'sine',.04);
    else if(name==='correct') [523.25,659.25,783.99,1046.5].forEach((f,i)=>this.tone(f,t+i*.09,.35,'triangle',.07));
    else if(name==='wrong'){ this.tone(440,t,.2,'sine',.045); this.tone(370,t+.16,.3,'sine',.045); }
    else if(name==='win') [523.25,659.25,783.99,659.25,783.99,1046.5,1318.5].forEach((f,i)=>this.tone(f,t+i*.12,.45,'triangle',.06));
    else if(name==='locked') this.tone(300,t,.18,'sine',.04);
  },
  melody:[523.25,659.25,783.99,659.25, 587.33,698.46,880,698.46, 523.25,659.25,783.99,1046.5, 987.77,783.99,659.25,587.33],
  bass:[130.81,174.61,196,164.81],
  startMusic(){
    const c=this.ensure(); if(!c) return; this.stopMusic();
    this.timer=setInterval(()=>{
      const t=c.currentTime+0.02, i=this.step%16;
      this.tone(this.melody[i],t,.42,'triangle',.022);
      if(i%4===0) this.tone(this.bass[(i/4)%4],t,1.3,'sine',.03);
      this.step++;
    },360);
  },
  stopMusic(){ if(this.timer){ clearInterval(this.timer); this.timer=null; } }
};

/* =========================================================
   LECTURA EN VOZ ALTA (opcional, si el navegador la soporta)
   ========================================================= */
const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
function speak(text){
  if(!canSpeak) return;
  try{
    window.speechSynthesis.cancel();
    const clean = text.replace(/\p{Extended_Pictographic}/gu,'').replace(/[“”]/g,'').replace(/\s+/g,' ').trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang='es-ES'; u.rate=.92; u.pitch=1.1;
    const v = window.speechSynthesis.getVoices().find(v=>/^es/i.test(v.lang));
    if(v) u.voice=v;
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function stopSpeak(){ if(canSpeak){ try{ window.speechSynthesis.cancel(); }catch(e){} } }
if(!canSpeak) $$('.speak').forEach(b=>b.hidden=true);

