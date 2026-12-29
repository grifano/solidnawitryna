"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";

/* Тексти дослівно з docs/contact.md. */
const LABELS = {
  idle: "Skopiuj adres",
  copied: "Skopiowano",
  failed: "Nie udało się skopiować",
};

const RESULT_MS = 2000;

/** Кнопка, що копіює адресу пошти. Результат 2 с стоїть на кнопці, скрінрідер чує його окремо. */
export function CopyEmailButton({ email }: { email: string }) {
  // Об'єкт, а не рядок: повторне натискання дає новий стан, і 2 с рахуються спочатку.
  const [result, setResult] = useState<{ status: keyof typeof LABELS }>({ status: "idle" });
  const { status } = result;

  useEffect(() => {
    if (result.status === "idle") return;
    const timer = setTimeout(() => setResult({ status: "idle" }), RESULT_MS);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setResult({ status: "copied" });
    } catch {
      // Браузер заборонив доступ до буфера або сторінка відкрита не через https.
      setResult({ status: "failed" });
    }
  }

  return (
    <>
      <Button variant="secondary" onClick={copy}>
        {LABELS[status]}
      </Button>
      {/* Стоїть на сторінці завжди: скрінрідер читає лише зміни в наявному контейнері. */}
      <span role="status" className="sr-only">
        {status === "idle" ? "" : LABELS[status]}
      </span>
    </>
  );
}
