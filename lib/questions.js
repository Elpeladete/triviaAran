// Preguntas de la trivia. type: "mc" (opciones, se puntúa sola), "open" (el conductor marca las respuestas correctas),
// "number" (se puntúa sola si el número cae entre min y max).
export const QUESTIONS = [
  { block: "Bloque 1: ADN Arán y el Campo Argentino", type: "mc",
    text: "¿Qué porcentaje aproximado de la superficie agrícola sembrada de Argentina concentra nuestra subregión de influencia (Santa Fe, Este de Córdoba y Oeste de Entre Ríos)?",
    options: ["~15%", "~38%", "~60%"], correct: 1,
    answer: "B) ~38% (casi 17 millones de hectáreas de los 44,6 millones del país)." },
  { block: "Bloque 1: ADN Arán y el Campo Argentino", type: "mc",
    text: "En Argentina, ¿qué porcentaje aproximado de las labores agrícolas (cosecha y pulverización) ejecutan los contratistas?",
    options: ["30%", "65%", "90%"], correct: 1, answer: "B) 65%." },
  { block: "Bloque 1: ADN Arán y el Campo Argentino", type: "mc",
    text: "¿Cuál es el argumento de oro para defender un dron agrícola frente a un mosquito terrestre en R3/R4?",
    options: [
      "Cero pisoteo",
      "El dron seca las plantas a la vez que las riega",
      "Saca unas fotos aéreas hermosas!",
      "Todas las anteriores"
    ],
    correct: 0,
    answer: "A) Cero pisoteo" },
  { block: "Bloque 1: ADN Arán y el Campo Argentino", type: "mc",
    text: "Si comparamos nuestra subregión con México, ¿a qué equivale aproximadamente frente a toda su superficie cultivada?",
    options: ["Al 20%", "Más del 80%", "Al doble exacto"], correct: 1, answer: "B) Más del 80%." },
  { block: "Bloque 2: Cierres, Objeciones y Humor de Oficina", type: "mc",
    text: "Un cliente dice: \"Lo voy a pensar, espero a ver cómo viene el clima\". ¿Qué técnica de cierre aplica?",
    options: [
      "Le tenés que preguntar a tu mujer?",
      "Cierre por urgencia / ventana crítica",
      "Dale, que quiero cambiar la motoooo",
      "Dale que va a llover....."
    ],
    correct: 1,
    answer: "B) Cierre por urgencia / ventana crítica" },
  { block: "Bloque 2: Cierres, Objeciones y Humor de Oficina", type: "mc",
    text: "El cliente empieza a preguntar: \"¿Entra en la caja de la camioneta?\" y \"¿qué generador necesito?\". ¿Qué está pasando en realidad?",
    options: [
      "Ya compró mentalmente; corresponde aplicar cierre presuntivo para coordinar entrega y capacitación.",
      "Vamos a medir la camioneta",
      "Te vendo camioneta nueva!",
      "Todas las anteriores"
    ],
    correct: 0,
    answer: "A) Ya compró mentalmente; corresponde aplicar cierre presuntivo para coordinar entrega y capacitación." },
  { block: "Bloque 2: Cierres, Objeciones y Humor de Oficina", type: "mc",
    text: "¿Cuál es la regla más difícil de cumplir después de tirar la pregunta de cierre?",
    options: [
      "Ofrecerle Descuentos",
      "Darle algún regalito adicional",
      "Hacer silencio",
      "Preguntar si el stock está disponible"
    ],
    correct: 2,
    answer: "C) Hacer silencio" },
  { block: "Bloque 2: Cierres, Objeciones y Humor de Oficina", type: "open",
    text: "En el lunes comercial, ¿cuál es el pecado mortal con un lead que pasa de 24 horas sin moverse?",
    answer: "Dejarlo enfriar y no contactarse más." },
  { block: "Bloque 3: Fierros, Señales y Modo Guardia", type: "mc",
    text: "Verdadero o Falso: \"La señal RTS/NTRIP por red funciona igual de bien en el medio de un monte sin señal celular que una base RTK por radio UHF.\"",
    options: ["Verdadero", "Falso"], correct: 1,
    answer: "Falso. Sin datos móviles/internet se cae la corrección por red; la base física por radio UHF resuelve en zonas ciegas." },
  { block: "Bloque 3: Fierros, Señales y Modo Guardia", type: "open",
    text: "¿Qué significa en la vida real que aparezca el código 312500 al intentar actualizar un Dock + Matrice desde FlightHub 2?",
    answer: "Que falló la cadena de descarga o verificación del firmware (red, estado del equipo o actualización por cable con DJI Assistant 2)." },
  { block: "Bloque 3: Fierros, Señales y Modo Guardia", type: "open",
    text: "Completá la frase: \"No es solo vender el equipo; es que el equipo se pueda aprovechar en...\"",
    answer: "...plena campaña." },
  { block: "Bloque 4: Ronda Rápida y Chicanas Amistosas", type: "mc",
    text: "¿Qué es lo más importante para la gestión comercial?",
    options: [
      "Llamar mucho por teléfono",
      "Mensajes insistentes y nunca dejar de hablar",
      "Insistir con descuentos y pagos largos",
      "Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua"
    ],
    correct: 3,
    answer: "D) Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua, Prospección, Seguimiento y Mejora Contínua" },
  { block: "Bloque 4: Ronda Rápida y Chicanas Amistosas", type: "mc",
    text: "¿Cuál es el resumen exprés de Arán para minería?",
    options: [
      "Vendemos fierros y drones, sí, pero el verdadero diferencial es que a las 3 de la mañana en la cordillera te atendemos… te mandamos un audio de 4 minutos diciendo \"lo vemos el lunes\".",
      "Que el equipo no pare y que, si pasa algo, atendemos",
      "Si se rompe algo en el medio de la nada, te mandamos un PDF motivacional: te mandamos soporte real, repuesto y guardia (cuando terminemos de comer el asado)."
    ],
    correct: 1,
    answer: "B) Que el equipo no pare y que, si pasa algo, atendemos" },
  { block: "Desempate", type: "number", min: 4, max: 6,
    text: "Pregunta de desempate (sin Google): ¿Cuántas pasadas promedio de maquinaria recibe una hectárea a lo largo del ciclo?",
    answer: "Entre 4 y 6 pasadas." },
  { block: "Ronda final", type: "mc",
    text: "Después de renegar para conseguir unos repuestos del dron de Bolatti, se armó y salió a volar al campito… ¿qué pasó cuando el dron decidió tomar vida propia?",
    options: [
      "Se hizo sindicalista y exigió paritarias: Bajó a hovering frente a Javi y Santi, les pidió aguinaldo en baterías y se negó a subir hasta que firmaran convenio.",
      "Entró en modo Skynet y se la agarró con el equipo: Se endiabló en el campito, tiró un pase de factura contra Javi y Santi, y terminó estrellándose directo contra la Sprinter.",
      "Pidió asilo en el lote de al lado: Detectó que había más señal RTK en el campo vecino y se fugó con rumbo desconocido dejando la base huérfana.",
      "Se volvió influencer de taller: Hizo un loop rasante para grabar un reel de \"cómo no calibrar un dron\" y aterrizó adentro del tanque australiano."
    ],
    correct: 1,
    answer: "B) Entró en modo Skynet y se la agarró con el equipo: Se endiabló en el campito, tiró un pase de factura contra Javi y Santi, y terminó estrellándose directo contra la Sprinter." },
  { block: "Ronda final", type: "mc",
    text: "Alguien del departamento técnico subió a conocer el depósito nuevo y, al bajar, hizo el descenso más rápido de la historia de la empresa. ¿Cómo llamó el equipo a esa maniobra?",
    options: [
      "Arriba está hermoso, pero el tobogán necesita cintas antideslizantes",
      "\"Aterrizaje de emergencia sin paracaídas\": Bajó tan rápido que el entrepiso todavía está buscando el RTK Fix",
      "\"Auditoría exprés de seguridad e higiene\": Quiso verificar si los escalones tenían buen grip… y el último escalón aprobó con puntaje perfecto"
    ],
    correct: 0,
    answer: "A) Arriba está hermoso, pero el tobogán necesita cintas antideslizantes" },
  { block: "Ronda final", type: "mc",
    text: "¿Qué fue del Bora Negro tan lindo y bien mantenido con el que se irían de vacaciones para Brasil, en un viaje que quedó trunco...?",
    options: [
      "Se vendió a un narco colombiano",
      "Se fue nadando solito como Nemo de la película infantil",
      "Se tomó un año sabático en la zanja",
      "Se volvió submarino por las dudas: Como el viaje a Brasil venía medio trabado, quiso probar si flotaba antes de cruzar la frontera —spoiler: no flotaba"
    ],
    correct: 3,
    answer: "D) Se volvió submarino por las dudas: Como el viaje a Brasil venía medio trabado, quiso probar si flotaba antes de cruzar la frontera —spoiler: no flotaba" },
  { block: "Ronda final", type: "mc",
    text: "¿Cuál es la frase más veces dicha por Charlie este año?",
    options: ["Buenos días!", "No hay Plata", "Vaaaaamo ñuuuubel!!", "La PMQLP!!!"],
    correct: 1,
    answer: "B) No hay Plata" },
  { block: "Ronda final", type: "mc",
    text: "¿Cómo se calcula el límite de combustible que tiene la Amarok?",
    options: ["Mirando el nivel del tanque", "Verificando con un palito", "Si el patrón dice que alcanza, alcanza!", "Me quedé sin combustible, y para la próxima aprendo"],
    correct: 2,
    answer: "C) Si el patrón dice que alcanza, alcanza!" },
];

// Lo que ven los jugadores (sin la respuesta).
export function publicQuestion(i) {
  const q = QUESTIONS[i];
  if (!q) return null;
  return { index: i, total: QUESTIONS.length, block: q.block, type: q.type, text: q.text, options: q.options || null };
}
