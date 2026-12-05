"use strict";
/* =========================================================
   ESTADO
   ========================================================= */
let state;
function newState(){
  return { score:0, solved:Array(TOTAL).fill(false), firstTry:Array(TOTAL).fill(false), attempts:Array(TOTAL).fill(0), level:0, idx:0 };
}
state = newState();
const solvedCount = ()=>state.solved.filter(Boolean).length;
const correctCount = ()=>state.firstTry.filter(Boolean).length;
const levelSolved = l=>{ const L=LEVELS[l]; let n=0; for(let i=L.start;i<L.start+L.count;i++) if(state.solved[i]) n++; return n; };
const levelDone = l=>levelSolved(l)===LEVELS[l].count;
const unlocked = l=>l===0 || levelDone(l-1);

/* =========================================================
   NAVEGACIÓN
   ========================================================= */
function show(id){
  stopSpeak();
  $$('.screen').forEach(s=>s.classList.toggle('active', s.id===id));
  window.scrollTo(0,0);
  const h = $('#'+id+' [tabindex="-1"]');
  if(h) try{ h.focus({preventScroll:true}); }catch(e){}
}
function goHome(){ show('home'); }
function goInstructions(){ show('instructions'); }
function goLevels(){ renderLevels(); show('levels'); }

/* =========================================================
   PANTALLA DE NIVELES
   ========================================================= */
function setBar(fillEl, barEl, n){
  fillEl.style.width=(n/TOTAL*100)+'%';
  barEl.setAttribute('aria-valuenow',n);
  barEl.setAttribute('aria-valuetext',n+' de '+TOTAL+' retos');
}
function renderLevels(){
  const done=solvedCount();
  setBar($('#overallFill'),$('#overallBar'),done);
  $('#overallText').textContent=done+' / '+TOTAL;
  $('#levelsScore').textContent=state.score;
  $('#levelsMimo').innerHTML=mimoSVG(done===TOTAL?'cheer':'talk');
  let msg;
  if(done===0) msg='¡Empecemos por el <b>Nivel 1</b>! Toca la tarjeta naranja para jugar.';
  else if(!levelDone(0)) msg='¡Vas muy bien! Sigue con el <b>Nivel 1</b> para desbloquear el Nivel 2.';
  else if(!levelDone(1)) msg='¡Desbloqueaste el <b>Nivel 2</b>! Ahora ayudemos a nuestros amigos.';
  else msg='¡Superaste todos los retos! Mira tu premio. 🏆';
  $('#levelsBubble').innerHTML=msg;

  const wrap=$('#levelCards'); wrap.innerHTML='';
  LEVELS.forEach((L,l)=>{
    const isUn=unlocked(l), isDone=levelDone(l), n=levelSolved(l);
    const b=document.createElement('button');
    b.className='level-card '+(isUn?('l'+(l+1)):'locked');
    b.dataset.level=l;
    let status = !isUn ? '🔒 Bloqueado' : isDone ? '✅ ¡Superado!' : n>0 ? '▶ Continuar' : '▶ ¡Jugar!';
    b.setAttribute('aria-label',`Nivel ${l+1}: ${L.name}. ${L.count} retos. ${n} completados. ${status.replace(/^\S+\s/,'')}`);
    b.innerHTML = `${!isUn?'<span class="lock-badge" aria-hidden="true">🔒</span>':''}
      <span class="lc-icon" aria-hidden="true">${L.icon}</span>
      <span class="lc-num">NIVEL ${l+1}</span>
      <span class="lc-name">${L.name}</span>
      <span class="lc-desc">${L.count} retos · ${L.desc}</span>
      <span class="lc-desc">${!isUn?'Completa el Nivel 1 para desbloquearlo.':`Progreso: ${n} de ${L.count} retos`}</span>
      <span class="lc-bar" aria-hidden="true"><div style="width:${n/L.count*100}%"></div></span>
      <span class="lc-status">${status}</span>`;
    b.addEventListener('click',()=>onLevelCard(l,b));
    wrap.appendChild(b);
  });
  $('#btnSeePrize').hidden = done!==TOTAL;
}
function onLevelCard(l,el){
  if(!unlocked(l)){
    Sound.play('locked'); restartAnim(el,'shake');
    $('#levelsBubble').innerHTML='🔒 Este nivel está bloqueado. ¡Primero termina el <b>Nivel 1</b>!';
    toast('🔒 Termina el Nivel 1 para desbloquear este nivel');
    return;
  }
  if(levelDone(l)){
    Sound.play('click');
    const msg = l===0 && !levelDone(1) ? '¡Ya superaste este nivel! Ahora juega el Nivel 2. 🤝' : '¡Ya superaste este nivel! ⭐';
    $('#levelsBubble').innerHTML=msg; toast(msg);
    return;
  }
  Sound.play('click');
  startLevel(l);
}
function startLevel(l){
  if(!unlocked(l)) return;
  const L=LEVELS[l];
  state.level=l;
  let i=L.start; while(i<L.start+L.count && state.solved[i]) i++;
  if(i>=L.start+L.count){ goLevels(); return; }
  state.idx=i;
  renderChallenge();
  show('game');
}

