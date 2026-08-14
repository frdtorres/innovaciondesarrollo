/* ============================================================
   BANCO DE CONTENIDO — Innovación, Cambio y Desarrollo (UNALM)
   Basado en las presentaciones del curso (O. Ortiz, 2026)
   ============================================================ */

const TEMAS = {
  t1:  { nombre: "¿Qué es innovación?",            icono: "💡", color: "#e8a33d" },
  t2:  { nombre: "Los 5 atributos (Rogers)",       icono: "⭐", color: "#4a9d7f" },
  t3:  { nombre: "Difusión y tipos de adoptantes", icono: "📈", color: "#5b8ec4" },
  t4:  { nombre: "Proceso de decisión",            icono: "🤔", color: "#a97bc4" },
  t5:  { nombre: "Gladwell y comunicación",        icono: "📣", color: "#d4735e" },
  t6:  { nombre: "Conocimiento y decisiones",      icono: "🧠", color: "#5aa9b8" },
  t7:  { nombre: "Douthwaite: aprender a innovar", icono: "🔄", color: "#7fa84a" },
  t8:  { nombre: "Medios de vida y capitales",     icono: "🏠", color: "#c48a5b" },
  t9:  { nombre: "Sistemas blandos",               icono: "🌫️", color: "#8b8fb0" },
  t10: { nombre: "SICA y enredamiento (Engel)",    icono: "🕸️", color: "#b05f8a" },
  t11: { nombre: "Sistemas de innovación (Hall)",  icono: "⚙️", color: "#5f7fb0" },
  t12: { nombre: "Consecuencias e impacto",        icono: "🎯", color: "#b8595f" }
};

/* ------------------------------------------------------------
   TARJETAS DE CONCEPTO — modo APRENDER
   Cada una: el concepto, la definición del curso, la traducción
   a lenguaje simple, un ejemplo y con qué NO confundirlo.
   ------------------------------------------------------------ */

