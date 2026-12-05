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
   VOZ DE MIMO
   1) Si existe una grabación humana en audio/<clave>.mp3 (o .m4a), se reproduce.
   2) Si no existe, se usa la voz más natural que tenga el dispositivo.
   ========================================================= */
const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
const AUDIO_EXT = ['mp3','m4a'];
const Voice = {
  player:null, token:0, chosen:null, list:[],
  /* Puntaje de "naturalidad": voces neuronales y de alta calidad primero */
  score(v){
    const n=(v.name+' '+v.voiceURI).toLowerCase(), l=(v.lang||'').toLowerCase().replace('_','-');
    if(!l.startsWith('es')) return -1;
    let s=10;
    if(/natural|neural|online/.test(n)) s+=60;           // Edge: Microsoft ... Online (Natural)
    if(/premium|enhanced|mejorada|siri/.test(n)) s+=45;   // Mac/iOS voces mejoradas
    if(/google/.test(n)) s+=35;                           // Chrome: Google español
    if(/paulina|m[oó]nica|marisol|sabina|helena|elvira|dalia|salome|camila|elena|lupe|isabela/.test(n)) s+=15;
    if(/eloquence|compact|espeak|grandpa|grandma|bad news|bells|bubbles|whisper|zarvox|trinoids|albert|jester|organ|cellos|superstar|wobble|boing|bahh|ralph|fred/.test(n)) s-=60;
    if(/-(mx|us|co|419|ar|cl|pe)/.test(l)) s+=8;           // español latinoamericano
    if(v.localService===false) s+=5;
    return Math.max(0,s);   // las voces robóticas quedan al final, pero disponibles
  },
  load(){
    if(!canSpeak) return;
    this.list = window.speechSynthesis.getVoices().filter(v=>this.score(v)>=0).sort((a,b)=>this.score(b)-this.score(a));
    let saved=null; try{ saved=localStorage.getItem('carita-voz'); }catch(e){}
    this.chosen = this.list.find(v=>v.voiceURI===saved) || this.list[0] || null;
    if(typeof onVoicesReady==='function') onVoicesReady();
  },
  setByURI(uri){
    this.chosen=this.list.find(v=>v.voiceURI===uri)||this.list[0]||null;
    try{ localStorage.setItem('carita-voz', uri); }catch(e){}
  },
  stop(){
    this.token++;
    if(this.player){ try{ this.player.pause(); }catch(e){} this.player=null; }
    if(canSpeak){ try{ window.speechSynthesis.cancel(); }catch(e){} }
  },
  missing:new Set(),   // grabaciones que ya sabemos que no existen
  tts(text){
    if(!canSpeak) return;
    const clean = text.replace(/\p{Extended_Pictographic}/gu,'').replace(/[“”"]/g,'').replace(/\s+/g,' ').trim();
    const u = new SpeechSynthesisUtterance(clean);
    if(this.chosen){ u.voice=this.chosen; u.lang=this.chosen.lang; } else u.lang='es-MX';
    u.rate=.9; u.pitch=1.0; u.volume=1;   // tono natural: subir el tono suena más robótico
    window.speechSynthesis.cancel();      // nunca acumular frases en cola
    window.speechSynthesis.speak(u);
  },
  /* key: nombre de la grabación (sin extensión). text: lo que se lee si no hay grabación */
  say(key, text){
    this.stop(); const my=this.token;
    const tryExt = (k)=>{
      if(my!==this.token) return;
      while(key && k<AUDIO_EXT.length && this.missing.has(key+'.'+AUDIO_EXT[k])) k++;
      if(!key || k>=AUDIO_EXT.length){ this.tts(text); return; }
      const file=key+'.'+AUDIO_EXT[k], a=new Audio('audio/'+file);
      let moved=false;   // el error y el rechazo de play() llegan ambos: avanzar solo una vez
      const next=()=>{ if(moved) return; moved=true; this.missing.add(file); tryExt(k+1); };
      a.addEventListener('error',next,{once:true});
      a.addEventListener('ended',()=>{ if(this.player===a) this.player=null; },{once:true});
      this.player=a;
      const p=a.play(); if(p && p.catch) p.catch(next);
    };
    tryExt(0);
  }
};
if(canSpeak){
  Voice.load();
  if('onvoiceschanged' in window.speechSynthesis) window.speechSynthesis.addEventListener('voiceschanged',()=>Voice.load());
}
function speak(text,key){ Voice.say(key,text); }
function stopSpeak(){ Voice.stop(); }
/* Los botones de escuchar se muestran si hay síntesis de voz o grabaciones */
