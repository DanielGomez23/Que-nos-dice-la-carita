# ¿Qué dice tu carita? — Guía del proyecto

**Asignatura:** Habilidades Comunicativas 1 · **Público:** niños de 6 a 8 años · **Modalidad:** individual · **Idioma:** español

---

## 1. Cómo ejecutar el juego

1. Abre la carpeta `que-dice-tu-carita`.
2. Haz doble clic en **`index.html`**. Se abre en el navegador (Chrome, Edge, Firefox o Safari).
3. ¡Listo! No necesita instalación, servidor, base de datos ni Internet.

> Para la exposición: pulsa **F11** (o *Ver → Pantalla completa*) para mostrarlo a pantalla completa.
> Para jugar en una tableta o celular, copia la carpeta completa al dispositivo y abre `index.html`.
> Importante: copia siempre **la carpeta completa**, no solo el HTML, porque usa los archivos de `css/` y `js/`.

## 2. Estructura de archivos

```
que-dice-tu-carita/
├── index.html            → Estructura de todas las pantallas
├── GUIA.md               → Esta guía
├── GUION-DE-GRABACION.md → Las 47 frases de Mimo para grabar con voz humana
├── audio/                → Aquí van las grabaciones (.mp3 o .m4a)
├── css/
│   └── estilos.css       → Diseño visual, animaciones y adaptación a celular/tableta
└── js/                   → Se cargan en este orden:
    ├── utilidades.js     → Funciones de ayuda comunes
    ├── ilustraciones.js  → Dibujos SVG originales: caritas, Mimo, escenas y medalla
    ├── datos.js          → Los 10 retos: preguntas, respuestas, pistas y explicaciones
    ├── sonido.js         → Efectos de sonido, música suave y voz de Mimo
    ├── efectos.js        → Confeti, estrellas y mensajes emergentes
    └── juego.js          → Estado, puntuación, niveles, navegación y botones
```

Todas las ilustraciones son originales y están hechas con código (SVG). No hay imágenes externas ni fotografías.
Los sonidos se generan en el navegador; no hay archivos de audio.
El único recurso externo es la fuente *Baloo 2* de Google Fonts: si no hay Internet, se usa automáticamente una fuente redondeada del sistema.

¿Quieres cambiar una pregunta o un texto? Edita `js/datos.js`.

## 3. Controles y funcionamiento

| Acción | Cómo |
|---|---|
| Elegir respuesta | Clic con el mouse o toque en la pantalla (también con teclado: Tab + Enter) |
| Música de fondo 🎵 | Botón redondo arriba a la derecha (apagada al iniciar) |
| Sonidos 🔊 | Botón redondo arriba a la derecha (activados, volumen suave) |
| Escuchar 🔈 | Mimo lee en voz alta la pregunta o su mensaje (ver sección “Voz de Mimo”) |
| ⬅ Niveles | Vuelve al mapa de niveles sin perder el progreso |
| ℹ️ Información del proyecto | En la pantalla de inicio: ficha del proyecto, conceptos de la asignatura, guía de las caritas y ajuste de la voz |

**Flujo:** Inicio → ¿Cómo se juega? → Elegir nivel → Nivel 1 (5 retos) → ¡Nivel superado! → Nivel 2 (5 retos) → Pantalla final.

**Puntuación:**
- Cada reto vale **10 puntos**, máximo **100**.
- Los puntos se ganan al **acertar al primer intento**.
- Si el niño se equivoca **no pierde puntos**: la opción queda marcada con ✖, Mimo da una pista (el Nivel 1 además marca con círculos naranjas la parte de la cara que hay que mirar) y puede intentarlo de nuevo hasta acertar.
- Un reto ya resuelto no se puede volver a responder ni da puntos otra vez.

> Nota de diseño: como el niño puede intentarlo hasta acertar, la puntuación premia acertar al primer intento. Así el puntaje refleja de verdad cuántas emociones reconoce, y los mensajes finales por rango (90–100, 70–89, 40–69, 0–39) tienen sentido.

## 3.1 Voz de Mimo (voz humana)

El juego tiene dos niveles de voz:

1. **Grabaciones con voz humana (la más natural).** Si en la carpeta `audio/` hay un archivo con el nombre indicado en [GUION-DE-GRABACION.md](GUION-DE-GRABACION.md), el juego lo reproduce. Pueden grabarse con tu propia voz o la de un compañero, usando Notas de voz en el celular o QuickTime en la Mac, en formato `.m4a` o `.mp3`. No hace falta grabar todas las frases: puedes empezar por `bienvenida`, `instrucciones` y las `-correcto`.
2. **Voz del dispositivo (respaldo automático).** Si falta una grabación, el juego elige la voz en español más natural del equipo, en este orden: voces “Natural/Neural” de Microsoft Edge, voces “Mejoradas/Premium” de Mac o iPhone, voces “Google español” de Chrome y, por último, las demás. Las voces robóticas quedan al final. Usa velocidad pausada y tono normal.

En **ℹ️ Información del proyecto → Voz de Mimo** (al final de la sección) se puede cambiar la voz y probarla con **▶ Probar voz**. La elección queda guardada en ese navegador.

**Recomendación para la exposición:** si no alcanzas a grabar, abre el juego en **Microsoft Edge** con Internet. Sus voces “Natural” (por ejemplo, *Salome – Colombia* o *Dalia – México*) suenan muy humanas. Sin Internet, el juego usa las voces instaladas.

## 4. Funcionalidades implementadas