/* =========================================================
   PANTALLA DE JUEGO
   ========================================================= */
function updateHUD(){
  const n=solvedCount();
  $('#scoreVal').textContent=state.score;
  setBar($('#gameFill'),$('#gameBar'),n);
  $('#hudProgress').textContent=`Progreso general: ${n} de ${TOTAL} retos`;
}
function setMimo(mood){
  const m=$('#gameMimo'); m.innerHTML=mimoSVG(mood);
  if(mood==='cheer') restartAnim(m,'mimo-jump');
}
let bubbleKey=null;
const rkey = i => 'reto'+String(i+1).padStart(2,'0');
function setBubble(kind,title,text,key){
  bubbleKey=key||null;
  const b=$('#gameBubble');
  b.classList.remove('good','try'); if(kind) b.classList.add(kind);
  $('#bubbleTitle').textContent=title; $('#bubbleText').textContent=text;
  restartAnim(b,'pop-in');
}
function renderChallenge(){
  const i=state.idx, c=CH[i], L=LEVELS[c.level], pos=i-L.start+1;
  $('#hudLevel').textContent=`Nivel ${c.level+1} · ${L.name}`;
  $('#hudReto').textContent=`Reto ${pos} de ${L.count}`;
  $('#game').setAttribute('aria-label',`Nivel ${c.level+1}, reto ${pos} de ${L.count}`);
  updateHUD();

  const stage=$('#stage'); stage.classList.remove('show-hint');
  const art=$('#stageArt');
  if(c.level===0){
    $('#stageTitle').textContent=`👀 Mira a ${c.name}`;
    art.className='stage-art face-bg';
    art.innerHTML=faceSVG(c.emo,c.look,'face-svg',c.alt,c.hints);
    $('#stageDesc').textContent='Observa sus cejas, sus ojos y su boca.';
    setBubble('', '🔍 ¡A investigar!', `¿Qué nos dice la carita de ${c.name}? Elige la emoción correcta.`, rkey(i)+'-inicio');
  } else {
    $('#stageTitle').textContent=`Situación ${pos}: ${c.title}`;
    art.className='stage-art';
    art.innerHTML=`<svg viewBox="0 0 320 240" class="scene-svg" role="img" aria-label="${c.alt}">${scene(c)}</svg>`;
    $('#stageDesc').textContent=c.desc;
    setBubble('', '💭 Piensa con el corazón', `Mira la carita de ${c.name}. ¿Cómo se siente? ¿Qué harías tú?`, rkey(i)+'-inicio');
  }
  setMimo('talk');
  $('#question').textContent=c.q;

  const box=$('#options'); box.innerHTML='';
  box.classList.toggle('one-col', c.level===1);
  c.options.forEach((txt,k)=>{
    const b=document.createElement('button');
    b.className='opt'; b.type='button'; b.dataset.k=k;
    const lead = c.level===0
      ? `<span class="ico" aria-hidden="true">${EMO_ICON[txt]||''}</span>`
      : `<span class="letter" aria-hidden="true">${'ABC'[k]}</span>`;
    b.innerHTML = lead + `<span class="txt"></span><span class="mark" aria-hidden="true"></span>`;
    b.querySelector('.txt').textContent=txt;
    b.setAttribute('aria-label', (c.level===1?('Opción '+'ABC'[k]+': '):'')+txt);
    b.addEventListener('click',()=>answer(k,b));
    box.appendChild(b);
  });
  const nb=$('#btnNext'); nb.hidden=true;
}
function answer(k,btn){
  const i=state.idx, c=CH[i];
  if(state.solved[i] || btn.disabled) return;
  if(k===c.correct){
    const first = state.attempts[i]===0;
    state.solved[i]=true; state.firstTry[i]=first;
    if(first) state.score+=POINTS;
    btn.classList.add('correct');
    btn.querySelector('.mark').textContent='✔ ¡Correcto!';
    btn.setAttribute('aria-label', btn.getAttribute('aria-label')+'. Respuesta correcta.');
    $$('#options .opt').forEach(o=>{ o.disabled=true; if(o!==btn && !o.classList.contains('wrong')) o.classList.add('dim'); });
    $('#stage').classList.remove('show-hint');
    setMimo('cheer');
    const title = c.level===0 ? '🎉 ¡Muy bien! Has descubierto la emoción' : '🌟 ¡Excelente!';
    const extra = first ? `  +${POINTS} puntos ⭐` : '  Los puntos se ganan al primer intento, ¡pero lo lograste y aprendiste algo muy importante!';
    setBubble('good', title, c.success + extra, rkey(i)+'-correcto');
    Sound.play('correct');
    if(!REDUCED) burst(btn);
    if(first){
      const sc=$('#hudScore'); restartAnim(sc,'pop');
      const p=document.createElement('span'); p.className='plus'; p.textContent='+'+POINTS; sc.appendChild(p); setTimeout(()=>p.remove(),1300);
    }
    updateHUD();
    const L=LEVELS[c.level], last = i===L.start+L.count-1;
    const nb=$('#btnNext');
    nb.textContent = !last ? 'SIGUIENTE RETO ➜' : (c.level===0 ? '🏁 ¡TERMINAR NIVEL 1!' : '🏆 ¡VER MI PREMIO!');
    nb.hidden=false;
    setTimeout(()=>{ try{ nb.focus({preventScroll:true}); }catch(e){} nb.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'nearest'}); },350);
  } else {
    state.attempts[i]++;
    btn.classList.add('wrong'); btn.disabled=true;
    btn.querySelector('.mark').textContent='✖ Prueba otra';
    btn.setAttribute('aria-label', btn.getAttribute('aria-label')+'. No es esta, prueba otra.');
    $('#stage').classList.add('show-hint');
    setMimo('encourage');
    const text = c.level===0 ? c.hint : (c.why[k] + ' ¡Inténtalo de nuevo!');
    setBubble('try','💪 ¡Casi lo logras! Observa nuevamente', text, c.level===0 ? rkey(i)+'-pista' : rkey(i)+'-error-'+'ABC'[k]);
    Sound.play('wrong');
  }
}
function nextChallenge(){
  const c=CH[state.idx], L=LEVELS[c.level];
  if(!state.solved[state.idx]) return;
  Sound.play('click');
  if(state.idx < L.start+L.count-1){
    state.idx++;
    if(state.solved[state.idx]){ startLevel(c.level); return; }
    renderChallenge(); window.scrollTo(0,0);
    try{ $('#question').focus({preventScroll:true}); }catch(e){}
  } else {
    if(c.level===0) showLevelDone(0); else showFinal();
  }
}