const CONCEPTOS = [
  {
    tema: "t1", titulo: "Innovación",
    curso: "Idea, práctica u objeto percibido como NUEVO por un individuo, grupo u organización, con uso potencial para resolver problemas. No solo involucra nuevo conocimiento, sino también persuasión y decisión de adoptarla. (Rogers, 1994)",
    simple: "Algo nuevo <b>para quien lo recibe</b> y que además <b>la gente decide usar</b>. Si nadie lo usa, no es innovación: es solo un invento guardado en un cajón.",
    ejemplo: "El celular existía como idea desde 1947, pero recién fue innovación cuando la gente empezó a usarlo masivamente (años 80–2000).",
    ojo: "«Nuevo» es relativo: algo viejo en Lima puede ser innovación para una comunidad que recién lo conoce."
  },
  {
    tema: "t1", titulo: "Innovación (Budden, 2019)",
    curso: "Innovación es llevar una idea desde la concepción hasta el impacto.",
    simple: "Una idea sola no vale. Vale cuando recorre todo el camino: idea → producto → uso → <b>cambio real en la vida de la gente</b>.",
    ejemplo: "Una tesis con una variedad mejorada guardada en la biblioteca = idea. Esa variedad sembrada por 5,000 familias = innovación.",
    ojo: "Esta definición pone el acento en el IMPACTO, no en la novedad."
  },
  {
    tema: "t1", titulo: "Invención vs. Tecnología vs. Innovación",
    curso: "La invención es la idea o artefacto nuevo; la tecnología es el objeto o conocimiento; la innovación es ese conocimiento puesto en uso social y económico.",
    simple: "<b>Invención</b> = se me ocurrió.<br><b>Tecnología</b> = ya existe el aparato o el método.<br><b>Innovación</b> = la gente lo está usando y algo cambió.",
    ejemplo: "El MIP como método = tecnología. El MIP que 200 agricultores aplican en su chacra = innovación.",
    ojo: "Pregunta clásica de examen: «¿es lo mismo tecnología que innovación?» → NO."
  },
  {
    tema: "t1", titulo: "Componentes: hardware y software",
    curso: "Hardware = la parte física (herramientas, maquinaria, pesticidas, riego). Software = la parte no física, conocimiento e información (el MIP, enfoques metodológicos, ideas).",
    simple: "Toda innovación tiene una parte que <b>se toca</b> y una parte que <b>se entiende</b>. Mientras más pese la parte que hay que entender, más difícil es que la adopten.",
    ejemplo: "Un fertilizante es casi puro hardware → se adopta rápido. El MIP es casi puro software → se adopta lento.",
    ojo: "Regla del curso: si domina la parte física, la innovación es más visible y más adoptable."
  },
  {
    tema: "t2", titulo: "Ventaja relativa",
    curso: "Percepción del grado en que la innovación es MEJOR que la anterior.",
    simple: "«¿Esto me conviene más que lo que ya hago?» Puede ser más barato, más rentable… o darme más prestigio.",
    ejemplo: "El celular: no perder oportunidades de negocio, comunicarme desde cualquier lugar.",
    ojo: "⚠️ EL ERROR MÁS COMÚN: confundirla con compatibilidad. Ventaja relativa = ¿es MEJOR? Compatibilidad = ¿encaja con mis costumbres?"
  },
  {
    tema: "t2", titulo: "Compatibilidad",
    curso: "Grado en que la innovación es percibida como consistente con los VALORES, experiencias anteriores, conocimientos, creencias y necesidades de los adoptantes.",
    simple: "«¿Esto encaja con lo que yo creo, con lo que ya sé hacer y con mi forma de vivir?»",
    ejemplo: "Trampas de feromonas rechazadas por agricultores budistas en Nepal: matar insectos choca con sus valores religiosos.",
    ojo: "Incluye lo cultural PERO TAMBIÉN el conocimiento técnico previo (habas de grano grande vs. grano pequeño)."
  },
  {
    tema: "t2", titulo: "Complejidad",
    curso: "Grado en que una innovación se percibe como difícil de entender y usar, comparado con lo que hace normalmente el/la agricultor/a.",
    simple: "«¿Esto es complicado para mí?» Mientras más complicado se ve, <b>menos</b> gente lo adopta.",
    ejemplo: "«Aplique tres veces este producto y olvídese» (fácil) vs. «conozca el ciclo de vida de la plaga y haga 15 prácticas distintas» (difícil).",
    ojo: "Es complejidad PERCIBIDA, no medida en pasos técnicos. Y va en sentido inverso: + complejidad = − adopción."
  },
  {
    tema: "t2", titulo: "Experimentabilidad (triability)",
    curso: "Grado en el que una innovación puede ser experimentada en pequeña escala.",
    simple: "«¿Puedo probarlo poquito antes de comprometerme?» Si puedo probar sin arriesgarme, adopto más fácil.",
    ejemplo: "Un insecticida se prueba en una parte de la chacra ✔️. El manejo integrado de cuencas NO se puede probar en pequeño ✘.",
    ojo: "El MIP tampoco es experimentable: hay que aplicarlo en toda la finca o el valle para que funcione."
  },
  {
    tema: "t2", titulo: "Visibilidad (observabilidad)",
    curso: "Grado por el cual los resultados de la innovación son visibles para otros.",
    simple: "«¿Se nota el resultado?» Si los vecinos ven que funciona, se contagia. Si no se ve nada, nadie se anima.",
    ejemplo: "«Yo aplico insecticida porque veo los insectos muertos al toque». El MIP no muestra insectos muertos → menos visible.",
    ojo: "También sirve como símbolo social: el celular al inicio se exhibía como símbolo de estatus."
  },
  {
    tema: "t3", titulo: "Difusión",
    curso: "Proceso por el cual una innovación (o la información sobre ella) es comunicada a través de ciertos CANALES, en cierto TIEMPO, entre los miembros de un SISTEMA SOCIAL. (Rogers, 1994)",
    simple: "Es cómo se riega la noticia de algo nuevo entre la gente — igual que se difunde un chisme, un meme o un contagio.",
    ejemplo: "Los arándanos se adoptaron en 5 años en Perú; el maíz híbrido tardó 25 años; el limón contra el escorbuto, 200 años.",
    ojo: "Los 4 elementos que hay que saber de memoria: INNOVACIÓN + CANALES DE COMUNICACIÓN + TIEMPO + SISTEMA SOCIAL."
  },
  {
    tema: "t3", titulo: "Tasa de adopción",
    curso: "Proporción o número de adoptantes, respecto a un total, en un periodo de tiempo dado.",
    simple: "Qué porcentaje de la gente ya lo está usando, y en cuánto tiempo llegó a ese porcentaje.",
    ejemplo: "Si de 100 agricultores 40 ya usan riego por aspersión en 2 años, esa es la tasa de adopción.",
    ojo: "CONOCER no es ADOPTAR. La curva de conocimiento siempre va por delante de la de adopción."
  },
  {
    tema: "t3", titulo: "Las 5 categorías de adoptantes",
    curso: "Innovadores arriesgados → Adoptadores tempranos → Mayoría temprana → Mayoría tardía → Tardíos o rezagados.",
    simple: "<b>Arriesgados</b>: se lanzan primero, tienen más contactos y plata, pero no son muy populares.<br><b>Tempranos</b>: los líderes respetados del grupo.<br><b>Mayoría temprana</b>: los más numerosos, aceleran todo.<br><b>Mayoría tardía</b>: escépticos, esperan a que la mayoría ya lo haga.<br><b>Rezagados</b>: tradicionales, aislados, pocos recursos para arriesgar.",
    ejemplo: "En una comunidad, el que compra el primer tractor es el arriesgado; el presidente de la asociación que lo compra después es el adoptante temprano.",
    ojo: "Hay que saber las CRÍTICAS: la tipología discrimina, asume que todos reciben la información al mismo tiempo, y es relativa."
  },
  {
    tema: "t3", titulo: "Críticas a la tipología de innovadores",
    curso: "Asume homogeneidad del sistema social; discrimina entre «innovadores» y «rezagados» como si los primeros fueran mejores; asume que todos acceden a la información igual.",
    simple: "Ser rezagado <b>no significa ser tonto o lento</b>. Puede que (a) tengan buenas razones para ser cautelosos, o (b) la información simplemente les llegó después. Si le hubiera llegado primero, quizá habría sido «arriesgado».",
    ejemplo: "Un agricultor con 0.5 ha no puede darse el lujo de perder una campaña experimentando. Ser cauto es racional, no atraso.",
    ojo: "Esta crítica cae casi siempre en el examen. La palabra clave es «la tipología es RELATIVA»."
  },
  {
    tema: "t3", titulo: "Tipos de decisión de adopción",
    curso: "Optativa (individual), Colectiva (por consenso), Autoritaria (por quien tiene poder), Con prerrequisito (individual precedida de una colectiva o autoritaria).",
    simple: "<b>Optativa</b>: yo decido solo.<br><b>Colectiva</b>: decidimos entre todos.<br><b>Autoritaria</b>: alguien con poder decide por mí.<br><b>Con prerrequisito</b>: yo decido, pero solo después de que el grupo o la autoridad decidió antes.",
    ejemplo: "Optativa = sembrar una nueva variedad. Colectiva = rotación por aynocas. Autoritaria = usar cinturón de seguridad. Con prerrequisito = conservación de suelos.",
    ojo: "La AYNOCA siempre es el ejemplo de decisión COLECTIVA."
  },
  {
    tema: "t4", titulo: "Las 5 etapas del proceso de decidir innovar",
    curso: "Conocimiento → Persuasión → Decisión → Implementación → Confirmación.",
    simple: "<b>1. Me entero</b> de que existe.<br><b>2. Me hago una idea</b> (me gusta / no me gusta) — aquí manda la emoción.<br><b>3. Decido</b> probar o rechazar.<br><b>4. Lo uso</b> de verdad y aparecen los problemas prácticos.<br><b>5. Confirmo</b> si sigo o lo dejo.",
    ejemplo: "Veo el riego por aspersión en un día de campo (1) → me imagino usándolo y pregunto a mi vecino (2) → pruebo en media hectárea (3) → lo instalo (4) → al año decido si sigo (5).",
    ojo: "Antes de todo están las CONDICIONES PREVIAS: práctica previa, necesidades, innovaciones que compiten y normas del sistema social."
  },
  {
    tema: "t4", titulo: "Etapa de persuasión",
    curso: "El individuo forma una actitud favorable o desfavorable. Prima el factor AFECTIVO. Hay involucramiento psicológico: la persona se imagina usando la innovación.",
    simple: "Es la etapa del <b>sentimiento</b>, no del cálculo. La persona se imagina usando la cosa y disfrutándola, y le pregunta a su familia, amigos y vecinos.",
    ejemplo: "«Me veo con el sistema de riego, ya no cargando baldes» — eso es involucramiento psicológico.",
    ojo: "Error típico: creer que aquí manda lo racional. NO: manda lo afectivo."
  },
  {
    tema: "t4", titulo: "Reinvención (adaptación)",
    curso: "Antes se consideraba a las personas «adoptadores pasivos»; en realidad son modificadores y adaptadores activos. La reinvención es BENEFICIOSA: flexibiliza el proceso de innovación.",
    simple: "La gente <b>no copia al pie de la letra</b>: cambia la tecnología para que le sirva en su realidad. Y eso es <b>bueno</b>, no un problema.",
    ejemplo: "Le dijeron que use 10 aspersores por turno; él usa 4 y riega más horas porque su caudal no da. Eso es reinvención.",
    ojo: "Nunca digas en el examen que la reinvención es un fracaso del proyecto. Es aprendizaje (conecta con Douthwaite)."
  },
  {
    tema: "t4", titulo: "Desadopción (discontinuidad)",
    curso: "Decisión de rechazar una innovación DESPUÉS de haberla adoptado. Causas: reemplazo por una mejor idea, desencanto con su funcionamiento, o descontinuación forzada.",
    simple: "La usé… y la dejé. No siempre porque era mala: a veces porque salió algo mejor, o porque la prohibieron.",
    ejemplo: "Vinilo → cassette → CD → MP3 → celular. O el DDT, prohibido por ley (descontinuación forzada).",
    ojo: "No confundir con RECHAZO: en el rechazo nunca la adoptó; en la desadopción sí la usó y luego la dejó."
  },
  {
    tema: "t4", titulo: "Rechazo activo vs. pasivo",
    curso: "Rechazo activo: después de probar. Rechazo pasivo: ni siquiera se intenta probar.",
    simple: "<b>Activo</b> = la probé y no me gustó.<br><b>Pasivo</b> = ni la intenté.",
    ejemplo: "Probé la variedad nueva y salió mal → activo. Nunca quise ni sembrarla → pasivo.",
    ojo: "Pregunta trampa frecuente. Recuerda: activo = hubo acción, hubo prueba."
  },
  {
    tema: "t4", titulo: "Incertidumbre (riesgo)",
    curso: "Factor CLAVE del proceso de decisión: falta de información sobre las causas, efectos y consecuencias de la innovación.",
    simple: "«No sé qué me va a pasar si la uso.» Ese no-saber es lo que más frena a la gente, aunque la innovación sea rentable en el papel.",
    ejemplo: "Si mi familia vive de la leche y el cambio falla, pierdo el sustento. Por eso dudo aunque los números digan que gano.",
    ojo: "Ojo con la paradoja: mientras MÁS depende la familia de esa actividad, más interés tiene en mejorarla pero MÁS miedo tiene de innovar."
  },
  {
    tema: "t4", titulo: "Job to be done",
    curso: "Es clave saber qué realmente quiere hacer el usuario. La innovación cumple papeles SOCIALES, EMOCIONALES y FUNCIONALES para el adoptador. (Campos, 2021)",
    simple: "La gente no compra el taladro: compra <b>el hueco en la pared</b>. Hay que entender qué trabajo real le está encargando a la innovación.",
    ejemplo: "El agricultor no quiere un diagnóstico de plaga: quiere dejar de tener miedo a perder la cosecha.",
    ojo: "Tres funciones: social (qué dirán), emocional (cómo me siento) y funcional (qué resuelve)."
  },
  {
    tema: "t5", titulo: "Punto de quiebre (Gladwell, 2002)",
    curso: "Existe un punto a partir del cual ideas, productos o innovaciones se difunden ampliamente.",
    simple: "Es el momento en que la bola de nieve empieza a rodar sola. Antes de ese punto tienes que empujar; después ya no.",
    ejemplo: "Coincide con la «masa crítica» en la curva de Rogers, más o menos cuando entra la mayoría temprana.",
    ojo: "Dato clave del curso: muchas innovaciones fracasan porque NO PASAN de los adoptantes tempranos."
  },
  {
    tema: "t5", titulo: "Las 3 leyes del punto de quiebre",
    curso: "1) La ley de los influyentes. 2) El mensaje pegajoso (contagioso y memorable). 3) El contexto determina la difusión.",
    simple: "Para que algo explote hacen falta: <b>las personas correctas</b>, <b>un mensaje que se pegue</b> y <b>un momento y lugar propicios</b>.",
    ejemplo: "Influyentes: Henry Ford, Steve Jobs, Gastón Acurio.",
    ojo: "Para Gladwell lo decisivo NO es la calidad técnica del producto, es la comunicación."
  },
  {
    tema: "t5", titulo: "Conocedores, conectores y vendedores",
    curso: "Conocedores: puntos de referencia, fuentes de información. Conectores: muchas relaciones, conectan gente (los «influencers»). Vendedores: convencen y persuaden, usan la empatía.",
    simple: "<b>Conocedor</b> = el que sabe (le preguntas y te da el dato bueno).<br><b>Conector</b> = el que conoce a todos.<br><b>Vendedor</b> = el que te convence.",
    ejemplo: "En un pueblo: el técnico jubilado que sabe de plagas (conocedor), el presidente de la asociación (conector), el vendedor de la agroveterinaria (vendedor).",
    ojo: "Cuando los tres actúan juntos + mensaje pegajoso + contexto → EPIDEMIA SOCIAL."
  },
  {
    tema: "t5", titulo: "Mensaje pegajoso",
    curso: "Frase corta (5–8 palabras), fácil de recordar, adictiva, que provoca emoción, con palabras sencillas, que identifica la innovación y apela a una Ventaja Competitiva Única.",
    simple: "Un mensaje que se te queda pegado aunque no quieras. Corto, con emoción y con palabras de todos los días.",
    ejemplo: "«Wong, donde comprar es un placer». En cambio «manejo integrado de plagas» no le dice nada a nadie.",
    ojo: "Regla del curso: haz el mensaje simple aunque la ciencia detrás sea compleja. Repetido ~7 veces se fija."
  },
  {
    tema: "t6", titulo: "Dato → Información → Conocimiento",
    curso: "Dato → Información → (percepción/interpretación) → Comprensión → Discernimiento → Análisis → Inteligencia → Decisión. Aprendizaje = conocimiento.",
    simple: "<b>Dato</b>: un número suelto.<br><b>Información</b>: ese número ordenado y comunicado.<br><b>Conocimiento</b>: cuando yo lo entendí y puedo usarlo.",
    ejemplo: "«28 °C» = dato. «Mañana hará 28 °C con lluvia» = información. «Entonces no fumigo mañana» = conocimiento aplicado.",
    ojo: "En un SICA lo que circula entre las personas es INFORMACIÓN; el conocimiento se forma dentro de cada persona."
  },
  {
    tema: "t6", titulo: "El conocimiento no basta",
    curso: "El conocimiento SIEMPRE precede a la innovación y es un indicador de posible innovación, PERO NO es el único factor que la determina.",
    simple: "Saber ≠ hacer. Puedes conocer perfectamente algo y aun así no usarlo.",
    ejemplo: "Sabemos que no hay que tomar antibióticos para todo… y los tomamos. El agricultor conoce el MIP y no lo usa.",
    ojo: "Por eso capacitar NO es suficiente para lograr adopción. Pregunta clásica de examen."
  },
  {
    tema: "t6", titulo: "Sistema 1 y Sistema 2 (Kahneman, 2011)",
    curso: "Sistema 1 (rápido): intuitivo, automático, en segundos, se basa en estereotipos, involuntario, puede generar errores. Sistema 2 (lento): deliberado, ordenado, lógico, usa mucha atención y energía, es «perezoso».",
    simple: "<b>Sistema 1</b> = la corazonada, el reflejo.<br><b>Sistema 2</b> = sentarse a pensar con calma.<br>Y ojo: el Sistema 2 muchas veces solo <b>justifica</b> lo que ya decidió el Sistema 1.",
    ejemplo: "S1: 2+2, reconocer una cara. S2: ((42+18)×2)/((4×2)/2), decidir cambiar de cultivo, elegir marca de computadora.",
    ojo: "Decidir adoptar riego por goteo o cambiar de cultivo = Sistema 2. Reaccionar ante un brote de plaga = Sistema 1."
  },
  {
    tema: "t6", titulo: "Otros factores que influyen en la adopción",
    curso: "Además de los 5 atributos: percepción y priorización de problemas, disponibilidad de recursos (tierra, capital, mano de obra, insumos), objetivos e intereses de la familia, e influencia de agentes externos.",
    simple: "Aunque la innovación sea buena, si no tengo plata, tierra, gente o el insumo no se consigue en el pueblo… no la adopto.",
    ejemplo: "Un agricultor prioriza el tizón tardío (alto riesgo) sobre el gorgojo (riesgo medio); si hay mucho riesgo de rancha, deja de lado todo lo demás.",
    ojo: "Agentes externos: empresas de agroquímicos, ONG ambientalistas, consumidores, agroexportadoras, TLC."
  },
  {
    tema: "t7", titulo: "Aprendizaje selectivo (Douthwaite, 2002)",
    curso: "Las buenas innovaciones se generan a través del «aprendizaje selectivo»: comienza con una idea prometedora que es modificada, adaptada y mejorada a través de continuos ciclos de selección. Varias innovaciones compiten y sobreviven las más aptas, como en la selección natural.",
    simple: "Las buenas innovaciones no nacen perfectas: nacen <b>a medio hacer</b> y se van puliendo probándolas con los usuarios, una y otra vez. Las que no sirven, mueren. Es Darwin aplicado a la innovación.",
    ejemplo: "Prototipo A1 → los usuarios lo prueban → el equipo lo mejora → prototipo A10 → recién ahí sirve para adoptarse a gran escala.",
    ojo: "Frase de oro: «No es la performance técnica lo que crea una innovación exitosa, sino que la gente esté preparada para usarla»."
  },
  {
    tema: "t7", titulo: "Lineal (Rogers) vs. Circular (Douthwaite)",
    curso: "Rogers propone un proceso lineal: conocimiento → persuasión → decisión → implementación → confirmación. Douthwaite propone un proceso CIRCULAR que se retroalimenta: crear conciencia → decidir adoptar → adaptar y cambiar prácticas → aprender y seleccionar → y vuelve a empezar.",
    simple: "Rogers dibuja una <b>flecha</b>: empieza y termina. Douthwaite dibuja un <b>círculo</b>: cada vuelta la gente aprende y mejora la innovación.",
    ejemplo: "Mientras más adapto innovaciones, más capacidad tengo de adaptar las siguientes. Se aprende a innovar.",
    ojo: "Douthwaite NO refuta a Rogers: dice que su teoría es válida, pero le agrega el aprendizaje y la vuelve circular."
  },
  {
    tema: "t7", titulo: "Niveles de participación",
    curso: "Consulta → Asociación → Propiedad. Con un «periodo de participación equitativa» en la etapa de adaptación.",
    simple: "<b>Consulta</b>: te pregunto qué opinas.<br><b>Asociación</b>: trabajamos juntos.<br><b>Propiedad</b>: la innovación ya es tuya, yo me retiro.",
    ejemplo: "Las ECAs (Escuelas de Campo de Agricultores) sirvieron para que los agricultores evaluaran clones de papa en participación equitativa.",
    ojo: "Un paso clave del método: «el equipo de I+D debe saber cuándo dejar la innovación por sí sola»."
  },
  {
    tema: "t7", titulo: "Design thinking",
    curso: "Empatizar → Definir → Idear → Prototipar → Probar.",
    simple: "Primero <b>entender al usuario</b>, luego definir bien el problema, luego crear ideas, luego hacer un modelito y por último probarlo con él.",
    ejemplo: "Es la versión comercial y moderna de lo que Douthwaite ya proponía para la agricultura.",
    ojo: "Las ideas de Douthwaite son «similares a lo que hoy se llama pensamiento de diseño»."
  },
  {
    tema: "t8", titulo: "Medios de vida sostenibles",
    curso: "Los medios de vida incluyen las HABILIDADES, los ACTIVOS y las ACTIVIDADES. Son sostenibles cuando pueden sobrevivir a factores adversos manteniendo las habilidades y activos.",
    simple: "Todo lo que una familia sabe hacer, tiene y hace para vivir. Son sostenibles si <b>aguantan un golpe</b> (sequía, plaga, crisis) sin perder lo que tienen.",
    ejemplo: "Una familia que además de papa cría cuyes y vende artesanía resiste mejor una mala campaña.",
    ojo: "La familia campesina pasa a ser el CENTRO de la decisión, no un simple receptor de tecnología."
  },
  {
    tema: "t8", titulo: "Los capitales de la familia",
    curso: "Natural (suelo, agua, bosque, biodiversidad), Humano (conocimiento, habilidades, salud, autoestima, liderazgo), Social (relaciones, redes, normas, reciprocidad), Económico/financiero. También físico (infraestructura) y político.",
    simple: "Los cinco «bolsillos» de una familia. No solo la plata: también lo que sabe, a quién conoce y qué recursos naturales tiene.",
    ejemplo: "Un comité de riego que se reúne 4 veces al año = capital social alto → sostiene la adopción del riego.",
    ojo: "Idea clave: mejorar los capitales es un PUNTO DE PARTIDA para innovar. Y los procesos sociales mandan al combinarlos."
  },
  {
    tema: "t8", titulo: "Transferencia de tecnología",
    curso: "Sistema lineal, vertical y relativamente simple derivado del enfoque de Rogers, bajo el supuesto de que transferir tecnología genera innovación.",
    simple: "El modelo de «yo sé, tú no sabes, yo te enseño y tú aplicas». Va en una sola dirección, de arriba hacia abajo.",
    ejemplo: "Influyó la revolución verde y el método de «capacitación y visita».",
    ojo: "Todo el curso es, en buena parte, la historia de cómo se fue superando este modelo."
  },
  {
    tema: "t9", titulo: "Sistemas duros vs. sistemas blandos",
    curso: "DUROS: la complejidad existe como propiedad de algo, puede medirse, modelarse y predecirse. Problemas estructurados. BLANDOS: la complejidad depende del punto de vista de las personas; el sistema existe como interpretación del analista. Problemas no estructurados.",
    simple: "<b>Duro</b>: el problema es claro y solo falta calcular (ingeniería, un puente).<br><b>Blando</b>: cada persona ve un problema distinto y hay que ponerse de acuerdo primero (la innovación, lo social).",
    ejemplo: "Duro: ¿cuánto acero necesita el puente? Blando: ¿por qué la educación es de baja calidad? — cada observador responde distinto.",
    ojo: "En problemas blandos hay que definir el «QUÉ» (el problema) ANTES del «CÓMO» (la solución)."
  },
  {
    tema: "t9", titulo: "Metodología de sistemas suaves (Checkland)",
    curso: "Desarrollada para organizaciones complejas donde existen visiones del mundo muy diferentes pero igualmente relevantes; se resuelven a través del aprendizaje. La participación es esencial.",
    simple: "No busca «la solución correcta», busca una <b>situación mejorada</b> poniendo de acuerdo a gente que ve el problema de forma distinta.",
    ejemplo: "El dibujo del gato que cada persona interpreta diferente según su filtro.",
    ojo: "El resultado NO es la solución óptima: es «situación problema mejorada»."
  },
  {
    tema: "t9", titulo: "Pasos para definir un sistema",
    curso: "Definir el límite → seleccionar el nivel de análisis → identificar componentes internos y funciones → identificar entidades externas → identificar relaciones → definir entradas y salidas → modelar cualitativamente → identificar cuellos de botella.",
    simple: "Dibujar el sistema: qué está adentro, qué está afuera, quién es quién, cómo se relacionan, qué entra, qué sale y dónde se atora.",
    ejemplo: "Hasta un lapicero puede pensarse como sistema (componentes, funciones, límites).",
    ojo: "El LÍMITE lo pone el analista según su objetivo. No es objetivo, es una decisión."
  },
  {
    tema: "t10", titulo: "SICA (Engel, 1997)",
    curso: "Sistema de Información y Conocimiento Agrícola: conjunto articulado de individuos, grupos u organizaciones que GENERAN, TRANSFIEREN, DISEMINAN y USAN información y conocimiento agrícola, interactuando a través de una serie de mecanismos.",
    simple: "Todos los que producen, mueven y usan información agrícola en una zona: agricultores, extensionistas, investigadores, radios, comerciantes… mirados como si fueran <b>un solo sistema</b>.",
    ejemplo: "En un SICA para el MIP: agricultores (prácticas), extensionistas (ECAs), investigadores (agroecología) e instituciones (políticas).",
    ojo: "Los actores NO siempre funcionan como sistema; pero analizarlos como sistema permite sugerir mejoras."
  },
  {
    tema: "t10", titulo: "Enredamiento",
    curso: "Proceso en el cual los actores sociales buscan, establecen y manejan relaciones interactivas con actores de su especialidad u otras, con el objetivo de intercambiar ideas, aprender en conjunto y reflexionar para buscar soluciones. (Engel, 1997)",
    simple: "«Hacer contactos con intención». Como nadie tiene todo lo que necesita, se conecta con quien le completa lo que le falta.",
    ejemplo: "El agricultor se conecta con otros agricultores, el extensionista, la radio, el comerciante y el vendedor de insecticidas para resolver el problema del gorgojo.",
    ojo: "Motivo (Spielman, 2009): individuos y organizaciones NO poseen todos los recursos y capacidades que necesitan."
  },
  {
    tema: "t10", titulo: "Conocimiento tácito y explícito",
    curso: "El conocimiento tácito se genera en los individuos; se transforma en explícito dentro de grupos u organizaciones. Lo que se intercambia en las interacciones es conocimiento explícito codificado (información).",
    simple: "<b>Tácito</b>: lo que sé hacer pero no sé explicar (el ojo del agricultor para saber cuándo regar).<br><b>Explícito</b>: lo que ya está escrito, dicho o codificado y puede pasarse a otro.",
    ejemplo: "La experiencia de un agricultor (tácito) → sistematizada en un manual de la ECA (explícito).",
    ojo: "Gestión del conocimiento = generar e intercambiar ambos tipos."
  },
  {
    tema: "t10", titulo: "Régimen sociotécnico",
    curso: "Grupo de procesos sociales y tecnológicos interrelacionados y mutuamente influyentes que canalizan o determinan el uso de ciertas prácticas.",
    simple: "Todo el «andamiaje» que sostiene una práctica: empresas, máquinas, costumbres, leyes, mercados. Puede <b>proteger</b> una tecnología mala o <b>bloquear</b> una buena.",
    ejemplo: "La papa Russet Burbank se usa hace 100 años en EE.UU. pese a ser susceptible al tizón, porque toda la cadena (semilla, maquinaria, procesadoras, restaurantes) está diseñada para ella. Igual el arroz en la costa peruana.",
    ojo: "NO siempre favorece la innovación: muchas veces la impide. Cada innovación tiene un régimen que la sostiene o la frena."
  },
  {
    tema: "t10", titulo: "Naturaleza social (Leeuwis) — modelo de 4 preguntas",
    curso: "Lo que la gente hace o deja de hacer al innovar depende de: lo que consideran verdadero (creencias), sus aspiraciones (lo que desean), lo que creen que son capaces de hacer (autoconfianza) y lo que creen que se les permite y se espera que hagan (norma social). (Röling y Kuiper, 1994)",
    simple: "Cuatro preguntas: <b>¿lo creo?</b> · <b>¿lo quiero?</b> · <b>¿puedo?</b> · <b>¿me dejan / se espera de mí?</b> Si una falla, no innova.",
    ejemplo: "No usa control biológico porque no cree que existan enemigos naturales (creencia), no aspira a ser orgánico (aspiración), no se cree capaz (autoconfianza) y en su comunidad usar pesticida da estatus (norma).",
    ojo: "Factores «menos tangibles» de Leeuwis: poder, identidad, cultura, conflicto, religión, riesgo, confianza y emoción."
  },
  {
    tema: "t11", titulo: "Sistema de innovación",
    curso: "Lo componen las organizaciones, empresas e individuos que demandan y ofertan conocimiento y tecnologías, y las políticas, reglas y mecanismos que afectan la forma en que los actores interactúan para compartir, acceder y usar el conocimiento. (Banco Mundial, 2006)",
    simple: "Todos los actores que hacen posible (o imposible) que algo nuevo se use, <b>más las reglas del juego</b> entre ellos.",
    ejemplo: "Para la papa en Cajabamba: agricultores, ONG, municipalidades, INIA, universidad, agrobanco, radio, intermediarios, mercado.",
    ojo: "Aquí importa MÁS EL PROCESO (las interacciones) que el producto."
  },
  {
    tema: "t11", titulo: "Instituciones ≠ Organizaciones",
    curso: "Instituciones: normas formales y no formales (leyes, reglamentos y valores) que regulan el comportamiento humano. Determinan la velocidad y magnitud de los procesos de innovación.",
    simple: "<b>Organizaciones</b> = los jugadores (INIA, la ONG, la universidad).<br><b>Instituciones</b> = las reglas del juego (leyes, reglamentos, costumbres, valores).",
    ejemplo: "La burocracia y el exceso de requisitos para formar empresas rurales es una INSTITUCIÓN que limita la innovación.",
    ojo: "⚠️ Este es de los errores más penalizados en el examen. Institución NO es «una entidad»."
  },
  {
    tema: "t11", titulo: "Diagnóstico de Hall (2009)",
    curso: "La innovación ocurre frecuentemente por emprendedores que responden a oportunidades de mercado; la investigación formal POCAS VECES es el detonante. La falta de interacciones debilita la capacidad de innovación. El mercado no es suficiente: el sector público tiene un papel central.",
    simple: "En los países en desarrollo casi nunca innova el que investiga: innova <b>el que ve un negocio</b>. Y lo que falla es que nadie se habla entre sectores.",
    ejemplo: "Sectores promisorios fracasan porque no logran mantener relaciones entre empresas, agricultores y fuentes de información.",
    ojo: "Hall llama «tiranía del mercado» a creer que el mercado solo resuelve todo."
  },
  {
    tema: "t11", titulo: "Escala de madurez (Sartas et al., 2020)",
    curso: "1 Idea/hipótesis · 2 Investigación básica · 3 Modelo básico · 4 Formulación de modelo de trabajo · 5 Modelo de trabajo validado · 6 Aplicación en ambiente controlado (piloto) · 7 Prueba en ambiente NO controlado · 8 Incubación (mayor escala en proyecto) · 9 Lista: se difunde SIN proyecto.",
    simple: "Un termómetro del 1 al 9. Del 1 («se me ocurrió») al 9 («ya camina sola, sin proyecto que la empuje»).",
    ejemplo: "Si al retirarse el financiamiento la adopción se cae a la mitad, la innovación NO estaba en 9: estaba en 6 o 7.",
    ojo: "El 9 es la única en que ya no hace falta proyecto. El 6 es apenas el piloto controlado."
  },
  {
    tema: "t11", titulo: "Innovaciones empaquetadas (Schut, 2022)",
    curso: "Antes las innovaciones se analizaban como algo puntual (una variedad, un pesticida). Hoy se visualizan en PAQUETES o encadenadas, dependiendo unas de otras.",
    simple: "Rara vez basta con una cosa. Para que funcione hay que cambiar la variedad <b>y</b> el manejo <b>y</b> la poscosecha <b>y</b> el mercadeo <b>y</b> la organización.",
    ejemplo: "Hojuelas de papa nativa: requiere insumos apropiados + manejo agronómico + poscosecha + estrategias de mercadeo + asociaciones.",
    ojo: "Los paquetes combinan innovaciones TÉCNICAS y ORGANIZACIONALES."
  },
  {
    tema: "t12", titulo: "Consecuencias",
    curso: "Cambios o efectos a nivel individual o grupal como resultado de la ADOPCIÓN O RECHAZO de una innovación. Difíciles de medir por: opiniones subjetivas, relatividad cultural y causalidad.",
    simple: "Todo lo que pasa después: lo bueno, lo malo, lo que se buscaba y lo que nadie vio venir.",
    ejemplo: "Agricultura de exportación: más ingreso (bueno) pero también más costo y menos equidad (malo).",
    ojo: "También hay consecuencias del RECHAZO, no solo de la adopción."
  },
  {
    tema: "t12", titulo: "Los 3 pares de consecuencias (Rogers, 1995)",
    curso: "Deseables / Indeseables · Directas / Indirectas · Anticipadas / No anticipadas.",
    simple: "<b>Deseable o indeseable</b>: ¿me conviene o me perjudica?<br><b>Directa o indirecta</b>: ¿es efecto inmediato o efecto del efecto?<br><b>Anticipada o no anticipada</b>: ¿lo planifiqué o me sorprendió?",
    ejemplo: "Riego: más producción (deseable, directa, anticipada); se secan los manantiales de abajo (indeseable, indirecta, no anticipada).",
    ojo: "REGLA DE ORO: las indeseables, indirectas y no anticipadas generalmente van JUNTAS. Caso del plástico."
  },
  {
    tema: "t12", titulo: "Equilibrio del sistema",
    curso: "Estable: no cambia la estructura ni función del sistema. Dinámico: el sistema se adapta a la velocidad de los cambios. Desequilibrio: el sistema NO puede adaptarse a la velocidad de los cambios.",
    simple: "<b>Estable</b>: casi no se nota el cambio.<br><b>Dinámico</b>: el sistema aguanta y se acomoda.<br><b>Desequilibrio</b>: el cambio fue tan rápido que rompió algo.",
    ejemplo: "Estable = nueva variedad de papa. Dinámico = introducción de alcachofa. Desequilibrio = agroindustria costera (más plagas, napa freática baja, costos altos).",
    ojo: "Desequilibrio no significa «malo» automáticamente: significa que el sistema no alcanzó a adaptarse."
  },
  {
    tema: "t12", titulo: "Evaluación de impacto económico",
    curso: "Valoración de los BENEFICIOS generados por una innovación comparados con los COSTOS que representó su generación y difusión. Vida del proyecto: 20–30 años.",
    simple: "¿Valió la pena la plata que se invirtió? Se compara lo que ganó la gente contra lo que costó investigar y difundir.",
    ejemplo: "Se necesita: beneficio neto por unidad y año, adopción por año, costo de investigación y costo de difusión.",
    ojo: "Los beneficios pueden ser para productores, consumidores, ambos o la sociedad."
  },
  {
    tema: "t12", titulo: "Problema de la atribución",
    curso: "¿Cómo sabemos que el cambio es el efecto del proyecto, programa o institución y no de otras influencias?",
    simple: "Mejoró la vida de la gente… ¿pero fue por mi proyecto o porque subió el precio internacional? Eso es la atribución.",
    ejemplo: "Se usa comparación antes/después (A) y con/sin innovación (B). Lo ideal es A + B juntos.",
    ojo: "Por esto es MÁS DIFÍCIL evaluar impacto con el enfoque de sistemas de innovación que con el modelo lineal."
  },
  {
    tema: "t12", titulo: "Teoría de cambio",
    curso: "Cambio previsto para el proyecto de desarrollo. Debe incluir: objetivo a largo plazo, condiciones previas, intervención bien definida, indicadores de cambio y el mapa de cambio.",
    simple: "El «cuento» de cómo mi proyecto va a producir el cambio: si hago esto, pasa esto, y al final se logra aquello.",
    ejemplo: "Camino del impacto: inversión → actividades → productos → difusión → conocimientos y actitudes → adopción → impacto final.",
    ojo: "Distintos actores pueden tener visiones DIFERENTES sobre cuál es el cambio deseado."
  }
];

