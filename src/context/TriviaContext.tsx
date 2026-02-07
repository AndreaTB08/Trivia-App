"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type TriviaContextType = {
  puntaje: number;
  respondidas: number;
  aumentarPuntaje: (valor: number) => void;
  aumentarRespondidas: () => void;
  reiniciarJuego: () => void;
};

const TriviaContext = createContext<TriviaContextType | undefined>(undefined);

export function TriviaProvider({ children }: { children: ReactNode }) {
  const [puntaje, setPuntaje] = useState(0);
  const [respondidas, setRespondidas] = useState(0);

  const aumentarPuntaje = (valor: number) => {
    setPuntaje(prev => prev + valor);
  };

  const aumentarRespondidas = () => {
    setRespondidas(prev => prev + 1);
  };

  const reiniciarJuego = () => {
    setPuntaje(0);
    setRespondidas(0);
  };

  return (
    <TriviaContext.Provider
      value={{ puntaje, respondidas, aumentarPuntaje, aumentarRespondidas, reiniciarJuego }}
    >
      {children}
    </TriviaContext.Provider>
  );
}

export function useTrivia() {
  const context = useContext(TriviaContext);
  if (!context) throw new Error();
  return context;
}