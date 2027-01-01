const wger = (slug, file, author = 'Goulart') =>
  ({ type: 'wger', slug, author, source: `https://wger.de/media/exercise-video/${file}` })

const youtube = (id, title, channel) => ({ type: 'youtube', id, title, channel })

// Advice for choosing the weight: where to start, then how to adjust it
const startWith = (start, target = '12') =>
  `${start} Si llegas a ${target} y podrías seguir fácilmente, sube un poco en la próxima serie. Si no llegas a ${target} con buena forma, usa menos peso.`

const PIN = 'La máquina tiene una pila de placas con números y una clavija que se mete entre ellas, llamada pasador. Mete el pasador hasta el fondo en uno de los números más bajos.'
const DUMBBELLS = 'Empieza con las mancuernas más livianas que encuentres.'
const DUMBBELL = 'Empieza con una de las mancuernas más livianas.'

const BOTH_SIDES = 'Repite con el otro lado antes de tocar "Serie terminada".'
const COUNT = 'Cuenta despacio hasta 30 sin dejar de respirar.'

const exercise = details => ({ seconds: null, perSide: false, weight: null, ...details })

const piernas = [
  {
    main: exercise({
      name: 'Prensa de piernas',
      muscle: 'Toda la pierna',
      find: 'Busca un asiento frente a una plataforma grande y plana para los pies. Algunos gimnasios también tienen una inclinada, donde empujas hacia arriba. Usa la que se empuja hacia adelante.',
      setup: [
        'Ajusta el asiento para que tus rodillas queden dobladas más o menos en ángulo recto.',
        'Siéntate con la espalda y la cadera bien apoyadas.',
        'Pon los pies en la plataforma, separados al ancho de la cadera.',
      ],
      weight: startWith(PIN),
      steps: [
        'Empuja con todo el pie hasta que las piernas queden casi estiradas.',
        'Vuelve despacio, sin que las placas golpeen.',
      ],
      avoid: 'estirar las rodillas del todo o despegar la cadera del asiento.',
      video: wger('prensa-piernas', '371/ead7ed04-41e9-46f2-86c4-72694229ba72.mp4'),
    }),
    alt: exercise({
      name: 'Sentadilla con mancuerna',
      muscle: 'Toda la pierna',
      find: 'Busca el estante de las mancuernas: son pesas cortas que se toman con una mano. Necesitas una sola y un espacio libre para estar de pie.',
      setup: [
        'Sostén la mancuerna en vertical, pegada al pecho, con las dos manos debajo de la parte de arriba.',
        'Separa los pies un poco más que los hombros, con las puntas apenas hacia afuera.',
      ],
      weight: startWith(DUMBBELL),
      steps: [
        'Baja como si fueras a sentarte en una silla, con la espalda recta.',
        'Baja hasta donde te sientas bien, sin dolor.',
        'Empuja el suelo con todo el pie para subir.',
      ],
      avoid: 'levantar los talones o dejar que las rodillas se junten.',
      video: youtube('5HHITKuLxUs', 'Cómo hacer sentadilla goblet con mancuerna', 'Your House Fitness'),
    }),
  },
  {
    main: exercise({
      name: 'Extensión de piernas',
      muscle: 'Parte de adelante del muslo',
      find: 'Busca un asiento con un rodillo acolchado abajo, que queda por delante de los tobillos.',
      setup: [
        'Ajusta el respaldo para que tus rodillas queden justo en el borde del asiento.',
        'Ajusta el rodillo para que quede sobre los tobillos, no sobre los pies.',
        'Apoya bien la espalda y toma las manijas de los costados.',
      ],
      weight: startWith(PIN),
      steps: [
        'Sube el rodillo hasta que las piernas queden casi estiradas.',
        'Espera un segundo arriba.',
        'Baja despacio.',
      ],
      avoid: 'subir el peso de golpe o despegar la cadera del asiento.',
      video: youtube('KsebeW8gCxU', 'Extensiones de piernas en máquina', 'Vitar Club'),
    }),
    alt: exercise({
      name: 'Zancada con mancuernas',
      muscle: 'Muslos y glúteos',
      perSide: true,
      find: 'Busca el estante de las mancuernas: son pesas cortas que se toman con una mano. Necesitas dos iguales y espacio para dar un paso largo.',
      setup: [
        'Ponte de pie con una mancuerna en cada mano y los brazos a los costados.',
        'Da un paso largo hacia adelante y deja los dos pies en su lugar.',
        'Si te cuesta el equilibrio, hazlo sin pesas y con una mano en la pared.',
      ],
      weight: startWith(DUMBBELLS),
      steps: [
        'Dobla las dos rodillas y baja derecho, con la espalda recta.',
        'Sube empujando con el pie de adelante.',
        BOTH_SIDES,
      ],
      avoid: 'golpear el suelo con la rodilla de atrás.',
      video: wger('zancada', '205/93b5f6bd-bddc-4a47-9a7c-f1be45c52b1c.mp4'),
    }),
  },
  {
    main: exercise({
      name: 'Peso muerto rumano con barra ligera',
      muscle: 'Parte de atrás del muslo y glúteos',
      find: 'Busca las barras cortas que ya vienen con el peso fijo en las puntas. Suelen estar en un estante vertical. En el video usan una barra con discos grandes: no necesitas tanto peso.',
      setup: [
        'Ponte de pie con los pies separados al ancho de la cadera.',
        'Toma la barra con las manos un poco más separadas que las piernas.',
        'Dobla apenas las rodillas y mantén la espalda recta.',
      ],
      weight: startWith('Empieza con la barra más liviana.'),
      steps: [
        'Lleva la cadera hacia atrás y baja la barra pegada a las piernas.',
        'Detente cuando sientas que se estira la parte de atrás del muslo, más o menos debajo de las rodillas.',
        'Sube llevando la cadera hacia adelante.',
      ],
      avoid: 'redondear la espalda o alejar la barra de las piernas.',
      video: wger('peso-muerto-rumano', '507/d665fe2c-ffc7-4479-af26-39a579593fa2.mp4'),
    }),
    alt: exercise({
      name: 'Curl de piernas acostado',
      muscle: 'Parte de atrás del muslo',
      find: 'Busca una camilla acolchada con un rodillo en un extremo, para la parte de atrás de los tobillos.',
      setup: [
        'Ajusta el rodillo para que te quede un poco arriba de los talones.',
        'Acuéstate boca abajo con las rodillas justo fuera del borde de la camilla.',
        'Toma las manijas de adelante.',
      ],
      weight: startWith(`${PIN} Si la máquina usa discos, empieza con el más pequeño.`),
      steps: [
        'Dobla las rodillas y lleva los talones hacia los glúteos.',
        'Baja despacio hasta casi estirar las piernas.',
      ],
      avoid: 'levantar la cadera de la camilla.',
      video: wger('curl-piernas', '365/38db5fc0-9bbc-4747-bb97-aed6d9d9e999.mp4'),
    }),
  },
  {
    main: exercise({
      name: 'Máquina de abductores',
      muscle: 'Costado de la cadera y glúteos',
      find: 'Busca un asiento con dos almohadillas que quedan por fuera de las rodillas. Hay otra muy parecida con las almohadillas por dentro: esa es la de aductores y trabaja otro músculo.',
      setup: [
        'Siéntate con la espalda apoyada y los pies en los apoyos.',
        'Junta las piernas, con las almohadillas por fuera de las rodillas.',
      ],
      weight: startWith(PIN),
      steps: [
        'Abre las piernas empujando las almohadillas hacia afuera.',
        'Espera un segundo.',
        'Cierra despacio, sin que las placas golpeen.',
      ],
      avoid: 'abrir de golpe o balancear el cuerpo para ayudarte.',
      video: wger('abductores', '1748/a98aa4e6-59be-44f0-83a6-f389e7395d8a.mp4'),
    }),
    alt: exercise({
      name: 'Elevación lateral de pierna en el suelo',
      muscle: 'Costado de la cadera y glúteos',
      perSide: true,
      find: 'No necesitas máquina. Busca una colchoneta y un espacio libre en el suelo.',
      setup: [
        'Acuéstate de lado y apoya el antebrazo de abajo.',
        'Dobla la pierna de abajo para tener más equilibrio.',
        'Estira la pierna de arriba, con la punta del pie hacia adelante.',
      ],
      steps: [
        'Sube la pierna estirada hasta donde puedas sin girar la cadera.',
        'Baja despacio.',
        BOTH_SIDES,
      ],
      avoid: 'inclinar el cuerpo hacia atrás para subir más.',
      video: youtube('Crj27awElqw', 'Abducción lateral de cadera', 'Scottish Rite for Children en español'),
    }),
  },
  {
    main: exercise({
      name: 'Elevación de talones de pie',
      muscle: 'Pantorrillas',
      find: 'No necesitas máquina. Busca un escalón firme con una baranda o una pared cerca para sostenerte.',
      setup: [
        'Sube al escalón y apoya solo la mitad de adelante de los pies.',
        'Sostente de la baranda o de la pared.',
        'Deja los talones en el aire.',
      ],
      steps: [
        'Sube los talones lo más alto que puedas.',
        'Espera un segundo arriba.',
        'Baja despacio hasta que los talones queden un poco más abajo que el escalón.',
      ],
      avoid: 'rebotar o bajar de golpe.',
      video: wger('talones-pie', '622/1eb8afcb-4c81-49d1-87be-bccec261473e.mp4'),
    }),
    alt: exercise({
      name: 'Elevación de talones sentado',
      muscle: 'Pantorrillas',
      find: 'Busca un asiento bajo con una almohadilla que va encima de los muslos y una barra para apoyar la punta de los pies.',
      setup: [
        'Con el seguro puesto, coloca un disco pequeño en el soporte de la máquina. Si tiene dos soportes, pon uno igual en cada lado.',
        'Siéntate y apoya la mitad de adelante de los pies en la barra.',
        'Ajusta la almohadilla para que quede firme sobre los muslos, cerca de las rodillas.',
        'Sube un poco los talones y suelta el seguro con la palanca.',
      ],
      weight: startWith('Empieza con el disco más pequeño. Cambia los discos siempre con el seguro puesto.'),
      steps: [
        'Sube los talones lo más alto que puedas.',
        'Baja despacio hasta sentir que se estira la pantorrilla.',
        'Al terminar, vuelve a poner el seguro antes de sacar las piernas.',
      ],
      avoid: 'rebotar abajo.',
      video: wger('talones-sentado', '590/aced4d22-1d08-49a0-90e8-09b2c07b7f00.mp4'),
    }),
  },
]