/* =========================================================
   NIVEL SUPERADO Y PANTALLA FINAL
   ========================================================= */
function starsHTML(flags){
  return flags.map((f,i)=>`<span class="${f?'':'off'}" style="animation-delay:${i*.12}s">⭐</span>`).join('');
}
function showLevelDone(l){
  const L=LEVELS[l], flags=state.firstTry.slice(L.start,L.start+L.count), pts=flags.filter(Boolean).length*POINTS;
  $('#ldMimo').innerHTML=mimoSVG('cheer');
  $('#ldTitle').textContent=`¡Nivel ${l+1} superado!`;
  $('#ldStars').innerHTML=starsHTML(flags);
  $('#ldText').textContent=`¡Eres un gran Detective de emociones! Ganaste ${pts} puntos en este nivel. Llevas ${state.score} de 100.`;
  $('#ldLesson').innerHTML='💡 <b>Aprendiste que:</b> la carita habla sin palabras. Las cejas, los ojos y la boca nos cuentan si alguien está feliz, triste, enojado, sorprendido o con miedo.<br>🔓 <b>¡Desbloqueaste el Nivel 2: Amigos con sentimientos!</b>';
  show('levelDone'); confetti(70); Sound.play('win');
}
function showFinal(){
  const sc=state.score, ok=correctCount();
  $('#finalMimo').innerHTML=mimoSVG('cheer');
  $('#finalMedal').innerHTML=medalSVG();
  $('#finalScore').textContent=sc;
  $('#finalCircle').style.setProperty('--p',sc);
  $('#finalCorrect').textContent=ok;
  $('#finalStars').innerHTML=starsHTML(state.firstTry);
  let msg;
  if(sc>=90) msg='¡Eres un gran explorador! Reconoces muy bien las emociones y sabes demostrar empatía.';
  else if(sc>=70) msg='¡Excelente trabajo! Cada vez comprendes mejor cómo se sienten los demás.';
  else if(sc>=40) msg='¡Buen esfuerzo! Sigue practicando y aprenderás a reconocer muchas más emociones.';
  else msg='¡Lo importante es aprender! Puedes intentarlo nuevamente y convertirte en un gran explorador.';
  $('#finalMsg').textContent=msg;
  show('final'); confetti(140); Sound.play('win');
  setTimeout(()=>confetti(80),1800);
}
function resetGame(){
  stopSpeak();
  state=newState();
  $('#fx').innerHTML='';
  updateHUD();
}

