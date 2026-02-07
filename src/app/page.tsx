"use client";

import { useEffect, useState } from "react";
import { Pregunas, Pregunta } from "../data/preguntas";
import { useTrivia } from "../context/TriviaContext";
import { useRouter } from "next/navigation";

export default function Home() {
  const [lista, setLista] = useState<Pregunta[]>([]);
  const [indice, setIndice] = useState(0);
  const [seleccion, setSeleccion] = useState<boolean | null>(null);
  const [mostrar, setMostrar] = useState(false);

  const { aumentarPuntaje, aumentarRespondidas } = useTrivia();
  const router = useRouter();

  useEffect(() => {
    setLista(Pregunas);
  }, []);

  if (lista.length === 0) return null;

  const preguntaActual = lista[indice];

  const responder = (valor: boolean) => {
    setSeleccion(valor);
    setMostrar(true);
    aumentarRespondidas();

    if (valor === preguntaActual.respuestaCorrecta) {
      aumentarPuntaje(preguntaActual.puntajePregunta);
    }
  };

  const siguiente = () => {
    if (indice + 1 >= lista.length) {
      router.push("/results");
      return;
    }

    setIndice(prev => prev + 1);
    setSeleccion(null);
    setMostrar(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{preguntaActual.DescripcionPregunta}</h2>

      <div style={{ marginTop: 10 }}>
  <button style={{ marginRight: 10 }} onClick={() => responder(true)}>
    Verdadero
  </button>

  <button onClick={() => responder(false)}>
    Falso
  </button>
</div>

      {mostrar && (
        <div>
          {seleccion === preguntaActual.respuestaCorrecta ? "Correcto" : "Incorrecto"}
          <br />
          <button onClick={siguiente}>Siguiente</button>
        </div>
      )}
    </div>
  );
}