const torso = [
  {
    main: exercise({
      name: 'Press de pecho con mancuernas',
      muscle: 'Pecho',
      find: 'Busca un banco plano cerca del estante de las mancuernas, que son pesas cortas que se toman con una mano. Necesitas dos iguales.',
      setup: [
        'Siéntate en el banco con una mancuerna sobre cada muslo.',
        'Acuéstate despacio, con los pies firmes en el suelo.',
        'Lleva las mancuernas a los costados del pecho, con los codos doblados.',
      ],
      weight: startWith(DUMBBELLS),
      steps: [
        'Empuja las mancuernas hacia arriba hasta que los brazos queden casi estirados.',
        'Baja despacio hasta que queden a la altura del pecho.',
        'Al terminar, apoya las mancuernas en los muslos y siéntate.',
      ],
      avoid: 'dejar caer los brazos hacia los lados o arquear mucho la espalda.',
      video: wger('pecho-mancuernas', '75/80b9ff28-2c65-4c3d-8dfd-ed573ed60d2c.MP4'),
    }),
    alt: exercise({
      name: 'Press de pecho en máquina',
      muscle: 'Pecho',
      find: 'Busca un asiento con respaldo y dos manijas a la altura del pecho, que se empujan hacia adelante.',
      setup: [
        'Ajusta el asiento para que las manijas queden a la mitad del pecho.',
        'Apoya bien la espalda y los pies.',
      ],
      weight: startWith(PIN),
      steps: [
        'Empuja las manijas hacia adelante hasta que los brazos queden casi estirados.',
        'Vuelve despacio, sin que las placas golpeen.',
      ],
      avoid: 'subir los hombros hacia las orejas o despegar la espalda.',
      video: youtube('d-gwsl5BlMQ', 'Press de pecho en máquina', 'Vitar Club'),
    }),
  },
  {
    main: exercise({
      name: 'Remo sentado en polea',
      muscle: 'Espalda',
      find: 'Busca un asiento largo y bajo, con apoyos para los pies y un cable al frente con una manija.',
      setup: [
        'Siéntate con los pies en los apoyos y las rodillas un poco dobladas.',
        'Toma la manija con las dos manos y pon la espalda recta.',
      ],
      weight: startWith(PIN),
      steps: [
        'Lleva la manija hacia el ombligo, con los codos cerca del cuerpo.',
        'Junta los omóplatos, los huesos planos de la espalda, durante un segundo.',
        'Estira los brazos despacio.',
      ],
      avoid: 'balancear el cuerpo hacia atrás para jalar.',
      video: wger('remo-polea', '1117/164a6d0d-dacf-44f3-81f1-8e74a35b0300.mp4'),
    }),
    alt: exercise({
      name: 'Remo con mancuerna a una mano',
      muscle: 'Espalda',
      perSide: true,
      find: 'Busca el estante de las mancuernas, que son pesas cortas que se toman con una mano, y un banco o apoyo firme cerca. Necesitas una sola.',
      setup: [
        'Apoya una mano en el banco o en un apoyo firme.',
        'Inclina el cuerpo hacia adelante con la espalda recta y las rodillas un poco dobladas.',
        'Toma la mancuerna con la otra mano y deja el brazo estirado hacia abajo.',
      ],
      weight: startWith(DUMBBELL),
      steps: [
        'Lleva la mancuerna hacia la cadera, con el codo cerca del cuerpo.',
        'Baja despacio hasta estirar el brazo.',
        BOTH_SIDES,
      ],
      avoid: 'girar el cuerpo o redondear la espalda.',
      video: wger('remo-mancuerna', '81/e77555c7-8165-44c9-904d-2007471d8232.mp4'),
    }),
  },
  {
    main: exercise({
      name: 'Press de hombros con mancuernas',
      muscle: 'Hombros',
      find: 'Busca un banco con el respaldo casi vertical, cerca del estante de las mancuernas. Son pesas cortas que se toman con una mano. Necesitas dos iguales.',
      setup: [
        'Siéntate con la espalda apoyada y los pies firmes en el suelo.',
        'Sube una mancuerna a cada lado, a la altura de los hombros, con las palmas hacia adelante.',
      ],
      weight: startWith(DUMBBELLS),
      steps: [
        'Empuja hacia arriba hasta que los brazos queden casi estirados.',
        'Baja despacio hasta la altura de las orejas.',
      ],
      avoid: 'arquear la espalda para subir el peso.',
      video: wger('hombros-mancuernas', '567/73530bff-ee9d-4334-b62a-c91ba8357f0e.mp4'),
    }),
    alt: exercise({
      name: 'Press de hombros en máquina',
      muscle: 'Hombros',
      find: 'Busca un asiento con respaldo y dos manijas a la altura de los hombros, que se empujan hacia arriba.',
      setup: [
        'Ajusta el asiento para que las manijas queden a la altura de los hombros.',
        'Apoya bien la espalda y toma las manijas.',
      ],
      weight: startWith(PIN),
      steps: [
        'Empuja hacia arriba hasta que los brazos queden casi estirados.',
        'Baja despacio, sin que las placas golpeen.',
      ],
      avoid: 'subir los hombros hacia las orejas o despegar la espalda.',
      video: wger('hombros-maquina', '543/73d2d156-0e3d-4a2b-8849-a3365863e83a.mp4'),
    }),
  },
  {
    main: exercise({
      name: 'Curl de bíceps con mancuernas',
      muscle: 'Parte de adelante del brazo',
      find: 'Busca el estante de las mancuernas: son pesas cortas que se toman con una mano. Necesitas dos iguales.',
      setup: [
        'Ponte de pie con una mancuerna en cada mano y las palmas hacia adelante.',
        'Pega los codos al cuerpo.',
      ],
      weight: startWith(DUMBBELLS),
      steps: [
        'Dobla los codos y sube las dos mancuernas hacia los hombros.',
        'Baja despacio hasta casi estirar los brazos.',
      ],
      avoid: 'balancear el cuerpo o mover los codos hacia adelante.',
      video: wger('biceps-mancuernas', '92/4b2bd6aa-6104-48c1-a7db-4a333dc2aff0.mp4'),
    }),
    alt: exercise({
      name: 'Curl de bíceps en polea',
      muscle: 'Parte de adelante del brazo',
      find: 'Busca una torre con un cable que sale de una rueda, que es la polea. Necesitas una barra corta enganchada al cable.',
      setup: [
        'Baja la polea hasta la posición más baja.',
        'Ponte de pie frente a la torre y toma la barra con las palmas hacia arriba.',
        'Pega los codos al cuerpo.',
      ],
      weight: startWith(PIN),
      steps: [
        'Dobla los codos y sube la barra hacia el pecho.',
        'Baja despacio hasta casi estirar los brazos.',
      ],
      avoid: 'inclinarte hacia atrás para subir el peso.',
      video: wger('biceps-polea', '95/8294680f-3e56-4947-af14-9d66645dd8e2.MP4'),
    }),
  },
  {
    main: exercise({
      name: 'Extensión de tríceps en polea',
      muscle: 'Parte de atrás del brazo',
      find: 'Busca una torre con un cable que sale de una rueda, que es la polea. Necesitas una cuerda enganchada al cable. También sirve una barra corta.',
      setup: [
        'Sube la polea hasta que quede más alta que tu cabeza.',
        'Ponte de pie frente a la torre y toma la cuerda con las dos manos.',
        'Pega los codos al cuerpo.',
      ],
      weight: startWith(PIN),
      steps: [
        'Empuja hacia abajo hasta estirar los brazos.',
        'Sube despacio hasta que las manos queden a la altura del pecho.',
      ],
      avoid: 'separar los codos del cuerpo.',
      video: wger('triceps-polea', '1900/007caf9d-6be0-4e9e-8b72-577a666d23e5.MP4'),
    }),
    alt: exercise({
      name: 'Extensión de tríceps con mancuerna',
      muscle: 'Parte de atrás del brazo',
      find: 'Busca un banco con respaldo, cerca del estante de las mancuernas. Son pesas cortas que se toman con una mano. Necesitas una sola.',
      setup: [
        'Siéntate con la espalda apoyada.',
        'Toma la mancuerna en vertical con las dos manos, por debajo de la parte de arriba.',
        'Súbela por encima de la cabeza con los brazos casi estirados.',
      ],
      weight: startWith(DUMBBELL),
      steps: [
        'Dobla los codos y baja la mancuerna despacio por detrás de la cabeza.',
        'Estira los brazos para subir.',
      ],
      avoid: 'abrir mucho los codos o golpearte la cabeza por bajar rápido.',
      video: wger('triceps-mancuerna', '211/12fa59a1-5578-4b5c-bb23-f71bc98afa09.MP4'),
    }),
  },
]

