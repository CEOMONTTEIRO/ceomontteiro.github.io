import { useEffect, useState } from "react";

const now = () =>
  new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

/** Hora de São Paulo. Começa vazia porque o HTML é gerado antes, no servidor. */
export function useLocalTime() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(now());
    const timer = setInterval(() => setTime(now()), 10000);
    return () => clearInterval(timer);
  }, []);

  return time;
}