- ✅ Pantalla de inicio con título animado, Mimo, caritas flotantes y los botones **¡COMENZAR!** y **¿CÓMO SE JUEGA?**
- ✅ Pantalla de instrucciones con los 5 pasos, la edad, el objetivo, la meta y una explicación de los puntos
- ✅ Selección de niveles con nombre, número de retos, progreso y estado (jugar / continuar / superado / 🔒 bloqueado)
- ✅ El Nivel 2 se desbloquea solo al completar el Nivel 1 (si se toca bloqueado, tiembla y avisa)
- ✅ **Nivel 1 – Detective de emociones:** 5 caritas ilustradas (alegría, tristeza, enojo, sorpresa, miedo), con 4 opciones cada una
- ✅ **Nivel 2 – Amigos con sentimientos:** 5 situaciones ilustradas, con 3 opciones y una explicación pedagógica para cada respuesta
- ✅ Respuesta correcta: ✔, estrellas, sonido agradable, Mimo celebra y explica por qué
- ✅ Respuesta incorrecta: mensaje amable, pista visual y escrita, nuevo intento y ningún punto descontado
- ✅ Indicadores en vivo: puntos, nivel, “Reto X de 5”, barra de progreso de 10 segmentos y progreso general
- ✅ Pantalla de nivel superado con estrellas
- ✅ Pantalla final: Mimo celebrando, medalla, confeti, puntaje sobre 100, número de respuestas correctas, mensaje según el puntaje y mensaje educativo
- ✅ **VOLVER A JUGAR** e **IR AL INICIO**, que reinician los puntos, los retos y el progreso
- ✅ Sección **Información del proyecto** (botón ℹ️ en la pantalla de inicio): ficha del proyecto (asignatura, público, objetivo, habilidades, modalidad, descripción y meta), “Para entender el juego” (conceptos de la asignatura, guía de las caritas y qué aprende el niño) y “Voz de Mimo”, con el botón “Volver al inicio”. No altera la partida en curso.
- ✅ Voz de Mimo: grabaciones humanas opcionales, selección automática de la voz más natural y un selector de voz en “Información del proyecto”
- ✅ Accesibilidad: botones grandes, sin temporizadores, ✔/✖ y textos además del color, lectura en voz alta, navegación con teclado y respeto por “reducir movimiento”
- ✅ Diseño adaptable a computador, tableta y celular, y funcionamiento sin Internet

**Pruebas realizadas** (recorrido automático en Chrome): las 37 verificaciones pasaron. Se comprobó la navegación entre todas las pantallas, el bloqueo y desbloqueo del Nivel 2, que ningún reto dé puntos dos veces, que los errores no descuenten, que se pueda salir y volver al reto pendiente, que las 10 respuestas correctas estén configuradas, que se calcule bien el puntaje (80 y 100), que aparezcan los mensajes finales, que el reinicio funcione y que no haya errores de JavaScript. También se revisó visualmente en tamaño computador y celular.

## 5. Guía para presentar el juego en clase (5–7 minutos)

### Introducción (léela tal cual)
> “**¿Qué dice tu carita?** es un juego educativo dirigido a niños de 6 a 8 años. Su objetivo es enseñarles a reconocer las emociones de otras personas mediante sus expresiones faciales y comprender la importancia de la comunicación no verbal. Para jugar, deben observar las caritas, identificar las emociones y responder a diferentes situaciones cotidianas. La meta es superar diez retos y convertirse en un Explorador de emociones.”

### Conceptos clave para explicar
- **Habilidades comunicativas:** las capacidades para expresar ideas y sentimientos y comprender a los demás: escuchar, hablar, leer, escribir e interpretar gestos.
- **Comunicación no verbal:** lo que comunicamos sin palabras: la cara, la mirada, los gestos, la postura y el tono de voz.
- **Por qué la cara transmite emociones:** cuando sentimos algo, se mueven las cejas, los ojos y la boca de forma característica, y por eso podemos “leer” esas señales.
- **Relación con la empatía:** para ayudar a alguien primero hay que darse cuenta de cómo se siente.
- **Qué aprende el niño:** a identificar 5 emociones básicas, a relacionarlas con situaciones de su vida diaria y a elegir respuestas respetuosas: escuchar, invitar, animar y consolar.

### Demostración sugerida
1. **Inicio** (30 s): presentar a Mimo, la mascota que acompaña al jugador.
2. **¿Cómo se juega?** (30 s): mostrar los 5 pasos y la meta.
3. **Niveles** (20 s): tocar el Nivel 2 para mostrar que está bloqueado.
4. **Nivel 1** (1–2 min): responder **mal a propósito** un reto para mostrar la pista visual (círculos naranjas) y el mensaje amable; luego acertar y mostrar la celebración y la explicación.
5. **Nivel 2** (1–2 min): mostrar una situación, por ejemplo “La niña solitaria”, y la explicación de por qué invitarla es la respuesta empática.
6. **Pantalla final** (30 s): el puntaje, el mensaje y el botón **VOLVER A JUGAR**.
7. **Información del proyecto** (opcional): mostrar la ficha, los conceptos y la guía de las caritas para responder preguntas del docente.

### Cierre
> “Las caritas también hablan. Cuando aprendemos a observarlas, comprendemos mejor a los demás y podemos responder con respeto y empatía.”

### Consejos
- Prueba el juego en el computador de la exposición antes de la clase.
- Si vas a usar los sonidos, revisa el volumen del proyector. La música empieza apagada.
- Prueba la voz en **Información del proyecto → ▶ Probar voz** en el computador de la exposición.
- Para repetir la demostración desde cero, usa **IR AL INICIO** o recarga la página (F5).