const MAT = 'No necesitas máquina. Busca una colchoneta y un espacio libre en el suelo.'

const core = [
  {
    main: exercise({
      name: 'Plancha',
      muscle: 'Abdomen',
      seconds: 30,
      find: MAT,
      setup: [
        'Ponte boca abajo y apoya los antebrazos, con los codos debajo de los hombros.',
        'Estira las piernas y apoya la punta de los pies.',
      ],
      steps: [
        'Levanta el cuerpo hasta formar una línea recta de la cabeza a los talones.',
        'Aprieta el abdomen y los glúteos.',
        COUNT,
      ],
      avoid: 'dejar caer la cadera o levantarla demasiado.',
      video: youtube('hAqEhJb9oDs', 'Plancha abdominal técnica correcta', 'Coach Bruno Reyes'),
    }),
    alt: exercise({
      name: 'Plancha con rodillas apoyadas',
      muscle: 'Abdomen',
      seconds: 30,
      find: MAT,
      setup: [
        'Ponte boca abajo y apoya los antebrazos, con los codos debajo de los hombros.',
        'Apoya las rodillas en la colchoneta y levanta los pies.',
      ],
      steps: [
        'Levanta la cadera hasta formar una línea recta de la cabeza a las rodillas.',
        'Aprieta el abdomen.',
        COUNT,
      ],
      avoid: 'dejar caer la cadera.',
      video: youtube('Po0yoKpRjNM', 'Plancha con apoyo de rodillas', 'Proet Ejercicio Terapéutico'),
    }),
  },
  {
    main: exercise({
      name: 'Bicho muerto',
      muscle: 'Abdomen profundo',
      perSide: true,
      find: MAT,
      setup: [
        'Acuéstate boca arriba con los brazos estirados hacia el techo.',
        'Levanta las piernas con las rodillas dobladas en ángulo recto.',
        'Pega la parte baja de la espalda al suelo.',
      ],
      steps: [
        'Baja despacio un brazo hacia atrás y estira la pierna contraria, sin tocar el suelo.',
        'Vuelve al centro y cambia de lado.',
        'Sigue alternando hasta hacer 12 con cada lado.',
      ],
      avoid: 'despegar la parte baja de la espalda. Si se despega, baja menos la pierna.',
      video: youtube('XkTtXA3-IqU', 'Dead bug o bicho muerto', 'Proet Ejercicio Terapéutico'),
    }),
    alt: exercise({
      name: 'Bicho muerto solo con piernas',
      muscle: 'Abdomen profundo',
      perSide: true,
      find: MAT,
      setup: [
        'Acuéstate boca arriba con los brazos estirados hacia el techo.',
        'Levanta las piernas con las rodillas dobladas en ángulo recto.',
        'Pega la parte baja de la espalda al suelo.',
      ],
      steps: [
        'Baja despacio un pie hacia el suelo, con la rodilla doblada y los brazos quietos.',
        'Vuelve al centro y cambia de pierna.',
        'Sigue alternando hasta hacer 12 con cada pierna.',
      ],
      avoid: 'despegar la parte baja de la espalda.',
      video: youtube('AlHIt98fAeM', 'Dead-bug solo piernas', 'Entrenamiento Online'),
    }),
  },
  {
    main: exercise({
      name: 'Press Pallof en polea',
      muscle: 'Abdomen y costados',
      perSide: true,
      find: 'Busca una torre con un cable que sale de una rueda, que es la polea. Necesitas una manija enganchada al cable.',
      setup: [
        'Pon la polea a la altura del pecho.',
        'Ponte de costado a la torre y toma la manija con las dos manos, pegada al pecho.',
        'Da un paso para alejarte hasta que el cable quede tenso. Separa los pies y dobla un poco las rodillas.',
      ],
      weight: startWith(PIN),
      steps: [
        'Estira los brazos hacia adelante sin dejar que el cable te gire.',
        'Espera un segundo y vuelve al pecho despacio.',
        BOTH_SIDES,
      ],
      avoid: 'girar el cuerpo hacia la torre.',
      video: youtube('o_CxFP4FJhA', 'Press Pallof en polea', 'Instituto de Entrenamiento Personal'),
    }),
    alt: exercise({
      name: 'Perro de caza',
      muscle: 'Abdomen y espalda baja',
      perSide: true,
      find: MAT,
      setup: [
        'Apoya las manos y las rodillas en la colchoneta.',
        'Pon las manos debajo de los hombros y las rodillas debajo de la cadera.',
      ],
      steps: [
        'Estira un brazo hacia adelante y la pierna contraria hacia atrás.',
        'Espera un segundo, vuelve y cambia de lado.',
        'Sigue alternando hasta hacer 12 con cada lado.',
      ],
      avoid: 'girar la cadera o hundir la espalda.',
      video: youtube('YHehHSKJyHg', 'Bird dog o perro pájaro explicado en español', 'Supera tu dolor de espalda'),
    }),
  },
  {
    main: exercise({
      name: 'Plancha lateral con rodillas apoyadas',
      muscle: 'Costados del abdomen',
      seconds: 30,
      perSide: true,
      find: MAT,
      setup: [
        'Acuéstate de lado con las rodillas dobladas, una sobre la otra.',
        'Apoya el antebrazo con el codo justo debajo del hombro.',
      ],
      steps: [
        'Levanta la cadera hasta formar una línea recta de la cabeza a las rodillas.',
        COUNT,
        BOTH_SIDES,
      ],
      avoid: 'dejar caer la cadera o hundir el hombro.',
      video: youtube('T5XO-I_BVYM', 'Plancha lateral con apoyo rodillas', 'Proet Ejercicio Terapéutico'),
    }),
    alt: exercise({
      name: 'De pie con una mancuerna',
      muscle: 'Costados del abdomen',
      seconds: 30,
      perSide: true,
      find: 'Busca el estante de las mancuernas: son pesas cortas que se toman con una mano. Necesitas una sola.',
      setup: [
        'Ponte de pie con los pies separados al ancho de la cadera.',
        'Sostén la mancuerna con una mano, con el brazo estirado al costado.',
      ],
      weight: startWith(DUMBBELL, '30 segundos'),
      steps: [
        'Mantén el cuerpo bien derecho, sin inclinarte hacia la mancuerna.',
        COUNT,
        BOTH_SIDES,
      ],
      avoid: 'inclinarte hacia un lado o subir un hombro.',
      video: youtube('__P6Hn_FjqY', 'Dumbbell Suitcase Hold', 'Art Of Kinetics'),
    }),
  },
  {
    main: exercise({
      name: 'Puente de glúteos',
      muscle: 'Glúteos y espalda baja',
      find: MAT,
      setup: [
        'Acuéstate boca arriba con las rodillas dobladas.',
        'Apoya los pies al ancho de la cadera y los brazos a los costados.',
      ],
      steps: [
        'Aprieta los glúteos y sube la cadera hasta formar una línea recta de los hombros a las rodillas.',
        'Espera un segundo arriba.',
        'Baja despacio.',
      ],
      avoid: 'arquear la espalda para subir más.',
      video: youtube('NUFvi-gPojg', 'Puente de glúteos', 'Fisioterapia Osfivel'),
    }),
    alt: exercise({
      name: 'Puente de glúteos corto',
      muscle: 'Glúteos y espalda baja',
      find: MAT,
      setup: [
        'Acuéstate boca arriba con las rodillas dobladas.',
        'Apoya los pies al ancho de la cadera y los brazos a los costados.',
      ],
      steps: [
        'Aprieta los glúteos y sube la cadera solo hasta la mitad. En el video suben más: tú quédate más abajo.',
        'Espera un segundo.',
        'Baja despacio.',
      ],
      avoid: 'empujar con la espalda en lugar de los glúteos.',
      video: youtube('VveNLI1KIcQ', 'Fisioterapia en casa: el puente', 'FREMAP'),
    }),
  },
]

export const AREAS = [
  { id: 'piernas', name: 'Piernas', muscles: 'Muslos, glúteos y pantorrillas', exercises: piernas },
  { id: 'torso', name: 'Torso', muscles: 'Pecho, espalda, hombros y brazos', exercises: torso },
  { id: 'core', name: 'Core', muscles: 'Abdomen, costados y espalda baja', exercises: core },
]

export const getArea = id => AREAS.find(area => area.id === id)

export function getExercise({ area, index, swapped }) {
  const { main, alt } = getArea(area).exercises[index]
  return swapped[index] ? alt : main
}
