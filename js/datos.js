"use strict";
/* =========================================================
   CONTENIDO DE LOS RETOS
   ========================================================= */
const EMO_ICON = {Feliz:'😊',Triste:'😢',Enojado:'😠',Asustado:'😨',Sorprendido:'😮',
  'Alegría':'😊','Tristeza':'😢','Enojo':'😠','Sorpresa':'😮','Miedo':'😨'};

const LEVEL1 = [
  {emo:'feliz', look:'sofia', name:'Sofía', q:'¿Cómo se siente?',
   options:['Triste','Feliz','Enojado','Asustado'], correct:1, hints:['mouth','eyes'],
   alt:'Sofía sonríe con la boca hacia arriba y los ojos alegres.',
   hint:'Pista: mira su boca. ¿Está curva hacia arriba como una sonrisa? Sus ojitos también sonríen.',
   success:'Sofía sonríe con la boca hacia arriba y sus ojitos se cierran de alegría. ¡Así se ve una carita feliz!'},
  {emo:'triste', look:'tomas', name:'Tomás', q:'¿Qué emoción expresa?',
   options:['Alegría','Sorpresa','Tristeza','Enojo'], correct:2, hints:['eyes','mouth'],
   alt:'Tomás tiene los ojos llorosos con lágrimas y la boca hacia abajo.',
   hint:'Pista: mira sus ojitos. ¿Ves lágrimas? ¿Su boca va hacia arriba o hacia abajo?',
   success:'Tomás tiene lágrimas en los ojos y la boca hacia abajo. Así se ve la tristeza.'},
  {emo:'enojado', look:'lucas', name:'Lucas', q:'¿Cómo se siente?',
   options:['Enojado','Feliz','Asustado','Sorprendido'], correct:0, hints:['brows','mouth'],
   alt:'Lucas tiene el ceño fruncido, las cejas bajas y la boca apretada.',
   hint:'Pista: mira sus cejas. Están bajitas y juntas, como una letra “V”. Y aprieta mucho los dientes.',
   success:'Lucas frunce el ceño (sus cejas bajan) y aprieta la boca. ¡Hasta le sale humito! Así se ve el enojo.'},
  {emo:'sorpresa', look:'valentina', name:'Valentina', q:'¿Qué expresa su rostro?',
   options:['Tristeza','Sorpresa','Alegría','Enojo'], correct:1, hints:['eyes','mouth'],
   alt:'Valentina tiene los ojos muy abiertos, las cejas levantadas y la boca abierta.',
   hint:'Pista: mira su boca, tiene forma de letra “O”. Sus ojos están muy, muy abiertos.',
   success:'Valentina abre mucho los ojos y la boca, y sube las cejas. ¡Eso es sorpresa!'},
  {emo:'miedo', look:'mateo', name:'Mateo', q:'¿Qué emoción está sintiendo?',
   options:['Miedo','Alegría','Enojo','Tristeza'], correct:0, hints:['eyes','brows','sweat'],
   alt:'Mateo muestra temor: ojos muy abiertos, cejas preocupadas, una gota de sudor y está temblando.',
   hint:'Pista: ¿ves cómo tiembla y le sale una gotita de sudor? Sus cejas se ven preocupadas.',
   success:'Mateo abre mucho los ojos, sus cejas se ven preocupadas, suda y tiembla. Así se ve el miedo.'}
];

