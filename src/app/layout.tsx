"use client";

import { TriviaProvider, useTrivia } from "../context/TriviaContext";
import "./globals.css";

function Header() {
  const { puntaje } = useTrivia();
  return <header style={{ padding: 20 }}>Puntaje actual: {puntaje}</header>;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <TriviaProvider>
          <Header />
          {children}
        </TriviaProvider>
      </body>
    </html>
  );
}