// Datos reales del club, generados con scripts/generate-seed.py desde los CSV
// de reseñas. Se usan en modo lectura cuando no hay Supabase conectado.
export const seedData = {
  "books": [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "title": "Yo que nunca supe de los hombres",
      "author": "Jacqueline Harpman",
      "status": "read",
      "month": "2026-10",
      "proposed_by": "Carmen Soto",
      "cover_url": "/covers/yo-que-nunca-supe-de-los-hombres.jpg"
    },
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "title": "Dorayaki",
      "author": "Durian Sukegawa",
      "status": "read",
      "month": "2026-11",
      "proposed_by": "Laura París",
      "cover_url": "/covers/dorayaki.jpg"
    },
    {
      "id": "33333333-3333-4333-8333-333333333333",
      "title": "Starside",
      "author": "Alex Aster",
      "status": "selected",
      "month": "2026-12",
      "proposed_by": "Carmen Saltares",
      "cover_url": "/covers/starside.jpg"
    }
  ],
  "events": [
    {
      "id": "44444444-4444-4444-8444-444444444444",
      "event_date": "2026-10-05",
      "title": "Primera lectura del club",
      "description": "«Yo que nunca supe de los hombres» de Jacqueline Harpman, propuesta ganadora de Carmen Soto."
    }
  ],
  "drawHistory": [
    {
      "month": "2026-10",
      "book_id": "11111111-1111-4111-8111-111111111111",
      "title": "Yo que nunca supe de los hombres",
      "author": "Jacqueline Harpman",
      "proposed_by": "Carmen Soto",
      "cover_url": "/covers/yo-que-nunca-supe-de-los-hombres.jpg"
    },
    {
      "month": "2026-11",
      "book_id": "22222222-2222-4222-8222-222222222222",
      "title": "Dorayaki",
      "author": "Durian Sukegawa",
      "proposed_by": "Laura París",
      "cover_url": "/covers/dorayaki.jpg"
    },
    {
      "month": "2026-12",
      "book_id": "33333333-3333-4333-8333-333333333333",
      "title": "Starside",
      "author": "Alex Aster",
      "proposed_by": "Carmen Saltares",
      "cover_url": "/covers/starside.jpg"
    }
  ],
  "files": [
    {
      "id": "55555555-5555-4555-8555-555555555550",
      "book_id": "11111111-1111-4111-8111-111111111111",
      "file_name": "Yo que nunca supe de los hombres - Jacqueline Harpman.epub",
      "format": "EPUB",
      "language": "Español",
      "storage_path": "libros/yo-que-nunca-supe-de-los-hombres-es.epub",
      "size_bytes": 316304
    },
    {
      "id": "55555555-5555-4555-8555-555555555551",
      "book_id": "22222222-2222-4222-8222-222222222222",
      "file_name": "Dorayaki - Durian Sukegawa.epub",
      "format": "EPUB",
      "language": "Español",
      "storage_path": "libros/dorayaki-es.epub",
      "size_bytes": 282748
    },
    {
      "id": "55555555-5555-4555-8555-555555555552",
      "book_id": "33333333-3333-4333-8333-333333333333",
      "file_name": "Starside - Alex Aster.epub",
      "format": "EPUB",
      "language": "Español",
      "storage_path": "libros/starside-es.epub",
      "size_bytes": 701871
    },
    {
      "id": "55555555-5555-4555-8555-555555555553",
      "book_id": "33333333-3333-4333-8333-333333333333",
      "file_name": "Starside - Alex Aster (EN).epub",
      "format": "EPUB",
      "language": "Inglés",
      "storage_path": "libros/starside-en.epub",
      "size_bytes": 3994507
    }
  ],
  "reviews": [
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Marina",
      "start_date": "2026-10-10",
      "end_date": "2026-10-11",
      "rating": 3.0,
      "body": "Tensión y sufrimiento continuo. Te hace reflexionar sobre la gran cantidad de gente que ha vivido sentimientos y situaciones similares a los personajes de este libro.\nAprecias más el contacto humano y las caricias tras conocer a la protagonista, no dar por sentadas meras cosas cotidianas que pueden ser un mundo nuevo y esperanza para otra.",
      "quote": "Ahí me di cuenta de que nunca pensaba en el pasado, vivía en un presente perpetuo, estaba olvidando mi historia.",
      "created_at": "2026-10-11T21:06:00+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Mercedes",
      "start_date": "2026-10-07",
      "end_date": "2026-10-09",
      "rating": 2.0,
      "body": "Medio libro esperando que pasara algo",
      "quote": "Una mujer se apaña sola, pero se queda sola",
      "created_at": "2026-10-11T21:24:22+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Carmela ",
      "start_date": "2026-10-04",
      "end_date": "2026-10-06",
      "rating": 3.0,
      "body": "Me ha parecido que te mantiene con hilo intrigante , pero es verdad que al ser tan breve te deja con lazos sueltos . Aún así me ha parecido entretenido y fácil de leer ",
      "quote": "Más que frase o cita sería el sentimiento que tiene la protagonista cuando se mueren todas sus compañeras y realmente es libre de hacer lo que le apetezca ",
      "created_at": "2026-10-12T01:47:43+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Solecito",
      "start_date": "2026-10-07",
      "end_date": "2026-10-13",
      "rating": 5.0,
      "body": "Es que mancantao, ya dua lipa lo dijo muy bien",
      "quote": "Mi único placer era el placer escaso de la curiosidad satisfecha ",
      "created_at": "2026-10-13T21:48:25+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Patri",
      "start_date": "2026-10-10",
      "end_date": "2026-10-16",
      "rating": 3.0,
      "body": "Me atrapó, pero esperaba alguna respuesta ",
      "quote": "",
      "created_at": "2026-10-16T19:20:08+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Ana G",
      "start_date": "2026-10-08",
      "end_date": "2026-10-11",
      "rating": 2.0,
      "body": "La segunda mitad del libro se me hizo pesada. Esperaba que la situación de la protagonista evolucionara, pero la historia acaba convirtiéndose en una prolongación de su sufrimiento, sin ofrecer una salida ni un desenlace que aporte sentido o invite a la reflexión.",
      "quote": "N/a",
      "created_at": "2026-10-17T21:52:00+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Andrea ",
      "start_date": "2026-10-12",
      "end_date": "2026-10-19",
      "rating": 4.5,
      "body": "El libro me ha encantado y me ha enganchado mucho, aunque ha sido duro de leer, ya que transmite la soledad, la desesperación y la angustia que viven las protagonistas. Además, me ha hecho reflexionar sobre cómo damos por hechas muchas cosas cotidianas y pequeñas libertades sin valorar su importancia. También me ha parecido muy interesante cómo aborda la identidad y la memoria, mostrando cómo el aislamiento puede hacer que las personas pierdan sus referencias sobre el pasado, el mundo exterior e incluso sobre sí mismas. Me ha impactado especialmente cómo la protagonista afronta su realidad desde la ignorancia, sin conocer otra forma de vida con la que compararla, y cómo, incluso en las situaciones más extremas, las personas siguen buscando compañía, cariño y respuestas.",
      "quote": "¿Qué importa si me he quedado muda en un mundo en donde no tengo con quien hablar?/ La alternancia de días y noches solo es un fenómeno físico, el tiempo es cosas de seres humanos.",
      "created_at": "2026-10-19T12:41:41+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Carmen",
      "start_date": "2026-10-13",
      "end_date": "2026-10-18",
      "rating": 3.5,
      "body": "Pienso que el libro parte de una idea muy buena y me ha gustado el hecho de que, aunque todo es un mega drama y todas son unas desgraciadas, no lo he estado leyendo con el corazón en un puño. La escritura no se hace pesada y me ha tenido intrigada todo el tiempo. \n\nPoniéndole un punto negativo al libro diría que me ha dejado con ganas de saber mas de las relaciones entre todas las mujeres, a medida que iba leyendo pensaba que en algún momento se abriría un arco sobre esto, pero no. Esto es más una opinión personal, ya que también comprendo que viendo la narrativa del libro la escritora no quería representar eso, sino mas bien la soledad en un mundo que no conoces, por mucho que vas descubriendo, si no tienes con quien compartirlo dejas de tener ambiciones.\n\nAlgo con lo que me quedaré pa siempre que me ha transmitido el libro es sobre la importancia de saber en la hora que vives y me ha sabido muy curiosa la idea que tuvo la protagonista de contar los latidos de su corazón para, por ejemplo, contar que ha pasado una hora.",
      "quote": "(página 141) Creo que me lo planteaba porque estaba acostumbrada a repasar todos los aspectos de una cuestión y nunca había conocido más diversión que la de reflexionar.",
      "created_at": "2026-10-19T18:22:22+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Blanca",
      "start_date": "2026-10-05",
      "end_date": "2026-10-22",
      "rating": 3.0,
      "body": "A pesar de ser un libro con una trama muy lenta y con pocos espacios de acción, la narrativa de la protagonista le da ese toque de intriga que hace la lectura amena. En cuanto a la trama, ma ha parecido que el personaje principal está muy bien desarrollado durante los hechos y la no actividad como miembro de una sociedad desde que es pequeña se ve muy bien reflejada en toda la obra, siendo un personaje bastante útil durante las aventuras de este grupo de mujeres.",
      "quote": "“…pero sigo sin existir, porque nadie las lee” al final del libro hablando del propio libro",
      "created_at": "2026-10-22T20:43:06+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Gerardo",
      "start_date": "2026-10-01",
      "end_date": "2026-10-23",
      "rating": 3.5,
      "body": "No es Roma pero me ha gustado",
      "quote": "",
      "created_at": "2026-10-22T23:09:16+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Patri ben",
      "start_date": "2026-11-13",
      "end_date": "2026-11-23",
      "rating": 3.75,
      "body": "Esta guay porque te hace pensar tiene una parte introspectiva pero también a veces es un poco monótono y repetitivo, en algunos fragmentos da sensación de claustrofobia ",
      "quote": "Que desorden puede sembrar aquel que no posee nada",
      "created_at": "2026-10-24T00:32:37+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Laura",
      "start_date": "2026-10-19",
      "end_date": "2026-10-24",
      "rating": 2.0,
      "body": "Ha sido interesante pero monótono, no había interacción ni cambios en la historia, entiendo que es lo que quiere transmitir la escritora pero pensaba que iba a desarrollarse de otra forma.",
      "quote": "",
      "created_at": "2026-10-24T13:21:56+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Cristian",
      "start_date": "2026-10-05",
      "end_date": "2026-10-17",
      "rating": 2.5,
      "body": "Me sorprende lo bien que está escrito y lo soso que es. Le falta algo, es como que me he pasado todo el libro esperando que pasara algo pero no ha pasao nah. No sé , muchas dudas y poca chicha",
      "quote": "ionknow",
      "created_at": "2026-10-25T20:28:09+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Cristina Jiménez ",
      "start_date": "2026-09-16",
      "end_date": "2026-10-20",
      "rating": 7.0,
      "body": "Me ha gustado mucho pero el final me desilusionó un poco. Estuve toda la lectura esperando un final totalmente diferente. La forma de escribir es muy sencilla y por lo tanto puedes imaginarlo todo a la perfección pero creo que la narración y la historia se volvía un poco monótona. ",
      "quote": "Soy la única que puede decir que el tiempo existe, pero me ha pasado por encima sin que me dé cuenta",
      "created_at": "2026-10-25T20:34:31+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Ángela",
      "start_date": "2026-10-21",
      "end_date": "2026-10-25",
      "rating": 3.0,
      "body": "Un libro muy fácil de seguir, de un imaginario abismal. Posiblemente de esas historias ilógicas que rondarán mi aburrimiento en busca de respuestas durante muchos años. Busca en ti mismo lo que quieras responder, esto aplica tanto a la persona lectora como a la propia historia. ",
      "quote": "\"Nada era lo bastante importante como para alzar la vista, así que caminaban encorvadas. [...] descubrían que sobrevivir solo es postergar el momento de morir.\"",
      "created_at": "2026-10-25T21:22:44+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Calvo",
      "start_date": "2026-10-16",
      "end_date": "2026-10-21",
      "rating": 1.0,
      "body": "Prefiero cruzarme a las 3 de la mañana con 20 moros que estén armados hasta las trancas y que me hagan inmolarme en cualquier edificio público antes que volver a leer este libro",
      "quote": "El punto final del libro, el mejor momento sin duda ",
      "created_at": "2026-10-25T22:13:02+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Lusi",
      "start_date": "2026-10-05",
      "end_date": "2026-10-25",
      "rating": 3.55,
      "body": "Pues hija, qué decirte… me ha gustado en general, sobre todo porque plantea MUCHAS preguntas a la vez que te sumerge en una historia apocalíptica pero que no se define como tal. Gran parte del libro lo he escuchado en audiolibro, por lo que he vivido mucho la historia desde la voz de la protagonista en sí.\nAunque el final me haya enfadado al inicio, luego he ido pensando en que el arte, en general y la literatura en particular, es de las pocas cosas capaces de generarnos nuevas preguntas y este libro él lo cumple con creces.\nOtra de las cosas que me sale de momento (seguro que después muchas más) es que no he pensado mucho en si la protagonista me caía bien o mal, si no que la entendía todo el rato, bastante guay eso de la escritora.\nY bueno, lo demás lo dejo pa nuestra charlita, quizás en la bodeguita? ",
      "quote": "La idea que más me ha gustado en general del libro ha sido qué es el ser humano y lo que entendemos que es. Por ejemplo destacó “ La humanidad no se descubre necesariamente mediante la razón, sino también a través de la capacidad de sentir.” o la de compensa vivir si no tenemos un propósito? ",
      "created_at": "2026-10-25T22:32:33+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Miguelito",
      "start_date": "2026-10-12",
      "end_date": "2026-10-26",
      "rating": 3.0,
      "body": "Interesante aunque lento de leer, y con un final esperado pero esperaba un poco mas de resolución.",
      "quote": "El tiempo solo se adquiere teniendo en cuenta a otras persona",
      "created_at": "2026-10-26T09:42:53+01:00"
    },
    {
      "book_id": "11111111-1111-4111-8111-111111111111",
      "book_title": "Yo que nunca supe de los hombres",
      "member_name": "Clau",
      "start_date": "2026-10-06",
      "end_date": "2026-10-25",
      "rating": 3.5,
      "body": "Me ha gustado bastante, me ha mantenido súper atenta todo el tiempo y eso mola. Eso sí, deja tantas preguntas sin respuesta que terminé el libro algo frustrada. \nHa estado guay ver el mundo a través de los ojos de la protagonista, como solo tiene de referencia a las mujeres con las que ha vivido encerrada es curioso verla reflexionar acerca de lo que significa existir y entender su necesidad de construir una identidad propia. \nDe la segunda parte, ya fuera de la garita, ha sido desesperante ver cómo pasaban los años y nada de nada, saber que se iba a quedar sola hasta el final, pero, aún así, como está bien contado, lo he disfrutado. \nMe hubiera gustado ver el desarrollo de otros personajes o que al menos fuera de la celda establecieran los vínculos que antes no les dejaban, aunque quizás esto se salga de lo que quiere transmitir la autora. \nBueno que en general sí que me ha gustado y lo recomendaría ",
      "quote": "Mmmmmm difícil porque no he subrayado nada, la mitad sí que lo he leído pero la otra mitad ha sido audiolibro en el coche con la lutxi. He buscado ahora palabras clave y anoto esto: Como si hablar solo sirviera para que pasaran cosas. Hablar es existir. Mira: lo saben tan bien que hablan durante horas sin decir nada. / Antes solo había una cosa: la repetición de gestos similares y el tiempo que parecía inmóvil, aunque me diera cuenta confusamente de que pasaba porque estaba creciendo. Mi memoria empieza con la ira. / Quizá las personas que están solas no tienen tiempo. El tiempo solo se adquiere mirándolo pasar por los demás.",
      "created_at": "2026-11-01T09:51:27+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Marina",
      "start_date": "2026-10-30",
      "end_date": "2026-11-06",
      "rating": 3.75,
      "body": "Un libro muy cortito, pero lleno de ternura. Transmite una calma muy especial a través de los pequeños gestos y palabras de Toku, y es precioso ver cómo evoluciona su relación con Sentaro y Wakana. Me ha parecido muy interesante cómo el autor transmite el valor y la importancia que tiene cada persona en este mundo, invitándonos a reflexionar sobre las pequeñas cosas y las conexiones humanas. Como pequeño pero, en ocasiones se me ha hecho algo extraña la narración por la traducción.",
      "quote": "Comencé a entender que nacimos con el propósito de ver y escuchar. Eso es todo lo que el mundo nos pide: que estemos atentos.",
      "created_at": "2026-11-06T13:59:45+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Lusilu ",
      "start_date": "2026-10-29",
      "end_date": "2026-11-10",
      "rating": 4.0,
      "body": "Es un libro tiernito, amable de leer y bonito. La traducción no es la mejor, pero aún así deja muchos aprendizajes poquito a poco. Me ha gustado porque es el ejemplo de que no debe ser una gran historia para que clame la atención y nos enganche. ",
      "quote": "Comencé a entender que nacimos con el propósito de ver y escuchar. Eso es todo lo que el mundo nos pide: que estemos atentos. ",
      "created_at": "2026-11-11T00:37:28+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Mercedes",
      "start_date": "2026-11-01",
      "end_date": "2026-11-03",
      "rating": 3.0,
      "body": "Pausado, relajante aunque a veces me perdia en la traducción ",
      "quote": "Apreciar los pequeños detalles",
      "created_at": "2026-11-11T10:00:43+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Ana G",
      "start_date": "2026-11-03",
      "end_date": "2026-11-12",
      "rating": 4.5,
      "body": "Es un libro muy reconfortante. Es de esas historias que te hacen imaginar todo con facilidad, desde el olor de los pasteles y los árboles en calma hasta la paz de Tokue. Me transmitió tranquilidad, y me gustó la reflexión sobre cómo no todos estamos destinados a ser útiles en la vida, sino simplemente a observar, escuchar y acompañar la existencia de lo que tenemos alrededor.",
      "quote": "n/a",
      "created_at": "2026-11-12T13:29:00+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Patttttri",
      "start_date": "2026-11-08",
      "end_date": "2026-11-13",
      "rating": 3.5,
      "body": "Para leérselo con un tecito y una vela, simplemente bonito. ",
      "quote": "",
      "created_at": "2026-11-14T18:48:45+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Andrea",
      "start_date": "2026-11-05",
      "end_date": "2026-11-17",
      "rating": 3.0,
      "body": "Una historia y mensaje bonitos pero no me ha convencido del todo. Aunque tiene momentos y reflexiones que merecen la pena, me ha parecido una lectura un poco lenta y repetitiva.",
      "quote": "Comencé a entender que nacimos con el propósito de ver y escuchar. Eso es todo lo que el mundo nos pide: que estemos atentos.",
      "created_at": "2026-11-17T12:12:08+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Carmela ",
      "start_date": "2026-11-11",
      "end_date": "2026-11-22",
      "rating": 4.0,
      "body": "Me ha parecido muy tierno pero a la vez muestra como la sociedad es cruel ",
      "quote": "Me aferré a una sola cosa : el hecho innegable de nuestra humanidad .me sentía orgullosa de ser persona ",
      "created_at": "2026-11-22T23:10:22+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Cristina",
      "start_date": "2026-10-20",
      "end_date": "2026-11-23",
      "rating": 4.0,
      "body": "Ha sido un libro fácil de leer, agradable, me daba mucha paz pero no consigo entender por qué el nota no coge a la anciana y se montan los dos una tienda de Dorayaki.",
      "quote": "Nacimos para ver y escuchar el mundo. ",
      "created_at": "2026-11-23T11:06:47+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Blanca",
      "start_date": "2026-11-03",
      "end_date": "2026-11-23",
      "rating": 3.0,
      "body": "Me ha parecido algo vago pero a la vez tierno en cuanto a las vidas tan distintas que tienen los personajes y su relación cada vez más íntima ",
      "quote": "彼は、それが私たちが生きていく唯一の道であり、私たちは詩人のようであらねばならないのだと言った。",
      "created_at": "2026-11-24T14:03:04+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Sofia",
      "start_date": "2026-11-06",
      "end_date": "2026-11-24",
      "rating": 2.0,
      "body": "Me ha parecido interesante. El libro se desarrolla en un idioma y contexto con el que, a pesar de estar traducido, no llegó a conectar del todo. Me ha costado engancharme, no obstante me ha aportado aprendizaje sobre puntos de vista vitales. ",
      "quote": "Escuchar las cosas, observarlas con atención y sentir su presencia, quizás eso es vivir. ",
      "created_at": "2026-11-24T23:51:44+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Patri ben",
      "start_date": "2026-11-01",
      "end_date": "2026-11-13",
      "rating": 3.5,
      "body": "Un libro tierno y con muy bonito mensaje al final aunque esta escrito de una forma extraña y con diálogos lentos",
      "quote": "Todas las experiencias aportan algo a una vida que solo usted puede vivir",
      "created_at": "2026-11-25T15:24:58+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Miguelito",
      "start_date": "2026-10-29",
      "end_date": "2026-11-01",
      "rating": 4.5,
      "body": "Me pareció un libro muy muy bonito, donde te enseña mucho sobre el rechazo de la humanidad hacia ciertas cosas. Simplemente apasionante.",
      "quote": "Todas experiencias aportan algo a una vida que solo usted puede vivir",
      "created_at": "2026-11-25T18:52:05+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Ángela",
      "start_date": "2026-11-16",
      "end_date": "2026-11-19",
      "rating": 3.0,
      "body": "Una bonita historia, aunque con un estilo literario menos desarrollado de lo habitual, que nos enseña el castigo social que se gesta alrededor de las enfermedades. Nos lleva a pensar que todos somos responsables pero también nos abre la puerta a ser soluciones y dar ese apoyo necesario.",
      "quote": "\"esta luna no existiría. Ni los árboles. Tampoco el viento. Si mi forma de ver el mundo desaparecía entonces todo lo que observaba desaparecería también\"\"La única forma que tengo de traspasar el cerco es vivir en el espíritu de aquellos que ya han superado obstáculos\"",
      "created_at": "2026-11-26T18:28:37+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Laura Frontado",
      "start_date": "2026-11-23",
      "end_date": "2026-11-27",
      "rating": 3.0,
      "body": "Me ha parecido un libro un poco repetitivo en cuanto a vocabulario (supongo que es por la traducción) y también en la trama en general, me da la impresión de repetición constante sin ir a ningún fin en muchos puntos.\nNo quita que me haya parecido tierna la relación entre los personajes y el ambiente de dulces y cerezos.",
      "quote": "\"no importa cuánto hayamos perdido o cuánta crueldad hayamos soportado, el único hecho concreto es que somos personas a pesar de todo eso.",
      "created_at": "2026-11-28T00:03:24+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Maria C",
      "start_date": "2026-10-31",
      "end_date": "2026-12-03",
      "rating": 2.75,
      "body": "Está bien, es entretenido, pero deja muchas cosas abiertas y eso no me gusta. ",
      "quote": "Todas las experiencias aportan algo a una vida que solo usted puede vivir",
      "created_at": "2026-11-28T14:01:55+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Clau",
      "start_date": "2026-11-06",
      "end_date": "2026-12-03",
      "rating": 3.75,
      "body": "Una historia muy linda y dura a la vez. \nComo ya se ha comentado por el grupo la traducción deja un poquito que desear, creo que se pierde mucho.\nPero las reflexiones que nos deja el libro me parecen bien bonitas: toda vida tiene valor independientemente de su utilidad para la sociedad. La vida solo nos pide que prestemos atención a nuestro entorno, que no dejemos de observar, escuchar y cuidar.",
      "quote": "La cartita final está volver a ella de vez en cuando. \"Si mi forma de ver el mundo desaparecía entonces todo lo que observaba desaparecería también. [...] ¿y si esto no solo tiene que ver conmigo sino con todas las personas del mundo? [...] Eso es todo lo que el mundo nos pide, que estemos atentos\".",
      "created_at": "2026-12-08T16:53:18+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Anna",
      "start_date": "2026-11-05",
      "end_date": "2026-12-09",
      "rating": 3.75,
      "body": "Bonita historia, y era interesante leer sobre la enfermedad de Hansen pero me quedé dormida demasiadas veces leyéndolo, me costaba terminarlo ",
      "quote": "Eso es todo lo que el mundo nos pide: que estemos atentos. ",
      "created_at": "2026-12-12T08:31:01+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "Laura ",
      "start_date": "2026-12-08",
      "end_date": "2026-12-11",
      "rating": 4.0,
      "body": "Creo que ha sido tranquilo pero al mismo tiempo desconsolador",
      "quote": "No puedo evitar pensar que es brutal decir que las vidas de las personas deben aportar utilidad a la sociedad como criterio para medir su valor. Hay una razón por la que cada persona nació, sin importar sus circunstancias individuales",
      "created_at": "2026-12-12T23:31:39+01:00"
    },
    {
      "book_id": "22222222-2222-4222-8222-222222222222",
      "book_title": "Dorayaki",
      "member_name": "CARMEN",
      "start_date": "2026-11-28",
      "end_date": "2026-12-16",
      "rating": 3.5,
      "body": "Entrañable. Es la palabra que usaría para definir el libro. La pareja de Tokue y Sentaro me ha parecido de diez y eso es lo que te llevas en gran parte cuando acabas el libro, la relación de estos dos. Esa ancianita con los dedos deformados y súper implicada en su trabajo y sus judías, y por otro lado, ese chico que tiene un pesimismo crónico y que no sabía que la amistad y valores que le iba a proporcionar esa mujer iba a cambiarle la vida.  ADORABLES. ",
      "quote": "“Los adultos me miran fingiendo que no lo hacen. ¿No es mejor preguntar directamente? Tokue, en la página 69.",
      "created_at": "2026-12-16T21:31:10+01:00"
    }
  ]
};