const LEVEL2 = [
  {scene:'toy', emo:'triste', look:'pablo', name:'Pablo', title:'El juguete perdido',
   desc:'Pablo está triste porque perdió su juguete favorito.',
   alt:'Pablo llora junto a una caja de juguetes vacía y piensa en su osito perdido.',
   q:'¿Qué podrías hacer para ayudarlo?',
   options:['Burlarme porque perdió su juguete.','Escucharlo y ofrecerle ayuda para buscarlo.','Ignorarlo y seguir jugando.'], correct:1,
   why:{0:'Burlarse lastima a Pablo y lo pone más triste. Piensa: ¿qué te gustaría que hicieran por ti?',
        2:'Si lo ignoras, Pablo se sentirá solo. Sus lágrimas nos dicen que necesita ayuda.'},
   success:'¡Excelente! Escuchar a tu amigo y ofrecerle ayuda demuestra empatía y respeto.'},
  {scene:'drawing', emo:'enojado', look:'andres', name:'Andrés', title:'El amigo enojado',
   desc:'Andrés está enojado porque un compañero dañó sin querer su dibujo.',
   alt:'Andrés tiene el ceño fruncido junto a su dibujo roto en dos pedazos.',
   q:'¿Qué sería lo mejor?',
   options:['Gritarle más fuerte.','Escucharlo y hablar tranquilamente para solucionar el problema.','Reírme de él.'], correct:1,
   why:{0:'Gritar hace que el enojo crezca. Cuando hablamos con calma, todos nos sentimos mejor.',
        2:'Reírse de un amigo enojado lo hace sentir peor. Él necesita que lo comprendan.'},
   success:'¡Muy bien! Escuchar a tu amigo y hablar con calma ayuda a que el enojo se calme y a solucionar el problema.'},
  {scene:'bench', emo:'triste', look:'camila', name:'Camila', title:'La niña solitaria',
   desc:'Camila está sentada sola mientras los demás juegan.',
   alt:'Camila está triste sentada sola en una banca; a lo lejos otros niños juegan con una pelota.',
   q:'¿Cómo podrías demostrar empatía?',
   options:['Invitarla a jugar.','Decirle que no puede participar.','Ignorarla.'], correct:0,
   why:{1:'Decirle que no puede participar la deja por fuera y la pone más triste. ¡Todos merecemos jugar!',
        2:'Si la ignoras, Camila seguirá sola. Su carita nos dice que quiere compañía.'},
   success:'¡Genial! Invitar a Camila a jugar la hace sentir incluida y querida. ¡Eso es empatía!'},
  {scene:'gift', emo:'sorpresaFeliz', look:'emilia', name:'Emilia', title:'La gran sorpresa',
   desc:'Emilia recibe un regalo. Su carita muestra sorpresa y alegría.',
   alt:'Emilia abre mucho los ojos y sonríe frente a un regalo abierto con estrellitas.',
   q:'¿Qué podrías decirle?',
   options:['“¡Qué aburrido!”','“¡Qué bueno! ¿Te gustó la sorpresa?”','“No me importa”.'], correct:1,
   why:{0:'Decir “¡Qué aburrido!” apaga la alegría de tu amiga. Mejor celebra con ella.',
        2:'“No me importa” la hace sentir mal. Su carita está feliz y quiere compartirlo contigo.'},
   success:'¡Muy bien! Alegrarte con tu amiga y preguntarle cómo se siente la hace sentir importante.'},
  {scene:'class', emo:'miedo', look:'samuel', name:'Samuel', title:'El miedo a participar',
   desc:'Samuel tiene miedo de hablar frente a sus compañeros.',
   alt:'Samuel está frente al tablero con cara de miedo, tiembla y suda mientras sus compañeros lo miran.',
   q:'¿Cómo podrías ayudarlo?',
   options:['Reírme de él.','Presionarlo para que hable.','Animarlo, escucharlo y darle confianza.'], correct:2,
   why:{0:'Reírse le da más miedo y vergüenza. Un amigo asustado necesita apoyo.',
        1:'Presionarlo lo pone más nervioso. Es mejor tener paciencia y darle ánimo.'},
   success:'¡Excelente! Animar, escuchar y dar confianza ayuda a tu amigo a sentirse valiente.'}
];

const CH = LEVEL1.map(c=>Object.assign({level:0},c)).concat(LEVEL2.map(c=>Object.assign({level:1},c)));
const LEVELS = [
  {name:'Detective de emociones', icon:'🔍', start:0, count:5, desc:'Reconoce las emociones mirando las caritas.'},
  {name:'Amigos con sentimientos', icon:'🤝', start:5, count:5, desc:'Descubre cómo se sienten tus amigos y elige cómo ayudar.'}
];
const TOTAL = CH.length; // 10
const POINTS = 10;


/* Texto natural de la pregunta para leer en voz alta (y para el guion de grabación) */
function questionText(c){
  const o = c.options.map(x=>x.replace(/[“”.]/g,'').trim());
  if(c.level===0){
    const low = o.map(x=>x.toLowerCase());
    return `${c.q} ¿${o[0]}, ${low.slice(1,-1).join(', ')} o ${low[low.length-1]}?`;
  }
  return `${c.desc} ${c.q} ` + o.map((x,j)=>`Opción ${'ABC'[j]}: ${x}.`).join(' ');
}
