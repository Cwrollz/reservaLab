
"use client";

import { useEffect, useState } from "react";

export default function AlternarTema() {
  const [escuro, setEscuro] = useState(false);

  useEffect(() => {
    const temaSalvo = localStorage.getItem("tema");

    if (temaSalvo === "escuro") {
      document.documentElement.classList.add("dark");
      setEscuro(true);
    }
  }, []);

  function alternarTema() {
    const novoTema = !escuro;

    setEscuro(novoTema);

    if (novoTema) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("tema", "escuro");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("tema", "claro");
    }
  }

  return (
    <button
      onClick={alternarTema}
      className="rounded-lg border border-blue-700 px-3 py-2 text-sm hover:bg-blue-800"
    >
      {escuro ? "☀️ Modo claro" : "🌙 Modo escuro"}
    </button>
  );
}