/* ------------------------------------------------------------
   PREGUNTAS — modos PRACTICAR y EXAMEN
   tipo: "vf" (verdadero/falso, como el examen real) | "mc" (opción múltiple)
   ------------------------------------------------------------ */

const PREGUNTAS = [
  /* ---------- t1: Qué es innovación ---------- */
  { id:1, tema:"t1", tipo:"vf", nivel:1,
    texto:"La ventaja relativa se refiere a las costumbres y valores de las personas.",
    correcta:false,
    explica:"<b>Falso.</b> Eso es <b>compatibilidad</b>. La ventaja relativa es qué tan <b>MEJOR</b> se percibe la innovación frente a lo que ya se hacía (más barata, más rentable, más prestigio).",
    pista:"Piensa: ¿'mejor que lo anterior' o 'encaja con mis costumbres'?" },

  { id:2, tema:"t1", tipo:"vf", nivel:1,
    texto:"Una tecnología validada por un instituto de investigación ya es una innovación desde que se publica el estudio.",
    correcta:false,
    explica:"<b>Falso.</b> Mientras nadie la use, es <b>tecnología o invención</b>. La innovación requiere que la gente la perciba como nueva, la decida y la <b>use</b>.",
    pista:"Si nadie la usa, ¿es innovación?" },

  { id:3, tema:"t1", tipo:"vf", nivel:1,
    texto:"Si una innovación es técnicamente superior, su adopción está prácticamente asegurada.",
    correcta:false,
    explica:"<b>Falso.</b> Frase clave de Douthwaite: «no es la performance técnica lo que crea una innovación exitosa, <b>sino que la gente esté preparada para usarla</b>».",
    pista:"¿Cuántas cosas buenísimas conoces que nadie usa?" },

  { id:4, tema:"t1", tipo:"vf", nivel:1,
    texto:"Innovación es llevar una idea desde la concepción hasta el impacto.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es la definición de <b>Budden (2019)</b>, citada en el curso. Subraya que sin impacto no hay innovación.",
    pista:"¿De quién es la frase 'de la concepción al impacto'?" },

  { id:5, tema:"t1", tipo:"vf", nivel:2,
    texto:"Una idea que ya existe en otro país no puede considerarse innovación para una comunidad que recién la conoce.",
    correcta:false,
    explica:"<b>Falso.</b> Rogers define la innovación como algo percibido como nuevo <b>por el individuo o grupo</b>. La novedad es <b>relativa al adoptante</b>, no absoluta.",
    pista:"¿Nuevo para quién?" },

  { id:6, tema:"t1", tipo:"mc", nivel:1,
    texto:"¿Cuál de estos es un ejemplo de componente <b>software</b> de una innovación?",
    opciones:["Un sistema de riego presurizado","El manejo integrado de plagas (MIP)","Un tractor","Semilla certificada"],
    correcta:1,
    explica:"El <b>software</b> es la parte no física: conocimiento, información, enfoques metodológicos. El MIP es conocimiento puro. Los otros tres son <b>hardware</b>.",
    pista:"¿Cuál no se puede tocar?" },

  { id:7, tema:"t1", tipo:"mc", nivel:2,
    texto:"Según el curso, ¿por qué las tecnologías con componente físico dominante se adoptan más fácilmente?",
    opciones:["Porque son más baratas","Porque son más visibles y observables","Porque las promueve el gobierno","Porque no requieren capacitación"],
    correcta:1,
    explica:"Rogers (1995): cuando domina el hardware, los resultados son <b>más visibles</b> para otros, y la visibilidad aumenta la adopción. Por eso el insecticida se adopta más rápido que el MIP.",
    pista:"Piensa en el atributo de visibilidad." },

  { id:8, tema:"t1", tipo:"mc", nivel:2,
    texto:"Los 8 umbrales de la Gran Historia (Christian, 2020) incluyen 3 «umbrales de innovación». ¿Cuál de estos es uno de ellos?",
    opciones:["La formación del sistema solar","El origen de la vida","Homo sapiens y el aprendizaje colectivo","La formación de los elementos químicos"],
    correcta:2,
    explica:"Los umbrales de <b>innovación</b> son: (6) Homo sapiens y el aprendizaje colectivo, (7) la revolución agrícola, y (8) la conexión mundial / revolución industrial. Los otros 5 son <b>biofísicos</b>.",
    pista:"Los umbrales de innovación involucran seres humanos." },

  /* ---------- t2: Atributos ---------- */
  { id:10, tema:"t2", tipo:"mc", nivel:1,
    texto:"Un agricultor dice: «ese manejo es muy enredado, hay que hacer 15 prácticas distintas; en cambio con el producto aplico 3 veces y listo». ¿Qué atributo está en juego?",
    opciones:["Ventaja relativa","Complejidad","Visibilidad","Experimentabilidad"],
    correcta:1,
    explica:"<b>Complejidad</b>: qué tan difícil de entender y usar se percibe, comparado con lo que hace normalmente. A mayor complejidad percibida, <b>menor</b> adopción.",
    pista:"Está hablando de lo difícil que le parece." },

  { id:11, tema:"t2", tipo:"mc", nivel:1,
    texto:"«Yo aplico insecticida porque veo a los insectos muertos inmediatamente». ¿Qué atributo explica esta preferencia?",
    opciones:["Visibilidad","Compatibilidad","Complejidad","Ventaja relativa"],
    correcta:0,
    explica:"<b>Visibilidad (observabilidad)</b>: el grado en que los resultados son visibles para otros. Resultados más visibles → mayor adopción. El MIP falla justamente aquí.",
    pista:"'Veo' es la palabra clave." },

  { id:12, tema:"t2", tipo:"mc", nivel:2,
    texto:"El manejo integrado de cuencas no se puede probar en una esquina de la parcela: hay que aplicarlo a escala de valle. ¿Qué atributo tiene bajo?",
    opciones:["Compatibilidad","Visibilidad","Experimentabilidad","Ventaja relativa"],
    correcta:2,
    explica:"<b>Experimentabilidad (triability)</b>: la posibilidad de probar en pequeña escala. El MIP y el manejo de cuencas son poco experimentables; un insecticida o un cultivo nuevo, sí.",
    pista:"¿Puedo probarlo poquito primero?" },

  { id:13, tema:"t2", tipo:"vf", nivel:2,
    texto:"Los cinco atributos de Rogers son características objetivas de la tecnología, iguales para cualquiera que la evalúe.",
    correcta:false,
    explica:"<b>Falso.</b> Son <b>PERCEPCIONES</b> del adoptante potencial. La misma tecnología recibe evaluaciones distintas según el conocimiento, los recursos y los valores de cada persona.",
    pista:"Fíjate que las definiciones dicen 'percepción del grado en que…'." },

  { id:14, tema:"t2", tipo:"mc", nivel:2,
    texto:"Agricultores budistas en Nepal rechazaron las trampas de feromonas. ¿Qué atributo falló?",
    opciones:["Complejidad","Compatibilidad","Experimentabilidad","Visibilidad"],
    correcta:1,
    explica:"<b>Compatibilidad</b>: la incompatibilidad con los <b>valores culturales o religiosos</b> del grupo puede bloquear la adopción, aunque la tecnología funcione perfectamente.",
    pista:"Choca con sus creencias." },

  { id:15, tema:"t2", tipo:"mc", nivel:2,
    texto:"Una variedad es altamente productiva pero de mala calidad culinaria y los agricultores no la adoptan. ¿Qué atributo falló?",
    opciones:["Compatibilidad","Complejidad","Ventaja relativa","Ninguno: es un problema de recursos"],
    correcta:0,
    explica:"<b>Compatibilidad</b>: la innovación no encaja con las necesidades, gustos y prácticas alimentarias del grupo. Es el ejemplo literal del curso.",
    pista:"El rendimiento es alto, así que no es que sea 'peor'." },

  { id:16, tema:"t2", tipo:"vf", nivel:2,
    texto:"La compatibilidad es solo un asunto cultural: no tiene relación con el conocimiento técnico previo del agricultor.",
    correcta:false,
    explica:"<b>Falso.</b> La compatibilidad abarca valores, <b>experiencias anteriores y conocimientos</b>. Ejemplo del curso: manejar habas de grano pequeño para exportación es distinto a las tradicionales de grano grande.",
    pista:"Relee la definición: ¿menciona 'conocimientos'?" },

  { id:17, tema:"t2", tipo:"mc", nivel:3,
    texto:"Un técnico insiste en que el nuevo sistema «es claramente más rentable», pero los agricultores no lo adoptan porque «el pasto crece igual como siempre». ¿Cómo se interpreta?",
    opciones:["Los agricultores están equivocados y falta capacitarlos","La ventaja relativa PERCIBIDA es baja, aunque la real sea alta","Es un problema de experimentabilidad","Es un problema de normas del sistema social"],
    correcta:1,
    explica:"Lo que decide la adopción es la <b>ventaja relativa percibida por el usuario</b>, no la calculada por el técnico. Quien decide es el agricultor, y decide con su percepción.",
    pista:"¿Quién es el que decide adoptar?" },

  { id:18, tema:"t2", tipo:"mc", nivel:1,
    texto:"¿Cuáles son los cinco atributos de la innovación según Rogers?",
    opciones:[
      "Ventaja relativa, compatibilidad, complejidad, experimentabilidad, visibilidad",
      "Ventaja relativa, rentabilidad, simplicidad, difusión, adopción",
      "Novedad, utilidad, costo, riesgo, visibilidad",
      "Conocimiento, persuasión, decisión, implementación, confirmación"],
    correcta:0,
    explica:"Los cinco atributos: <b>ventaja relativa, compatibilidad, complejidad, experimentabilidad y visibilidad</b>. Cuidado: la opción D son las <b>etapas del proceso de decisión</b>, no los atributos.",
    pista:"Ojo con no confundir atributos con etapas." },

  /* ---------- t3: Difusión y adoptantes ---------- */
  { id:20, tema:"t3", tipo:"vf", nivel:1,
    texto:"La difusión es la comunicación de mensajes sobre nuevas ideas a través de ciertos canales, en cierto tiempo, entre los miembros de un sistema social.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es la definición literal de Rogers (1994). Y contiene los 4 elementos: innovación, canales, tiempo y sistema social.",
    pista:"Cuenta los elementos que aparecen en la frase." },

  { id:21, tema:"t3", tipo:"mc", nivel:1,
    texto:"¿Cuáles son los cuatro elementos de la difusión de innovaciones?",
    opciones:[
      "Innovación, canales de comunicación, tiempo y sistema social",
      "Innovación, adoptantes, mercado y tecnología",
      "Investigación, desarrollo, difusión y adopción",
      "Conocimiento, persuasión, decisión y confirmación"],
    correcta:0,
    explica:"Los 4 elementos son <b>innovación + comunicación (canales) + tiempo + sistema social</b>. La opción C es el modelo general de desarrollo; la D son etapas del proceso de decisión.",
    pista:"Es el esquema con 4 recuadros que aparece dos veces en la clase." },

  { id:22, tema:"t3", tipo:"vf", nivel:1,
    texto:"La tasa de adopción es el número total de personas que conocen una innovación.",
    correcta:false,
    explica:"<b>Falso.</b> Es la <b>proporción o número de ADOPTANTES</b> respecto a un total, en un periodo dado. Conocer no es adoptar: la curva de conocimiento va siempre por delante de la de adopción.",
    pista:"¿Conocer = adoptar?" },

  { id:23, tema:"t3", tipo:"vf", nivel:2,
    texto:"Los «rezagados» son agricultores con menor capacidad de innovar y por eso adoptan al final.",
    correcta:false,
    explica:"<b>Falso.</b> Es precisamente la <b>crítica</b> a la tipología: los rezagados pueden tener razones muy válidas para ser cautelosos, y muchas veces la información simplemente les llegó después. La tipología es <b>relativa</b>.",
    pista:"El curso critica esta tipología con 3 argumentos." },

  { id:24, tema:"t3", tipo:"mc", nivel:2,
    texto:"«Mejor integrado en el sistema social, se comunica con fuentes locales, tiene liderazgo en el grupo y toma decisiones juiciosas». ¿Qué categoría es?",
    opciones:["Innovador arriesgado","Adoptador temprano","Mayoría temprana","Mayoría tardía"],
    correcta:1,
    explica:"<b>Adoptador temprano</b>: es el líder respetado. El <b>innovador arriesgado</b>, en cambio, tiene más contactos externos y mejor condición socioeconómica pero <b>no es muy popular</b>.",
    pista:"La clave es 'liderazgo' e 'integrado'." },

  { id:25, tema:"t3", tipo:"mc", nivel:2,
    texto:"¿Qué categoría es la más numerosa y la que acelera el proceso de difusión?",
    opciones:["Innovadores arriesgados","Adoptadores tempranos","Mayoría temprana","Rezagados"],
    correcta:2,
    explica:"La <b>mayoría temprana</b>: adopta más rápido que el promedio, interactúa con sus pares, es la más numerosa e influye en acelerar la difusión.",
    pista:"'Mayoría' ya te da una pista del tamaño." },

  { id:26, tema:"t3", tipo:"mc", nivel:1,
    texto:"La rotación de cultivos por aynocas es un ejemplo de decisión…",
    opciones:["Optativa","Colectiva","Autoritaria","Con prerrequisito"],
    correcta:1,
    explica:"<b>Colectiva</b>: tomada por consenso entre los miembros del sistema social. La aynoca es EL ejemplo del curso para este tipo.",
    pista:"¿Lo decide una persona o la comunidad?" },

  { id:27, tema:"t3", tipo:"mc", nivel:2,
    texto:"El uso obligatorio del cinturón de seguridad es una decisión…",
    opciones:["Optativa","Colectiva","Autoritaria","Con prerrequisito"],
    correcta:2,
    explica:"<b>Autoritaria</b>: tomada por pocos individuos con poder o autoridad, que presionan la adopción.",
    pista:"¿Quién decidió que sea obligatorio?" },

  { id:28, tema:"t3", tipo:"mc", nivel:3,
    texto:"La conservación de suelos suele requerir que primero la comunidad acuerde algo y luego cada familia decida. Es una decisión…",
    opciones:["Colectiva","Optativa","Con prerrequisito","Autoritaria"],
    correcta:2,
    explica:"<b>Con prerrequisito</b>: una decisión individual <b>precedida</b> de una colectiva o autoritaria. Es el ejemplo textual del curso.",
    pista:"Hay dos decisiones, una después de la otra." },

  { id:29, tema:"t3", tipo:"mc", nivel:2,
    texto:"¿Cuál NO es un factor del sistema social que influye en la difusión?",
    opciones:["La estructura del sistema","Las normas del sistema","Los líderes de opinión y agentes de cambio","El precio internacional del producto"],
    correcta:3,
    explica:"Los factores del sistema social son: <b>estructura, normas, líderes de opinión y agentes de cambio, y red de comunicación</b>. El precio es un factor de contexto económico, no del sistema social.",
    pista:"Tres de las cuatro aparecen juntas en la misma diapositiva." },

  /* ---------- t4: Proceso de decisión ---------- */
  { id:30, tema:"t4", tipo:"mc", nivel:1,
    texto:"¿Cuál es el orden correcto de las etapas del proceso de decisión para innovar?",
    opciones:[
      "Conocimiento → Persuasión → Decisión → Implementación → Confirmación",
      "Persuasión → Conocimiento → Decisión → Confirmación → Implementación",
      "Conocimiento → Decisión → Persuasión → Implementación → Confirmación",
      "Necesidad → Investigación → Desarrollo → Difusión → Adopción"],
    correcta:0,
    explica:"El orden es <b>Conocimiento → Persuasión → Decisión → Implementación → Confirmación</b>. La opción D es el modelo general de desarrollo y difusión, no el proceso individual de decisión.",
    pista:"Primero me entero, después siento algo, después decido." },

  { id:31, tema:"t4", tipo:"vf", nivel:2,
    texto:"En la etapa de persuasión predomina el análisis racional de datos técnicos por encima del factor afectivo.",
    correcta:false,
    explica:"<b>Falso.</b> En la persuasión <b>prima el factor afectivo</b> (sentimiento, emoción). Hay involucramiento psicológico: la persona se imagina usando la innovación y disfrutando los beneficios.",
    pista:"¿Qué etapa es la de 'formar una actitud'?" },

  { id:32, tema:"t4", tipo:"vf", nivel:2,
    texto:"La reinvención es un problema porque desvirtúa el diseño original de la tecnología.",
    correcta:false,
    explica:"<b>Falso.</b> La reinvención es <b>beneficiosa</b>: flexibiliza el proceso, ajusta la innovación al contexto y genera sentido de propiedad. Conecta con el «aprendizaje selectivo» de Douthwaite.",
    pista:"¿Los agricultores adaptan las tecnologías? ¿Eso es malo?" },

  { id:33, tema:"t4", tipo:"mc", nivel:2,
    texto:"Un agricultor probó la variedad nueva durante una campaña y decidió no volver a sembrarla. ¿Qué tipo de rechazo es?",
    opciones:["Rechazo pasivo","Rechazo activo","Desadopción","Discontinuidad forzada"],
    correcta:1,
    explica:"<b>Rechazo activo</b>: después de probar. El <b>pasivo</b> es cuando ni siquiera se intenta probar.",
    pista:"¿Hubo prueba o no hubo prueba?" },

  { id:34, tema:"t4", tipo:"vf", nivel:2,
    texto:"La desadopción siempre indica que la innovación era mala.",
    correcta:false,
    explica:"<b>Falso.</b> Puede deberse a <b>reemplazo por una mejor idea</b> (vinilo→CD→MP3) o a <b>descontinuación forzada</b> (DDT, plásticos), no solo a desencanto con su funcionamiento.",
    pista:"¿Por qué dejaste de usar el CD?" },

  { id:35, tema:"t4", tipo:"vf", nivel:2,
    texto:"Facilitar el acceso e interpretación de la información puede acortar el periodo de decisión para innovar.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es una conclusión explícita del curso. Los adoptantes tempranos tienen periodos de decisión más cortos, y mejorar el acceso a información acorta ese periodo para los demás.",
    pista:"¿Qué pasa si te dan buena información a tiempo?" },

  { id:36, tema:"t4", tipo:"vf", nivel:3,
    texto:"La incertidumbre deja de ser relevante cuando se demuestra que la innovación es rentable.",
    correcta:false,
    explica:"<b>Falso.</b> La incertidumbre es <b>el factor clave</b>: el adoptante no sabe si esa rentabilidad se dará <b>en sus condiciones</b>. Y si depende de esa actividad para vivir, el miedo a fallar es mayor.",
    pista:"Rentable 'en promedio' no es rentable 'para mí'." },

  { id:37, tema:"t4", tipo:"mc", nivel:2,
    texto:"¿Cuáles son las «condiciones previas» del proceso de decisión según Rogers?",
    opciones:[
      "Práctica previa, necesidades/problemas, innovaciones que compiten y normas del sistema social",
      "Ventaja relativa, compatibilidad, complejidad y visibilidad",
      "Conocimiento, persuasión, decisión e implementación",
      "Capital humano, social, natural y económico"],
    correcta:0,
    explica:"Las condiciones previas son: <b>práctica previa, necesidades/problemas, innovaciones que compiten y normas del sistema social</b>. Están siempre en el extremo izquierdo del esquema.",
    pista:"Son las 4 cajitas del inicio del diagrama." },

  { id:38, tema:"t4", tipo:"mc", nivel:3,
    texto:"«¿Dónde consigo repuestos? ¿Cómo lo uso? ¿Qué problemas tiene y cómo los soluciono?». ¿En qué etapa está esta persona?",
    opciones:["Conocimiento","Persuasión","Decisión","Implementación"],
    correcta:3,
    explica:"<b>Implementación</b>: es cuando pasa del proceso mental al <b>proceso práctico</b> y aparecen las preguntas de uso real. Aquí ocurre la reinvención.",
    pista:"Ya la está usando, no la está evaluando." },

  { id:39, tema:"t4", tipo:"mc", nivel:2,
    texto:"El concepto de «job to be done» significa que…",
    opciones:[
      "hay que capacitar al agricultor en las tareas técnicas",
      "hay que entender qué quiere lograr realmente el usuario, con funciones sociales, emocionales y funcionales",
      "hay que definir un cronograma de trabajo para el proyecto",
      "la innovación debe generar empleo rural"],
    correcta:1,
    explica:"<b>Job to be done</b> (Campos, 2021): saber qué quiere hacer realmente el usuario. La innovación cumple papeles <b>sociales, emocionales y funcionales</b> para el adoptador.",
    pista:"No es sobre trabajo/empleo, es sobre 'la tarea que le encargo al producto'." },

  /* ---------- t5: Gladwell ---------- */
  { id:40, tema:"t5", tipo:"vf", nivel:1,
    texto:"Según Gladwell, lo determinante para que una innovación se difunda masivamente es la calidad técnica del producto.",
    correcta:false,
    explica:"<b>Falso.</b> Para Gladwell lo determinante son las <b>tres leyes</b>: los influyentes, el mensaje pegajoso y el contexto. «La comunicación es lo más importante».",
    pista:"Gladwell habla de comunicación, no de ingeniería." },

  { id:41, tema:"t5", tipo:"mc", nivel:1,
    texto:"¿Cuáles son las tres leyes del punto de quiebre?",
    opciones:[
      "Ley de los influyentes, mensaje pegajoso y el contexto",
      "Ventaja, compatibilidad y visibilidad",
      "Conocedores, conectores y vendedores",
      "Innovación, tiempo y sistema social"],
    correcta:0,
    explica:"Las tres <b>leyes</b> son: influyentes, mensaje pegajoso y contexto. Cuidado: conocedores/conectores/vendedores son los tres <b>perfiles de personas</b>, no las leyes.",
    pista:"Ojo: leyes ≠ perfiles de influyentes." },

  { id:42, tema:"t5", tipo:"mc", nivel:2,
    texto:"En un pueblo, don Julio conoce a todo el mundo y presenta a unos con otros. En términos de Gladwell es un…",
    opciones:["Conocedor","Conector","Vendedor","Agente de cambio"],
    correcta:1,
    explica:"<b>Conector</b>: el que tiene muchas relaciones y vincula gente (los «influencers»). El <b>conocedor</b> es la fuente de información confiable; el <b>vendedor</b> es quien persuade con empatía.",
    pista:"Su superpoder es su agenda de contactos." },

  { id:43, tema:"t5", tipo:"vf", nivel:2,
    texto:"Los conectores son quienes dominan el contenido técnico y sirven de fuente de información confiable.",
    correcta:false,
    explica:"<b>Falso.</b> Esos son los <b>conocedores</b>. Los conectores destacan por la cantidad de relaciones que tienen, no por su dominio del tema.",
    pista:"Conocedor = conoce el TEMA. Conector = conoce GENTE." },

  { id:44, tema:"t5", tipo:"vf", nivel:1,
    texto:"Un buen mensaje pegajoso debe ser técnicamente exhaustivo para que el usuario entienda la base científica.",
    correcta:false,
    explica:"<b>Falso.</b> Debe ser <b>corto (5–8 palabras), fácil de recordar, emotivo y con palabras sencillas</b>. Regla del curso: haz el mensaje simple aunque la ciencia detrás sea compleja.",
    pista:"¿'Wong, donde comprar es un placer' explica algo técnico?" },

  { id:45, tema:"t5", tipo:"vf", nivel:2,
    texto:"Llamar a una innovación «manejo integrado de plagas» en vez de «remedios para los insectos» puede dificultar su adopción.",
    correcta:true,
    explica:"<b>Verdadero.</b> Los nombres técnicos abstractos no conectan con el lenguaje ni la experiencia del usuario: «¿se puede manejar un insecto?», «agroforestería suena a carpintería».",
    pista:"El curso tiene una diapositiva entera sobre esto." },

  { id:46, tema:"t5", tipo:"mc", nivel:2,
    texto:"Muchas innovaciones fracasan porque…",
    opciones:[
      "no pasan de los adoptantes tempranos",
      "los innovadores arriesgados las rechazan",
      "son demasiado baratas",
      "no tienen respaldo científico"],
    correcta:0,
    explica:"Afirmación literal del curso: <b>muchos nuevos productos o innovaciones fracasan porque no pasan de los adoptantes tempranos</b>, es decir, no alcanzan el punto de quiebre.",
    pista:"Piensa en dónde se corta la curva S." },

  { id:47, tema:"t5", tipo:"vf", nivel:2,
    texto:"Las TICs reemplazan las capacidades humanas en los procesos de innovación.",
    correcta:false,
    explica:"<b>Falso.</b> Cieslik et al. (2020): las TICs son <b>solo amplificadoras</b>. Influyen en los procesos de innovación pero <b>no reemplazan</b> las capacidades humanas.",
    pista:"La palabra clave del curso es 'amplificadoras'." },

  /* ---------- t6: Conocimiento ---------- */
  { id:50, tema:"t6", tipo:"vf", nivel:1,
    texto:"Como el conocimiento precede a la innovación, capacitar a los agricultores es condición suficiente para que adopten.",
    correcta:false,
    explica:"<b>Falso.</b> El conocimiento <b>siempre precede</b> a la innovación y es un indicador, <b>pero no es el único factor</b>. El agricultor conoce el MIP y no lo usa; conocemos el riesgo de los antibióticos y los usamos igual.",
    pista:"Saber ≠ hacer." },

  { id:51, tema:"t6", tipo:"mc", nivel:2,
    texto:"Decidir cambiar un cultivo tradicional por uno de exportación es, según Kahneman, una operación de…",
    opciones:["Sistema 1 (pensamiento rápido)","Sistema 2 (pensamiento lento)","Ninguno de los dos","Aprendizaje social"],
    correcta:1,
    explica:"<b>Sistema 2</b>: deliberado, ordenado, lógico, exige atención y compara alternativas. Es uno de los ejemplos textuales del curso, junto con «decidir adoptar riego por goteo».",
    pista:"¿Lo decides en un segundo o lo piensas semanas?" },

  { id:52, tema:"t6", tipo:"mc", nivel:2,
    texto:"¿Cuál es una característica del Sistema 1?",
    opciones:[
      "Es deliberado y consume mucha energía",
      "Es intuitivo, automático y puede generar errores",
      "Compara alternativas de forma ordenada",
      "Define nuestro «yo» y lo que somos"],
    correcta:1,
    explica:"El <b>Sistema 1</b> es rápido, intuitivo, automático, involuntario, basado en estereotipos; alerta de riesgos pero <b>puede generar errores</b>. Las otras tres describen al Sistema 2.",
    pista:"Rápido = intuitivo." },

  { id:53, tema:"t6", tipo:"mc", nivel:3,
    texto:"Según Kahneman, ¿qué relación hay entre los dos sistemas?",
    opciones:[
      "El Sistema 2 corrige siempre los errores del Sistema 1",
      "El Sistema 2 con frecuencia solo justifica ideas y emociones generadas por el Sistema 1",
      "Trabajan de forma completamente independiente",
      "El Sistema 1 solo aparece en situaciones de emergencia"],
    correcta:1,
    explica:"El curso lo dice explícitamente: el Sistema 2 <b>no siempre es racional</b> y generalmente <b>apoya</b> ideas, emociones y sentimientos generados por el Sistema 1 (confiar en alguien porque nos recuerda a un familiar).",
    pista:"El Sistema 2 es 'perezoso'." },

  { id:54, tema:"t6", tipo:"mc", nivel:2,
    texto:"Un agricultor tiene alta probabilidad de rancha y también gorgojo. Deja de lado el control del gorgojo. Esto ilustra…",
    opciones:[
      "falta de conocimiento",
      "percepción y priorización de problemas",
      "baja compatibilidad",
      "rechazo pasivo"],
    correcta:1,
    explica:"<b>Percepción y priorización de problemas</b>: los problemas de alto riesgo (tizón/rancha) tienen prioridad; los de riesgo medio (gorgojo) quedan postergados, y con ellos sus innovaciones.",
    pista:"No es que no sepa: es que tiene otra urgencia." },

  { id:55, tema:"t6", tipo:"mc", nivel:1,
    texto:"En la cadena de procesamiento de la mente, ¿qué viene inmediatamente después del DATO?",
    opciones:["Conocimiento","Información","Decisión","Inteligencia"],
    correcta:1,
    explica:"La cadena es <b>Dato → Información → Comprensión → Discernimiento → Análisis → Inteligencia → Decisión</b>. Y el aprendizaje es igual a conocimiento nuevo.",
    pista:"Del más simple al más elaborado." },

  { id:56, tema:"t6", tipo:"mc", nivel:2,
    texto:"¿Cuál NO es un factor de disponibilidad de recursos que influya en la adopción?",
    opciones:["Disponibilidad de tierra","Disponibilidad de capital","Disponibilidad de mano de obra","Disponibilidad de tiempo libre del extensionista"],
    correcta:3,
    explica:"Los recursos del curso son: <b>tierra, capital, mano de obra e insumos</b> (que no siempre están disponibles: feromonas, controladores biológicos).",
    pista:"Son recursos DEL AGRICULTOR." },

  /* ---------- t7: Douthwaite ---------- */
  { id:60, tema:"t7", tipo:"vf", nivel:2,
    texto:"Según Douthwaite, la innovación exitosa surge de un prototipo óptimo desarrollado en estación experimental y transferido luego sin cambios.",
    correcta:false,
    explica:"<b>Falso.</b> Es justo lo contrario: parte de una <b>idea prometedora</b> que se modifica y mejora mediante <b>ciclos de selección con aprendizaje</b> junto a usuarios clave (codesarrollo).",
    pista:"¿Douthwaite es lineal o circular?" },

  { id:61, tema:"t7", tipo:"vf", nivel:1,
    texto:"En el aprendizaje selectivo, las innovaciones compiten entre sí y sobreviven las más aptas, de forma análoga a la selección natural.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es la analogía darwiniana explícita de Douthwaite (2002): hay varios ciclos de selección al mismo tiempo y las innovaciones compiten entre sí.",
    pista:"¿Qué figura aparece en esa diapositiva? Darwin." },

  { id:62, tema:"t7", tipo:"vf", nivel:2,
    texto:"El modelo de Douthwaite invalida la teoría de Rogers.",
    correcta:false,
    explica:"<b>Falso.</b> El curso lo dice textualmente: <b>«la teoría de Rogers es válida»</b>; Douthwaite enfatiza el proceso de <b>aprender</b> a innovar y modifica el proceso de <b>lineal a circular</b>.",
    pista:"¿Lo reemplaza o lo complementa?" },

  { id:63, tema:"t7", tipo:"mc", nivel:2,
    texto:"¿Cuál es el orden correcto de los niveles de participación en el modelo de Douthwaite?",
    opciones:["Propiedad → Asociación → Consulta","Consulta → Asociación → Propiedad","Asociación → Consulta → Propiedad","Consulta → Propiedad → Asociación"],
    correcta:1,
    explica:"<b>Consulta → Asociación → Propiedad</b>: la participación crece hasta que la innovación es de los usuarios y el equipo de I+D puede retirarse.",
    pista:"Va de menos a más involucramiento." },

  { id:64, tema:"t7", tipo:"mc", nivel:2,
    texto:"¿Cuál de estas NO es una recomendación de Douthwaite para lanzar un proceso de aprendizaje selectivo?",
    opciones:[
      "Mantener los prototipos simples y flexibles",
      "Lanzar rápidamente la innovación a gran escala para ganar tiempo",
      "Trabajar con contrapartes innovadoras y motivadas",
      "Elegir un sitio inicial donde la necesidad exista"],
    correcta:1,
    explica:"Al contrario: una de las reglas es <b>«no lanzar una innovación inmadura en gran escala»</b>. También: evaluación sin sesgo, considerar la cultura y saber cuándo dejar la innovación sola.",
    pista:"¿Qué pasa si sacas al mercado algo a medio cocinar?" },

  { id:65, tema:"t7", tipo:"mc", nivel:3,
    texto:"Un proyecto entrega equipos y los agricultores los modifican contra la recomendación técnica. Según Douthwaite, esto es…",
    opciones:[
      "un fracaso de la capacitación",
      "aprendizaje selectivo: adaptación valiosa que debería incorporarse al diseño",
      "una desadopción",
      "un rechazo activo"],
    correcta:1,
    explica:"Es <b>reinvención/aprendizaje selectivo</b>. «Nadie conoce más sobre las circunstancias locales que los que viven en la zona». El error del proyecto sería no incorporar ese aprendizaje.",
    pista:"¿Adaptar es bueno o malo en este curso?" },

  { id:66, tema:"t7", tipo:"mc", nivel:2,
    texto:"El ciclo de aprendizaje de Douthwaite consiste en…",
    opciones:[
      "Experiencia/Acción → Darle sentido → Sacar conclusiones",
      "Conocimiento → Persuasión → Decisión",
      "Empatizar → Definir → Idear",
      "Consulta → Asociación → Propiedad"],
    correcta:0,
    explica:"El ciclo es <b>Experiencia/Acción → Darle sentido → Sacar conclusiones</b>, replicado muchas veces y por varios participantes en paralelo.",
    pista:"Es el ciclo de aprender haciendo." },

  { id:67, tema:"t7", tipo:"mc", nivel:2,
    texto:"Las cinco etapas del design thinking son…",
    opciones:[
      "Empatizar → Definir → Idear → Prototipar → Probar",
      "Investigar → Desarrollar → Difundir → Adoptar → Evaluar",
      "Conocer → Persuadir → Decidir → Implementar → Confirmar",
      "Diagnosticar → Planificar → Ejecutar → Monitorear → Evaluar"],
    correcta:0,
    explica:"<b>Empatizar → Definir → Idear → Prototipar → Probar</b>. El curso señala que las ideas de Douthwaite son similares a este enfoque moderno.",
    pista:"Empieza poniéndose en los zapatos del usuario." },

  /* ---------- t8: Medios de vida ---------- */
  { id:70, tema:"t8", tipo:"mc", nivel:1,
    texto:"Los medios de vida incluyen…",
    opciones:[
      "las habilidades, los activos y las actividades",
      "solo los ingresos monetarios de la familia",
      "la tierra y el agua disponibles",
      "las políticas públicas del sector"],
    correcta:0,
    explica:"Los medios de vida incluyen <b>habilidades, activos y actividades</b>. Son <b>sostenibles</b> cuando pueden sobrevivir a factores adversos manteniendo habilidades y activos.",
    pista:"Es más amplio que solo la plata." },

  { id:71, tema:"t8", tipo:"mc", nivel:2,
    texto:"Conocimiento, habilidades, experiencia, autoestima, salud y liderazgo corresponden al capital…",
    opciones:["Social","Humano","Natural","Económico"],
    correcta:1,
    explica:"<b>Capital humano</b>. El <b>social</b> son relaciones, normas, redes, grupos y reciprocidad. Es la confusión más frecuente entre ambos.",
    pista:"Está DENTRO de la persona." },

  { id:72, tema:"t8", tipo:"mc", nivel:2,
    texto:"Pertenecer a un comité de riego que sesiona regularmente y sostiene acuerdos es capital…",
    opciones:["Humano","Social","Físico","Político"],
    correcta:1,
    explica:"<b>Capital social</b>: relaciones, normas, redes de trabajo, grupos, reciprocidad. Terrones-Monsalve y Ortiz (2018) encontraron correlación significativa entre pertenecer a una organización de riego y la adopción.",
    pista:"Está ENTRE las personas." },

  { id:73, tema:"t8", tipo:"vf", nivel:2,
    texto:"Según el enfoque de medios de vida, mejorar los capitales de la familia sería un punto de partida para la innovación.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es una conclusión textual del curso, junto con que «los procesos sociales prevalecen a la hora de combinar los capitales para innovar».",
    pista:"¿Qué recomienda el enfoque como punto de entrada?" },

  { id:74, tema:"t8", tipo:"mc", nivel:2,
    texto:"El enfoque de «transferencia de tecnología» derivado de Rogers se caracteriza por ser…",
    opciones:[
      "lineal, vertical y relativamente simple",
      "circular y participativo",
      "multiactor y multinivel",
      "basado en el conocimiento campesino"],
    correcta:0,
    explica:"<b>Lineal, vertical y simple</b>, bajo el supuesto de que transferir tecnología genera innovación. Influyó la revolución verde y el método de «capacitación y visita».",
    pista:"Va en una sola dirección: de arriba hacia abajo." },

  { id:75, tema:"t8", tipo:"mc", nivel:3,
    texto:"¿Cuál de estos NO es un resultado de la estrategia de medios de vida en el modelo de Krantz?",
    opciones:["Nutrición y salud","Educación","Participación comunitaria","Tasa de adopción de tecnologías"],
    correcta:3,
    explica:"Los resultados son de <b>seguridad alimentaria y bienestar</b>: alimentación, nutrición, salud, agua, albergue, educación, participación comunitaria y seguridad personal. La tasa de adopción es un concepto de Rogers.",
    pista:"El modelo mira el bienestar de la familia, no la tecnología." },

  /* ---------- t9: Sistemas blandos ---------- */
  { id:80, tema:"t9", tipo:"vf", nivel:2,
    texto:"En el enfoque de sistemas blandos, el sistema existe objetivamente en la realidad y basta con medirlo correctamente.",
    correcta:false,
    explica:"<b>Falso.</b> Eso corresponde a los <b>sistemas duros</b>. En los blandos la complejidad <b>depende del punto de vista</b> y el sistema existe como <b>interpretación del analista</b>.",
    pista:"Blando = subjetivo, depende de quién mira." },

  { id:81, tema:"t9", tipo:"vf", nivel:2,
    texto:"En problemas de innovación conviene definir el «cómo» antes que el «qué», porque la solución técnica orienta el diagnóstico.",
    correcta:false,
    explica:"<b>Falso.</b> En problemas <b>no estructurados</b> hay que definir el <b>«QUÉ» (el problema) antes del «CÓMO» (la solución)</b>, conciliando los puntos de vista de los interesados.",
    pista:"Primero ponerse de acuerdo en cuál es el problema." },

  { id:82, tema:"t9", tipo:"mc", nivel:2,
    texto:"«El problema de la baja calidad de la educación», donde cada observador lo interpreta distinto, es un ejemplo de problema…",
    opciones:["Estructurado (sistemas duros)","No estructurado (sistemas blandos)","Técnico","De ingeniería"],
    correcta:1,
    explica:"<b>No estructurado / sistemas blandos</b>: objetivos poco definidos, el componente humano es el más importante, e intereses, poder y posición influyen en la percepción del problema.",
    pista:"¿Todos ven el mismo problema?" },

  { id:83, tema:"t9", tipo:"mc", nivel:2,
    texto:"El resultado que persigue la metodología de sistemas suaves de Checkland es…",
    opciones:[
      "la solución óptima del problema",
      "una situación problema mejorada",
      "un modelo matemático validado",
      "un plan de transferencia de tecnología"],
    correcta:1,
    explica:"<b>Una situación problema mejorada</b>: no busca la solución óptima, busca mejorar la situación a través del aprendizaje y la participación de quienes ven el problema distinto.",
    pista:"En lo social casi nunca hay 'la' solución." },

  { id:84, tema:"t9", tipo:"mc", nivel:3,
    texto:"¿Cuál de estos NO es un principio del pensamiento sistémico visto en clase?",
    opciones:[
      "Pensamiento dinámico",
      "Visión de bosque en lugar de árboles individuales",
      "Pensamiento operacional",
      "Pensamiento jerárquico de mando y control"],
    correcta:3,
    explica:"Los 7 principios son: dinámico, sistema como grupo de causas, visión de bosque, operacional, circuitos de causas y efectos, cuantificación y científico. El control jerárquico es lo contrario del enfoque.",
    pista:"El enfoque privilegia facilitar, no controlar." },

  { id:85, tema:"t9", tipo:"mc", nivel:2,
    texto:"Según Engel (1997), los proyectos para promover innovaciones deben enfocarse más en…",
    opciones:[
      "la facilitación y el proceso, que en el control o el producto",
      "el control de calidad del producto final",
      "la planificación centralizada de las actividades",
      "el cumplimiento de metas cuantitativas"],
    correcta:0,
    explica:"Principio de Engel: dada la complejidad de los sistemas sociales, hay que enfocar en <b>la facilitación y el proceso</b>. Un proceso de innovación es difuso, social y arbitrario: <b>no puede controlarse centralizadamente</b>.",
    pista:"'No existen recetas para la innovación, pero sí principios'." },

  /* ---------- t10: SICA ---------- */
  { id:90, tema:"t10", tipo:"vf", nivel:1,
    texto:"En un SICA, el principal insumo que se intercambia entre los componentes es la información, que genera conocimiento.",
    correcta:true,
    explica:"<b>Verdadero.</b> Definición de Engel: dentro del SICA el producto principal que se intercambia entre componentes (personas) es <b>información para generar conocimiento</b>, lo cual determina la innovación.",
    pista:"¿Qué circula entre las personas del sistema?" },

  { id:91, tema:"t10", tipo:"mc", nivel:2,
    texto:"El «enredamiento» (Engel) se define como…",
    opciones:[
      "la confusión que generan demasiados actores en un proyecto",
      "el proceso por el cual los actores buscan y manejan relaciones interactivas para intercambiar ideas, aprender juntos y resolver problemas",
      "la superposición de funciones entre instituciones públicas",
      "el conjunto de normas formales que regulan la innovación"],
    correcta:1,
    explica:"<b>Enredamiento</b>: buscar, establecer y manejar relaciones interactivas con actores de la propia especialidad u otras, para <b>intercambiar ideas, aprender en conjunto y reflexionar</b>.",
    pista:"Suena a 'enredo' pero es algo positivo e intencional." },

  { id:92, tema:"t10", tipo:"vf", nivel:2,
    texto:"El conocimiento tácito se genera en los individuos y se transforma en explícito dentro de grupos u organizaciones.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es el esquema del modelo de SICA: tácito en los individuos → explícito y codificado en grupos → circula como información en las interacciones.",
    pista:"Tácito = lo que sé pero no sé explicar." },

  { id:93, tema:"t10", tipo:"vf", nivel:2,
    texto:"El régimen sociotécnico siempre favorece la difusión de innovaciones, porque articula a los actores de la cadena.",
    correcta:false,
    explica:"<b>Falso.</b> El régimen sociotécnico <b>mantiene, sustenta o IMPIDE</b>. Casos del curso: la Russet Burbank (variedad susceptible protegida 100 años) y el arroz en la costa peruana (inadecuado por el agua, pero protegido).",
    pista:"¿Por qué se sigue usando una variedad susceptible al tizón?" },

  { id:94, tema:"t10", tipo:"mc", nivel:2,
    texto:"Definición: «grupo de procesos sociales y tecnológicos interrelacionados y mutuamente influyentes que canalizan o determinan el uso de ciertas prácticas». ¿Qué concepto es?",
    opciones:["Sistema social","Régimen sociotécnico","SICA","Sistema de innovación"],
    correcta:1,
    explica:"Es el <b>régimen sociotécnico</b>. Es la definición literal del curso.",
    pista:"Es el 'andamiaje' que sostiene una práctica." },

  { id:95, tema:"t10", tipo:"mc", nivel:2,
    texto:"Según el modelo de Röling y Kuiper (en Leeuwis), lo que la gente hace o deja de hacer al innovar depende de sus creencias, aspiraciones, autoconfianza y…",
    opciones:[
      "lo que creen que se les permite hacer y se espera que hagan",
      "su nivel de ingresos",
      "el tamaño de su parcela",
      "su nivel educativo"],
    correcta:0,
    explica:"Las 4 dimensiones son: <b>creencias</b> (lo que consideran verdadero), <b>aspiraciones</b> (lo que desean), <b>autoconfianza</b> (lo que creen que pueden) y <b>norma social</b> (lo que creen que se les permite y se espera).",
    pista:"¿Lo creo? ¿Lo quiero? ¿Puedo? ¿Me dejan?" },

  { id:96, tema:"t10", tipo:"mc", nivel:3,
    texto:"«Los agricultores no usan control biológico porque en su comunidad usar pesticidas es símbolo de estatus». ¿Qué dimensión del modelo de Leeuwis explica esto?",
    opciones:["Creencias","Aspiraciones","Autoconfianza","Lo que creen que se espera de ellos (norma social)"],
    correcta:3,
    explica:"Es la <b>norma social</b>: lo que creen que se les permite hacer y se espera que hagan. Es el ejemplo textual del curso.",
    pista:"El problema no es lo que él piensa, es lo que piensa el grupo." },

  { id:97, tema:"t10", tipo:"mc", nivel:2,
    texto:"Según Leeuwis, ¿cuáles son factores «menos tangibles» que influyen en las decisiones para innovar?",
    opciones:[
      "Poder, identidad, cultura, conflicto, religión, riesgo y confianza",
      "Precio, costo, rentabilidad y crédito",
      "Rendimiento, calidad y resistencia a plagas",
      "Clima, suelo y disponibilidad de agua"],
    correcta:0,
    explica:"Además de los factores técnicos y económicos, Leeuwis identifica <b>poder, identidad, cultura, conflicto, religión, riesgo, confianza y emoción</b>.",
    pista:"'Menos tangibles' = no se miden con una balanza." },

  { id:98, tema:"t10", tipo:"mc", nivel:3,
    texto:"¿Cuáles son las 6 etapas de la innovación social (Murray, Caulier-Grice y Mulgan)?",
    opciones:[
      "Crisis e inspiraciones → propuestas e ideas → prototipos y pilotos → hacerla sustentable → escalamiento y difusión → cambio sistémico",
      "Conocimiento → persuasión → decisión → implementación → confirmación → evaluación",
      "Empatizar → definir → idear → prototipar → probar → escalar",
      "Investigación → desarrollo → promoción → difusión → adopción → impacto"],
    correcta:0,
    explica:"Las 6 etapas: <b>crisis/inspiraciones/diagnósticos, propuestas e ideas, prototipos y pilotos, hacer la innovación sustentable, escalamiento y difusión, cambio sistémico</b>.",
    pista:"Empieza con una crisis y termina con cambio sistémico." },

  /* ---------- t11: Sistemas de innovación ---------- */
  { id:100, tema:"t11", tipo:"vf", nivel:1,
    texto:"En el enfoque de sistemas de innovación, «instituciones» es sinónimo de «organizaciones» como el INIA, las ONG o las universidades.",
    correcta:false,
    explica:"<b>Falso — y es el error más penalizado.</b> <b>Instituciones = las REGLAS del juego</b> (normas formales y no formales: leyes, reglamentos, valores). Las organizaciones son los <b>jugadores</b>.",
    pista:"Institución = norma, no entidad." },

  { id:101, tema:"t11", tipo:"mc", nivel:2,
    texto:"«La burocracia y el exceso de requisitos para formar empresas rurales» es un ejemplo de…",
    opciones:[
      "una organización que apoya la innovación",
      "una institución que limita la innovación",
      "un régimen sociotécnico favorable",
      "una falla del sistema social"],
    correcta:1,
    explica:"Es una <b>institución</b> (regla formal) que <b>limita</b> la innovación. Es el ejemplo textual del curso: las instituciones determinan la velocidad y magnitud de los procesos de innovación.",
    pista:"Es una regla, y está frenando." },

  { id:102, tema:"t11", tipo:"vf", nivel:2,
    texto:"En el enfoque de sistemas de innovación importa más el proceso (las interacciones) que el producto.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es un principio explícito. Y se agrega que aunque las plataformas multiactor son importantes, lo <b>fundamental es la calidad de las interacciones</b>.",
    pista:"¿Proceso o producto?" },

  { id:103, tema:"t11", tipo:"vf", nivel:2,
    texto:"Según Hall (2009), la investigación formal es el detonante más frecuente de la innovación en países en desarrollo.",
    correcta:false,
    explica:"<b>Falso.</b> Hall señala que la innovación ocurre frecuentemente por <b>emprendedores</b> que responden a oportunidades de mercado; <b>la investigación formal pocas veces es el detonante</b>.",
    pista:"¿Quién innova más: el que investiga o el que ve un negocio?" },

  { id:104, tema:"t11", tipo:"mc", nivel:2,
    texto:"En la escala de madurez (Sartas et al.), ¿qué significa el nivel 9?",
    opciones:[
      "La innovación se aplica en un proyecto piloto controlado",
      "La innovación está lista y se difunde SIN necesidad de un proyecto",
      "La investigación demuestra que responde al problema",
      "La innovación se aplica en gran escala dentro de un proyecto de desarrollo"],
    correcta:1,
    explica:"El <b>nivel 9 («Lista»)</b> es cuando se difunde <b>sin un proyecto</b> que la empuje. El nivel 6 es el piloto controlado y el 8 es la incubación dentro de un proyecto.",
    pista:"¿Cuándo ya camina sola?" },

  { id:105, tema:"t11", tipo:"mc", nivel:3,
    texto:"Al retirarse el financiamiento de un proyecto, la adopción cae del 78% al 41%. ¿En qué nivel estaba realmente la innovación?",
    opciones:["Nivel 9 (lista)","Nivel 6-7 (aplicación controlada / prueba)","Nivel 3 (modelo básico)","Nivel 1 (idea)"],
    correcta:1,
    explica:"Estaba en <b>nivel 6-7</b>: funcionaba dentro del ambiente del proyecto pero no se sostenía sola. Si fuera nivel 9, se difundiría sin proyecto.",
    pista:"Si necesita el proyecto para sostenerse, no llegó al 9." },

  { id:106, tema:"t11", tipo:"mc", nivel:2,
    texto:"Según el cuadro comparativo, ¿qué diferencia a Hall de Rogers respecto al escalamiento?",
    opciones:[
      "Hall se enfoca en la decisión individual y Rogers en el sistema",
      "Hall considera prácticas interdependientes con cambio técnico, organizacional e institucional, en varios niveles",
      "Hall estudia solo el nivel de finca",
      "Ambos proponen lo mismo con distinto nombre"],
    correcta:1,
    explica:"Rogers: adopción de <b>tecnologías</b>, difusión entre grupos similares, resultados a nivel de finca, decisión individual. Hall: <b>grupo de prácticas interdependientes</b> con cambio técnico, organizacional e institucional, interacción a <b>varios niveles</b> y autoorganización.",
    pista:"Uno es tecnología en finca, el otro es sistema multinivel." },

  { id:107, tema:"t11", tipo:"mc", nivel:2,
    texto:"Las «innovaciones empaquetadas» (Schut, 2022) significan que…",
    opciones:[
      "las innovaciones se venden en paquetes comerciales",
      "las innovaciones son interdependientes: combinan cambios técnicos y organizacionales encadenados",
      "cada innovación debe patentarse por separado",
      "hay que empaquetar el producto para el mercado"],
    correcta:1,
    explica:"Antes se analizaban como algo puntual (una variedad, un pesticida); hoy se ven en <b>paquetes o encadenadas, dependiendo unas de otras</b>, combinando innovaciones <b>técnicas y organizacionales</b>.",
    pista:"No basta con una sola cosa para que funcione." },

  { id:108, tema:"t11", tipo:"mc", nivel:3,
    texto:"Según el diagnóstico de Villarán (2019) para Perú…",
    opciones:[
      "la capacidad de emprendimiento es alta pero la capacidad de innovación es baja",
      "ambas capacidades son altas",
      "la capacidad de innovación es alta pero falta emprendimiento",
      "ambas capacidades son bajas"],
    correcta:0,
    explica:"<b>E-CAP alto</b> (top 10 en actividad e intención emprendedora) pero <b>I-CAP bajo</b>: baja inversión en I+D, bajo nivel educativo, falta de cultura innovadora (alta aversión al riesgo) y débil plataforma de CTI.",
    pista:"Emprendemos mucho, pero innovamos poco." },

  { id:109, tema:"t11", tipo:"mc", nivel:2,
    texto:"El triángulo de la innovación (Budden y Murray) combina…",
    opciones:[
      "deseabilidad (personas), factibilidad (tecnología) y viabilidad (negocio)",
      "eficiencia, eficacia y efectividad",
      "innovación, difusión e impacto",
      "capital humano, social y natural"],
    correcta:0,
    explica:"Una innovación requiere <b>deseabilidad</b> (que la gente la quiera), <b>factibilidad</b> (que la tecnología funcione) y <b>viabilidad</b> (que tenga sentido como negocio).",
    pista:"Gente + tecnología + negocio." },

  /* ---------- t12: Consecuencias e impacto ---------- */
  { id:110, tema:"t12", tipo:"vf", nivel:1,
    texto:"Las consecuencias indeseables, indirectas y no anticipadas de una innovación suelen presentarse juntas.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es una regla explícita de Rogers (1995), ilustrada con el caso del plástico: invención (1900) → bolsas y botellas → uso masivo → contaminación.",
    pista:"Piensa en el plástico." },

  { id:111, tema:"t12", tipo:"mc", nivel:2,
    texto:"El riego mejora la producción de forraje, pero dos años después baja el caudal de los manantiales de la parte baja. Esa segunda consecuencia es…",
    opciones:[
      "deseable, directa y anticipada",
      "indeseable, indirecta y no anticipada",
      "deseable, indirecta y anticipada",
      "indeseable, directa y anticipada"],
    correcta:1,
    explica:"<b>Indeseable, indirecta y no anticipada</b> — el trío que va junto. Es una externalidad negativa clásica.",
    pista:"¿Alguien lo planificó? ¿Es efecto inmediato o efecto del efecto?" },

  { id:112, tema:"t12", tipo:"mc", nivel:2,
    texto:"«Agroindustria en valles costeros: más plagas, napa freática reducida, costos más altos». ¿Qué tipo de efecto sobre el sistema es?",
    opciones:["Equilibrio estable","Equilibrio dinámico","Desequilibrio","No genera efectos sistémicos"],
    correcta:2,
    explica:"<b>Desequilibrio</b>: el sistema <b>no puede adaptarse</b> a la velocidad de los cambios. Es el ejemplo literal del curso.",
    pista:"El sistema no alcanzó a acomodarse." },

  { id:113, tema:"t12", tipo:"mc", nivel:2,
    texto:"La introducción de una nueva variedad de papa que no altera la estructura ni la función del sistema genera…",
    opciones:["Equilibrio estable","Equilibrio dinámico","Desequilibrio","Cambio sistémico"],
    correcta:0,
    explica:"<b>Equilibrio estable</b>: no cambia la estructura ni la función del sistema. El <b>dinámico</b> sería la alcachofa (el sistema se adapta a la velocidad del cambio).",
    pista:"Casi no se nota el cambio." },

  { id:114, tema:"t12", tipo:"vf", nivel:2,
    texto:"El problema de la atribución consiste en la dificultad de saber si el cambio observado se debe al proyecto o a otras influencias.",
    correcta:true,
    explica:"<b>Verdadero.</b> Es la definición literal. Sus elementos clave son: evaluador, diseño, información, validez y minimización de beneficios.",
    pista:"¿Fue mi proyecto o fue el precio internacional?" },

  { id:115, tema:"t12", tipo:"vf", nivel:2,
    texto:"Es más fácil evaluar el impacto usando el enfoque de sistemas de innovación que el modelo lineal.",
    correcta:false,
    explica:"<b>Falso.</b> Es <b>MÁS DIFÍCIL</b>, precisamente por el problema de la atribución y por la multiplicidad de actores y niveles. El modelo lineal facilita la evaluación.",
    pista:"Más actores y más niveles = más difícil atribuir." },

  { id:116, tema:"t12", tipo:"mc", nivel:2,
    texto:"El caso del MIP frente al del maíz híbrido muestra que el MIP requiere mayores cambios en capital…",
    opciones:["Natural","Humano","Financiero","Físico"],
    correcta:1,
    explica:"<b>Capital humano</b>: el MIP es intensivo en conocimiento, habilidades y actitudes. El maíz híbrido se adopta sin cambiar mucho lo que el agricultor sabe.",
    pista:"El MIP es casi puro conocimiento." },

  { id:117, tema:"t12", tipo:"mc", nivel:3,
    texto:"¿En cuál de estos casos se requieren más cambios en capital SOCIAL para lograr impacto?",
    opciones:["Adopción de una variedad de papa","Manejo integrado de cuencas","Uso de un fertilizante","Compra de una motoguadaña"],
    correcta:1,
    explica:"<b>Manejo integrado de cuencas</b>: exige acción colectiva, organización y acuerdos entre muchos actores. La variedad de papa es una decisión individual.",
    pista:"¿Cuál necesita que todos se pongan de acuerdo?" },

  { id:118, tema:"t12", tipo:"mc", nivel:2,
    texto:"La evaluación de impacto económico consiste en…",
    opciones:[
      "medir el rendimiento por hectárea de la nueva tecnología",
      "valorar los beneficios generados por la innovación comparados con los costos de su generación y difusión",
      "contar el número de adoptantes en un periodo",
      "estimar el precio de mercado del producto"],
    correcta:1,
    explica:"Es la <b>valoración de los beneficios</b> generados por la innovación <b>comparados con los costos</b> que representó su generación y difusión. Los beneficios pueden ser para productores, consumidores, ambos o la sociedad.",
    pista:"Es una comparación beneficio vs. costo." },

  { id:119, tema:"t12", tipo:"mc", nivel:2,
    texto:"¿Cuál NO es una razón para hacer evaluaciones de impacto de innovaciones agrícolas?",
    opciones:[
      "Documentar el retorno de las inversiones",
      "Mejorar el diseño de innovaciones",
      "Aprender sobre efectos directos e indirectos",
      "Determinar el precio de venta del producto al consumidor"],
    correcta:3,
    explica:"Las razones del curso: documentar el retorno, mejorar el diseño, mejorar la distribución de recursos de investigación y aprender sobre efectos directos e indirectos.",
    pista:"Tres son de gestión de la investigación; una es comercial." },

  { id:120, tema:"t12", tipo:"mc", nivel:3,
    texto:"El diseño «ideal» de comparación para evaluar impacto combina…",
    opciones:[
      "antes/después con el mismo grupo, más con/sin innovación en grupos comparables",
      "solo una encuesta final a los adoptantes",
      "solo la comparación con un grupo sin la innovación",
      "una revisión bibliográfica de casos similares"],
    correcta:0,
    explica:"El ideal es <b>A + B</b>: (A) los mismos grupos innovadores antes y después, con condiciones agroecológicas similares, y (B) grupos diferentes pero muy comparables con y sin la innovación.",
    pista:"Dos ejes: tiempo y presencia de la innovación." },

  { id:121, tema:"t12", tipo:"mc", nivel:2,
    texto:"La «teoría de cambio» debe incluir…",
    opciones:[
      "objetivo a largo plazo, condiciones previas, intervención definida, indicadores y mapa de cambio",
      "hipótesis, objetivos, resultados y conclusiones",
      "las 5 etapas del proceso de adopción",
      "los cuatro capitales de la familia"],
    correcta:0,
    explica:"La teoría de cambio incluye: <b>objetivo a largo plazo, condiciones previas, intervención bien definida, indicadores de cambio y mapa de cambio</b>. Distintos actores pueden tener visiones diferentes del cambio deseado.",
    pista:"Es la 'ruta' que explica cómo el proyecto produce el cambio." }
];
