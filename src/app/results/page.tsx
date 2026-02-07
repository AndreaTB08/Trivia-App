"use client";

import { useTrivia } from "../../context/TriviaContext";
import { useRouter } from "next/navigation";

export default function Results() {
  const { puntaje, respondidas, reiniciarJuego } = useTrivia();
  const router = useRouter();

  const reiniciar = () => {
    reiniciarJuego();
    router.push("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Resultados</h1>
      <p>Puntaje final: {puntaje}</p>
      <p>Preguntas respondidas: {respondidas}</p>
      <button onClick={reiniciar}>Reiniciar Trivia</button>
    </div>
  );
}