/* =========================================================
   INICIO, MODAL DOCENTE, EVENTOS
   ========================================================= */
function buildStatic(){
  $('#hero').innerHTML =
    `<div class="mimo-hero mimo-bob">${mimoSVG('happy')}</div>`+
    `<div class="orbit o1">${faceSVG('feliz','sofia')}</div>`+
    `<div class="orbit o2">${faceSVG('sorpresa','valentina')}</div>`+
    `<div class="orbit o3">${faceSVG('triste','tomas')}</div>`+
    `<div class="orbit o4">${faceSVG('enojado','lucas')}</div>`+
    `<div class="orbit o5">${faceSVG('miedo','mateo')}</div>`;
  $('#instrMimo').innerHTML=mimoSVG('talk');
  $('#piMimo').innerHTML=mimoSVG('happy');
  $('#piFaces').innerHTML=[['feliz','sofia'],['triste','tomas'],['enojado','lucas'],['sorpresa','valentina'],['miedo','mateo']]
    .map(f=>`<span>${faceSVG(f[0],f[1])}</span>`).join('');
  const guide=[['feliz','sofia','Alegría','Boca hacia arriba, ojitos sonrientes.'],
               ['triste','tomas','Tristeza','Lágrimas, boca hacia abajo.'],
               ['enojado','lucas','Enojo','Ceño fruncido, boca apretada.'],
               ['sorpresa','valentina','Sorpresa','Ojos grandes, boca en “O”.'],
               ['miedo','mateo','Miedo','Cejas preocupadas, sudor, temblor.']];
  $('#emoGuide').innerHTML=guide.map(g=>`<div>${faceSVG(g[0],g[1])}<b>${g[2]}</b>${g[3]}</div>`).join('');
}

