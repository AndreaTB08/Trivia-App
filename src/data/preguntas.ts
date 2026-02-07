export type Pregunta = {
  idPregunas: string;
  DescripcionPregunta: string;
  opcionRespuesta1: boolean;
  opcionRespuesta2: boolean;
  respuestaCorrecta: boolean;
  puntajePregunta: number;
};

export const Pregunas: Pregunta[] = [
  {
    idPregunas: "1",
    DescripcionPregunta: "Los humanos tienen 206 huesos en el cuerpo",
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: true,
    puntajePregunta: 1
  },
  {
    idPregunas: "2",
    DescripcionPregunta: "La Luna es un planeta",
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: false,
    puntajePregunta: 1
  },
  {
    idPregunas: "3",
    DescripcionPregunta: "JavaScript es un lenguaje compilado exclusivamente",
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: false,
    puntajePregunta: 1
  },
  {
    idPregunas: "4",
    DescripcionPregunta: "HTML se usa para estructurar páginas web",
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: true,
    puntajePregunta: 1
  },
  {

 idPregunas: "5",
    DescripcionPregunta: "CSS permite aplicar estilos a una página web",
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: true,
    puntajePregunta: 1
  }
];