function bind(){
  $('#btnStart').addEventListener('click',()=>{ Sound.play('click'); goLevels(); });
  $('#btnHow').addEventListener('click',()=>{ Sound.play('click'); goInstructions(); });
  $('#btnUnderstood').addEventListener('click',()=>{ Sound.play('click'); goLevels(); });
  /* Información del proyecto: solo navegación, no toca la partida */
  $('#btnProjectInfo').addEventListener('click',()=>{ Sound.play('click'); show('projectInfo'); });
  $('#btnPiBack').addEventListener('click',()=>{ Sound.play('click'); goHome(); });
  $('#btnPiBackTop').addEventListener('click',()=>{ Sound.play('click'); goHome(); });
  $$('[data-go="home"]').forEach(b=>b.addEventListener('click',()=>{ Sound.play('click'); goHome(); }));
  $('#btnBackLevels').addEventListener('click',()=>{ Sound.play('click'); goLevels(); });
  $('#btnNext').addEventListener('click',nextChallenge);
  $('#btnSeePrize').addEventListener('click',()=>{ Sound.play('click'); showFinal(); });
  $('#btnGoLevel2').addEventListener('click',()=>{ Sound.play('click'); startLevel(1); });
  $('#btnLdLevels').addEventListener('click',()=>{ Sound.play('click'); goLevels(); });
  $('#btnReplay').addEventListener('click',()=>{ Sound.play('click'); resetGame(); goLevels(); });
  $('#btnHome').addEventListener('click',()=>{ Sound.play('click'); resetGame(); goHome(); });

  $('#btnSpeakInstr').addEventListener('click',()=>{
    speak('Hola, soy Mimo. '+$$('.steps li').map(li=>li.textContent).join('. ')+'. Edad recomendada: 6 a 8 años. Meta: superar 10 retos y convertirte en un Explorador de emociones.', 'instrucciones');
  });
  $('#btnSpeakBubble').addEventListener('click',()=>speak($('#bubbleTitle').textContent+'. '+$('#bubbleText').textContent, bubbleKey));
  $('#btnSpeakQuestion').addEventListener('click',()=>speak(questionText(CH[state.idx]), rkey(state.idx)+'-pregunta'));

  const bm=$('#btnMusic'), bs=$('#btnSfx');
  bm.addEventListener('click',()=>{
    Sound.music=!Sound.music; bm.setAttribute('aria-pressed',String(Sound.music));
    bm.title = Sound.music?'Apagar música':'Encender música';
    if(Sound.music) Sound.startMusic(); else Sound.stopMusic();
  });
  bs.addEventListener('click',()=>{
    Sound.sfx=!Sound.sfx; bs.setAttribute('aria-pressed',String(Sound.sfx));
    bs.textContent = Sound.sfx?'🔊':'🔈';
    bs.title = Sound.sfx?'Silenciar sonidos':'Activar sonidos';
    if(Sound.sfx) Sound.play('click');
  });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) Sound.stopMusic(); else if(Sound.music) Sound.startMusic(); });
}

function onVoicesReady(){
  const sel=$('#voiceSelect'); if(!sel) return;
  const best = Voice.list.length ? Voice.score(Voice.list[0]) : 0;
  sel.innerHTML = Voice.list.map(v=>`<option value="${v.voiceURI.replace(/"/g,'&quot;')}">${Voice.score(v)>=45?'⭐ ':''}${v.name} (${v.lang})</option>`).join('')
    || '<option value="">(Este navegador no tiene voces en español)</option>';
  if(Voice.chosen) sel.value=Voice.chosen.voiceURI;
  $('#voiceNote').textContent = !Voice.list.length ? 'Sin voces en español: usa grabaciones en la carpeta audio/.'
    : best>=45 ? 'Se eligió automáticamente la voz más natural disponible.'
    : 'Consejo: en Microsoft Edge hay voces “Natural” muy humanas (necesitan Internet). En Mac puedes descargar voces “Mejoradas” en Ajustes › Accesibilidad › Contenido leído.';
}
function bindVoice(){
  $('#voiceSelect').addEventListener('change',e=>Voice.setByURI(e.target.value));
  $('#btnTestVoice').addEventListener('click',()=>speak('¡Hola! Soy Mimo. ¿Me acompañas a descubrir lo que dicen las caritas?','bienvenida'));
  $('#btnSpeakHome').addEventListener('click',()=>speak('¡Hola! Soy Mimo. ¿Me acompañas a descubrir lo que dicen las caritas?','bienvenida'));
}
buildStatic();
bind();
bindVoice();
onVoicesReady();
updateHUD();

/* Interfaz mínima para pruebas automáticas (no afecta el juego) */
window.__carita = { get state(){ return state; }, CH, LEVELS, unlocked, levelDone, answer:(k)=>{ const b=$$('#options .opt')[k]; if(b) b.click(); }, next:()=>$('#btnNext').click() };
